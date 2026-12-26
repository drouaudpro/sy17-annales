{
const exercise=session({
 code:'CL02',prefix:'c25',year:2025,kind:'Examen final',duration:'2 h 30',title:'Conditionnement, entreposage et manutention',
 info:'3 parties de 8 points. Le sujet propose 24 points pour une note sur 20 et permet de choisir les exercices.',
 parts:[
 ['Conditionnement et emballage',8,'Le chargement du véhicule vaut 4,5 points. Travaille le volume, la capacité et la justification du plan de chargement, puis la formulation du problème d’emballage.'],
 ['Entreposage',8,'Compare les deux équipements à partir des temps de cycle. Revois ensuite les distances entre séquences et le choix d’une politique de stockage.'],
 ['Manutention',8,'Le pont roulant et la flotte de chariots valent 7 points ensemble. Exerce-toi à tracer les cycles et à interpréter les taux d’utilisation.']
 ]})
exercise('1.1','Emballage multi-objectifs','blocks',3.5,
 'EcoPackTroyes regroupe cinq produits dans des emballages de différents types. Il faut maîtriser le coût et les émissions. Chaque type est disponible en quantité suffisante. On indice les emballages de 1 à m. Deux produits inflammables ne peuvent pas partager un carton.\n#Produit|Volume (dm³)|Catégorie|Incompatible;1 · Parfum|2,0|Inflammable|3;2 · Crème hydratante|1,5|Standard|—;3 · Vernis|0,8|Inflammable|1;4 · Savon|3,0|Standard|—;5 · Déodorant|1,2|Sous pression|—\nLe volume total est de 8,5 dm³.\n#Type|Capacité (dm³)|Coût (€)|CO₂ (kg);A · Standard|10|0,80|0,35;B · Renforcé|8|1,50|0,50;C · Éco-recyclé|12|2,20|0,08',[
 ['Variables de décision',1,'Définis xᵢⱼ et explique x₂₃ = 1. Pourquoi faut-il une deuxième variable binaire yⱼ ? Définis-la et interprète y₅ = 0. Pour m = 5, combien de variables de chaque type faut-il ?',
 'xᵢⱼ vaut 1 si le produit i est dans l’emballage j, et 0 sinon. x₂₃ = 1 place donc la crème hydratante dans l’emballage 3.\nyⱼ vaut 1 si l’emballage j est ouvert et utilisé. y₅ = 0 indique que le cinquième reste vide.\n=5 × 5 = 25 variables xᵢⱼ et 5 variables yⱼ.'],
 ['Fonctions objectifs',1,'Écris les objectifs f₁ et f₂ qui minimisent le coût et les émissions, à partir de cⱼ et eⱼ. Compare un carton A à un carton C pour les produits compatibles. Calcule les deux objectifs et explique le compromis.',
 '=f₁ = ∑ⱼ cⱼ yⱼ et f₂ = ∑ⱼ eⱼ yⱼ, pour j de 1 à m.\n#Solution|Coût|Émissions;Carton A|0,80 €|0,35 kg de CO₂;Carton C|2,20 €|0,08 kg de CO₂\nA est plus économique et C émet moins de CO₂. Les objectifs sont en conflit, ce qui conduit à rechercher un front de Pareto.'],
 ['Contraintes du modèle',1.5,'Formule quatre contraintes. Pour l’affectation unique, teste x₁₂ = x₁₄ = 1. Pour la capacité, vérifie si A peut contenir 1, 2 et 4. Lie ensuite affectation et activation. Enfin, exprime l’incompatibilité de 1 et 3 et dis si parfum et savon peuvent être réunis.',
 '<b>Affectation.</b> Pour tout i, ∑ⱼ xᵢⱼ = 1. Dans le test, la somme vaut 2 et la contrainte est violée.\n<b>Capacité.</b> Pour tout j, ∑ᵢ vᵢ xᵢⱼ ≤ Cⱼ yⱼ. Les produits 1, 2 et 4 occupent 2 + 1,5 + 3 = 6,5 dm³, ce qui tient dans 10 dm³.\n<b>Activation.</b> xᵢⱼ ≤ yⱼ pour tout i, j.\n<b>Incompatibilité.</b> x₁ⱼ + x₃ⱼ ≤ 1 pour tout j. Cette restriction laisse le parfum et le savon compatibles.']
])
exercise('1.2','Chargement du véhicule','truck',4.5,
 'Livraisons dans l’ordre C1, C2, C3. Le camion se charge à l’arrière et mesure 6 × 2,5 × 2,5 m. Sa charge maximale est de 500 kg. Chaque colis occupe toute la largeur. Pose-le au sol ou sur un support empilable en respectant sa charge maximale. Le miroir doit être en haut ou isolé.\n#Colis|L × H (m)|Masse (kg)|Charge admise|Fragile;C1.1 Armoire|2 × 1,5|45|Aucune|Oui;C1.2 Table|1,5 × 1|35|50 kg|Non;C1.3 Chaises|1 × 1|20|30 kg|Non;C2.1 Canapé|2 × 1|55|Aucune|Non;C2.2 Buffet|2 × 1|50|40 kg|Oui;C3.1 Lit|2 × 0,5|40|80 kg|Non;C3.2 Matelas|2 × 0,5|25|Aucune|Oui;C3.3 Commode|1 × 1|35|25 kg|Oui;C3.4 Miroir|1 × 1,5|15|Aucune|Très fragile',[
 ['Accès aux colis',.5,'Quel principe logistique permet de rendre les commandes accessibles dans l’ordre de livraison ?','Applique le principe LIFO, dernier entré, premier sorti. Charge C3 au fond, puis C2, puis C1 près de la porte pour le décharger en premier.'],
 ['Faisabilité du chargement',1.5,'Calcule le volume total et le taux de remplissage théorique. Vérifie la limite de poids, puis identifie la contrainte la plus forte.',
 'Les commandes occupent respectivement 13,75 m³, 10 m³ et 11,25 m³.\n=Volume total = 35 m³. Capacité = 6 × 2,5 × 2,5 = 37,5 m³.\nLe taux de remplissage est de 35 / 37,5 ≈ 93,3 %. Les colis pèsent 320 kg au total pour 500 kg autorisés, soit 64 %. Le volume est donc le facteur limitant.',{extra:'c25-12-2b'}],
 ['Plan de chargement',2.5,'Dessine un agencement des neuf colis, fond à gauche, porte à droite. Chaque case représente 0,5 m. Vérifie deux empilements critiques, explique comment tu protèges le miroir et donne la longueur totale utilisée au sol.',
 'Le corrigé valorise une logique LIFO cohérente, les charges lourdes en bas et les objets fragiles en haut. Il examine notamment une charge de 35 + 15 + 25 = 75 kg pour les 80 kg admis sur le lit.\nIl souligne aussi la difficulté de positionner le canapé et le buffet sur les deux mètres prévus pour C2. Les différentes hypothèses figurent dans l’extrait.',
 {truck:true,note:'Le corrigé discute plusieurs pistes sans valider de plan complet pour les neuf colis ni de longueur finale. Le calcul de charge ne suffit pas à valider un agencement.'}]
])
exercise('2.1','Choix d’un équipement de stockage','factory',3.5,
 'La zone de 20 m de long et 8 m de haut contient une référence par casier. La navette sur rail et son ascenseur effectuent les mouvements successivement. L’AS/RS les réalise simultanément.\n#Paramètre|A · Rail|B · AS/RS;Vitesse horizontale|2 m/s|4 m/s;Vitesse verticale|1 m/s|2 m/s;Prise ou dépose|8 s|6 s;Disponibilité|85 %|95 %;Achat|80 000 €|150 000 €;Entretien annuel|2 000 €|3 500 €;Durée de vie|10 ans|12 ans\n=Tₓ = L/vₓ, Tᵧ = H/vᵧ, Tₘₐₓ = max(Tₓ,Tᵧ), b = min(Tₓ,Tᵧ)/Tₘₐₓ\nMultiplie les facteurs du tableau par Tₘₐₓ pour obtenir les temps moyens.\n#Trajet|Manhattan|Tchebychev;Origine → casier|1/2 + b/2|1/2 + b²/6;Entre deux casiers|1/3 + b/3|1/3 + b²/6 − b³/30',[
 ['Modélisation cinématique',1,'Associe chaque équipement à la distance de Manhattan ou de Tchebychev. Quel intérêt présente la normalisation en temps sur une zone 1 × b ? Décris la trajectoire de l’AS/RS dans ce repère.',
 'La navette sur rail suit la distance de Manhattan car les mouvements se succèdent. L’AS/RS suit celle de Tchebychev car les axes se déplacent simultanément.\n=Rail · Δx + Δy &nbsp; / &nbsp; AS/RS · max(Δx, Δy)\nNormaliser permet de réutiliser les mêmes formules indépendamment des dimensions. Le corrigé décrit une diagonale dans le repère normalisé.'],
 ['Temps de cycle double',1,'Détermine Tₓ, Tᵧ, Tₘₐₓ et b pour chaque équipement. Calcule les temps moyens de l’origine à un casier, entre deux casiers et pour un cycle double.',
 '#Paramètre|Rail|AS/RS;Tₓ|10 s|5 s;Tᵧ|8 s|4 s;Tₘₐₓ|10 s|5 s;b|0,8|0,8;Origine → casier|9 s|3,03 s;Entre casiers|6 s|2,11 s;Cycle double|40 s|20,17 s\nLe cycle comprend l’aller, la prise, le déplacement entre casiers, la dépose et le retour.\n=Rail · 9 + 8 + 6 + 8 + 9 = 40 s\n=AS/RS · 3,03 + 6 + 2,11 + 6 + 3,03 = 20,17 s',
 {grid:['Paramètre|Rail|AS/RS','Tₓ (s)','Tᵧ (s)','Tₘₐₓ (s)','b','Origine → casier (s)','Entre casiers (s)','Cycle double (s)']}],
 ['Débit effectif',.5,'Calcule le débit horaire en cycles doubles de chaque équipement en tenant compte de sa disponibilité.',
 'Le rail assure 3 600 / 40 = 90 cycles/h, soit environ 76,5 à 85 % de disponibilité.\nL’AS/RS assure environ 178 cycles/h, soit environ 169 à 95 % de disponibilité.'],
 ['Coût et recommandation',1,'Calcule le coût d’acquisition et de maintenance sur dix ans pour chaque équipement. Compare le coût et la productivité, puis argumente ton choix.',
 'Le corrigé recommande l’AS/RS. Son prix d’achat de 150 000 € est inférieur au double des 80 000 € du rail, pour un débit effectif supérieur au double et une disponibilité plus élevée.',
 {note:'Le corrigé regroupe la recommandation avec la question 2.1.3. Il ne chiffre pas le coût total sur dix ans demandé ici.'}]
])
exercise('2.2','Réorganisation du stock','grid-2x2',2.5,
 'Six emplacements contiennent des pièces automobiles. A et B désignent des freins, C et D des filtres, E les bougies et F une courroie. A et B, comme C et D, sont souvent commandés ensemble.\n#Emplacement|E1|E2|E3|E4|E5|E6;Actuel|C|A|D|B|F|E;Cible|A|B|C|D|E|F',[
 ['Distance de Hamming',1,'Combien de positions diffèrent entre les deux séquences ? Pourquoi cette distance est-elle mal adaptée à la planification des mouvements physiques ?',
 'Les six positions diffèrent. La distance de Hamming vaut donc 6. Elle ne distingue pas un décalage d’une permutation par paires et traduit mal l’effort physique de réorganisation.',{num:6}],
 ['Distance de Levenshtein',1.5,'Complète la matrice, lis la distance en bas à droite et décris une suite d’opérations. Chaque insertion, suppression ou substitution coûte 1. Pour chaque case, prends le minimum entre la case du haut + 1, celle de gauche + 1 et la diagonale + 0 si les symboles sont identiques ou + 1 sinon.',
 'Le corrigé évoque une distance probable de 4 ou 5 opérations selon la pondération des substitutions. Il évoque notamment les permutations de C avec A et de D avec B.',
 {grid:['Source / Cible|∅|A|B|C|D|E|F','∅|0|1|2|3|4|5|6','C|1','A|2','D|3','B|4','F|5','E|6'],note:'Le document ne fournit ni matrice résolue ni distance exacte. Les permutations citées sont des pistes, pas une séquence complète validée.'}]
])
exercise('2.3','Politique de stockage et zonage','layers',2,
 'L’entrepôt pharmaceutique applique les bonnes pratiques de distribution. L’analyse ABC concerne la zone standard entre 15 et 25 °C. Les produits thermosensibles, stupéfiants et produits dangereux ont leurs propres zones.\n#Classe|Références|Mouvements|Rotation annuelle;A|15 %|70 %|24;B|25 %|22 %|8;C|60 %|8 %|2',[
 ['Comparer les politiques',1,'Compare avantages et limites du stockage dédié, banalisé et par classes ABC. Recommande une politique pour la zone standard en une phrase.',
 '#Politique|Avantage|Limite;Dédié|Gestion visuelle simple|Perte de place;Banalisé|Compaction de l’espace|WMS rigoureux et fragmentation;Classes ABC|Compromis trajet et espace|Gestion des zones\nLe corrigé recommande ABC, avec la zone A près du départ pour concilier traçabilité et efficacité.',{grid:['Politique|Avantages|Limites','Dédié','Banalisé','Par classes']}],
 ['Gestion de la péremption',1,'Quelle règle appliquer aux sorties de médicaments périssables ? Donne deux mesures concrètes pour l’intégrer dans l’entrepôt.',
 'Applique la règle FEFO (First Expired, First Out). Les lots dont la date de péremption est la plus proche sortent en premier. Utilise des étiquettes de couleur par année ou mois et bloque les lots périmés dans le WMS.']
])
exercise('3.1','Ordonnancement du pont roulant','factory',4,
 'Une ligne de galvanoplastie est desservie par un seul pont roulant. Chaque bain accueille au plus une pièce. La contrainte no-wait impose le retrait dès la fin du traitement. Le transport chargé relie une position à la suivante. Le retour à vide mène à la précédente.\n#Position|Traitement (min)|Transport chargé (min)|Retour à vide (min);0 · I/O|—|3|—;1 · Dégraissage|5|2|3;2 · Rinçage|3|2|2;3 · Nickelage|7|2|2;4 · Passivation|4|4|2',[
 ['Bornes du temps de cycle',1.5,'Additionne les durées données pour chaque ligne puis prends le maximum pour obtenir Tₘᵢₙ. Explique cette borne physique. Calcule Tₘₐₓ pour une seule pièce sans parallélisme et précise quand cette borne est atteinte.',
 'Les totaux successifs valent 11, 12, 14 et 15 min. L’occupation maximale d’une ressource impose donc Tₘᵢₙ = 15 min. Le goulot comprend le traitement et les manutentions associées.\nSans chevauchement, le traitement est séquentiel. Le corrigé donne la borne supérieure suivante.\n=Tₘₐₓ = 3 + 5 + 2 + 3 + 2 + 7 + 2 + 4 + 4 = 32 min',
 {grid:['i|d précédent|t|d|r|Total','1|0|3|5|3','2|5|2|3|2','3|3|2|7|2','4|7|2|4|2']}],
 ['Gantt cyclique',1.5,'Levner-Kats donne un cycle de 28 minutes, avec les mouvements 0 à 4 aux instants cumulés (0, 3, 10, 15, 24). Trace les déplacements du pont sur un diagramme de Gantt de 0 à 60 min.',
 'Pour le premier cycle, les départs ont lieu à 0, 3, 10, 15 et 24 min. Pour le second, ils ont lieu à 28, 31, 38, 43 et 52 min. À chaque départ, trace un bloc de transport chargé de la durée correspondante.',{gantt:true}],
 ['Débit et coût énergétique',1,'Calcule le débit horaire pour un cycle de 28 min. Sur une journée de 8 h, le pont est actif 65 % du temps. Il consomme 2,5 kW en mouvement et 0,3 kW en attente. L’électricité vaut 0,15 €/kWh. Quel est le coût journalier ?',
 '=Débit = 60 / 28 ≈ 2,14 pièces par heure\nLe pont est actif pendant 5,2 h et attend pendant 2,8 h.\n=Énergie = 5,2 × 2,5 + 2,8 × 0,3 = 13,84 kWh\n=Coût journalier ≈ 2,08 €']
])
exercise('3.2','Dimensionnement de la flotte de chariots','truck',3,
 'Les temps de manutention observés sont 22, 26, 23, 25, 24, 28, 21 et 23 minutes. L’étude des arrivées porte sur 80 heures.\n#Arrivées par heure|0|2|4|6|8;Créneaux|4|18|22|24|12\n#Chariots|P₀|File Lq|Attente (min)|ρ;2|0,02|18,5|222|0,91;3|0,08|2,1|25|0,61;4|0,12|0,35|4,2|0,45;5|0,14|0,06|0,7|0,36\nChaque chariot coûte 22 €/h, opérateur compris. L’attente d’une palette coûte 40 €/h.\n=Formulaire · ρ = λ/(sµ), Wq = Lq/λ, L = Lq + λ/µ, W = Wq + 1/µ.',[
 ['Taux d’arrivée et de service',.5,'À partir des observations, détermine le taux d’arrivée λ et le taux de service µ.',
 'La moyenne pondérée des arrivées donne λ = 364 / 80 = 4,55 arrivées par heure. Le temps moyen de service est de 24 min, soit µ = 60 / 24 = 2,5 services par heure.'],
 ['Stabilité de la file',.5,'Combien faut-il de chariots au minimum pour éviter l’engorgement ? Justifie avec la condition de stabilité.',
 '=λ < sµ, donc 4,55 < 2,5s et s > 1,82.\nIl faut au minimum deux chariots.',{num:2,unit:'chariots'}],
 ['Utilisation des chariots',1.5,'Interprète le taux d’utilisation de chaque configuration. Que signifie ρ = 0,91 en pratique ? Quels risques entraîne-t-il ?',
 'Avec deux chariots, les caristes travaillent 91 % du temps. Le moindre aléa peut entraîner une saturation. La file moyenne atteint déjà 18,5 palettes.',{note:'Le corrigé détaille seulement la configuration à deux chariots. Les autres taux figurent dans les données du sujet.'}],
 ['Coût et dimensionnement',.5,'À partir de Tₒccᵤₚ = temps total × λ/(µ × s), calcule les coûts d’attente et d’inactivité pour 3, 4 et 5 chariots. Quelle configuration recommandes-tu ?',
 '=Coût total horaire = 22s + 40 Lq\n#Chariots|Calcul|Total;3|66 + 84|150 €/h;4|88 + 14|102 €/h;5|110 + 2,4|112,4 €/h\nLe corrigé recommande quatre chariots pour le meilleur compromis entre coût et fluidité.',
 {note:'Le corrigé emploie la formule simplifiée du coût de la flotte et de l’attente. Il ne détaille pas le calcul par temps d’occupation demandé dans le sujet.'}]
])
exercise('3.3','QCM avec justification','list-checks',1,'',[
 mcq('Produits incompatibles',.25,'Dix produits de A à J doivent être séparés lorsqu’ils sont incompatibles. À partir du tableau des incompatibilités, donne le nombre minimal d’entrepôts et le modèle qui le justifie.',
 ['Deux entrepôts, graphe biparti et coloration de graphe.','Trois entrepôts, cycle impair A-B-D-F-J-A et coloration de graphe.','Quatre entrepôts, degré du produit J et bin packing.','Trois entrepôts et arbre couvrant minimal.'],'B','Le corrigé retient trois entrepôts. Il invoque le cycle impair et la coloration du graphe.',
 {matrix:['BEJ','ADG','HJ','BF','AI','DJ','B','CI','EHJ','ACFI']}),
 mcq('Stabilité en trois dimensions',.25,'Pourquoi la stabilité est-elle importante dans un problème de bin packing 3D ?',
 ['Maximiser l’espace de stockage.','Éviter les déplacements et basculements pendant le transport.','Réduire les coûts de manutention.','Augmenter la capacité totale du conteneur.'],'B','La contrainte de stabilité assure la sécurité du transport.'),
 mcq('Découpe guillotine',.25,'Quel défi majeur pose la découpe guillotine en deux dimensions ?',
 ['Respecter les limites de volume et de poids.','Garantir des découpes horizontales ou verticales traversantes.','Maximiser les déchets pour éviter les erreurs.','Assurer la compatibilité chimique entre matériaux.'],'B','La technologie de la lame impose une coupe transversale complète.'),
 mcq('Production et stockage',.25,'Dans une approche intégrée tactique et opérationnelle, comment décompose-t-on classiquement la gestion des flux internes ?',
 ['Quantité économique et tournée de véhicules.','Dimensionnement des lots et affectation des emplacements.','Placement 3D et séquencement sur machine unique.','Localisation d’entrepôt et gestion des stocks de sécurité.'],'B','Le lot-sizing détermine la taille des lots de fabrication. L’affectation des emplacements prend en charge le stockage qui en résulte.')
])
}
