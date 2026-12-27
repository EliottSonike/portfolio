/* ===== LES PROJETS =====

   Pour ajouter un projet :
   1. créer un dossier ici, dans projets/, et y mettre ses images ;
   2. copier le bloc ci-dessous dans la liste, à l'endroit voulu, et le remplir.
   L'accueil, le plateau tournant et la page du projet se mettent à jour tout seuls.

  {
    dossier: 'mon-projet',              // nom du dossier, sans espace ni accent
    titre:   'Mon projet',
    type:    'Jeu',                     // Jeu, Image 3D, IA…
    resume:  'Une phrase courte.',
    cadre:   'Projet personnel, seul, 2027',
    texte:   'Deux ou trois phrases.',
    images:  { 'image1.jpg': 'Ce qu’on voit', 'image2.jpg': 'Ce qu’on voit' },   // la première sert de vignette
    fait:    ['Ce que j’ai fait', 'Autre chose'],
    outils:  'Godot 4, GDScript',
    liens:   { 'Code': 'https://github.com/…' }
  },

   Facultatif : mur (les images qui défilent sur l'accueil, sinon la première), credits (en bas de la page du projet),
   plus (un paragraphe en HTML), interactif (démos de js/demos.js).
   Utiliser l'apostrophe ’ dans les textes : l'apostrophe droite ' ferme la phrase. */

window.PROJETS = [
  {
    dossier: 'guard',
    titre:   'The Guard : Surveillance',
    type:    'Jeu',
    resume:  'Surveiller trois détenus, la nuit, depuis un poste de garde.',
    cadre:   'ImaJam 2026, 3 personnes, 2 jours',
    texte:   'Jeu d’horreur à la première personne. Tu es gardien de nuit dans un pénitencier et tu surveilles trois détenus sur tes écrans, jusqu’à ce qu’il faille descendre.',
    images:  {
      'menu.jpg':        'Le menu du jeu, un mur d’écrans de surveillance'
    },
    fait: [
      'Caméras de la prison affichées en direct sur les écrans du bureau',
      'Déroulé de la nuit : trois détenus dans un ordre aléatoire, quatre fins',
      'Menu, inventaire, pause et rapport de fin de nuit',
      'Textes, voix du téléphone et des détenus'
    ],
    outils: 'Godot 4, GDScript, Git',
    plus:   '<h3>L’équipe et la game jam</h3><p>Wallis a codé le joueur et les interactions, Axel (froshe) a modélisé la prison et les détenus, et fait les sons et la voix du garde. L’ImaJam est la game jam des étudiants du master IMAGINE, sur le thème « surveillance ». Le jeu a fini 1<sup>er</sup> sur 6 en expérience globale, en histoire et en respect du thème, avec 3 votes. <a href="https://itch.io/jam/imajam-2026">Page de la jam</a></p>',
    liens:  { 'Jouer dans le navigateur': 'jeux/the-guard/', 'itch.io': 'https://froshe.itch.io/the-gard-surveillance', 'Code': 'https://github.com/EliottSonike/Imajam' },
    credits: '<p>Modèles 3D de Sketchfab, sous licence <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> sauf mention contraire. Textures réduites, certains modèles découpés.</p><ul><li>Hospital Bed, par loxfear</li><li>Prison Table, par chuZz</li><li>Locker, par neverfollow81</li><li>tabur, par kesha62</li><li>Chaise de bureau, par GwendolineR</li><li>Carton Box_05_Closed, par Pixeled Bun</li><li>Toilette, par GNI-APALH</li><li>Lavabo, par Antonio Rossini (Rox3d)</li><li>Industrial Switches Apollo Command Module, par ntilted</li><li>Simple Generator (Fixed), par Blender3D</li><li>Etagère, par oooFFFFEDDMODELS</li><li>Evega Tazer, par lumoize</li><li>Electromenager fifty’s, par Configcars / maxipub</li><li>Old table, par EricKos</li><li>Jerrycan, par DJMaesen</li><li>Kitchen Cabinets, par jimbogies</li><li>jailShower_head, par dronelord</li><li>Rusty medical cart, par CarlosTorresVFX</li><li>Laundry Bin, par cnseto</li><li>Office Desk, par Mehdi Shahsavan</li><li>Pills, par Dawndragon</li><li>Steel table, par yoyo83710</li><li>caution wet floor / cleaning sign v2, par Sousinho</li><li>Cleaning Cart, par Kerridge1 (CC-BY-NC 4.0)</li><li>Security camera, par Veebroush (licence Sketchfab Standard)</li><li>Pistol, par Quaternius (Poly Pizza) (CC0)</li></ul><p>Sons de respiration et de pas : freesound_community, sur Pixabay. Polices sous licence SIL Open Font. Godot Engine 4.7, licence MIT.</p>'
  },
  {
    dossier: 'mv',
    titre:   'MV',
    type:    'Jeu',
    resume:  'Metroidvania en 2D où l’on joue un magicien.',
    cadre:   'Projet personnel, seul, en cours depuis novembre 2026',
    texte:   'On joue un magicien, dans un donjon qui relie quatre autres zones : l’eau, la forêt, les tours et les enfers.',
    images:  { 'foret.jpg': 'Le magicien dans la forêt, la nuit', 'donjon.jpg': 'Le magicien dans le donjon violet' },
    fait: [
      '48 salles dessinées, réparties en cinq zones',
      'Personnage géré par une machine à états : course, saut, chute, accroupi',
      'À venir : attaques, ennemis et boss'
    ],
    mur: ['foret.jpg', 'donjon.jpg'],
    outils: 'Godot 4, GDScript, Git',
    liens:  { 'Code': 'https://github.com/EliottSonike/MV' },
    credits: '<p>Décors : Castle Tileset, par Uğur Akalin, et Fantasy Forest, par killuakage, couleurs modifiées. Musique : <a href="https://on.soundcloud.com/BZ079KBe7MzfRjrpdC">Sp1n3lle, sur SoundCloud</a>.</p>'
  },
  {
    dossier: 'rendu',
    titre:   'Lancer de rayons',
    type:    'Image 3D',
    resume:  'Moteur de rendu 3D écrit en C++.',
    cadre:   'Projet de Master 1, seul',
    texte:   'Moteur de rendu 3D en C++, écrit à partir d’un squelette de cours. Les images de cette page sortent toutes de ce programme.',
    images:  { 'eteint.jpg': 'La figurine fluo éclaire la pièce, une boule miroir et une boule de verre', 'bibliotheque.jpg': 'La figurine fluo dans une bibliothèque', 'profondeur.jpg': 'La même scène avec la profondeur de champ' },
    mur: ['bibliotheque.jpg', '09.jpg', 'eteint.jpg'],
    fait: [
      'Kd-tree avec heuristique SAH : une image passe de 44 minutes à 3,6 secondes',
      'Calcul réparti sur 16 fils avec OpenMP, 6 fois plus rapide',
      'Reflets, verre, ombres douces, textures, profondeur de champ'
    ],
    outils: 'C++, OpenGL, OpenMP',
    interactif: ['lumiere', 'evolution']
  },
  {
    dossier: 'maillage',
    titre:   'Simplification de maillages',
    type:    'Image 3D',
    resume:  'Enlever des triangles à un modèle 3D en gardant sa forme.',
    cadre:   'TP de Master 1',
    texte:   'Le programme regroupe les points d’un modèle 3D pour l’alléger. Plus la grille est large, moins il reste de triangles.',
    images:  { 'finesses.jpg': 'Le lapin d’origine, puis deux versions allégées : 4 968, 1 375 et 355 triangles', 'polyscope.jpg': 'Le lapin d’origine et sa version simplifiée, dans mon programme' },
    fait: [
      'Regroupement des points par grille',
      'Quadriques d’erreur pour garder des arêtes nettes',
      'Comparaison des deux : les quadriques sont 1,4 à 4 fois plus lentes'
    ],
    outils: 'C++, libigl, Polyscope',
    liens:  { 'Code': 'https://github.com/EliottSonike/tp_simplification' },
    credits: '<p>Le lapin est le modèle « Stanford Bunny », du Stanford Computer Graphics Laboratory.</p>',
    interactif: ['lapin']
  },
  {
    dossier: 'gestes',
    titre:   'Reconnaissance de gestes',
    type:    'IA',
    resume:  'Deviner quelle forme on vient de dessiner, parmi seize.',
    cadre:   'TP de Master 1',
    texte:   'Le programme apprend à partir de tracés faits à la main, 60 par forme, puis reconnaît un nouveau dessin.',
    images:  { 'formes.jpg': 'Les seize formes à reconnaître, le point marque le départ', 'sablier.jpg': 'Les tracés du geste 10 dans mon programme', 'boucle.jpg': 'Les tracés du geste 14', 'triangle.jpg': 'Les tracés du geste 1' },
    fait: [
      'Algorithme de Rubine, sans réseau de neurones',
      '90 % de réussite avec 20 exemples par forme',
      'Point faible : le cercle, que chacun dessine à sa façon'
    ],
    outils: 'Java',
    interactif: ['gestes']
  },
  {
    dossier: 'teeshirt',
    titre:   'Le jeu du tee-shirt',
    type:    'IA',
    resume:  'Mettre cent agents d’accord sur une couleur, sans chef.',
    cadre:   'Projet de Master 1',
    texte:   'Cent agents portent chacun un tee-shirt rouge ou bleu. À chaque tour, ils se croisent deux par deux, au hasard. Chacun voit seulement la couleur de l’autre, puis garde la sienne ou en change. La partie se termine quand tout le monde porte la même couleur.</p><p class="gros">Personne ne donne d’ordre et personne ne voit le groupe entier. Tout dépend de la règle que suivent les agents, et c’est ce que ce projet compare.',
    images:  { 'agents.jpg': 'Cent agents en pleine partie, les traits montrent qui se croise' },
    fait: [
      'Simulation en C++, avec deux règles du cours et deux règles ajoutées',
      '1 000 parties jouées pour chaque règle',
      'Un test avec des agents têtus, qui ne changent jamais de couleur'
    ],
    outils: 'C++17',
    plus:   '<h3>Les règles</h3><ul><li><b>Majorité</b> : prendre la couleur vue le plus souvent depuis le début.</li><li><b>Majorité récente</b> : pareil, mais sur les 5 dernières rencontres.</li><li><b>Patience</b> : changer après deux désaccords de suite.</li></ul>',
    liens:  { 'Code': 'https://github.com/EliottSonike/miniProjet2_POASMA' },
    interactif: ['foule', 'resultats']
  }
];
