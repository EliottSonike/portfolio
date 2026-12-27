/* Les parties interactives. Chacune a un titre, son HTML et une fonction lancer(), appelée à la première ouverture de la page du projet. */
window.DEMOS = {};
var calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
window.couleur = function (nom) { return getComputedStyle(document.documentElement).getPropertyValue('--' + nom).trim(); };

DEMOS.lumiere = { titre: "Éteindre la lumière", texte: "Quand on éteint, la figurine fluo devient la lumière de la scène.", fichiers: [], html: "<div class=\"media fondu\" id=\"lampe\"><img src=\"projets/rendu/allume.jpg\" width=\"1600\" height=\"900\" alt=\"Figurine verte qui lit devant une bibliothèque, entre une boule miroir et une boule de verre, lumière allumée\"><img class=\"dessus\" src=\"projets/rendu/eteint.jpg\" width=\"1600\" height=\"900\" alt=\"\">\n      <button class=\"interrupteur\" type=\"button\" id=\"interrupteur\" aria-pressed=\"false\"><span class=\"bascule\" aria-hidden=\"true\"><span></span></span><span id=\"interrupteur-texte\">Éteindre la lumière</span></button></div>" };
DEMOS.evolution = { titre: "Du premier reflet à la dernière version", texte: "La même scène, avec la même caméra, à treize étapes du projet.", fichiers: [], html: "<div class=\"media fondu\" id=\"evolution\"><img width=\"1280\" height=\"720\" alt=\"\"><img class=\"dessus\" width=\"1280\" height=\"720\" alt=\"\"></div>\n      <div class=\"reglage\"><button type=\"button\" id=\"lire\">Lecture</button><input type=\"range\" id=\"etape\" min=\"0\" max=\"12\" step=\"0.01\" value=\"0\" aria-label=\"Avancement du moteur\"><output id=\"etape-texte\" for=\"etape\"></output></div>" };
DEMOS.lapin = { titre: "Fais tourner le lapin", texte: "Ce modèle est celui que mon programme a produit.", fichiers: ["projets/maillage/modeles.js"], html: "<div class=\"media demo\"><canvas id=\"lapin\" width=\"900\" height=\"760\" role=\"img\" aria-label=\"Lapin en 3D, à faire tourner à la souris ou au doigt\"></canvas>\n      <div class=\"reglage\"><label for=\"resolution\">Finesse</label><input type=\"range\" id=\"resolution\" min=\"0\" max=\"4\" value=\"1\" step=\"1\"><output id=\"resolution-texte\" for=\"resolution\"></output></div></div>" };
DEMOS.gestes = { titre: "Essaie", texte: "Dessine une forme : l’algorithme, réécrit en JavaScript pour cette page, essaie de la reconnaître.", fichiers: ["projets/gestes/modele.js"], html: "<div class=\"media demo\"><canvas id=\"ardoise\" width=\"900\" height=\"480\" role=\"img\" aria-label=\"Zone de dessin\"></canvas>\n      <p class=\"reponse\" id=\"reponse\" aria-live=\"polite\">Dessine une de ces formes, d’un seul trait, en partant du point.</p><div class=\"modeles\" id=\"modeles\" aria-hidden=\"true\"></div></div>" };
DEMOS.foule = { titre: "Une partie en direct", texte: "Les mêmes règles que ma version C++, réécrites pour cette page.", fichiers: [], html: "<div class=\"media demo\"><canvas id=\"foule\" width=\"900\" height=\"560\" role=\"img\" aria-label=\"Simulation de cent agents rouges et bleus\"></canvas>\n      <div class=\"reglage foule\"><select id=\"regle\" aria-label=\"Règle suivie par les agents\"><option value=\"majorite\">Majorité de tout ce que j’ai vu</option><option value=\"recente\">Majorité des 5 dernières rencontres</option><option value=\"patient\">Changer après 2 échecs de suite</option></select><button type=\"button\" id=\"relancer\">Relancer</button><output id=\"foule-texte\"></output></div></div>" };

/* Le jeu du tee-shirt : les chiffres de mon programme C++ (modes etape2 et tetus) */
(function () {
  function barres(titre, note, max, l) {
    return '<figure class="barres"><h3>' + titre + '</h3><p>' + note + '</p><dl>' + l.map(function (x) { return '<div><dt>' + x[0] + (x[3] ? ' <span>' + x[3] + '</span>' : '') + '</dt><dd><i style="width:' + x[1] / max * 100 + '%"></i><b>' + x[2] + '</b></dd></div>'; }).join('') + '</dl></figure>';
  }
  DEMOS.resultats = { titre: 'Les résultats', texte: 'Mille parties par règle, avec les mêmes départs pour toutes.', fichiers: [], lancer: function () {}, html: '<div class="resultats">' +
    barres('Combien de tours pour se mettre d’accord ?', 'En moyenne. Moins il y en a, mieux c’est.', 26, [['Majorité', 25.646, '25,6 tours', 'de 9 à 101 selon les parties'], ['Majorité récente', 17.672, '17,7 tours', 'de 9 à 41'], ['Patience', 15.024, '15 tours', 'de 7 à 40']]) +
    barres('Et avec cinq têtus en rouge ?', 'Parties où tout le monde finit d’accord en moins de 1 000 tours. C’est alors toujours le rouge qui gagne.', 100, [['Majorité', 89, '89 %', ''], ['Majorité récente', 93.3, '93,3 %', ''], ['Patience', 83.4, '83,4 %', '']]) + '</div><p class="bilan">La patience est la règle la plus rapide, mais c’est aussi celle que les têtus bloquent le plus souvent.</p>' };
})();

/* Lancer de rayons : la lumière s'éteint en fondu */
DEMOS.lumiere.lancer = function () {
  var f = document.getElementById('lampe').closest('.page'), b = document.getElementById('interrupteur'), t = document.getElementById('interrupteur-texte'), i = document.querySelector('#lampe img');
  b.addEventListener('click', function () {
    var nuit = !f.classList.contains('nuit'); f.classList.toggle('nuit', nuit); b.setAttribute('aria-pressed', nuit); t.textContent = nuit ? 'Rallumer la lumière' : 'Éteindre la lumière';
    i.alt = 'Figurine verte devant deux grandes boules, lumière ' + (nuit ? 'éteinte' : 'allumée');
  });
};

/* L'évolution du moteur : treize rendus avec la même caméra, fondus l'un dans l'autre */
DEMOS.evolution.lancer = function () {
  var T = ['Les reflets, sans éclairage', 'L’éclairage de Phong donne du volume', 'Les ombres posent les boules sur le sol', 'Des murs autour de la scène', 'La boule rouge devient du verre',
    'La figurine arrive : un maillage de 6 000 triangles', 'Un ciel étoilé entoure la scène', 'La figurine devient fluo, sous la lune', 'Une lampe torche', 'Une lampe étendue, pour des ombres douces',
    'La lueur de la figurine éclaire le sol', 'Un décor de bibliothèque et un halo autour du fluo', 'La profondeur de champ rend le fond flou'];
  var r = document.getElementById('etape'), t = document.getElementById('etape-texte'), i = document.querySelectorAll('#evolution img'), b = document.getElementById('lire'), film = 0, charge = false;
  function src(n) { return 'projets/rendu/' + (n < 9 ? '0' : '') + (n + 1) + '.jpg'; }
  function pose(m, s) { if (m.getAttribute('src') !== s) m.src = s; }
  function maj() { var v = +r.value, n = Math.min(11, Math.floor(v)); pose(i[0], src(n)); pose(i[1], src(n + 1)); i[1].style.opacity = v - n; var k = Math.round(v); t.textContent = T[k] + '.'; i[0].alt = T[k]; r.setAttribute('aria-valuetext', k + 1 + ' sur 13. ' + T[k]); }
  function stop() { cancelAnimationFrame(film); film = 0; b.textContent = 'Lecture'; }
  b.addEventListener('click', function () {
    if (film) return stop(); if (+r.value >= 12) r.value = 0; b.textContent = 'Pause'; var v = +r.value, t0 = performance.now();
    (function pas(h) {
      var x = v + Math.max(0, h - t0) / 1500, n = Math.floor(x), q = x - n; /* on s'arrête un peu sur chaque rendu */
      q = Math.max(0, Math.min(1, (q - .45) / .55)); q = q * q * (3 - 2 * q); r.value = Math.min(12, calme ? n : n + q); maj(); if (x >= 12) return stop(); film = requestAnimationFrame(pas);
    })(t0);
  });
  r.addEventListener('input', function () { if (film) stop(); maj(); });
  new IntersectionObserver(function (l) { if (l[0].isIntersecting && !charge) { charge = true; maj(); for (var k = 0; k < 13; k++) (new Image()).src = src(k); } }, { rootMargin: '300px' }).observe(r);
  t.textContent = T[0] + '.';
};

/* Petit moteur 3D : projection, tri des faces par profondeur, ombrage plat */
DEMOS.lapin.lancer = function () {
  var c = document.getElementById('lapin'), g = c.getContext('2d'), r = document.getElementById('resolution'), t = document.getElementById('resolution-texte');
  var ay = -.5, ax = .18, prevu = false, visible = false;
  function rvb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function dessiner() {
    prevu = false; if (!visible) return;
    var m = LAPIN[+r.value], n = m.v.length / 3, P = new Float32Array(n * 3), W = c.width, H = c.height, e = H * .435 / 1000;
    var cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax), i;
    for (i = 0; i < n; i++) {
      var x = m.v[3 * i], y = m.v[3 * i + 1], z = m.v[3 * i + 2], X = x * cy + z * sy, Z = z * cy - x * sy;
      P[3 * i] = X; P[3 * i + 1] = y * cx - Z * sx; P[3 * i + 2] = y * sx + Z * cx;
    }
    var F = [];
    for (i = 0; i < m.t.length; i += 3) {
      var a = 3 * m.t[i], b = 3 * m.t[i + 1], d = 3 * m.t[i + 2];
      var ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[d] - P[a], vy = P[d + 1] - P[a + 1], vz = P[d + 2] - P[a + 2];
      var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz) || 1;
      if (nz <= 0) continue;
      F.push([P[a + 2] + P[b + 2] + P[d + 2], a, b, d, Math.max(0, (nx * -.45 + ny * .65 + nz * .61) / l)]);
    }
    F.sort(function (p, q) { return p[0] - q[0]; });
    g.clearRect(0, 0, W, H);
    var nuit = document.documentElement.dataset.lumiere === 'nuit', s = nuit ? [22, 60, 40] : [58, 70, 140], h = nuit ? [176, 245, 120] : [250, 251, 255], trait = nuit ? 'rgba(6,11,56,.55)' : 'rgba(12,20,69,.45)';
    g.lineWidth = +r.value < 2 ? 1.4 : .7; g.lineJoin = 'round';
    F.forEach(function (f) {
      var k = .12 + .88 * f[4], col = 'rgb(' + s.map(function (v, j) { return Math.round(v + (h[j] - v) * k); }) + ')';
      g.beginPath();
      for (var j = 1; j < 4; j++) g[j === 1 ? 'moveTo' : 'lineTo'](W / 2 + P[f[j]] * e, H / 2 - P[f[j] + 1] * e);
      g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = trait; g.stroke();
    });
  }
  function demander() { if (!prevu) { prevu = true; requestAnimationFrame(dessiner); } }
  function maj() {
    var m = LAPIN[+r.value], f = m.t.length / 3, o = LAPIN[4].t.length / 3, nb = f.toLocaleString('fr-FR');
    t.textContent = +r.value === 4 ? 'Modèle d’origine : ' + nb + ' triangles.' : m.nom.replace('R = ', 'Grille de ') + ' cases de côté : ' + nb + ' triangles, soit ' + Math.round(100 - 100 * f / o) + ' % de moins.';
    r.setAttribute('aria-valuetext', t.textContent); demander();
  }
  /* Il tourne doucement tant qu'on n'y a pas touché */
  var seul = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  setInterval(function () { if (seul && visible) { ay += .012; demander(); } }, 40);
  var q = null;
  c.addEventListener('pointerdown', function (e) { seul = false; q = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', function (e) { if (!q) return; ay += (e.clientX - q[0]) * .01; ax = Math.max(-1.2, Math.min(1.2, ax + (e.clientY - q[1]) * .01)); q = [e.clientX, e.clientY]; demander(); });
  ['pointerup', 'pointercancel'].forEach(function (n) { c.addEventListener(n, function () { q = null; }); });
  r.addEventListener('input', maj); window.addEventListener('lumiere', demander);
  new IntersectionObserver(function (l) { visible = l[0].isIntersecting; if (visible) demander(); }).observe(c);
  maj();
};

/* Algorithme de Rubine : 13 caractéristiques et un classifieur linéaire.
   Portage JavaScript de mon projet Java, utilisé aussi pour l'entraînement. */
(function (racine) {
  function echantillonner(pts, d) {
    var r = [pts[0]], q = pts[0];
    for (var i = 1; i < pts.length; i++) {
      if (Math.hypot(pts[i][0] - q[0], pts[i][1] - q[1]) >= d) { r.push(pts[i]); q = pts[i]; }
    }
    return r;
  }
  function caracteristiques(p) {
    var f = new Array(13).fill(0), n = p.length, a = p[0], c = p[2], z = p[n - 1];
    var cs = function (x, y) { var h = Math.hypot(x, y); return h ? [x / h, y / h] : [0, 0]; };
    var u = cs(c[0] - a[0], c[1] - a[1]); f[0] = u[0]; f[1] = u[1];
    var xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return q[1]; });
    var w = Math.max.apply(0, xs) - Math.min.apply(0, xs), h = Math.max.apply(0, ys) - Math.min.apply(0, ys);
    f[2] = Math.hypot(w, h); f[3] = w ? Math.atan(h / w) : Math.PI / 2;
    f[4] = Math.hypot(z[0] - a[0], z[1] - a[1]); u = cs(z[0] - a[0], z[1] - a[1]); f[5] = u[0]; f[6] = u[1];
    var prec = null;
    for (var i = 1; i < n; i++) {
      var s = [p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]], l = Math.hypot(s[0], s[1]), dt = p[i][2] - p[i - 1][2];
      f[7] += l;
      if (dt > 0 && l / dt > f[12]) f[12] = l / dt;
      if (prec) {
        var t = Math.atan2(prec[0] * s[1] - s[0] * prec[1], prec[0] * s[0] + prec[1] * s[1]);
        f[8] += t; f[9] += Math.abs(t); f[10] += t * t;
      }
      prec = s;
    }
    f[11] = z[2] - a[2];
    return f;
  }
  function reconnaitre(f, modele) {
    var m = -Infinity, k = -1;
    modele.poids.forEach(function (w, i) {
      var s = modele.biais[i]; for (var j = 0; j < 13; j++) s += w[j] * f[j];
      if (s > m) { m = s; k = i; }
    });
    return k;
  }
  racine.Rubine = { echantillonner: echantillonner, caracteristiques: caracteristiques, reconnaitre: reconnaitre };
})(typeof window === 'undefined' ? module.exports : window);

/* L'ardoise : on dessine, l'algorithme de Rubine répond */
DEMOS.gestes.lancer = function () {
  var c = document.getElementById('ardoise'), g = c.getContext('2d'), rep = document.getElementById('reponse'), M = MODELE_GESTES, pts = null, boite = document.getElementById('modeles');
  boite.innerHTML = M.modeles.map(function (m) { return '<svg viewBox="-8 -8 116 116"><polyline points="' + m.map(function (p) { return p.join(','); }).join(' ') + '"/><circle cx="' + m[0][0] + '" cy="' + m[0][1] + '" r="10"/></svg>'; }).join('');
  function pos(e) { var b = c.getBoundingClientRect(); return [(e.clientX - b.left) * c.width / b.width, (e.clientY - b.top) * c.height / b.height, e.timeStamp]; }
  function tracer() {
    g.clearRect(0, 0, c.width, c.height); if (!pts) return;
    g.strokeStyle = getComputedStyle(c).getPropertyValue('--accent'); g.lineWidth = 9; g.lineCap = g.lineJoin = 'round'; g.beginPath();
    pts.forEach(function (p, i) { g[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); g.stroke();
  }
  /* En arrivant sur le tableau, une étoile se dessine toute seule pour montrer le geste */
  function exemple() {
    var k = M.noms.findIndex(function (n) { return /étoile/.test(n); }), m = M.modeles[k < 0 ? 0 : k], t0 = performance.now(), n = 90, l = [], i;
    for (i = 0; i <= n; i++) { var u = i / n * (m.length - 1), a = Math.min(m.length - 2, Math.floor(u)), f = u - a; l.push([285 + 3.3 * (m[a][0] + (m[a + 1][0] - m[a][0]) * f), 115 + 3.3 * (m[a][1] + (m[a + 1][1] - m[a][1]) * f)]); }
    (function pas(t) {
      if (actif || pts && pts !== montre) return; var p = Math.min(1, Math.max(0, t - t0) / 1300); pts = montre = l.slice(0, 1 + Math.round(p * n)); g.globalAlpha = .5; tracer(); g.globalAlpha = 1;
      if (p < 1) requestAnimationFrame(pas);
    })(t0);
  }
  var montre = null;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) new IntersectionObserver(function (l, o) { if (l[0].isIntersecting) { o.disconnect(); if (!pts) exemple(); } }, { threshold: .7 }).observe(c);
  function choisir(k) { [].forEach.call(boite.children, function (s, i) { s.classList.toggle('trouve', i === k); }); }
  var actif = false;
  c.addEventListener('pointerdown', function (e) { actif = true; pts = [pos(e)]; c.setPointerCapture(e.pointerId); choisir(-1); tracer(); });
  c.addEventListener('pointermove', function (e) { if (!actif) return; (e.getCoalescedEvents ? e.getCoalescedEvents() : []).concat(e).forEach(function (x) { pts.push(pos(x)); }); tracer(); });
  function fin() {
    if (!actif) return; actif = false;
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var d = Math.hypot(Math.max.apply(0, xs) - Math.min.apply(0, xs), Math.max.apply(0, ys) - Math.min.apply(0, ys));
    var e = M.diagonale / d, p = d > 40 ? Rubine.echantillonner(pts.map(function (q) { return [Math.round(q[0] * e), Math.round(q[1] * e), q[2]]; }), 3) : [];
    if (p.length < 6) { rep.textContent = 'Trop court. Dessine une forme plus grande, sans lever le doigt.'; return; }
    var k = Rubine.reconnaitre(Rubine.caracteristiques(p), M);
    rep.textContent = 'Je reconnais ' + M.noms[k] + '.'; choisir(k);
  }
  c.addEventListener('pointerup', fin); c.addEventListener('pointercancel', fin); window.addEventListener('lumiere', tracer);
};

/* Le jeu du tee-shirt : mêmes règles que ma version C++ */
DEMOS.foule.lancer = function () {
  var c = document.getElementById('foule'), g = c.getContext('2d'), sel = document.getElementById('regle'), t = document.getElementById('foule-texte');
  var N = 100, A, tour, paires, minuteur = null, calme = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pos = []; for (var i = 0; i < N; i++) { var a = i * 2.39996, r = Math.sqrt(i + .6) * 25; pos.push([450 + Math.cos(a) * r * 1.62, 280 + Math.sin(a) * r]); }
  var REGLES = {
    majorite: function (x) { return maj(x, x.vus); },
    recente: function (x) { return maj(x, x.vus.slice(-5)); },
    patient: function (x) { var n = x.vus.length; return n > 1 && !x.ok[n - 1] && !x.ok[n - 2] ? 1 - x.c : x.c; }
  };
  function maj(x, l) { var s = 0; l.forEach(function (v) { s += v ? 1 : -1; }); return s > 0 ? 1 : s < 0 ? 0 : x.c; }
  function compte() { return A.reduce(function (s, x) { return s + x.c; }, 0); }
  function dessiner() {
    g.clearRect(0, 0, 900, 560); g.strokeStyle = couleur('trait'); g.lineWidth = 2;
    paires.forEach(function (p) { g.beginPath(); g.moveTo(pos[p[0]][0], pos[p[0]][1]); g.lineTo(pos[p[1]][0], pos[p[1]][1]); g.stroke(); });
    var R = couleur('rouge'), B = couleur('bleu');
    A.forEach(function (x, i) { g.fillStyle = x.c ? R : B; g.beginPath(); g.arc(pos[i][0], pos[i][1], 16, 0, 7); g.fill(); });
  }
  function jouer() {
    var o = A.map(function (_, i) { return i; }), i, j, k;
    for (i = N - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); k = o[i]; o[i] = o[j]; o[j] = k; }
    paires = [];
    for (i = 0; i < N; i += 2) { var x = A[o[i]], y = A[o[i + 1]], m = x.c === y.c; paires.push([o[i], o[i + 1]]); x.vus.push(y.c); y.vus.push(x.c); x.ok.push(m); y.ok.push(m); }
    A.map(REGLES[sel.value]).forEach(function (v, i) { A[i].c = v; });
    tour++;
  }
  function etape() {
    jouer(); var n = compte(), fini = n === 0 || n === N;
    if (fini) paires = [];
    t.textContent = fini ? 'Tout le monde est en ' + (n ? 'rouge' : 'bleu') + ' après ' + tour + ' tours.' : 'Tour ' + tour + ' : ' + n + ' rouges, ' + (N - n) + ' bleus.';
    if (fini || tour >= 400) { clearInterval(minuteur); minuteur = null; }
    return fini || tour >= 400;
  }
  function lancer() {
    clearInterval(minuteur); tour = 0; paires = [];
    A = pos.map(function () { return { c: Math.random() < .5 ? 1 : 0, vus: [], ok: [] }; });
    if (calme) { while (!etape()); dessiner(); return; }
    dessiner(); t.textContent = 'Départ : ' + compte() + ' rouges, ' + (N - compte()) + ' bleus.';
    minuteur = setInterval(function () { etape(); dessiner(); }, 260);
  }
  sel.addEventListener('change', lancer); document.getElementById('relancer').addEventListener('click', lancer);
  window.addEventListener('lumiere', function () { dessiner(); });
  A = pos.map(function (_, i) { return { c: i % 2, vus: [], ok: [] }; }); paires = []; tour = 0; dessiner(); t.textContent = 'La partie démarre quand tu arrives ici.';
  new IntersectionObserver(function (l, o) { if (l[0].isIntersecting) { o.disconnect(); lancer(); } }, { threshold: .5 }).observe(c);
};
