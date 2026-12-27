const classification=(()=>{
const {mount,r,fig,matrix,stats}=classLabs
const labNames=['surveillance','exploration','inertie','projection','voisins','validation','modeles','matrice','seuil']
const ref=['Cours 1 · TD1','TD1 · A24','Cours ACP · A24','TD2 · TD3','TD2 · A et B','TD2 · TD3','TD3 · A24','TD1 · A24 · A et B','TP · AI4I']
const exams=['Final A24','Groupe A','Groupe B']
const f=(i,t)=>`<figure class="original">${fig(i,t)}<figcaption>Final A24 · Figure ${i} · ${t}</figcaption></figure>`
const fold=(t,body)=>`<details class="inspect"><summary>${t}</summary>${body}</details>`
const para=(...lines)=>lines.map(t=>`<p>${t}</p>`).join('')
const part=(t,body)=>`<section class="study-block"><h2>${t}</h2>${body}</section>`
const note=t=>`<div class="readout">${t}</div>`
const labels=['Surveiller un système','Lire les données dans R','Choisir les axes de l’ACP','Interpréter les projections','Classer avec k-NN','Évaluer l’effet de l’ACP','Comparer les modèles','Lire une matrice de confusion','Seuil, ROC et décision']
const lessons=[
['Un capteur produit des mesures. Comment en tirer une décision de maintenance ?', 'Définis ce que représente une ligne, ce que tu veux prévoir et à quel moment tu dois le savoir.',
()=>part('De la mesure à la décision',para(
'Une <b>donnée de surveillance</b> est une mesure ou un événement collecté pour suivre l’état d’un système au fil du temps. Un individu peut être une fenêtre de dix minutes d’un moteur. Les colonnes décrivent cette fenêtre, par exemple la vibration efficace, la température et la charge.',
'La <b>cible</b> est le résultat à prédire. « Défaut constaté lors de cette inspection » décrit le présent. « Défaillance dans les prochaines 24 h » exige des dates et un historique futur pour construire les étiquettes. À l’instant de prédiction, seules les mesures déjà disponibles sont utilisables.',
'Avant de regrouper les mesures, synchronise les horloges, fixe la fréquence et vérifie que les fenêtres ne débordent pas sur le futur. À charge différente, une même température peut avoir un sens différent.'))+
part('Quel problème pose-t-on ?',matrix(['Question','Approche','Résultat'],[['Défaut connu ou non ?','Classification supervisée','Étiquette'],['Température dans 30 min ?','Régression','Valeur numérique'],['Quels moteurs se ressemblent ?','Clustering','Groupes sans cible'],['Mesure inhabituelle ?','Détection d’anomalies','Alerte à vérifier']])+para('Une anomalie peut venir d’un capteur ou d’un changement de régime. Elle ne prouve pas une défaillance. Le diagnostic recherche la cause. Le pronostic estime l’évolution future.'))+
part('Passer de la classe à l’action',para('La maintenance corrective intervient après la panne. La préventive systématique suit un calendrier. La conditionnelle déclenche un contrôle selon l’état mesuré. La prédictive utilise une prévision pour planifier l’action avant la panne.',
'Exemples hors industrie : surveiller la qualité de l’air à partir de particules et de mesures météo, ou l’état de serveurs à partir du CPU, de la température et des erreurs réseau. Une alerte sert à prioriser une vérification selon le risque et la criticité.'))],
['Lire dim(), str(), les NA et un histogramme avant de proposer un nettoyage.', 'Décris la taille, les types, les anomalies et les limites. Distingue toujours la cible des mesures et des identifiants.',
()=>part('Quatre lignes à savoir lire',r('dim(d)              # lignes, colonnes\nstr(d)              # types et niveaux\nsummary(d)          # quartiles, médiane, extrêmes\ncolSums(is.na(d))    # NA par colonne')+
f(1,'Structure et premières lignes')+f(2,'Comptage des valeurs manquantes')+para(
'<b>Lecture A24.</b> 768 observations, 9 colonnes dont 8 explicatives numériques et une cible factorielle à deux modalités. Dans str(), les codes 1 et 2 d’un facteur renvoient à ses niveaux. head() montre seulement un extrait.',
'Insuline : 374 valeurs absentes sur 768, soit environ 48,7 %. Triceps : 227. Les autres manques concernent la pression (35), la masse (11) et le glucose (5). Plusieurs NA peuvent concerner une même ligne. Le total des NA ne donne pas le nombre de lignes incomplètes.'))+
part('Décrire un graphique sans surinterpréter',f(3,'Distribution du glucose')+para(
'Commence par les axes, l’unité, les groupes et la légende. Compare ensuite le centre, la dispersion, les valeurs extrêmes et le chevauchement. Ici les barres rouges sont globalement décalées vers les valeurs élevées, avec une large zone commune. Le glucose seul ne sépare donc pas parfaitement les groupes.',
'Un histogramme compte les observations par intervalle. Si les effectifs diffèrent, compare aussi des proportions ou des densités. Une boîte à moustaches compare médianes et quartiles. Un nuage de points ou pairs() révèle une tendance, des groupes et des points isolés. Une corrélation ne prouve pas une cause.'))+
part('Justifier la préparation',para(
'<b>Manques.</b> Vérifie leur origine et leur fréquence par groupe. Retirer les lignes peut réduire fortement l’échantillon et modifier sa composition. Imputer une médiane estimée sur le train conserve les lignes mais peut réduire artificiellement la dispersion. Compare les choix sur validation.',
'<b>Valeur atypique.</b> Détecte-la, vérifie les unités, l’étalonnage et le contexte. Corrige une erreur documentée ou marque la mesure comme manquante. Conserve une observation extrême plausible et compare les analyses avec et sans elle.',
'<b>Échelles.</b> La standardisation z = (x − moyenne) / écart-type donne une moyenne nulle et une variance unitaire. Le min-max (x − min) / (max − min) place le train entre 0 et 1. Une colonne constante doit être traitée à part. Les paramètres sont toujours estimés hors du test.'))],
['Lire un éboulis et une sortie summary(prcomp) sans confondre part et cumul.', 'L’ACP construit des directions orthogonales de variance décroissante. Elle ne connaît pas les classes à prédire.',
()=>part('Ce que fait la projection',para(
'Les lignes de X sont les individus, les colonnes les variables quantitatives actives. Centrer déplace l’origine au centre du nuage sans changer les distances entre individus. Réduire évite qu’une variable exprimée en grands nombres domine le calcul.',
'PC1 maximise la variance des projections. PC2 maximise la variance restante sous contrainte d’orthogonalité. Les scores de ces axes sont non corrélés. Chaque score est une combinaison linéaire des mesures centrées ou standardisées.',
'L’inertie totale est la somme des variances. Si on standardise p variables avec la convention de prcomp, elle vaut p. La valeur propre λⱼ mesure l’inertie de l’axe j. Sa part est λⱼ / ∑λ. Le nombre d’axes de variance non nulle est au plus min(n − 1, p).'))+
part('Retrouver les lignes utiles dans R',f(4,'Importance des composantes')+r('acp <- prcomp(X, center = TRUE, scale. = TRUE)\nvaleurs <- acp$sdev^2\nparts <- valeurs / sum(valeurs)\nwhich(cumsum(parts) >= .80)[1]')+
para('<b>Standard deviation</b> donne √λ. <b>Proportion of Variance</b> concerne un axe. <b>Cumulative Proportion</b> additionne les axes jusqu’à la colonne courante. Ne somme jamais les cumulés.'))+
part('Choisir et justifier',f(5,'Éboulis des valeurs propres')+para('L’éboulis montre la baisse du gain de chaque nouvel axe. Un coude suggère un compromis visuel. Si le sujet fixe un seuil, le premier cumul suffisant prévaut. Pour une ACP normée, le critère de Kaiser retient à titre indicatif les valeurs propres supérieures à 1.',
'Deux axes peuvent suffire pour un graphique et être insuffisants pour un modèle. Garde assez d’information, puis valide la dimension pour la tâche de classification.'))],
['Lire le cercle des corrélations et le plan des individus ensemble.', 'Une flèche représente une variable et un point représente un individu. Commence par lire l’inertie des deux axes.',
()=>part('Décoder un cercle',para(
'Sur une ACP normée, les coordonnées d’une flèche sont les corrélations avec les axes. Une flèche longue, proche du cercle, est bien représentée sur ce plan. Pour deux flèches bien représentées, un angle aigu suggère une corrélation positive, un angle obtus une corrélation négative et un angle droit une corrélation proche de zéro.',
'<b>Qualité et contribution.</b> Le cos² sur le plan est la somme des deux corrélations au carré. La contribution d’une variable à un axe vaut 100 × corr² / λ pour cette ACP. Elle mesure son poids dans la construction de l’axe. Les contributions à un axe totalisent 100 %. Pour p variables, la moyenne vaut 100/p.',
'Dans prcomp, rotation contient les coefficients des directions, x les scores des individus. Pour obtenir les corrélations, utilise cor(X, acp$x). Une variable ou un individu supplémentaire est projeté après le calcul et ne construit pas les axes.'))+
part('Passer des flèches aux individus',para('Regarde les extrémités d’un axe. Un individu projeté loin dans le sens d’une flèche bien représentée tend à avoir une valeur élevée de cette variable. L’origine indique un profil central sur les axes affichés seulement. Deux points proches sur ce plan peuvent différer sur les axes masqués.',
'Pour un individu, cos² = distance projetée au carré / distance totale au carré. Sa contribution à l’axe est son score au carré divisé par la somme des scores au carré sur cet axe. Un point extrême peut peser fortement. Le signe d’un axe peut être inversé sans changer l’analyse.'))+
part('À commenter au final',f(6,'Variables et contributions')+para('Dans l’orientation A24, la plupart des flèches pointent vers la droite. PC1 traduit un niveau commun. PC2 oppose notamment mass et triceps en haut à age et pregnant en bas. Les deux premières flèches sont proches. Évite de conclure sur une flèche très courte. La couleur « contrib » renseigne sur la contribution et non sur la classe.')+
`<div class="fig-pair">${f(7,'Individus et ellipses')}${f(8,'Projection PC1–PC2')}</div>`+para('Les points pos sont davantage vers les valeurs élevées de PC1 dans ces figures. Les deux nuages se recouvrent. Les ellipses résument leur dispersion, elles ne constituent pas une frontière de décision. Le plan ne conserve que 51,45 % de l’inertie.',
'Dans l’exemple des villes du cours, l’axe 1 décrit le niveau de température, l’axe 2 l’opposition été-hiver. Cet effet de taille apparaît lorsque beaucoup de variables évoluent dans le même sens.'))],
['Faire voter les voisins et expliquer une frontière de décision.', 'Choisis le groupe A ou B pour les coordonnées du final, ou Iris pour tester le vote avec de vraies étiquettes.',
()=>part('Calculer le vote à la main',para(
'1. Place toutes les variables dans le même repère. Si les unités diffèrent, utilise les paramètres du train pour les standardiser. Ne compte jamais D comme son propre voisin.',
'2. Calcule d²(D,i) = ∑ⱼ (Dⱼ − xᵢⱼ)². Pour classer les distances, inutile de prendre la racine carrée. Garde les k plus petites.',
'3. Lis les étiquettes des voisins et attribue la classe la plus fréquente. En cas d’égalité, précise la règle de départage. Le vote est impossible sans classes connues.'))+
part('Que change k ?',para(
'Avec k = 1, la frontière suit chaque point, y compris les erreurs. Le biais est faible et la variance peut être forte. Quand k augmente, le vote se stabilise mais efface parfois une petite classe. Un k impair évite un vote à égalité dans le cas binaire avec exactement k votants.',
'Teste plusieurs k par validation croisée. En grande dimension les distances deviennent moins discriminantes. Le coût de prédiction augmente avec le nombre d’exemples à comparer.'))+
part('Identifier les arguments R',r('pred <- class::knn(train = X_train, test = X_test,\n                   cl = y_train, k = 5)\ntable(Predicted = pred, Actual = y_test)')+para('train et test contiennent les mêmes colonnes numériques dans le même ordre. cl contient les étiquettes du train. Dans table(), le premier argument donne les lignes. Le fond de la carte Iris est construit en classant les positions d’une grille, comme dans le TD2.'))],
['Séparer apprentissage, validation et test avant de conclure sur l’ACP.', 'Les barres sont recalculées sous R à partir des jeux des TD. Elles ne constituent pas un corrigé officiel.',
()=>part('Un protocole que tu peux défendre',para(
'Le train ajuste les paramètres. La validation choisit les hyperparamètres, le nombre de composantes, la méthode et le seuil. Le test estime la performance finale sur des données non utilisées pour ces choix.',
'Dans chaque pli de validation croisée, recommence imputation, mise à l’échelle et ACP sur le sous-ensemble d’apprentissage. Projette les observations laissées de côté avec ces mêmes paramètres. Compare les méthodes sur les mêmes plis et rapporte la dispersion.',
'Un split stratifié aide à conserver les proportions de classes rares. Pour prévoir le futur, entraîne sur le passé et teste sur une période postérieure. Pour généraliser à de nouvelles machines, sépare les identifiants de machine.'))+
part('Repérer une fuite de données',r('set.seed(123)\ni <- sample(seq_len(nrow(X)), floor(.8 * nrow(X)))\na <- prcomp(X[i, ], scale. = TRUE)\ntrain <- a$x[, 1:2]\ntest <- predict(a, X[-i, ])[, 1:2]\npred <- class::knn(train, test, y[i], k = 5)')+para(
'Une ACP descriptive sur l’ensemble peut servir à explorer. Pour évaluer une prédiction, faire scale() ou prcomp() avant le découpage introduit de l’information du test. Refaire une seconde ACP sur le test changerait aussi son repère.',
'Retire les identifiants et les colonnes disponibles après l’événement. Dans AI4I, les indicateurs des modes de défaillance divulguent directement de l’information sur la cible Failure.'))+
part('Déboguer les scripts des TD',para('Dans le TD2, le k-NN sur Iris utilise PC1 et PC2. Celui sur Skulls utilise aussi PC3, même si sa carte finale montre deux axes. Les deux utilisent k = 5. La carte et la prédiction de test ne résument donc pas toujours le même calcul.')+
r('train_x <- train_ACP[, c("PC1","PC2","PC3","PC4","PC5")]\ntrain_x <- train_ACP[, c("PC1","PC2")]\n# Réaliser KNN avec k = 5\nk <- 3')+
fold('TD3 · Combien d’axes et de voisins R utilise-t-il vraiment ?',para('La dernière affectation remplace la précédente. Le k-NN travaille sur deux axes avec k = 3. Le commentaire est ignoré. Le premier essai utilisait les variables brutes et k = 5. Les deux essais changent donc à la fois la représentation et le voisinage.',
'Autre piège du script, table(test$Type, mypred) affiche le réel en lignes. Dans table(prediction, test$Type), les lignes indiquent le prédit. Dans les deux cas, la diagonale compte les succès si les niveaux ont le même ordre.')))+
part('L’ACP améliore-t-elle le résultat ?',para(
'Les simulations ci-dessus utilisent Iris et Skulls en 70/30 et Wine en 80/20, graine 123. Les axes des autres graphiques sont descriptifs. Ici, ils sont appris uniquement sur le train. Le choix de k ne change pas le découpage.',
'L’ACP peut compacter des mesures corrélées et réduire le bruit ou le coût. Elle peut aussi supprimer un axe peu variable mais discriminant et compliquer l’interprétation. Isole son effet en gardant les mêmes individus, le même modèle, le même k et le même prétraitement initial.')),
],
['Comprendre la décision d’un modèle et comparer équitablement les résultats.', 'Regarde la diagonale de chaque matrice, puis repère les classes confondues. Un très bon score sur 36 vins reste fragile.',
()=>part('Cinq raisonnements à reconnaître',[
 ['k-NN · un vote local','Il rapproche le nouveau profil des exemples étiquetés. Flexible et facile à expliquer par des voisins réels, il dépend de l’échelle, de k et de la pertinence des distances.','class::knn(X_train, X_test, y_train, k = 5)'],
 ['Logistique · une probabilité','Pour une cible binaire, log(p/(1−p)) = β₀ + ∑ βⱼxⱼ. À variables fixées, exp(βⱼ) multiplie la cote quand xⱼ augmente de 1. Un coefficient positif augmente la probabilité de la modalité modélisée. Il ne donne ni une variation constante de probabilité ni un effet causal. Avec un facteur binaire, vérifie le second niveau.','levels(train$Type)\nm <- glm(Type ~ ., train, family = binomial())\np <- predict(m, test, type = "response")\np >= 0.5'],
 ['Arbre · des règles successives','Chaque nœud choisit une séparation rendant les groupes plus purs. Lis les tests depuis la racine jusqu’à la feuille puis regarde la classe, sa proportion et le nombre d’observations. Les règles sont lisibles mais un arbre profond est instable. Limite la profondeur ou élague avec cp.','m <- rpart::rpart(Type ~ ., train, method = "class")\npredict(m, test, type = "class")'],
 ['Forêt · des arbres qui votent','Chaque arbre apprend sur un tirage avec remise et ne considère qu’un sous-ensemble aléatoire des variables à chaque séparation. Agréger leurs votes réduit souvent la variance. L’erreur OOB utilise pour chaque observation les arbres qui ne l’ont pas vue. L’importance des variables n’indique pas de causalité.','m <- randomForest::randomForest(Type ~ ., train, ntree=500)\npredict(m, test, type = "prob")'],
 ['SVM · la plus grande marge','La frontière maximise la marge autour des observations décisives, les vecteurs supports. Un noyau radial permet une frontière non linéaire. Un grand coût C pénalise fortement les erreurs sur le train. Un gamma élevé rend la frontière très locale. Les échelles et les réglages comptent.','m <- e1071::svm(Type ~ ., train, kernel="radial", cost=1)\npredict(m, test)']
 ].map(([label,body,code])=>fold(label,para(body)+r(code))).join(''))+
part('Lire summary(glm) et prédire un type de vin',para('Variante pédagogique du TD3 recalculée sous R sur 95 vins d’apprentissage. On garde deux variables pour visualiser le calcul. Les niveaux du facteur Type sont 2 et 3. Le modèle binomial donne ici la probabilité du second niveau, le type 3. Les curseurs démarrent aux médianes du train.')+
classLabs.logit()+
fold('Que signifient les quatre colonnes ?',para('<b>Estimate</b> est le coefficient estimé. À valeur de Malic fixée, une unité de plus pour Alcohol multiplie la cote du type 3 par exp(2,5952) ≈ 13,40. Le changement de probabilité dépend du point de départ. La constante correspond aux deux variables à zéro, hors du domaine observé.',
'<b>Std. Error</b> mesure l’incertitude du coefficient. Pour Alcohol, <b>z value</b> vaut 2,5952 / 0,61789 ≈ 4,20. Sous les hypothèses du modèle, <b>Pr(&gt;|z|)</b> teste un coefficient nul. La valeur 2,67 × 10⁻⁵ indique une association conditionnelle. Elle ne démontre ni causalité ni bonne performance sur le test.'))+
fold('Comment passer du score à la classe ?',r('eta <- predict(m, nouveau, type = "link")\np <- predict(m, nouveau, type = "response")\nifelse(p >= 0.5, "3", "2")')+para('η = −36,2294 + 2,5952 × Alcohol + 1,2013 × Malic. La fonction logistique transforme ce score en p = 1 / (1 + exp(−η)). Au seuil de 50 %, un score positif ou nul donne le type 3.')))+
part('Suivre une branche sur Wine',r('1) root                         142  87  2\n  2) Proline >= 755              55   9  1\n    4) Flavanoids >= 2.3         47   1  1 *\n    5) Flavanoids <  2.3          8   2  3 *')+
para('Extrait simplifié de l’arbre recalculé en unités originales. Après la règle viennent l’effectif, les erreurs d’apprentissage dans ce nœud et la classe prédite. L’astérisque termine une branche.')+
fold('Proline = 800 et Flavanoids = 2,1. Quelle classe ?',para('La première règle conduit au nœud 2, puis la seconde au nœud 5. Classe prédite 3, avec 6 observations sur 8 dans cette classe. Cette proportion locale ne mesure pas l’exactitude sur le test.')))+
part('Comparer les mêmes tâches',para('Le script du TD3 filtre les types 2 et 3 pour la logistique binaire. Les autres méthodes peuvent traiter les trois vins. Comparer directement ces scores mélangerait deux tâches. Le laboratoire utilise une logistique multinomiale et garde les trois types.',
'Vérifie aussi les noms de colonnes en entrée de predict(), le sens de table() et la présence d’une véritable base test. Une évaluation sur le train est optimiste.'))],
['Lire les quatre cases, retrouver les dénominateurs et annoncer la bonne classe positive.', 'Change la cible et l’orientation du tableau. Les signes + et − désignent les classes d’origine. Les noms VP, FP, FN et VN dépendent de la cible choisie.',
()=>part('Quelle population mets-tu au dénominateur ?',matrix(['Indicateur','Formule','Je regarde…'],[
 ['Accuracy','(VP + VN) / N','les prédictions correctes'],['Precision / PPV','VP / (VP + FP)','les alertes justifiées'],['Sensitivity / Recall','VP / (VP + FN)','les vrais cas retrouvés'],['Specificity','VN / (VN + FP)','les négatifs reconnus'],['F1','2VP / (2VP + FP + FN)','précision et rappel ensemble'],['Balanced accuracy','(rappel + spécificité) / 2','les deux classes à poids égal']])+
para('Faux positif : inspection inutile, perte de temps ou arrêt injustifié. Faux négatif : incident non détecté, réparation tardive ou interruption. Pour privilégier le rappel, minimise la proportion de cas positifs manqués, tout en chiffrant les alertes supplémentaires.'))+
part('Les lignes qui changent la conclusion',f(11,'Forêt aléatoire · sortie caret')+para(
'Reference donne les colonnes réelles. Prediction donne les lignes. La dernière ligne fixe la classe positive à <b>neg</b>. Sensitivity = 49/52 = 94,23 % porte donc sur neg. Pour la cible pos, le rappel est 9/26 = 34,62 %, soit la ligne Specificity de cette sortie.',
'Pos Pred Value est la précision pour la classe désignée positive. Neg Pred Value correspond à l’autre classe. Prevalence est la fréquence réelle de la cible. Detection Rate = VP/N et Detection Prevalence = (VP + FP)/N.',
'Le No Information Rate est le score de la classe majoritaire. Le test Acc &gt; NIR compare l’exactitude à cette référence. Kappa ajuste l’accord au hasard. Le test de McNemar porte sur l’asymétrie des deux erreurs hors diagonale. Un intervalle de confiance exprime l’incertitude, il ne démontre pas qu’un modèle est meilleur qu’un autre.'))+
part('Le piège du mot « précision »',r('sum(diag(tab)) / sum(tab)  # accuracy\ncaret::confusionMatrix(pred, reel, positive = "pos")')+
para('Dans les scripts des TD, la « précision globale » désigne souvent l’exactitude. Pour éviter toute ambiguïté, écris la formule et la classe cible. En multiclasse, évalue chaque classe contre toutes les autres. Une moyenne macro donne le même poids à chaque classe.'))],
['Passer d’une probabilité à une décision en tenant compte du coût des erreurs.', 'Abaisse le seuil puis compare les colonnes VP et FP. Une AUC élevée ne fixe pas à elle seule la décision.',
()=>part('Quand les défauts sont rares',para('Le test AI4I contient 67 pannes et 1 932 cas normaux. Répondre toujours « normal » donne 96,65 % d’exactitude et un rappel nul. Pour une panne rare, regarde les effectifs de faux négatifs, le rappel, la précision et la capacité à traiter les alertes.',
'Le seuil 0,10 vient de la validation croisée. Il retrouve 59 pannes, contre 41 à 0,50. Cela représente 18 détections supplémentaires pour 87 fausses alertes supplémentaires. Il reste 8 pannes manquées. La cible de 90 % de rappel n’est pas atteinte.'))+
part('Lire une courbe ROC',para('Pour chaque seuil, place 1 − spécificité en abscisse et le rappel en ordonnée. Descendre le seuil ajoute des alertes. Le rappel ne baisse pas, la spécificité n’augmente pas. La précision peut varier dans les deux sens.',
'Le coin supérieur gauche est idéal. L’AUC résume le classement à travers les seuils. Une AUC de 0,5 correspond au niveau du hasard pour le classement. Une AUC de 1 indique une séparation parfaite. Une AUC de 0,977 ne signifie pas que 97,7 % des prédictions sont correctes. Compare la zone utile de la courbe et complète par une courbe précision-rappel si la classe positive est rare.'))+
part('Lire le bilan AI4I',matrix(['Modèle','AUC test','Pannes détectées','Fausses alertes'],[['Logistique','0,911',17,7],['Arbre','0,846',43,10],['Forêt','0,977',41,3],['SVM','0,964',29,10],['k-NN','0,916',6,0]])+para('Ces effectifs sont ceux des prédictions au seuil usuel du notebook. L’arbre détecte deux pannes de plus que la forêt à ce seuil, malgré une AUC plus basse. La forêt produit moins de fausses alertes.',
'Le premier plan de l’ACP descriptive retient 75,03 % de la variance. Dans l’essai sur train, les trois composantes retenues conservent 94,99 %. À k = 23, l’AUC de validation croisée passe de 0,9024 à 0,8989 avec l’ACP. La baisse de 0,0035 reste petite au regard de la dispersion.',
'Un enregistrement classé en panne ne prouve pas une anticipation. Avant déploiement, précise le délai utile, valide sur de nouvelles machines et de nouvelles périodes, puis surveille la dérive des capteurs et les taux d’alerte.')+
'<a class="link" href="https://rpubs.com/victordrd/AI4I" target="_blank" rel="noopener">Ouvrir le notebook AI4I ↗</a>')]
]
const quiz=[
 [['Estimer la température dans 30 minutes relève de…','La régression','La classification','La température cible est une quantité continue.'],['Un moteur atypique est-il forcément défaillant ?','Oui','Non','Il peut fonctionner sous une autre charge ou avoir un capteur mal réglé.',1]],
 [['Une colonne ID est numérique. Faut-il la garder comme capteur ?','Oui','Non','Elle identifie une ligne, sans grandeur physique pertinente.',1],['374 NA pour insulin et 227 pour triceps. Combien de lignes sont touchées ?','601 exactement','Impossible à déduire','Une ligne peut contenir deux NA.',1]],
 [['En A24, quatre axes suffisent-ils pour 80 % ?','Oui','Non','Le cumul vaut 78,39 % à quatre axes et environ 87,39 % à cinq.',1],['Dans prcomp, que représente sdev² ?','Une valeur propre','Une probabilité de classe','Il s’agit de la variance portée par l’axe.']],
 [['Une flèche courte est perpendiculaire à une autre. Sont-elles décorrélées ?','Impossible de conclure ici','Oui','Le plan représente mal la première variable.'],['Deux individus voisins dans le plan sont-ils nécessairement proches en dimension complète ?','Oui','Non','Leur différence peut être portée par un axe masqué.',1]],
 [['Quelle information manque dans les groupes A et B pour attribuer une classe à D ?','La taille du test','Les étiquettes des voisins','Les coordonnées donnent les distances, pas les classes.',1],['Quel k tend à épouser le plus les points isolés ?','1','15','Un seul exemple décide du vote local.']],
 [['Où ajuster la standardisation en validation croisée ?','Sur la partie apprentissage de chaque pli','Sur le test','Les statistiques de validation doivent rester inconnues.'],['95 % d’inertie conservée implique 95 % d’exactitude.','Vrai','Faux','L’ACP ne consulte pas la cible.',1]],
 [['Quel modèle du laboratoire explique sa décision par une succession de règles ?','Un SVM radial','Un arbre','La branche relie directement les tests à une feuille.',1],['Peut-on comparer un glm binaire sur deux vins à une forêt sur trois ?','Oui','Non','Il faut les mêmes classes, observations et métriques.',1]],
 [['En A24, quel est le rappel de pos pour la forêt ?','9 / 26','49 / 52','Il y a 9 pos détectés et 17 manqués.'],['Au groupe B, quelle est la précision ?','35 / 43','35 / 50','Parmi 50 alertes, 35 sont justifiées.',1]],
 [['La forêt obtient une AUC de 0,977. Son rappel est-il de 97,7 % ?','Non','Oui','Le rappel dépend du seuil.'],['Où choisir le seuil de décision ?','Sur le test final','Sur validation','Optimiser sur le test biaise la mesure finale.',1]]
]
// Each prompt links to the lesson that explains its reasoning.
function questionsFor(set){
 if(set===0)return [
 ['1.1',1,'À partir de dim() et str(), décris la taille et la nature des variables.',f(1,'Structure de Diabetes'),'La base compte 768 lignes et 9 colonnes. Les huit prédicteurs sont numériques. diabetes est une cible qualitative à deux niveaux, neg et pos. Les six lignes de head() ne sont qu’un aperçu.'],
 ['1.2',1,'Quelles valeurs manquent ? Propose un nettoyage défendable.',f(2,'Valeurs manquantes'),'Insuline (374) et triceps (227) sont les plus touchées. La pression (35), la masse (11) et le glucose (5) comportent aussi des NA. Je vérifie la distribution des manques, sépare train et test puis compare une imputation par médiane ajustée sur le train à une stratégie de suppression documentée.'],
 ['1.3',1,'Interprète les distributions du glucose sans confondre association et prédiction.',f(3,'Glucose par groupe'),'La distribution rouge est décalée vers les valeurs élevées. La zone commune entre les deux couleurs signale que le glucose seul ne distingue pas parfaitement les groupes. La hauteur brute dépend aussi de la taille des classes.'],
 ['2.1',2,'Quelle part conserve le premier plan ? Combien d’axes faut-il au minimum pour atteindre 80 % ?',f(4,'Importance des composantes'),'La ligne Cumulative Proportion à PC2 donne 0,5145, soit 51,45 %. PC4 reste à 78,39 %. PC5 atteint 87,387 %. Il faut donc cinq composantes.'],
 ['2.2a',3,'Interprète l’éboulis et donne un sens aux deux axes du cercle.',`<div class="fig-pair">${f(5,'Éboulis')}${f(6,'Cercle des corrélations')}</div>`,'Les apports diminuent de 32 % à 19,5 % puis environ 15 %. Sur ce dessin, PC1 associe de nombreuses variables orientées vers la droite. PC2 oppose mass et triceps à age et pregnant. Les couples mass / triceps et age / pregnant présentent des directions voisines. Un vecteur court est mal représenté.'],
 ['2.2b',3,'Les classes sont-elles bien séparées ? Que signifient les ellipses ?',`<div class="fig-pair">${f(7,'Individus')}${f(8,'Projection')}</div>`,'Les pos sont globalement décalés vers la droite, avec une forte superposition des nuages. Les ellipses représentent leur dispersion. Elles ne constituent pas une règle de classification. Le plan ne conserve qu’environ la moitié de la variance.'],
 ['3.1',5,'Pourquoi répartir les observations en 80 % d’apprentissage et 20 % de test ?','','Le train sert à apprendre le modèle et les transformations. Une validation interne permet de régler les paramètres. Le test réservé estime la généralisation sur des cas non vus. La seule proportion 80/20 ne garantit ni l’absence de fuite ni la représentativité.'],
 ['3.2',7,'Compare les quatre sorties. Quelle classe R considère-t-il comme positive ? Compare aussi le rappel de pos.',
 `<div class="fig-pair">${['Logistique','k-NN','Forêt','SVM'].map((m,i)=>f(9+i,m)).join('')}</div>`,
 'La forêt obtient 58 bonnes prédictions sur 78 (74,36 %), les trois autres 55/78 (70,51 %). R prend neg comme classe positive. Sur les 26 pos, la forêt détecte 9 cas (34,62 %), le k-NN 5 (19,23 %), la logistique et le SVM 7 (26,92 %). L’exactitude est différente de la précision pour pos, qui vaut 9/12 = 75 % pour la forêt.'],
 ['4.1',6,'Quel modèle retiendrais-tu parmi ceux testés ? Donne un argument et une limite.',f(11,'Forêt aléatoire'),'Sur ce test, je retiendrais provisoirement la forêt pour sa meilleure exactitude et son meilleur rappel de pos. Elle manque encore 17 pos sur 26. L’écart d’exactitude ne représente que trois observations. Je vérifierais la stabilité des résultats sur d’autres partitions.'],
 ['4.2',5,'L’ACP a-t-elle amélioré les résultats ? Discute ses avantages et ses limites.','','L’ACP réduit la dimension et les redondances, mais rend les axes moins directement lisibles et peut supprimer des directions discriminantes. Les quatre figures comparent des modèles et ne donnent pas deux performances appariées avec et sans ACP pour un même modèle. Impossible d’attribuer un gain à l’ACP.'],
 ['4.3',8,'Comment arbitrer entre exactitude, rapidité et interprétabilité dans le contexte du sujet ?','','Je précise le coût des faux négatifs et des fausses alertes. Si manquer un cas est prioritaire, je compare les rappels de pos à un seuil choisi sur validation, puis la précision, la lisibilité et la rapidité. Ces sorties seules ne suffisent pas à décider d’un déploiement.']]
 const b=set===2,subject=b?'turbine':'serveur',inertia=b?82:88,rows=classLabs.neighbors(set-1)
 const mat=matrix(['Prédit ↓ / Réel →','Positif','Négatif'],b?[['Positif',35,15],['Négatif',8,42]]:[['Positif',45,12],['Négatif',6,37]])
 const points=matrix(['Individu','X1','X2'],[...rows].sort((a,b)=>a.id.localeCompare(b.id)).map(o=>[o.id,o.x,o.y]))
 return [
 ['1.1',0,`Définis les données de surveillance et donne deux exemples${b?' hors industrie':''}.`,'','Ce sont des observations collectées dans le temps sur l’état ou le fonctionnement d’un système. On peut suivre la qualité de l’air grâce aux capteurs de particules et surveiller des serveurs à partir de leur température et de leurs erreurs réseau.'],
 ['1.2',0,'Quel lien existe-t-il entre classification et maintenance ?',b?'Température, niveau sonore et pression de la turbine.':'Charge CPU, température et taux d’erreurs réseau du serveur.',
 `Sur les exemples historiques étiquetés, un classifieur apprend à reconnaître les états du système ${subject}. Une classe anormale peut déclencher un diagnostic de maintenance conditionnelle. Un risque à horizon défini peut aider à planifier une intervention prédictive. Après une panne, la classe du défaut peut orienter la correction.`],
 ['1.3',0,'Comment utiliser une classification pour prioriser les interventions ?','','Je combine le niveau de risque, la gravité et les ressources disponibles pour ordonner les contrôles. Un seuil bas réduit les incidents manqués mais mobilise davantage d’équipes. Je vérifie le coût des erreurs et le retour des techniciens.'],
 ['2.1',1,'Cite et justifie deux étapes de préparation.',b?'120 individus, 5 mesures quantitatives.':'90 individus, 7 mesures quantitatives.','Je contrôle les unités et les valeurs aberrantes en revenant aux conditions de mesure. Je quantifie ensuite les manques et j’ajuste une imputation sur le train, pour éviter d’utiliser les informations du test.'],
 ['2.2',2,'Justifie le centrage et la réduction avant l’ACP.','','Centrer ramène le barycentre à l’origine et décrit les écarts à la moyenne. Réduire par l’écart-type donne une variance unitaire à chaque mesure, pour éviter qu’une unité ou une amplitude domine les axes. Une variable constante doit être écartée ou traitée séparément.'],
 ['2.3',2,'Explique l’objectif, l’inertie et la réduction de dimension en ACP.','','On remplace les variables quantitatives par des combinaisons linéaires orthogonales, ordonnées par variance expliquée. L’inertie totale est la somme des variances. Conserver les premiers axes maximise l’inertie représentée à dimension fixée. La classe ne participe pas à ce calcul.'],
 ['3.1',4,'Décris le principe du k-NN et l’influence de k.','','Je standardise les variables avec le train, mesure les distances aux observations étiquetées et utilise un vote majoritaire parmi les k plus proches. Un petit k suit le bruit. Un grand k lisse les frontières et peut masquer une classe minoritaire. Je règle k par validation croisée.'],
 ['3.2',6,'Donne un avantage et un inconvénient des arbres de décision.','','Chaque prédiction se justifie par des règles successives sur les variables, utiles au dialogue avec les techniciens. Un arbre profond peut mémoriser le train. Je contrôle sa profondeur ou son élagage sur validation.'],
 ['4.1–2',7,'Définis la matrice puis calcule et interprète précision, rappel et spécificité.',mat,
 'La matrice croise classes prédites en lignes et réelles en colonnes. '+(b?'VP = 35, FP = 15, FN = 8, VN = 42. Précision = 35/50 = 70 %. Rappel = 35/43 ≈ 81,40 %. Spécificité = 42/57 ≈ 73,68 %.':'VP = 45, FP = 12, FN = 6, VN = 37. Précision = 45/57 ≈ 78,95 %. Rappel = 45/51 ≈ 88,24 %. Spécificité = 37/49 ≈ 75,51 %.')+' Ces taux mesurent, respectivement, les alertes justifiées, les défauts retrouvés et les cas normaux reconnus.'],
 ['4.3',8,'Quand privilégier le rappel à la précision ?',mat,'Quand une panne non détectée est bien plus coûteuse qu’une inspection inutile. Un rappel élevé signifie peu de faux négatifs parmi les défauts réels. Je surveille néanmoins le nombre d’alertes et leur précision pour ne pas saturer l’équipe.'],
 ['5.1',3,`CP1 explique ${inertia} % de la variance${b?' et est positivement corrélée avec X1 et X2':''}. Interprète et situe les individus.`,points,
 `Sur cet axe, ${inertia} % de la dispersion est représentée, ${100-inertia} % reste hors de l’axe. ${b?'Les deux corrélations positives donnent un sens croissant commun.':'Le pourcentage seul ne donne pas les coefficients de CP1. Si l’axe suit les deux mesures dans le sens croissant, on obtient la lecture suivante.'} A et B sont du côté des faibles valeurs, C est intermédiaire et D et E sont du côté des valeurs élevées. L’inertie ne mesure pas un taux de réussite.`],
 ['5.2',4,'Identifie les trois plus proches voisins de D. Peut-on donner la classe prédite ?',points,
 `Dans le plan fourni, en distance euclidienne, D est exclu. Les distances par ordre croissant sont ${rows.slice(1).map(o=>o.id+' ≈ '+o.dist.toFixed(3).replace('.',',')).join(', ')}. Les trois premiers votent. Le sujet ne donne pas leurs étiquettes, donc la classe exacte ne peut pas être déterminée. Pour un vote sur CP1 seule, il faudrait préciser les scores ou la projection.`],
 ...(!b?[['5.3',5,'Quel est l’intérêt de l’ACP avant une classification ?','','L’ACP peut réduire les redondances et les dimensions parasites dans la distance. Elle ignore la cible et peut supprimer une direction discriminante. Je compare donc les scores, à protocole identique, avec et sans ACP.']]:[])]
}
let memory
const courseLink=(dest,label,cls='')=>go('classification'+(dest?'/'+dest:''),label,cls)
const marks=['chart-no-axes-column','files','layers','target','grid-2x2','check-check','blocks','calculator','focus']
const badge=i=>`<span class="labico tone${i%3}">${icon(marks[i],22)}</span>`
const qCount=()=>Object.values(memory.passed).filter(Boolean).length
const quizCount=()=>quiz.flat().length
const totalPractice=()=>exams.reduce((acc,_,i)=>acc+questionsFor(i).length,0)
const crumb=()=>courseLink('',icon('chevron-left',16)+'Classification','link')
const pathTo=(i,j=0)=>'annales/'+i+'/'+j
function dash(){
 const next=quiz.findIndex((qs,i)=>qs.some((_,j)=>!memory.passed[i+'-'+j]))
 const complete=Object.values(memory.marks).filter(x=>x==='ok').length
 const chart=classData.Iris
 const scatter=chart.xy.map(([x,y],i)=>`<circle cx="${179+39*x}" cy="${100-34*y}" r="4.3" fill="${['#694ce1','#00887c','#ef8052'][chart.y[i]]}" stroke="#fff" stroke-width="1" opacity=".91"/>`).join('')
 return `<section class="study-hero"><div><small>SY40 &nbsp; / &nbsp; ANALYSE DE DONNÉES</small><h1>Classification</h1><p>Lis les graphiques, manipule les paramètres et entraîne-toi à expliquer une sortie R.</p>
 <div class="practice-actions">${courseLink(labNames[max0(next)],icon('play',16)+(qCount()?'Continuer':'Commencer'),'btn primary')}${courseLink('annales','Finaux · '+totalPractice()+' questions','btn')}</div></div>
 <svg viewBox="0 0 360 218" role="img" aria-label="Projection des 150 iris sur les deux premières composantes"><defs><pattern id="dotsPca" width="23" height="23" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#b9afe5"/></pattern></defs><rect x="4" y="5" width="344" height="198" rx="28" fill="url(#dotsPca)"/><path d="M25 100H342M179 11V191" stroke="#958bbd" stroke-dasharray="4 5"/>${scatter}<text x="332" y="212" fill="#615493" text-anchor="end" font-size="12">Iris · PC1 × PC2</text></svg></section>
 <div class="study-h"><h2>Parcours de révision</h2><small>${qCount()} / ${quizCount()} quiz réussis</small></div>
 <div class="study-grid">${lessons.map(([summary],i)=>courseLink(labNames[i],`<div>${badge(i)}<small>${String(i+1).padStart(2,'0')} · ${quiz[i].filter((_,j)=>memory.passed[i+'-'+j]).length}/2</small></div><h3>${labels[i]}</h3><p>${summary}</p><small>${ref[i]} ${icon('chevron-right',15)}</small>`,'study-card')).join('')}</div>
 <div class="study-h"><h2>Les questions des finaux</h2><small>${complete} / ${totalPractice()} maîtrisées</small></div>
 ${examCards()}
 ${part('Sur quoi insister ?',para('<b>Dans les trois sujets</b>, prépare les données, justifie l’ACP et interprète les résultats d’un classifieur. Les groupes A et B suivent le même plan. Ils insistent sur la surveillance, k-NN, les arbres et les dénominateurs de la matrice. A24 demande surtout une lecture de graphiques et de sorties R.',
 'Pour chaque figure, décris les axes, cite un chiffre précis, propose une interprétation et précise sa limite. Le parcours couvre uniquement la partie classification.'))}
 ${sources()}`
}
const max0=i=>Math.max(0,i)
function sources(){
 return fold('Supports et méthode',para('Cours 1, introduction à l’analyse des données de surveillance, et cours ACP de SY40. TD1 du moteur, TD2 Iris et Skulls avec leurs scripts R, TD3 Wine et son code, TP maintenance et notebook AI4I. Les figures numérotées proviennent du final A24.',
 'Les finaux fournis ne contiennent pas de corrigé officiel de classification. Les réponses guidées sont des propositions pédagogiques fondées sur leurs données. Les résultats des expériences sont calculés dans R. Le code est fourni pour les reproduire.')+
 '<div class="practice-actions"><a class="link" href="classification/reproduire.R" download>Télécharger les calculs R</a><a class="link" href="https://rpubs.com/victordrd/AI4I" target="_blank" rel="noopener">Notebook AI4I ↗</a></div>')
}
function examCards(){
 return `<div class="study-grid">${exams.map((label,i)=>{
 const qs=questionsFor(i),first=qs.findIndex((_,j)=>memory.marks[i+'-'+j]!=='ok')
 return courseLink(pathTo(i,max0(first)),`<small>${qs.length} questions ${icon('chevron-right',17)}</small><h3>${label}</h3><p>${['Diabetes · 12 figures R à commenter','Serveurs · surveillance et prédiction','Turbine · capteurs et maintenance'][i]}</p><small>${qs.filter((_,j)=>memory.marks[i+'-'+j]==='ok').length} maîtrisées</small>`,'study-card')
 }).join('')}</div>`
}
function practice(parts){
 const set=Number(parts[2]),j=Number(parts[3])
 if(!exams[set]||!Number.isInteger(set)||!Number.isInteger(j)||!questionsFor(set)[j]){
  return `${crumb()}<h1>S’entraîner aux finaux</h1>${para('Choisis un sujet, rédige ton interprétation puis compare-la à la proposition. Tes réponses restent sur cet appareil.')}${examCards()}<div class="study-h"><h2>À retravailler</h2></div>${exams.flatMap((e,i)=>questionsFor(i).map(([id,,t],k)=>memory.marks[i+'-'+k]==='retry'?courseLink(pathTo(i,k),e+' · '+id+' · '+t,'practice-retry'):'')).join('')||'<p>Aucune question signalée.</p>'}${sources()}`
 }
 const qs=questionsFor(set),[id,i,prompt,visual,sample]=qs[j],key=set+'-'+j
 return `<div class="study-h">${courseLink('annales',icon('chevron-left',16)+'Tous les finaux','link')}<small>Question ${j+1} / ${qs.length}</small></div>
 <h1>${exams[set]} <span>· ${id}</span></h1>
 <div class="step-nav">${qs.map(([nr],k)=>courseLink(pathTo(set,k),nr,(k===j?'here ': ' ')+(memory.marks[set+'-'+k]||''))).join('')}</div>
 <section class="panel practice"><h2>${prompt}</h2>${visual}
 <label for="draft-practice">Ton interprétation</label><textarea rows="5" id="draft-practice" placeholder="Décris ce que tu observes, cite une valeur et précise la limite de ton interprétation.">${esc(memory.drafts[key])}</textarea>
 <details class="inspect sample"><summary>Comparer avec une réponse possible</summary><small>Proposition pédagogique · Aucun corrigé officiel fourni pour cette partie</small><p>${sample}</p>
 <div class="practice-actions">${['retry','ok'].map((m,n)=>`<button class="btn" aria-pressed="${memory.marks[key]===m}" data-mark="${m}">${icon(n?'check':'rotate-ccw',16)}${n?'Maîtrisée':'À retravailler'}</button>`).join('')}</div></details>
 ${courseLink(labNames[i],icon('notebook-text',17)+'Revoir le cours · '+labels[i],'link')}</section>
 <div class="study-h">${j?courseLink(pathTo(set,j-1),'Précédente','btn'):'<span></span>'}${courseLink(qs[j+1]?pathTo(set,j+1):'annales',qs[j+1]?'Question suivante':'Bilan des finaux','btn primary')}</div>`
}
function lesson(i){
 const refs=exams.flatMap((e,s)=>questionsFor(s).map(([id,topic],j)=>topic===i?courseLink(pathTo(s,j),e+' · '+id,'btn'):'')).join('')
 return `<div class="study-h">${crumb()}<select aria-label="Changer de leçon" id="step-select">${labels.map((t,j)=>`<option value="${labNames[j]}" ${j===i?'selected':''}>${j+1}. ${t}</option>`).join('')}</select></div>
 <small>ATELIER ${i+1} / 9 &nbsp; · &nbsp; ${ref[i]}</small>
 <h1>${labels[i]}</h1><p class="study-lead">${lessons[i][1]}</p>
 <section id="class-lab" class="panel"></section>
 <div class="reading">${lessons[i][2]()}
 ${part('Vérifie ta compréhension',quiz[i].map(([q,a,b],j)=>`<div class="mini-quiz" data-quiz="${j}"><strong>${q}</strong><div class="practice-actions">${[a,b].map((v,k)=>`<button class="btn" data-option="${k}">${v}</button>`).join('')}</div><div role="status">${memory.passed[i+'-'+j]?'✓ Déjà réussi':''}</div></div>`).join(''))}
 ${refs?part('Entraîne-toi sur les sujets',`<div class="practice-actions">${refs}</div>`):''}
 <div class="study-h">${i?courseLink(labNames[i-1],'Précédent','btn'):crumb()}${courseLink(labNames[i+1]||'annales',i===8?'Passer aux finaux':'Atelier suivant','btn primary')}</div></div>`
}
function open(path){
 memory=state.classification??={passed:{},drafts:{},marks:{}}
 const parts=path.split('/'),i=labNames.indexOf(parts[1])
 main.innerHTML=`<div class="study">${i>=0?lesson(i):parts[1]==='annales'?practice(parts):dash()}</div>`
 const el=main.firstElementChild
 if(i>=0){
  mount(i)
  el.querySelector('#step-select').onchange=e=>location.hash='classification/'+e.target.value
  el.querySelectorAll('[data-quiz]').forEach(block=>{
   const j=+block.dataset.quiz
   block.onclick=e=>{
    const b=e.target.closest('[data-option]');if(!b)return
    const [,,,why,right=0]=quiz[i][j],good=right===+b.dataset.option
    block.querySelectorAll('button').forEach(t=>t.classList.remove('correct','wrong'))
    b.classList.add(good?'correct':'wrong')
    block.querySelector('[role=status]').textContent=(good?'Exact. ':'À revoir. ')+why
    memory.passed[i+'-'+j]=good;save()
   }
  })
 }
 const draft=el.querySelector('#draft-practice')
 if(draft){
  const key=Number(parts[2])+'-'+Number(parts[3])
  draft.oninput=()=>{memory.drafts[key]=draft.value;save()}
  el.querySelectorAll('[data-mark]').forEach(b=>b.onclick=()=>{
   const value=b.dataset.mark
   memory.marks[key]=memory.marks[key]===value?'':value;save();topbar('cours')
   el.querySelectorAll('[data-mark]').forEach(t=>t.setAttribute('aria-pressed',memory.marks[key]===t.dataset.mark))
   el.querySelector('.here').className='here '+memory.marks[key]
  })
 }
}
function overview(){
 const marks=state.classification?.marks||{}
 const count=type=>Object.values(marks).filter(x=>x===type).length
 const todo=exams.flatMap((e,i)=>questionsFor(i).map(([id,,t],j)=>marks[i+'-'+j]==='retry'?courseLink(pathTo(i,j),e+' · '+id+' · '+t,'practice-retry'):'')).join('')
 const passed=Object.values(state.classification?.passed||{}).filter(Boolean).length
 return {done:count('ok'),retry:count('retry'),all:totalPractice(),todo,summary:courseLink('',icon('notebook-text',22)+'<div><strong>Classification</strong><small>'+count('ok')+' / '+totalPractice()+' questions maîtrisées · '+passed+' / '+quizCount()+' quiz réussis</small></div>'+icon('chevron-right'),'class-entry')}
}
return {open,overview}
})()
