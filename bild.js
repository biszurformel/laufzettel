/* Laufzettel – Einkaufsliste aus einem Bild lesen (Screenshot, Foto)
   Die Texterkennung (Tesseract) läuft auf dem Gerät: Das Bild wird nirgendwohin geschickt.
   Nur das Programm selbst wird beim ersten Mal aus dem Netz geladen, danach liegt es im Speicher (sw.js).
   Braucht finde(), norm(), formen(), INDEX aus katalog.js und zerlegeSprache(), bekannt() aus sprache.js. */

const TESS_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js';

function tesseractLaden() {
  if (window.Tesseract) return Promise.resolve();
  return new Promise((ok, nein) => {
    const s = document.createElement('script');
    s.src = TESS_URL; s.crossOrigin = 'anonymous';
    s.onload = () => ok(); s.onerror = () => { s.remove(); nein(new Error('netz')); };
    document.head.appendChild(s);
  });
}

/* Bild vorbereiten: Graustufen, helle Schrift auf dunklem Grund umkehren, kleine Bilder vergrößern */
async function bildVorbereiten(datei) {
  const bmp = await createImageBitmap(datei);
  let f = bmp.width < 1000 ? Math.min(2.5, 1400 / bmp.width) : 1;
  f = Math.min(f, 1800 / bmp.width, Math.sqrt(9e6 / (bmp.width * bmp.height)));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * f); c.height = Math.round(bmp.height * f);
  const x = c.getContext('2d', {willReadFrequently: true});
  x.imageSmoothingQuality = 'high';
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  x.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close && bmp.close();
  const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
  let summe = 0;
  for (let i = 0; i < p.length; i += 4) { const g = p[i] * .299 + p[i + 1] * .587 + p[i + 2] * .114; p[i] = g; summe += g; }
  const dunkel = summe / (p.length / 4) < 120;
  for (let i = 0; i < p.length; i += 4) { const g = dunkel ? 255 - p[i] : p[i]; p[i] = p[i + 1] = p[i + 2] = g; }
  x.putImageData(d, 0, 0);
  return c;
}

/* dateien → [{text, conf, oben}] ; melde(0…1, Text) zeigt den Fortschritt */
async function bilderLesen(dateien, melde, abgebrochen) {
  melde(0, 'Texterkennung wird geladen …');
  await tesseractLaden();
  let nr = 0, worker = null;
  worker = await Tesseract.createWorker('deu', 1, {
    logger: m => {
      if (m.status === 'recognizing text') melde((nr + m.progress) / dateien.length, dateien.length > 1 ? `Bild ${nr + 1} von ${dateien.length} wird gelesen …` : 'Bild wird gelesen …');
    },
  });
  const zeilen = [];
  try {
    await worker.setParameters({tessedit_pageseg_mode: '4', user_defined_dpi: '200'});
    for (; nr < dateien.length; nr++) {
      if (abgebrochen()) return [];
      const c = await bildVorbereiten(dateien[nr]);
      const {data} = await worker.recognize(c, {}, {blocks: true, text: false});
      zeilen.push(...zeilenAus(data, c.height));
    }
  } finally { worker.terminate(); }
  return zeilen;
}

/* Wörter nach Höhe zu Zeilen ordnen, bei großen Lücken in Spalten trennen */
function zeilenAus(data, hoehe) {
  const w = [];
  for (const b of data.blocks || []) for (const a of b.paragraphs) for (const l of a.lines) for (const x of l.words)
    if (x.text.trim() && x.confidence > 25) w.push({t: x.text.trim(), c: x.confidence, x0: x.bbox.x0, x1: x.bbox.x1, y0: x.bbox.y0, y1: x.bbox.y1, m: (x.bbox.y0 + x.bbox.y1) / 2, h: x.bbox.y1 - x.bbox.y0});
  w.sort((a, b) => a.m - b.m);
  const reihen = [];
  for (const x of w) {
    const r = reihen.find(r => Math.abs(r.m - x.m) < Math.max(r.h, x.h) * .5);
    if (r) { r.w.push(x); r.h = Math.max(r.h, x.h); } else reihen.push({m: x.m, h: x.h, w: [x]});
  }
  const out = [];
  for (const r of reihen) {
    r.w.sort((a, b) => a.x0 - b.x0);
    let teil = [];
    const teile = [teil];
    r.w.forEach((x, i) => {
      if (i && x.x0 - r.w[i - 1].x1 > r.h * 1.8) teile.push(teil = []);
      teil.push(x);
    });
    // Zahl in eigener Spalte gehört zum Nachbarn („Milch      2“)
    const texte = teile.map(t => ({text: t.map(x => x.t).join(' '), conf: t.reduce((s, x) => s + x.c, 0) / t.length}));
    for (let i = 0; i < texte.length; i++) {
      if (!/^[x×]?\s*\d+([.,]\d+)?\s*([x×]|g|kg|ml|l|stk\.?|stück)?$/i.test(texte[i].text)) continue;
      const ziel = texte[i - 1] || texte[i + 1]; if (!ziel) continue;
      ziel.text = texte[i - 1] ? ziel.text + ' ' + texte[i].text : texte[i].text + ' ' + ziel.text;
      texte.splice(i--, 1);
    }
    for (const t of texte) out.push({...t, oben: r.m / hoehe});
  }
  return out;
}

/* ---------- Aus Textzeilen werden Waren ---------- */
const KEINE_WARE = /^(einkaufs?(liste|zettel)?|einkaufen|liste|notiz(en)?|heute|gestern|morgen|online|nachricht|suchen?|bearbeiten|fertig|abbrechen|teilen|löschen|hinzufügen|zurück|zutaten|zubereitung|portion(en)?|summe|gesamt|preise?|anzahl|menge|artikel|wochenende|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|lidl|kaufland|rewe|edeka|aldi|penny|netto|rossmann|dm)$/i;
const MENGE_HINTEN = /^(.+?)\s+(\d+(?:[.,]\d+)?)\s*(g|gr|kg|ml|l|liter|gramm|kilo|pck|packung(?:en)?|dosen?|flaschen?|becher|bund|beutel|gläser|glas|stück)$/i;

function abstandEins(a, b) {          // höchstens ein Buchstabe anders?
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1);
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}
/* Lesefehler ausbessern: Miich → Milch (nur bei Wörtern, die sonst unbekannt sind) */
function ausbessern(wort) {
  const n = norm(wort);
  if (n.length < 5 || bekannt(wort) || finde(wort)) return wort;
  for (const [k, e] of INDEX) if (k.length >= 5 && !k.includes(' ') && abstandEins(n, k)) return k === e.key ? e.name : k[0].toUpperCase() + k.slice(1);
  return wort;
}

function zeileSaeubern(t) {
  t = t.replace(/https?:\S+|www\.\S+/gi, ' ')
    .replace(/\b([01]?\d|2[0-3])[:.][0-5]\d\b(\s*uhr)?/gi, ' ')             // Uhrzeit
    .replace(/\b\d{1,2}\.\s?\d{1,2}\.(\s?\d{2,4})?/g, ' ')                  // Datum
    .replace(/(€\s*)?\b\d+[.,]\d{2}\s*(€|eur\b)|€/gi, ' ')                  // Preis
    .replace(/[(){}\[\]|<>"„“”*•·●○◦▪■□☐☑☒✓✔√©®°~_=»«\\\/]+/g, ' ')
    .replace(/\bstk\b\.?/gi, 'Stück').replace(/\b(pck|pkg|pack)\b\.?/gi, 'Packung').replace(/\bfl\./gi, 'Flasche').replace(/\bdos\./gi, 'Dose')
    .replace(/(\d)\s*(g|gr|kg|ml|l|liter)\b\.?/gi, '$1 $2')
    .replace(/(\d+)\s*[x×]\s+/gi, '$1 ').replace(/\s[x×]\s*(\d+)\b/gi, ' $1')
    .replace(/(^|\s)(\d+)\s*[x×]$/i, '$1$2')
    .replace(/\s+/g, ' ').trim();
  // Kästchen und Aufzählungszeichen, die als Buchstabe gelesen wurden: „O Milch“, „- Milch“, „0 Milch“
  let alt;
  do { alt = t; t = t.replace(/^[-–—+.,:;'’!¡]+\s*/, '').replace(/^([a-zäöü]|[A-ZÄÖÜ]{1,2}|0)\s+(?=[A-ZÄÖÜ0-9])/, ''); } while (t !== alt);
  t = t.replace(/\s+(mitbringen|mitnehmen|holen|besorgen|einkaufen)\b.*$/, '');
  return t.replace(/\s+[-–—.,:;'’]+$/, '').replace(/[:;,.!?]+$/, '').trim();
}

/* zeilen: [{text, conf, oben}] → [{text, sicher}] */
function warenAusZeilen(zeilen) {
  const out = [], da = new Set();
  const nimm = (text, conf) => {
    let t = text.trim();
    const zahlVorn = (t.match(/^\d+(?:[.,]\d+)?\s+(?:(?:g|gr|kg|l|ml|liter|Pck|Fl|Dose|Becher|Bund|Glas|Netz|Kasten|Rolle|Beutel|Schale)\s+)?/i) || [''])[0];
    let name = t.slice(zahlVorn.length).split(' ').map(ausbessern).join(' ').trim();
    if (norm(name).length < 2 || !/[a-zäöüß]{2}/i.test(name) || KEINE_WARE.test(name)) return;
    // ganzer Satz mit einer bekannten Ware darin: nur die Ware nehmen
    const woerter = name.split(' ');
    const treffer = woerter.filter(w => /^[A-ZÄÖÜ]/.test(w) && bekannt(w));
    if (woerter.length >= 4 && treffer.length && !INDEX.has(norm(name))) { [...new Set(treffer)].forEach(w => rein(w, true)); return; }
    const e = finde(name);
    const genau = INDEX.has(norm(name)) || woerter.some(w => bekannt(w));
    rein(zahlVorn + name, !!e && woerter.length <= 4 && (genau || conf > 70));
  };
  const rein = (text, sicher) => {
    text = text.charAt(0).toUpperCase() + text.slice(1);
    const k = norm(text); if (da.has(k)) return;
    da.add(k); out.push({text, sicher});
  };
  let mit = '';                       // Zahl am Ende eines umgebrochenen Satzes: „Milch, zwei / Gurken“
  for (const z of zeilen) {
    if (z.conf < 35) continue;
    if (z.oben < .045 && (/\d{1,2}[:.]\d{2}/.test(z.text) || /%|\b(LTE|[45]G)\b/.test(z.text))) continue;   // Statusleiste
    let t = zeileSaeubern(z.text);
    if (!t || KEINE_WARE.test(t)) continue;
    let m;
    if (mit && !/^\d/.test(t)) t = mit + ' ' + t;
    mit = '';
    if (/,|\bund\b/.test(t) && (m = t.match(/^(.*(?:,|\bund))\s*(\S+)$/)) && (/^\d+$/.test(m[2]) || ZAHLWORT[m[2].toLowerCase()])) { mit = m[2]; t = m[1].replace(/(,|\bund)$/, ''); }
    if ((m = t.match(MENGE_HINTEN))) t = `${m[2]} ${m[3]} ${m[1]}`;
    else if ((m = t.match(/^(\D+?)\s+(\d{1,2})$/))) t = `${m[2]} ${m[1]}`;
    if (INDEX.has(norm(t))) nimm(t, z.conf);
    else for (const teil of zerlegeSprache(t)) nimm(teil, z.conf);
  }
  return out;
}

if (typeof module !== 'undefined') module.exports = {zeileSaeubern, warenAusZeilen, zeilenAus};
