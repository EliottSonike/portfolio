(function () {
  var $ = function (i) { return document.getElementById(i); }, P = window.PROJETS, doux = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(n, a, h) { var e = document.createElement(n); for (var k in a || {}) e.setAttribute(k, a[k]); if (h != null) e.innerHTML = h; return e; }
  if (!P) { $('projets').append(el('p', { class: 'erreur' }, 'La liste des projets ne se charge pas : il manque sans doute une virgule ou un guillemet dans projets/projets.js.')); P = []; }
  P.forEach(function (p) { p.photos = Object.keys(p.images || {}).map(function (f) { return { src: 'projets/' + p.dossier + '/' + f, alt: p.images[f] }; }); });
  function mur(p) { return p.mur ? p.mur.map(function (f) { return 'projets/' + p.dossier + '/' + f; }) : p.photos.slice(0, 1).map(function (x) { return x.src; }); }
  var N = P.length;

  /* ----- Accueil : un mur courbe fait de toutes les images des projets ----- */
  (function () {
    var l = [].concat.apply([], P.map(mur)), C = 12; if (!l.length) return;
    for (var r = 0; r < 3; r++) { var rang = el('div'); for (var c = 0; c < C; c++) { var i = el('img', { src: l[(c * 5 + r * 3) % l.length], alt: '' }); i.style.setProperty('--a', c * 360 / C + 'deg'); rang.append(i); } $('mur').append(rang); }
  })();

  /* ----- Le plateau tournant ----- */
  var anneau = $('anneau'), plateau = $('plateau'), pas = 360 / Math.max(N, 1), angle = 0, but = null, seul = doux, vu = false, face = -1, cartes = [], noms = [], amb = $('ambiance').children, tourAmb = 0;
  P.forEach(function (p, i) {
    var c = el('a', { class: 'carte', href: '#projet/' + p.dossier, tabindex: '-1', draggable: 'false' }), s = p.photos[0];
    c.append(s ? el('img', { src: s.src, alt: p.titre, draggable: 'false' }) : el('b', {}, p.titre), el('i'));
    if (s) c.append(el('img', { class: 'reflet', src: s.src, alt: '', draggable: 'false' }));
    c.addEventListener('click', function (e) { if (glisse > 6) return e.preventDefault(); if (i !== face) { e.preventDefault(); vers(i); } });
    anneau.append(c); cartes.push(c);
    var b = el('button', { type: 'button' }, p.titre), li = el('li'); b.addEventListener('click', function () { vers(i); }); li.append(b); $('liste').append(li); noms.push(b);
  });
  function mesurer() { var w = cartes[0] ? cartes[0].offsetWidth : 0, r = N < 3 ? w * .7 : Math.max(w * .72, w / 2 / Math.tan(Math.PI / N) * 1.12); anneau.style.setProperty('--r', r + 'px'); poser(); }
  function poser() {
    anneau.style.transform = 'translateZ(calc(var(--r) * -1)) rotateY(' + angle + 'deg)';
    cartes.forEach(function (c, i) { var k = Math.cos((angle + i * pas) * Math.PI / 180); c.style.transform = 'rotateY(' + i * pas + 'deg) translateZ(var(--r))'; c.style.setProperty('--ombre', (.86 - .86 * Math.pow((k + 1) / 2, 2.2)).toFixed(3)); });
    var f = N ? ((Math.round(-angle / pas) % N) + N) % N : -1; if (f !== face) montrer(f);
  }
  function montrer(f) {
    face = f; var p = P[f]; if (!p) return;
    noms.forEach(function (b, i) { b.setAttribute('aria-current', i === f); });
    $('resume').replaceChildren(el('p', { class: 'cadre' }, p.type), el('h3', {}, p.titre), el('p', {}, p.resume), el('a', { class: 'bouton', href: '#projet/' + p.dossier }, 'Voir le projet'));
    if (p.photos[0]) { tourAmb ^= 1; amb[tourAmb].style.backgroundImage = 'url(' + p.photos[0].src + ')'; amb[tourAmb].className = 'la'; amb[1 - tourAmb].className = ''; }
  }
  function vers(i) { seul = false; var a = -i * pas, d = ((a - angle) % 360 + 540) % 360 - 180; but = angle + d; if (!doux) { angle = but; but = null; poser(); } }
  function caler() { but = Math.round(angle / pas) * pas; }
  var dernier = 0;
  function boucle(t) {
    if (!vu) { dernier = 0; return; } var dt = Math.min(50, t - (dernier || t)); dernier = t;
    if (but !== null) { angle += (but - angle) * (1 - Math.exp(-dt / 130)); if (Math.abs(but - angle) < .02) { angle = but; but = null; } poser(); }
    else if (seul && !survol) { /* il ralentit devant chaque projet */ var e = Math.abs(((angle / pas % 1) + 1.5) % 1 - .5) * 2; angle -= dt * pas * (.00005 + .0005 * Math.pow(Math.min(1, e * 1.4), 1.5)); poser(); }
    requestAnimationFrame(boucle);
  }
  var survol = false, prise = null, glisse = 0;
  plateau.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && seul) { survol = true; caler(); } });
  plateau.addEventListener('pointerleave', function () { survol = false; });
  plateau.addEventListener('pointerdown', function (e) { if (e.button) return; prise = { x: e.clientX, a: angle, v: 0, px: e.clientX, t: e.timeStamp }; glisse = 0; });
  addEventListener('pointermove', function (e) { if (!prise) return; var d = e.clientX - prise.x; glisse = Math.max(glisse, Math.abs(d)); if (glisse < 7) return; seul = false; but = null; plateau.classList.add('tenu'); prise.v = (e.clientX - prise.px) / Math.max(1, e.timeStamp - prise.t); prise.px = e.clientX; prise.t = e.timeStamp; angle = prise.a + d / cartes[0].offsetWidth * pas; poser(); });
  function lacher() { if (!prise) return; var v = prise.v; prise = null; plateau.classList.remove('tenu'); if (glisse > 6) but = Math.round((angle + Math.max(-.9, Math.min(.9, v * .5)) * pas) / pas) * pas; }
  addEventListener('pointerup', lacher); addEventListener('pointercancel', lacher);
  $('avant').addEventListener('click', function () { vers((face - 1 + N) % N); }); $('apres').addEventListener('click', function () { vers((face + 1) % N); });
  $('projets').addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); vers((face + d + N) % N); } });
  new IntersectionObserver(function (l) { var a = l[0].isIntersecting; if (a && !vu) { vu = true; requestAnimationFrame(boucle); } vu = a; }).observe(plateau);
  new ResizeObserver(mesurer).observe(plateau); mesurer();

  /* ----- La page d'un projet, construite à partir de projets.js ----- */
  var pages = {}, prets = {};
  function script(f) { return prets[f] = prets[f] || new Promise(function (ok, non) { var s = el('script', { src: f }); s.onload = ok; s.onerror = non; document.body.append(s); }); }
  function fiche(p, i) {
    var a = el('article', { class: 'page' }), h = '<div class="titre"><p class="cadre">' + p.type + '</p><h1 tabindex="-1">' + p.titre + '</h1><p class="cadre">' + (p.cadre || '') + '</p></div>', s = p.photos;
    if (s.length) h += '<figure class="galerie"><img src="' + s[0].src + '" alt=""><figcaption>' + s[0].alt + '</figcaption>' + (s.length > 1 ? '<div class="vignettes" role="group" aria-label="Images">' + s.map(function (x, k) { return '<button type="button" aria-pressed="' + !k + '"><img src="' + x.src + '" alt="' + x.alt + '"></button>'; }).join('') + '</div>' : '') + '</figure>';
    h += '<div class="deux"><div><p class="gros">' + p.texte + '</p>' + (p.liens ? '<p class="liens">' + Object.keys(p.liens).map(function (n, k) { return '<a' + (k ? '' : ' class="bouton"') + ' href="' + p.liens[n] + '">' + n + '</a>'; }).join(' ') + '</p>' : '') + '</div><div><h3>Ce que j’ai fait</h3><ul>' + (p.fait || []).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><h3>Outils</h3><p>' + p.outils + '</p>' + (p.plus || '') + '</div></div>';
    (p.interactif || []).forEach(function (n) { var d = DEMOS[n]; if (d) h += '<section class="interactif"><h2>' + d.titre + '</h2><p>' + d.texte + '</p>' + d.html + '</section>'; });
    if (p.credits) h += '<details class="credits"><summary>Crédits</summary>' + p.credits + '</details>';
    var v = P[(i - 1 + N) % N], w = P[(i + 1) % N];
    h += '<nav class="suite" aria-label="Autres projets"><a href="#projet/' + v.dossier + '"><span>Précédent</span>' + v.titre + '</a><a href="#projets">Tous les projets</a><a href="#projet/' + w.dossier + '"><span>Suivant</span>' + w.titre + '</a></nav>';
    a.innerHTML = h;
    var g = a.querySelector('.galerie'), b = g ? [].slice.call(g.querySelectorAll('button')) : [];
    b.forEach(function (x, k) { x.addEventListener('click', function () { b.forEach(function (y) { y.setAttribute('aria-pressed', y === x); }); var c = function () { g.firstElementChild.src = s[k].src; g.querySelector('figcaption').textContent = s[k].alt; }; doux && document.startViewTransition ? document.startViewTransition(c) : c(); }); });
    return a;
  }

  /* ----- Adresses : #projets fait défiler, #projet/guard ouvre la fiche ----- */
  var tout = $('tout'), boite = $('fiche'), ouvert = null, retourY = 0;
  function aller(premier) {
    var m = /^#projet\/(.+)/.exec(location.hash), i = m ? P.findIndex(function (p) { return p.dossier === decodeURIComponent(m[1]); }) : -1, avant = ouvert;
    if (i < 0 && !avant) return;
    function changer() {
      if (i >= 0) {
        if (!avant) retourY = scrollY; ouvert = P[i].dossier; tout.hidden = true; boite.hidden = false;
        var neuf = !pages[ouvert]; if (neuf) pages[ouvert] = fiche(P[i], i); boite.replaceChildren(pages[ouvert]); scrollTo({ top: 0, behavior: 'instant' });
        if (neuf) (P[i].interactif || []).forEach(function (n) { var d = DEMOS[n]; if (d) Promise.all(d.fichiers.map(script)).then(d.lancer); });
        seul = false; but = null; angle = -i * pas; document.title = P[i].titre + ', Eliott Melon'; boite.querySelector('h1').focus({ preventScroll: true });
      } else {
        ouvert = null; boite.hidden = true; tout.hidden = false; document.title = 'Eliott Melon, programmation jeu vidéo et image 3D'; mesurer();
        var c = location.hash.length > 1 && $(location.hash.slice(1)); c ? c.scrollIntoView({ behavior: 'instant' }) : scrollTo({ top: retourY, behavior: 'instant' });
      }
      onglet();
    }
    var k = i >= 0 ? i : P.findIndex(function (p) { return p.dossier === avant; }), im = cartes[k] && cartes[k].firstElementChild;
    if (premier || !doux || !document.startViewTransition || avant && i >= 0) return changer();
    if (i >= 0) im.style.viewTransitionName = 'image'; /* l'image du plateau devient celle de la fiche, et inversement */
    var nom = function (e, v) { if (e) e.style.viewTransitionName = v; }, q = function () { return boite.querySelector('.galerie > img'); };
    if (i < 0) nom(q(), 'image');
    document.startViewTransition(function () { nom(im, ''); nom(q(), ''); changer(); nom(i >= 0 ? q() : im, 'image'); }).finished.finally(function () { nom(q(), ''); nom(im, ''); });
  }
  addEventListener('hashchange', function () { aller(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && ouvert) location.hash = 'projets'; });

  /* ----- Onglet courant, avec son trait qui glisse ----- */
  var liens = [].slice.call(document.querySelectorAll('#onglets a')), trait = el('i', { 'aria-hidden': 'true' }); $('onglets').append(trait);
  function onglet() {
    var n = null; if (ouvert) n = 'projets'; else { ['apropos', 'parcours', 'stage', 'projets', 'contact'].forEach(function (s) { if ($(s).getBoundingClientRect().top < innerHeight * .45) n = s; }); if (innerHeight + scrollY > document.documentElement.scrollHeight - 4) n = 'contact'; }
    liens.forEach(function (a) { var o = a.hash === '#' + n; if (o) { a.setAttribute('aria-current', 'true'); trait.style.width = a.offsetWidth + 'px'; trait.style.transform = 'translateX(' + a.offsetLeft + 'px)'; } else a.removeAttribute('aria-current'); }); trait.style.opacity = n ? 1 : 0;
  }
  addEventListener('scroll', onglet, { passive: true }); addEventListener('resize', onglet); if (document.fonts) document.fonts.ready.then(onglet); aller(true); onglet();

  /* ----- Le formulaire de contact ----- */
  var CONTACT = 'eliottmelon.dev@gmail.com';
  $('envoyer').addEventListener('click', function () {
    var f = $('message'), v = function (n) { return f.elements[n].value.trim(); }, e = $('etat'); if (!f.reportValidity()) return;
    if (!CONTACT) { e.textContent = 'Le formulaire n’est pas encore relié à une adresse : le message n’est pas parti.'; return; }
    location.href = 'mailto:' + CONTACT + '?subject=' + encodeURIComponent('Portfolio : message de ' + v('nom')) + '&body=' + encodeURIComponent(v('texte') + '\n\n' + v('nom') + '\n' + v('mail')); e.textContent = 'Ton logiciel de mail s’ouvre avec le message prêt à envoyer.';
  });
  $('message').addEventListener('submit', function (e) { e.preventDefault(); $('envoyer').click(); });
})();
