# Portfolio d'Eliott Melon

Site statique, sans compilation : ouvrir `index.html`.

## Ajouter un projet

1. Créer un dossier dans `projets/`, par exemple `projets/mon-projet/`, et y mettre les images (16:9 de préférence, 1600 px de large).
2. Ouvrir `projets/projets.js`, copier le bloc modèle écrit en haut du fichier, le coller dans la liste et le remplir.

C'est tout. L'ordre du fichier est l'ordre du site, la première image sert de vignette. Pour retirer un projet, effacer son bloc.

## Le reste

- `index.html` : À propos, Parcours, Stage, Contact
- `css/site.css` : couleurs (en haut) et mise en page
- `js/site.js` : mur d'images, plateau tournant, fiches
- `js/demos.js` : parties interactives, activées par `interactif: [...]` dans `projets.js`
- `jeux/the-guard/` : export web du jeu

## Le formulaire de contact

L'adresse mail est dans `CONTACT` (`js/site.js`) et dans la section Contact d'`index.html`.

## Le CV

Remplacer `CV-Eliott-Melon.pdf` par la nouvelle version, en gardant le même nom.
