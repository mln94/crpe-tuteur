// Figures des exercices d'histoire-géographie (cartes, frises, graphiques, schémas) → public/exercices-hg/*.svg
// Cartes tracées à partir de données réelles : Natural Earth (world-atlas, 1:50 m) et contours de la France
// (gregoiredavid/france-geojson). Dépendances hors du projet, à installer à part :
//   npm i d3-geo d3-geo-projection topojson-client world-atlas@2   puis   NODE_PATH=<dossier>/node_modules node scripts/exercices-hg/figures.cjs
const fs = require('fs');
const path = require('path');
const d3 = require('d3-geo');
const topojson = require('topojson-client');
const world50 = require('world-atlas/countries-50m.json');

const PAYS = topojson.feature(world50, world50.objects.countries).features;
const land50 = require('world-atlas/land-50m.json');
const TERRES = topojson.feature(land50, land50.objects.land);
const SORTIE = path.join(__dirname, '../../public/exercices-hg');
const POLICE = "font-family='Helvetica, Arial, sans-serif'";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const COUL = { mer: '#d3e5fa', terre: '#f1efe6', bord: '#9ca3af', texte: '#111827', gris: '#6b7280', accent: '#dc2626', accent2: '#2563eb', accent3: '#16a34a', accent4: '#d97706', accent5: '#7c3aed' };

function ecrire(nom, svg) {
  fs.mkdirSync(SORTIE, { recursive: true });
  fs.writeFileSync(path.join(SORTIE, nom), svg);
  return `/exercices-hg/${nom}`;
}

function cadre(w, h, corps, titre, source) {
  const ht = titre ? 30 : 0, hs = source ? 20 : 0;
  return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h + ht + hs}' width='${w}' height='${h + ht + hs}' ${POLICE} style='max-width:100%;height:auto;background:#fff'>`
    + (titre ? `<text x='${w / 2}' y='20' text-anchor='middle' font-size='16' font-weight='700' fill='${COUL.texte}'>${esc(titre)}</text>` : '')
    + `<g transform='translate(0,${ht})'>${corps}</g>`
    + (source ? `<text x='${w - 6}' y='${h + ht + hs - 6}' text-anchor='end' font-size='10' fill='${COUL.gris}'>${esc(source)}</text>` : '')
    + `</svg>`;
}

// Carte : étendue [[lonO, latS], [lonE, latN]], pays colorés { nom: couleur }, points numérotés ou nommés, flèches, légende
function carte({ nom, titre, etendue, largeur = 640, projection = 'mercator', pays = {}, regions = null, points = [], fleches = [], legende = [], textes = [], source = 'Fond de carte : Natural Earth', paysSeuls = null, contourPays = true, legendeDessous = false }) {
  const [[o, s], [e, n]] = etendue;
  // Cadre densifié (un point tous les 2°) : sinon les bords très longs sont tracés en grands cercles et faussent le cadrage
  const seg = (a, b) => { const k = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / 2)); return Array.from({ length: k }, (_, i) => [a[0] + (b[0] - a[0]) * i / k, a[1] + (b[1] - a[1]) * i / k]); };
  const coins = [[o, s], [o, n], [e, n], [e, s]];
  const zone = { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[...coins.flatMap((c, i) => seg(c, coins[(i + 1) % 4])), [o, s]]] } };
  let proj = projection === 'mercator' ? d3.geoMercator() : projection === 'naturalEarth' ? d3.geoNaturalEarth1() : projection === 'conic' ? d3.geoConicConformal().parallels([44, 49]).rotate([-3, 0]) : d3.geoEquirectangular();
  // Hauteur : rapport de la zone projetée
  proj.fitWidth(largeur, zone);
  const p0 = d3.geoPath(proj);
  const b = p0.bounds(zone);
  const hauteur = Math.round(b[1][1] - b[0][1]);
  proj.fitExtent([[0, 0], [largeur, hauteur]], zone);
  proj.clipExtent([[0, 0], [largeur, hauteur]]);
  const p = d3.geoPath(proj);
  let corps = `<rect width='${largeur}' height='${hauteur}' fill='${COUL.mer}'/>`;
  // Sans frontières (cartes historiques) : les terres émergées avec leur trait de côte, et seulement les pays colorés
  if (!contourPays) corps += `<path d='${p(TERRES)}' fill='${COUL.terre}' stroke='#94a3b8' stroke-width='0.6'/>`;
  const liste = paysSeuls ? PAYS.filter(f => paysSeuls.includes(f.properties.name)) : contourPays ? PAYS : PAYS.filter(f => pays[f.properties.name]);
  for (const f of liste) {
    const d = p(f); if (!d) continue;
    corps += `<path d='${d}' fill='${pays[f.properties.name] || COUL.terre}' stroke='${contourPays ? COUL.bord : 'none'}' stroke-width='0.5'/>`;
  }
  if (regions) for (const r of regions.features) {
    const d = p(r); if (!d) continue;
    corps += `<path d='${d}' fill='${r.couleur || 'none'}' stroke='${r.trait || '#6b7280'}' stroke-width='${r.epaisseur || 0.6}'/>`;
  }
  for (const fl of fleches) {
    const a = proj(fl.de), z = proj(fl.vers);
    const mx = (a[0] + z[0]) / 2, my = (a[1] + z[1]) / 2;
    const dx = z[0] - a[0], dy = z[1] - a[1];
    const c = fl.courbe ?? 0.2;
    const cx = mx - dy * c, cy = my + dx * c;
    const id = `f${Math.random().toString(36).slice(2, 8)}`;
    const col = fl.couleur || COUL.accent;
    corps += `<defs><marker id='${id}' viewBox='0 0 10 10' refX='8' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 z' fill='${col}'/></marker></defs>`
      + `<path d='M${a[0]},${a[1]} Q${cx},${cy} ${z[0]},${z[1]}' fill='none' stroke='${col}' stroke-width='${fl.epaisseur || 2.5}' marker-end='url(#${id})'/>`;
    if (fl.label) corps += `<text x='${(a[0] + 2 * cx + z[0]) / 4}' y='${(a[1] + 2 * cy + z[1]) / 4 - 6}' text-anchor='middle' font-size='13' font-weight='700' fill='${col}' stroke='#fff' stroke-width='3' paint-order='stroke'>${esc(fl.label)}</text>`;
  }
  for (const t of textes) {
    const [x, y] = proj([t.lon, t.lat]);
    corps += `<text x='${x}' y='${y}' text-anchor='middle' font-size='${t.taille || 12}' font-style='${t.italique ? 'italic' : 'normal'}' font-weight='${t.gras ? 700 : 400}' fill='${t.couleur || COUL.gris}' stroke='#fff' stroke-width='${t.halo === false ? 0 : 2.5}' paint-order='stroke'>${esc(t.texte)}</text>`;
  }
  for (const pt of points) {
    const [x, y] = proj([pt.lon, pt.lat]);
    const col = pt.couleur || COUL.accent;
    if (pt.num != null) {
      corps += `<circle cx='${x}' cy='${y}' r='11' fill='${col}' stroke='#fff' stroke-width='2'/><text x='${x}' y='${y + 4.5}' text-anchor='middle' font-size='13' font-weight='700' fill='#fff'>${esc(pt.num)}</text>`;
    } else {
      corps += `<circle cx='${x}' cy='${y}' r='${pt.r || 4.5}' fill='${col}' stroke='#fff' stroke-width='1.5'/>`;
    }
    if (pt.label) {
      const pos = pt.pos || 'd';
      const dx = pos === 'g' ? -14 : pos === 'd' ? 14 : 0, dy = pos === 'h' ? -14 : pos === 'b' ? 20 : 5;
      corps += `<text x='${x + dx}' y='${y + dy}' text-anchor='${pos === 'g' ? 'end' : pos === 'd' ? 'start' : 'middle'}' font-size='13' font-weight='600' fill='${COUL.texte}' stroke='#fff' stroke-width='3' paint-order='stroke'>${esc(pt.label)}</text>`;
    }
  }
  let hTotale = hauteur;
  if (legende.length && legendeDessous) {
    // Légende sous la carte, en colonnes, pour ne rien masquer
    const lw = Math.max(...legende.map(l => l.label.length)) * 6.6 + 44;
    const ncol = Math.max(1, Math.floor((largeur - 16) / lw)), nlig = Math.ceil(legende.length / ncol), lh = 20;
    legende.forEach((l, i) => {
      const x = 12 + (i % ncol) * lw, y = hauteur + 10 + Math.floor(i / ncol) * lh;
      corps += l.fleche
        ? `<line x1='${x}' y1='${y + 7}' x2='${x + 20}' y2='${y + 7}' stroke='${l.couleur}' stroke-width='3'/>`
        : l.point ? `<circle cx='${x + 10}' cy='${y + 7}' r='6' fill='${l.couleur}'/>` : `<rect x='${x}' y='${y}' width='20' height='14' fill='${l.couleur}' stroke='#6b7280' stroke-width='0.5'/>`;
      corps += `<text x='${x + 28}' y='${y + 11.5}' font-size='12.5' fill='${COUL.texte}'>${esc(l.label)}</text>`;
    });
    hTotale = hauteur + 14 + nlig * lh;
  } else if (legende.length) {
    const lh = 20, lw = Math.max(...legende.map(l => l.label.length)) * 6.6 + 40;
    const ly = hauteur - legende.length * lh - 12;
    corps += `<rect x='8' y='${ly - 8}' width='${lw}' height='${legende.length * lh + 10}' fill='#fff' fill-opacity='0.92' stroke='#d1d5db' rx='4'/>`;
    legende.forEach((l, i) => {
      const y = ly + i * lh;
      corps += l.fleche
        ? `<line x1='16' y1='${y + 7}' x2='36' y2='${y + 7}' stroke='${l.couleur}' stroke-width='3'/>`
        : l.point ? `<circle cx='26' cy='${y + 7}' r='6' fill='${l.couleur}'/>` : `<rect x='16' y='${y}' width='20' height='14' fill='${l.couleur}' stroke='#6b7280' stroke-width='0.5'/>`;
      corps += `<text x='44' y='${y + 11.5}' font-size='12.5' fill='${COUL.texte}'>${esc(l.label)}</text>`;
    });
  }
  return ecrire(nom, cadre(largeur, hTotale, corps, titre, source));
}

// Frise chronologique : bornes [début, fin], graduations, événements (date, texte, ligne au-dessus ou en dessous), périodes
function frise({ nom, titre, debut, fin, pas, evenements = [], periodes = [], largeur = 680, source = null, format = (a) => String(a) }) {
  const m = 40, x = (a) => m + (a - debut) / (fin - debut) * (largeur - 2 * m);
  const lignesMax = (haut) => Math.max(0, ...evenements.filter(ev => !!ev.haut === haut).map(ev => (ev.niveau || 1) * 34 + String(ev.texte).split('\n').length * 14));
  const rangs = periodes.length ? Math.max(...periodes.map(pr => pr.rang || 0)) + 1 : 0;
  const yAxe = 30 + Math.max(lignesMax(true), rangs * 22 + 10) + 20, h = yAxe + 40 + lignesMax(false) + 10;
  let c = `<line x1='${m - 10}' y1='${yAxe}' x2='${largeur - m + 14}' y2='${yAxe}' stroke='${COUL.texte}' stroke-width='3'/>`
    + `<path d='M${largeur - m + 14},${yAxe - 7} L${largeur - m + 26},${yAxe} L${largeur - m + 14},${yAxe + 7} z' fill='${COUL.texte}'/>`;
  for (let a = debut; a <= fin; a += pas) c += `<line x1='${x(a)}' y1='${yAxe - 6}' x2='${x(a)}' y2='${yAxe + 6}' stroke='${COUL.texte}' stroke-width='1.5'/><text x='${x(a)}' y='${yAxe + 22}' text-anchor='middle' font-size='11.5' fill='${COUL.gris}'>${esc(format(a))}</text>`;
  periodes.forEach((pr, i) => {
    const y = yAxe - 22 - (pr.rang || 0) * 18;
    c += `<rect x='${x(pr.de)}' y='${y}' width='${Math.max(2, x(pr.a) - x(pr.de))}' height='14' fill='${pr.couleur || COUL.accent2}' fill-opacity='0.75' rx='3'/>`
      + `<text x='${(x(pr.de) + x(pr.a)) / 2}' y='${y - 4}' text-anchor='middle' font-size='11.5' font-weight='700' fill='${pr.couleur || COUL.accent2}'>${esc(pr.texte)}</text>`;
  });
  evenements.forEach((ev) => {
    const haut = ev.haut ?? false, niv = ev.niveau || 1;
    const y2 = haut ? yAxe - 6 - niv * 34 : yAxe + 14 + niv * 34;
    c += `<line x1='${x(ev.date)}' y1='${yAxe}' x2='${x(ev.date)}' y2='${y2}' stroke='${ev.couleur || COUL.accent}' stroke-width='1.2'/>`
      + `<circle cx='${x(ev.date)}' cy='${yAxe}' r='5' fill='${ev.couleur || COUL.accent}'/>`;
    const lignes = String(ev.texte).split('\n');
    lignes.forEach((l, k) => {
      c += `<text x='${x(ev.date)}' y='${haut ? y2 - 6 - (lignes.length - 1 - k) * 14 : y2 + 14 + k * 14}' text-anchor='${ev.ancre || 'middle'}' font-size='12' font-weight='${k === 0 && ev.num ? 700 : 500}' fill='${COUL.texte}'>${esc(l)}</text>`;
    });
  });
  return ecrire(nom, cadre(largeur, h, c, titre, source));
}

// Graphique en courbe ou en barres
function graphique({ nom, titre, type = 'courbe', series, xs, ymax, ypas, yLabel = '', xLabel = '', largeur = 640, hauteur = 320, source = null, etiquettes = true, fmt = (v) => String(v).replace('.', ',') }) {
  const ml = 58, mr = 20, mt = 20, mb = 46;
  const W = largeur - ml - mr, H = hauteur - mt - mb;
  const n = xs.length;
  const X = (i) => type === 'barres' ? ml + (i + 0.5) * W / n : ml + i * W / (n - 1);
  const Y = (v) => mt + H - v / ymax * H;
  let c = '';
  for (let v = 0; v <= ymax + 1e-9; v += ypas) c += `<line x1='${ml}' y1='${Y(v)}' x2='${ml + W}' y2='${Y(v)}' stroke='#e5e7eb'/><text x='${ml - 8}' y='${Y(v) + 4}' text-anchor='end' font-size='11.5' fill='${COUL.gris}'>${esc(fmt(Math.round(v * 100) / 100))}</text>`;
  c += `<line x1='${ml}' y1='${mt}' x2='${ml}' y2='${mt + H}' stroke='${COUL.texte}'/><line x1='${ml}' y1='${mt + H}' x2='${ml + W}' y2='${mt + H}' stroke='${COUL.texte}'/>`;
  xs.forEach((xv, i) => { c += `<text x='${X(i)}' y='${mt + H + 18}' text-anchor='middle' font-size='11.5' fill='${COUL.texte}'>${esc(xv)}</text>`; });
  const coul = [COUL.accent2, COUL.accent, COUL.accent3, COUL.accent4];
  series.forEach((s, k) => {
    const col = s.couleur || coul[k];
    if (type === 'barres') {
      const bw = W / n * 0.7 / series.length;
      s.valeurs.forEach((v, i) => {
        if (v == null) return;
        const bx = X(i) - W / n * 0.35 + k * bw;
        c += `<rect x='${bx}' y='${Y(v)}' width='${bw - 2}' height='${mt + H - Y(v)}' fill='${col}'/>`;
        if (etiquettes) c += `<text x='${bx + bw / 2 - 1}' y='${Y(v) - 5}' text-anchor='middle' font-size='11' font-weight='700' fill='${COUL.texte}'>${esc(fmt(v))}</text>`;
      });
    } else {
      const pts = s.valeurs.map((v, i) => v == null ? null : `${X(i)},${Y(v)}`).filter(Boolean);
      c += `<polyline points='${pts.join(' ')}' fill='none' stroke='${col}' stroke-width='3' ${s.pointille ? "stroke-dasharray='7 5'" : ''}/>`;
      s.valeurs.forEach((v, i) => { if (v == null) return; c += `<circle cx='${X(i)}' cy='${Y(v)}' r='4' fill='${col}'/>`; if (etiquettes) c += `<text x='${X(i)}' y='${Y(v) - 9}' text-anchor='middle' font-size='11' font-weight='700' fill='${COUL.texte}' stroke='#fff' stroke-width='3' paint-order='stroke'>${esc(fmt(v))}</text>`; });
    }
  });
  if (series.length > 1 || series[0].nom) series.forEach((s, k) => { c += `<rect x='${ml + 10 + k * 190}' y='${mt + 2}' width='14' height='10' fill='${s.couleur || coul[k]}'/><text x='${ml + 30 + k * 190}' y='${mt + 11}' font-size='12' fill='${COUL.texte}'>${esc(s.nom || '')}</text>`; });
  if (yLabel) c += `<text x='14' y='${mt + H / 2}' transform='rotate(-90 14 ${mt + H / 2})' text-anchor='middle' font-size='12' fill='${COUL.gris}'>${esc(yLabel)}</text>`;
  if (xLabel) c += `<text x='${ml + W / 2}' y='${hauteur - 6}' text-anchor='middle' font-size='12' fill='${COUL.gris}'>${esc(xLabel)}</text>`;
  return ecrire(nom, cadre(largeur, hauteur, c, titre, source));
}

// SVG libre (schémas) : corps déjà écrit
function schema({ nom, titre, largeur = 640, hauteur = 360, corps, source = null }) {
  return ecrire(nom, cadre(largeur, hauteur, corps, titre, source));
}

function franceGeo(fichier) {
  return JSON.parse(fs.readFileSync(path.join(process.env.HG_GEO || path.join(__dirname, 'geo'), fichier), 'utf8'));
}

module.exports = { carte, frise, graphique, schema, franceGeo, COUL, esc, PAYS };
