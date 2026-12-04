/* Laufzettel – gesprochenen Satz in einzelne Waren zerlegen
   „Milch, zwei Gurken und ein Kilo Kartoffeln“ → ["Milch", "2 Gurken", "1 kg Kartoffeln"]
   Braucht finde(), norm() und INDEX aus katalog.js. */

const ZAHLWORT = {
  ein: 1, eine: 1, einen: 1, einem: 1, einer: 1, eins: 1,
  zwei: 2, drei: 3, vier: 4, fünf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10,
  elf: 11, zwölf: 12, fünfzehn: 15, zwanzig: 20, dreißig: 30, vierzig: 40, fünfzig: 50,
  hundert: 100, einhundert: 100, zweihundert: 200, dreihundert: 300, vierhundert: 400,
  fünfhundert: 500, sechshundert: 600, siebenhundert: 700, achthundert: 800, tausend: 1000,
};
const EINHEITWORT = {
  gramm: 'g', g: 'g', kilo: 'kg', kilogramm: 'kg', kg: 'kg', liter: 'l', l: 'l', milliliter: 'ml', ml: 'ml',
  packung: 'Pck', packungen: 'Pck', päckchen: 'Pck', pack: 'Pck', paket: 'Pck', pakete: 'Pck',
  flasche: 'Fl', flaschen: 'Fl', dose: 'Dose', dosen: 'Dose', becher: 'Becher', bund: 'Bund',
  glas: 'Glas', gläser: 'Glas', netz: 'Netz', kasten: 'Kasten', kisten: 'Kasten', kiste: 'Kasten',
  rolle: 'Rolle', rollen: 'Rolle', beutel: 'Beutel', tüte: 'Beutel', tüten: 'Beutel',
  schale: 'Schale', schalen: 'Schale', stück: 'x', stk: 'x',
};
const FUELL = /^(ich brauche|wir brauchen|brauche|brauchen|bitte|noch|auch|mal|etwas|ein paar|paar|einige|und|oder|dann|außerdem|von)\s+/i;
const TRENNER = /\s*(?:[,;.!?]|\bund\b|\bsowie\b|\baußerdem\b|\bdann\b|\bplus\b|\bnoch\b|\bauch noch\b)\s*/gi;

function zerlegeSprache(text) {
  if (!text) return [];
  // 1,5 schützen; Füllphrasen überall entfernen
  let t = String(text).replace(/(\d),(\d)/g, '$1#$2')
    .replace(/\b(ich brauche|wir brauchen|ich brauch|brauche ich|brauchen wir|bitte|kaufen)\b/gi, ' ');
  const kleinGeschrieben = !/[A-ZÄÖÜ]/.test(t);
  const teile = t.split(TRENNER).map(s => s.replace(/#/g, ',').trim()).filter(Boolean);
  const out = [];
  for (let teil of teile) {
    // Füllwörter vorne weg
    let alt;
    do { alt = teil; teil = teil.replace(FUELL, ''); } while (teil !== alt);
    if (!teil) continue;
    // vor jeder Zahl (außer am Anfang) neue Ware beginnen: „Milch 2 Gurken“
    const tok = teil.split(/\s+/);
    let stueck = [[]];
    tok.forEach((w, i) => {
      const lw = w.toLowerCase();
      const istZahl = /^\d+([.,]\d+)?$/.test(w) || (ZAHLWORT[lw] !== undefined && i > 0 && !/^(halb|halbe|halbes|halben)$/i.test(tok[i + 1] || 'x'));
      const vorher = stueck[stueck.length - 1];
      const vorherZahl = vorher.length && (/^\d/.test(vorher[vorher.length - 1]) || ZAHLWORT[vorher[vorher.length - 1].toLowerCase()] !== undefined);
      if (istZahl && vorher.length && !vorherZahl) stueck.push([]);
      stueck[stueck.length - 1].push(w);
    });
    for (const s of stueck) out.push(...ware(s, kleinGeschrieben));
  }
  return out.filter(Boolean);
}

/* Tokens einer Ware → „2 Gurken“, „500 g Hackfleisch“; zerlegt ggf. „Milch Brot Butter“ */
function ware(tok, klein) {
  let zahl = null, einheit = '', i = 0;
  let w = (tok[i] || '').toLowerCase();
  if (/^\d+([.,]\d+)?$/.test(w)) { zahl = parseFloat(w.replace(',', '.')); i++; }
  else if (ZAHLWORT[w] !== undefined) { zahl = ZAHLWORT[w]; i++; }
  w = (tok[i] || '').toLowerCase();
  if (/^(halb|halbe|halbes|halben)$/.test(w)) { zahl = (zahl || 1) * 0.5; i++; }
  w = (tok[i] || '').toLowerCase();
  if (EINHEITWORT[w] && tok.length > i + 1) { einheit = EINHEITWORT[w]; i++; }
  // „Packung Nudeln“ ohne Zahl → 1 Packung
  if (einheit && zahl == null) zahl = 1;
  let rest = tok.slice(i);
  if (rest[0] && /^(von|mit)$/i.test(rest[0])) rest = rest.slice(1);
  if (!rest.length) return [];

  // Großgeschriebene Nomen hintereinander nur trennen, wenn es verschiedene Waren sind
  const namen = [[rest[0]]];
  for (let k = 1; k < rest.length; k++) {
    const prev = namen[namen.length - 1];
    const a = prev.join(' '), b = rest[k];
    const gross = s => klein || /^[A-ZÄÖÜ]/.test(s);
    let neu = false;
    if (gross(b) && gross(prev[prev.length - 1]) && typeof finde === 'function') {
      const ea = klein ? bekannt(prev[prev.length - 1]) && finde(a) : finde(a), eb = bekannt(b);
      neu = ea && eb && ea !== eb && !INDEX.has(norm(a + ' ' + b));
    }
    if (neu) namen.push([b]); else prev.push(b);
  }
  return namen.map((n, k) => {
    const name = n.join(' ');
    if (k > 0 || zahl == null) return name;
    const z = String(zahl).replace('.', ',');
    if (einheit === 'x' || !einheit) return zahl === 1 ? name : `${z} ${name}`;
    if (['g', 'kg', 'l', 'ml'].includes(einheit)) return `${z} ${einheit} ${name}`;
    return zahl === 1 ? `1 ${einheit} ${name}` : `${z} ${einheit} ${name}`;
  });
}

/* Wort steht (in Grundform) direkt im Katalog? – strenger als finde() */
function bekannt(w) {
  const n = norm(w);
  if (INDEX.has(n)) return INDEX.get(n);
  for (const f of formen(n)) if (INDEX.has(f)) return INDEX.get(f);
  return null;
}

if (typeof module !== 'undefined') module.exports = {zerlegeSprache};
