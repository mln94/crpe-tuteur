/* Bandeau du challenge « La copie de la rentrée » (janvier 2027), inclus par <script src="/bandeau-challenge.js"></script>.
   Il s'insère en haut de page, avant le menu. Affiché uniquement sur la page d'accueil, jusqu'à la clôture des inscriptions
   (6 janvier 2027, 0 h 01, heure de Paris), puis plus rien.
   Fermé une fois = fermé sur tout le site (localStorage). Supprimable sans risque après le challenge :
   retirer ce fichier et la ligne <script src="/bandeau-challenge.js"> des pages. */
(function () {
  var KEY = "pc_challenge_rentree_2027_closed";
  try { if (localStorage.getItem(KEY) === "1") return; } catch (e) {}
  if (new Date() > new Date("2027-01-06T00:01:00+01:00")) return;
  if (!/^\/(index\.html)?$/.test(location.pathname) || document.getElementById("pc-challenge-bar")) return;
  var css = '#pc-challenge-bar{position:relative;background:#18264F;color:#FFFFFF;font-size:15px;line-height:1.4;z-index:101;font-family:Inter,system-ui,sans-serif}'
    + '#pc-challenge-bar .pc-cb-link{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 14px;padding:10px 48px;color:inherit;text-decoration:none;text-align:center}'
    + '#pc-challenge-bar .pc-cb-tag{background:#CF2E25;color:#FFFFFF;font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;padding:3px 9px;border-radius:99px}'
    + '#pc-challenge-bar .pc-cb-cta{display:inline-block;background:#FFFFFF;color:#CF2E25;font-weight:800;padding:7px 16px;border-radius:99px;white-space:nowrap;box-shadow:0 2px 0 rgba(0,0,0,.25);transition:background .15s,transform .15s}'
    + '#pc-challenge-bar .pc-cb-link:hover .pc-cb-cta{background:#FFD7D4;transform:translateY(-1px)}'
    + '#pc-challenge-bar .pc-cb-close{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:transparent;border:0;color:#FFFFFF;font-size:22px;line-height:1;width:36px;height:36px;cursor:pointer;opacity:.8}'
    + '#pc-challenge-bar .pc-cb-close:hover{opacity:1}'
    + '#pc-challenge-bar :focus-visible{outline:2px solid #FFFFFF;outline-offset:2px}'
    + '@media (max-width:600px){#pc-challenge-bar{font-size:14px}#pc-challenge-bar .pc-cb-link{padding:10px 44px 10px 14px}}';
  var html = '<style>' + css + '</style>'
    + '<div id="pc-challenge-bar" role="region" aria-label="Challenge PassCRPE">'
    + '<a class="pc-cb-link" href="/challenge-rentree#inscription">'
    + '<span class="pc-cb-tag">Gratuit</span>'
    + '<span class="pc-cb-text"><b>Nouveau challenge CRPE : La copie de la rentrée</b> · 6 sujets blancs corrigés par l\'IA, du 6 au 19 janvier</span>'
    + '<span class="pc-cb-cta">Je m\'inscris →</span></a>'
    + '<button class="pc-cb-close" type="button" aria-label="Fermer le bandeau">×</button></div>';
  document.body.insertAdjacentHTML("afterbegin", html);
  var bar = document.getElementById("pc-challenge-bar");
  bar.querySelector(".pc-cb-link").addEventListener("click", function () {
    if (window.dataLayer) dataLayer.push({ event: "clic_bandeau_challenge_rentree_2027", page: location.pathname });
  });
  bar.querySelector(".pc-cb-close").addEventListener("click", function () {
    bar.remove();
    try { localStorage.setItem(KEY, "1"); } catch (e) {}
  });
})();
