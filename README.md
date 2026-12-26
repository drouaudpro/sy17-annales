# Annales de SY17, CL02 et SY40

[Ouvrir les révisions](https://drouaudpro.github.io/sy17-annales/)

SY17 reste à la racine avec trois examens finaux, dix exercices et 44 questions. Le menu en haut à gauche ouvre [CL02](https://drouaudpro.github.io/sy17-annales/cl02/) (final A25, 25 questions) et [SY40](https://drouaudpro.github.io/sy17-annales/sy40/) (examen blanc A26, 22 questions).

Les trois matières ont chacune leurs propres réponses, favoris et progrès dans le navigateur. Les 14 QCM des nouvelles matières vérifient le choix coché. La justification reste à comparer avec le corrigé. Les réponses partielles sont signalées sur les questions concernées. Les priorités de CL02 et SY40 suivent le barème de leur seule session.

Dans chaque exercice, écris ta réponse ou dessine un croquis, puis affiche le corrigé et évalue ton travail. Le marque-page conserve une question dans « À revoir », même après validation. Clique sur le compteur pour ouvrir le bilan.

## Sources et méthode

Les énoncés et corrections sont reformulés à partir des corrigés SY17 A2023, A2024 et A2025 et du sujet A2025. Chaque réponse donne accès à son extrait original, rendu avec LibreOffice. Le circuit de guidage A2025 est retracé en SVG d’après le dessin du sujet. Le dernier exercice A2025 porte le numéro 3 du corrigé, le sujet ayant deux exercices numérotés 2.

La vérification numérique compare la saisie au résultat du corrigé. Les autres réponses sont autoévaluées. Le calcul du STPD de 2023, exercice 3c, affiche −170 puis la conclusion parle d’une diminution de 70. Cette divergence est explicitement signalée. Aucun barème par question n’est ajouté quand seul le total de l’exercice est précisé.

Pour SY17, l’onglet Priorités compare les trois sessions fournies. Les thèmes se recoupent, les totaux de points cités concernent les exercices entiers.

## Fonctionnement

Site statique HTML, CSS et JavaScript sans compilation. Utiliser un serveur HTTP local à la racine du dépôt. La progression, les notes et les tracés restent dans le stockage local du navigateur. Les effacer ou changer de navigateur ne permet pas de les récupérer sur cet appareil.

Les icônes Lucide et la police Inter sont hébergées localement. Leurs licences figurent dans assets.

## Rappels de cours

[Les 11 fiches](https://drouaudpro.github.io/sy17-annales/#cours) renvoient aux séances 7 à 13 et aux corrigés des annales. Chaque question a au moins un lien de révision. Les exemples interactifs et les mini-quiz sont des aides à la compréhension et n’affectent pas la progression des examens. Les rappels sur les stocks tampons et la fabrication en cloud sont tirés des corrigés 2024 et 2025.

Les définitions, références, liens et schémas sont regroupés dans cours.js. Les documents PowerPoint ne sont pas publiés.

## Ajouter une annale CL02 ou SY40

Ajouter un fichier dans la matière concernée en reprenant la structure de `cl02/a25.js` ou `sy40/a26.js`. Le charger après `session.js` dans le fichier HTML correspondant. Choisir un préfixe unique et conserver les anciens identifiants. Le sélecteur d'année apparaît automatiquement pour plusieurs années. Placer les extraits de correction dans `extraits/` avec le nom de la question suivi de `.png`.
