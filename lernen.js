/* Laufzettel – Laufweg lernen
   Reine Rechenfunktionen (auch in Node testbar).

   Idee: Beim Einkaufen hakt man die Waren in der Reihenfolge ab, in der man durch den Laden geht.
   Jede Abteilung hat im Laden eine Positionszahl x (Start: Platz in der bisherigen Reihenfolge).
   Nach einem Einkauf:
   1. Reihenfolge der Abteilungen in diesem Einkauf bestimmen (Median der Abhak-Positionen,
      damit ein einzelner Nachzügler einer Abteilung nicht zählt).
   2. Die längste Kette von Abteilungen suchen, die schon in der richtigen Reihenfolge liegen
      (längste aufsteigende Teilfolge). Diese bleiben stehen.
   3. Jede Abteilung, die nicht passt, bekommt als Ziel den Platz zwischen ihren Nachbarn aus
      dem Einkauf und rückt ein Stück dorthin (nach hinten zur Hälfte, nach vorn zu drei Vierteln). Ein einzelner Ausrutscher wirft so
      nicht alles durcheinander, wiederholte Beobachtungen setzen sich durch.
   Abteilungen, die im Einkauf nicht vorkamen, bleiben, wo sie sind. */

const LERNEN = {
  RATE: 0.5,              // nach hinten (könnte ein vergessenes Abhaken sein)
  RATE_VOR: 0.75,         // nach vorn (früher gesehen als gedacht – meist echt)
  ABSTAND: 1,
  PAUSE: 2 * 3600e3,        // > 2 h ohne Abhaken = neuer Einkauf

  /* Taugt dieser Einkauf zum Lernen? Leerer Text = ja, sonst Grund. */
  pruefeTour(ev) {
    if (ev.length < 4) return 'zu wenige Waren';
    if (new Set(ev.map(e => e.kat)).size < 2) return 'nur eine Abteilung';
    if (ev[ev.length - 1].t - ev[0].t < 60e3) return 'in unter einer Minute abgehakt';
    let schnell = 0;
    for (let i = 1; i < ev.length; i++) if (ev[i].t - ev[i - 1].t < 1500) schnell++;
    if (schnell / (ev.length - 1) > 0.7) return 'fast alles auf einmal abgehakt';
    return '';
  },

  median(v) {
    const s = [...v].sort((a, b) => a - b), m = s.length >> 1;
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  },

  /* x-Werte ergänzen (fehlende = Platz in der Reihenfolge) */
  sichere(l) {
    l.x = l.x || {};
    l.order.forEach((a, i) => { if (l.x[a] == null) l.x[a] = i; });
  },

  /* Einen Einkauf einarbeiten. ev = [{key, kat, t}] in Abhak-Reihenfolge. */
  lerne(l, ev) {
    this.sichere(l);
    const vorher = [...l.order];
    const idx = {};
    ev.forEach((e, i) => (idx[e.kat] = idx[e.kat] || []).push(i));
    const S = Object.keys(idx).filter(a => l.order.includes(a))
      .sort((a, b) => this.median(idx[a]) - this.median(idx[b]) || l.x[a] - l.x[b]);
    const c = S.map(a => l.x[a]);
    const n = c.length;

    // längste aufsteigende Teilfolge = Abteilungen, die schon richtig liegen
    const len = Array(n).fill(1), vor = Array(n).fill(-1);
    for (let i = 0; i < n; i++) for (let j = 0; j < i; j++)
      if (c[j] < c[i] && len[j] + 1 > len[i]) { len[i] = len[j] + 1; vor[i] = j; }
    let ende = 0;
    for (let i = 1; i < n; i++) if (len[i] > len[ende]) ende = i;   // bei Gleichstand: früh Abgehaktes bleibt fest
    const fest = new Set();
    for (let i = ende; i >= 0 && n; i = vor[i]) fest.add(i);

    // Ausreißer: Ziel zwischen den festen Nachbarn im Einkauf, gleichmäßig verteilt
    let i = 0;
    while (i < n) {
      if (fest.has(i)) { i++; continue; }
      let j = i;
      while (j < n && !fest.has(j)) j++;          // Lücke i … j-1
      const lo = i > 0 ? c[i - 1] : null, hi = j < n ? c[j] : null, k = j - i;
      for (let m = 0; m < k; m++) {
        const ziel = lo != null && hi != null ? lo + (hi - lo) * (m + 1) / (k + 1)
          : lo != null ? lo + this.ABSTAND * (m + 1)
          : hi != null ? hi - this.ABSTAND * (k - m) : c[i + m];
        const rate = ziel < c[i + m] ? this.RATE_VOR : this.RATE;
        l.x[S[i + m]] = c[i + m] + rate * (ziel - c[i + m]);
      }
      i = j;
    }

    const alt = new Map(l.order.map((a, i) => [a, i]));
    l.order = [...l.order].sort((a, b) => l.x[a] - l.x[b] || alt.get(a) - alt.get(b));

    // Regal-Reihenfolge innerhalb einer Abteilung (gleitender Mittelwert der Rangposition 0…1)
    l.regal = l.regal || {};
    for (const a of S) {
      const keys = [];
      for (const e of ev) if (e.kat === a && !keys.includes(e.key)) keys.push(e.key);
      if (keys.length < 2) continue;
      keys.forEach((k, i) => {
        const r = i / (keys.length - 1);
        l.regal[k] = l.regal[k] == null ? r : l.regal[k] * 0.5 + r * 0.5;
      });
    }
    l.touren = (l.touren || 0) + 1;
    const geaendert = vorher.some((a, i) => a !== l.order[i]);
    return {vorher, nachher: [...l.order], geaendert};
  },

  /* Waren einer Abteilung nach gelerntem Regal sortieren (unbekannte ans Ende, sonst Eingabezeit) */
  sortiere(l, items) {
    const r = (l && l.regal) || {};
    const w = i => (r[i.key] == null ? 2 : r[i.key]);
    return [...items].sort((x, y) => w(x) - w(y) || x.t - y.t);
  },

  /* Nach manuellem Ziehen: Positionen neu aus der Reihenfolge; bei „Standard“ alles Gelernte weg */
  vergiss(l, alles) {
    l.x = null;
    if (alles) { l.regal = {}; l.touren = 0; }
  },
};

if (typeof module !== 'undefined') module.exports = {LERNEN};
