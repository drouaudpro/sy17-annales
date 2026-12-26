// Les identifiants suivent l'année, l'exercice et la lettre du corrigé.
const exams=[], questions=[]
let ex
function exercise(id,title,icon,points,body,table='',figure=''){
  ex={id,title,icon,points,body,table,figure,year:2020+Number(id[0]),n:id[1],qs:[]}
  exams.push(ex)
}
function q(title,ask,answer,points=0,num=null,unit='',note=''){
  const letter='abcdefg'[ex.qs.length],id=ex.id+letter
  const data={id,letter,title,ask,answer,points,num,unit,note,ex}
  ex.qs.push(data);questions.push(data)
}
const scale='Les relations A, E, I, O, U et X valent respectivement 16, 8, 4, 2, 1 et −16.'
const cloud='Infrastructure as a Service (IaaS), Platform as a Service (PaaS), Software as a Service (SaaS) et Hardware as a Service (HaaS).'
exercise('51','Lignes de fabrication et questions de cours','factory',5,
'Pour les questions a et b, la ligne comporte cinq stations. Les temps moyens avant panne et les durées moyennes de réparation sont exprimés en cycles de fabrication.',
'Station|1|2|3|4|5;Avant panne|1 000|250|1 000|250|500;Réparation|20|10|50|20|30')
q('Efficacité maximale','Quelle efficacité maximale cette ligne peut-elle atteindre grâce à l’insertion de stocks tampons entre les stations ?',
'Le corrigé retient le plus grand rapport entre la durée moyenne de réparation et le nombre moyen de cycles avant panne. Il s’agit de 20/250, pour la station 4.\n=E<sub>max</sub> = 1 / [1 + max(20/1 000, 10/250, 50/1 000, 20/250, 30/500)]\n=E<sub>max</sub> = 1 / (1 + 20/250) = 250/270 ≈ 0,9259',0,0.9259,'entre 0 et 1')
q('Voisinage d’une solution','On répartit 8 places de stockage entre les stations, avec 2 places par intervalle au départ. En recherche locale, que signifie le voisinage de cette solution initiale ? Donne un exemple.',
'Un voisinage regroupe les solutions proches de la solution courante au sens d’une distance choisie à l’avance. La recherche locale examine ce voisinage et adopte la meilleure solution trouvée si elle améliore la solution courante.\nOn note xᵢ la taille du stock entre les stations i et i + 1. La solution initiale est x⁰ = (2, 2, 2, 2). Un premier voisinage limite chaque écart à une unité, à capacité totale constante.\n=|xᵢ − 2| ≤ 1 pour i = 1, …, 4 et Σᵢ xᵢ = 8\nLe deuxième exemple du corrigé limite la distance euclidienne à un entier k positif, avec la même contrainte de capacité.\n=√[Σᵢ (xᵢ − 2)²] ≤ k et Σᵢ xᵢ = 8')
q('Optimum local','Quelle méthode permet de sortir d’un optimum local ? Explique brièvement son fonctionnement.',
'La recherche taboue conserve la liste des solutions explorées récemment. Elle interdit de les revisiter pendant un certain nombre d’itérations et peut accepter une moins bonne solution hors de cette liste.\nLe recuit simulé peut lui aussi accepter une dégradation. La probabilité d’acceptation dépend d’une température fictive qui diminue au fil des itérations.')
q('Code hybride','Que signifie un code hybride en technologie de groupe ?','Un code hybride associe un sous-code hiérarchique et un sous-code à enchaînement.')
q('Fabrication en cloud','Que signifient la fabrication en réseau et la fabrication orientée services dans le cloud manufacturing ?',
'En réseau, les machines, les logiciels, les matériaux, la main-d’œuvre et l’expertise sont visibles et accessibles sur une plateforme numérique. Plusieurs usines ou ateliers peuvent ainsi fabriquer un même produit ensemble.\nDans la fabrication orientée services, ces ressources deviennent des services virtualisés, accessibles sur Internet à la demande. Le corrigé distingue quatre modèles.\n'+cloud)
exercise('52','Véhicules à guidage automatique','truck',5,
'Dans cet atelier de cinq départements, les VGA roulent à 1 m/s. Chaque chargement ou déchargement prend une minute. Les points P et D désignent le ramassage et la livraison. Suis les traits continus orientés. Le tableau donne les déplacements journaliers, du département en ligne vers celui en colonne.',
'Flux|1|2|3|4|5;1|–|10|0|0|0;2|0|–|10|0|30;3|10|0|–|10|0;4|0|40|0|–|20;5|0|10|0|50|–','Chemin de guidage redessiné d’après la figure 1 du sujet')
q('Plus court chemin','Quelle distance un VGA parcourt-il du point de ramassage P₄ au point de livraison D₅ ?','Le plus court chemin de P₄ à D₅ sur le circuit orienté mesure 70 m.',1,70,'m')
q('Déplacements chargés','Calcule le temps total journalier des déplacements chargés suivant le chemin de guidage donné.',
'La matrice du corrigé indique la distance en mètres pour chaque trajet chargé utilisé.\n#Distance|1|2|3|4|5;1|–|25|–|–|–;2|–|–|10|–|40;3|65|–|–|40|–;4|–|30|–|–|70;5|–|40|–|10|–\nÀ 1 m/s, on additionne les produits de chaque flux par la distance correspondante.\n=10 × 25 + 10 × 10 + 30 × 40 + 10 × 65 + 10 × 40 + 40 × 30 + 20 × 70 + 10 × 40 + 50 × 10 = 6 100 s',2,6100,'s par jour')
q('Retours à vide','Un même VGA assure tous les transports P₁ vers D₂ et P₃ vers D₄, en répétant la séquence P₁, D₂, P₃, D₄. Combien de temps roule-t-il à vide chaque jour ?',
'Le véhicule roule à vide de D₂ à P₃ sur 10 m, puis de D₄ à P₁ sur 25 m. Il effectue chacun de ces trajets dix fois.\n=10 × 10 + 10 × 25 = 350 s',1,350,'s par jour')
q('Dimensionnement du parc','Propose une méthode pour estimer le nombre de VGA nécessaires à toutes les tâches de manutention. Seul le principe est demandé.',
'Sur une même période, par exemple une journée, additionne les temps de déplacement en charge, de déplacement à vide, de chargement, de déchargement et de blocage ou d’attente.\nDivise ce total par le temps de fonctionnement d’un véhicule sur cette période. Arrondis le résultat à l’entier supérieur.',1)
exercise('53','Agencement et graphes planaires','blocks',10,
'L’atelier compte six départements de A à F. Chaque case mesure 10 m × 10 m. Les distances sont rectilignes et tous les coûts hᵢⱼ valent 1 € par charge unitaire et par mètre. Les relations A, E, I, O, U et X valent respectivement 40, 30, 20, 10, 0 et −40. Le tableau donne les flux en charges unitaires.',
'Flux|A|B|C|D|E|F;A|–|1|1|0|0|0;B|3|–|5|0|0|1;C|0|1|–|2|0|0;D|0|2|1|–|2|0;E|0|1|0|0|–|3;F|0|0|1|0|1|–','Relations et plan initial')
q('Score d’adjacence','Calcule le score d’adjacence du plan initial.',
'Les neuf paires adjacentes sont AB, AC, AE, BD, BE, BF, CE, DF et EF. Leurs relations respectives sont I, I, U, I, E, U, E, O et A.\n=STPA = V(A) + 2 V(E) + 3 V(I) + V(O) + 2 V(U)\n=40 + 2 × 30 + 3 × 20 + 10 + 2 × 0 = 170',1,170,'points')
q('Graphe planaire','Dessine un graphe planaire représentant le plan initial.',
'Le graphe du corrigé place A, B et D sur la ligne supérieure, puis C, E et F en dessous. Les deux diagonales relient A à E et B à F.\n@53b',1)
q('Maximalité','Le graphe obtenu en b est-il un graphe planaire maximal ? Justifie ta réponse.',
'Non. Le graphe possède 9 arcs, soit moins que les 3M − 6 arcs d’un graphe planaire maximal pour M = 6 sommets.',1)
q('Graphe dual et plan de masse','Dessine le graphe dual du graphe obtenu en b et le plan de masse correspondant.',
'Le corrigé repère les faces autour des départements et du sommet extérieur EX. Il présente ensuite le dual et le plan de masse correspondant.\n@53d',1)
q('Échange de A et B','Faut-il échanger A et B pour améliorer le score d’adjacence du plan initial ? Justifie ta réponse.',
'Non. Après simplification, les relations BC, AD et AF remplacent AC, BD et BF dans le calcul de la variation.\n=ΔSTPA = V(X) + V(U) + V(A) − [V(I) + V(I) + V(U)] = −40\nLe score diminue de 40 points.',2)
q('Remplacement d’arcs','Applique la méthode de remplacement d’arcs pour améliorer le plan initial.',
'Deux substitutions sont possibles au départ, AE par BC et BF par DE. Seule la seconde est profitable.\n@53f\nAprès le remplacement de BF par DE, les possibilités sont AE par BC, BE par AD et DE par BF. Aucune n’améliore le plan. La méthode s’arrête ici.\n@53f2',2)
q('Coût de manutention','L’échange de A et B dans le plan initial est-il profitable en termes de coût de manutention ? Justifie ta réponse.',
'Oui. Le corrigé utilise les distances suivantes en mètres.\n#Distance|A|B|C|D|E|F;A|–|40|30|70|40|80;B|40|–|70|30|40|40\nLes termes sont regroupés par département j, de C à F.\n=ΔC = Σⱼ (f<sub>Bj</sub> − f<sub>Aj</sub>) × (d<sub>Aj</sub> − d<sub>Bj</sub>)\n=(5 − 1)(30 − 70) + (0 − 0)(70 − 30) + (0 − 0)(40 − 40) + (1 − 0)(80 − 40)\n=−160 + 40 = −120 €\nL’échange réduit le coût de manutention de 120 €.',2)

exercise('41','Fiabilité et stocks tampons','factory',4,
'Une ligne automatique de six stations fonctionne 8 h par jour. Le cycle dure 20 s. Chaque station fonctionne en moyenne 250 cycles avant une panne. Le réparateur met en moyenne 10 min à remettre une station en service.')
q('Production sans stock','Estime le nombre d’unités produites par jour en l’absence de stock tampon.',
'Le corrigé prend p = 1/250 et q = 1/30. L’efficacité de la ligne sans stock est alors donnée par la formule suivante.\n=E₀ = 1 / (1 + 6p/q) = 0,5814\n=Production = 0,5814 × (8 × 3 600 / 20) ≈ 837 unités',0,837,'unités par jour')
q('Charge du réparateur','Quelle est la charge journalière moyenne du réparateur, en minutes ?',
'Le temps de réparation correspond à la fraction de la journée où la ligne est à l’arrêt.\n=(1 − 0,5814) × 8 × 3 600 ≈ 12 055 s ≈ 201 min',0,201,'min')
q('Position du stock','Où placer un stock tampon d’une capacité de cinq unités ?','Le stock tampon se place entre les stations 3 et 4.')
q('Production avec stock','Quel est le taux journalier de production après insertion du stock de cinq unités à l’endroit déterminé en c ?',
'Les stations 1 à 3 forment une première station équivalente et les stations 4 à 6 une seconde. Pour chacune, p′ᵢ = 3p et q′ᵢ = q. Le corrigé pose x = p′ᵢ/q′ᵢ = 0,36, s = 1 et r = p′₂/p′₁ = 1.\n=E<sub>z</sub> = [1 + r − q₂(1 + x) + zq₂(1 + x)] / [(1 + 2x)(1 + r − q₂(1 + x)) + zq₂(1 + x)²] = 0,5943\n=Production = 0,5943 × (8 × 3 600 / 20) ≈ 856 unités',0,856,'unités par jour')
exercise('42','Technologie de groupe et cloud','cloud',2,'Deux questions de cours sur l’organisation de la production et les services de fabrication.')
q('Objectif des îlots','En technologie de groupe, pourquoi regrouper les machines et les pièces lors de l’agencement d’un atelier ou d’une usine ?',
'L’objectif principal est de diviser l’atelier en îlots de fabrication. Chaque groupe de machines constitue un îlot qui fabrique la quasi-totalité des pièces de la famille correspondante. On minimise ainsi les flux de pièces entre îlots.')
q('Modèles de service','Le cloud manufacturing transforme les ressources et les capacités de fabrication en services. Quels sont les quatre principaux modèles de service ?',
'Les quatre modèles de service sont les suivants.\n'+cloud)
exercise('43','Coûts et flux des VGA','truck',4,
'Quatre départements échangent les charges unitaires du tableau journalier. Les longueurs des arcs sont exprimées en centaines de mètres. Les VGA circulent à 0,5 m/s, prennent toujours le plus court chemin et passent une minute à charger ou à décharger. Chaque centaine de mètres coûte 1 € par véhicule. Pᵤ et Dᵤ désignent le ramassage et la livraison. Les flux chargés sont notés fᵤᵥ et les flux à vide inconnus fᴱᵤᵥ.',
'Flux|1|2|3|4;1|0|0|80|0;2|80|0|0|50;3|0|80|0|60;4|40|0|0|0','Longueurs des arcs et chemin de guidage')
q('Coût en charge','Calcule le coût journalier des déplacements chargés sur le chemin de guidage donné.',
'Les plus courts chemins utilisés ont les longueurs suivantes, en centaines de mètres.\n#Trajet|P₁D₃|P₂D₁|P₂D₄|P₃D₂|P₃D₄|P₄D₁;Longueur|3|3|6|9|9|9\nLe coefficient de coût vaut 1. Le corrigé additionne les produits des longueurs par les flux chargés.\n=C = Σᵤ Σ<sub>w≠u</sub> L(Pᵤ,D<sub>w</sub>) × f<sub>uw</sub> = 2 400 €',2,2400,'€')
q('Coût à vide','Exprime le coût des déplacements non chargés en fonction des flux à vide fᴱ<sub>uw</sub>.',
'Pour chaque couple de départements distincts, on multiplie le flux à vide par la longueur du trajet entre la livraison en u et le ramassage en w.\n=C<sub>vide</sub> = Σᵤ Σ<sub>w≠u</sub> L(Dᵤ,P<sub>w</sub>) × fᴱ<sub>uw</sub>\n#D / P|1|2|3|4;1|–|15|12|15;2|12|–|15|18;3|11|9|–|9;4|8|12|3|–',1)
q('Équilibre des flux','Pour chaque département, autant de VGA chargés doivent sortir que de VGA vides doivent entrer. Écris les contraintes linéaires correspondantes.',
'Pour chaque département w, la somme des flux chargés sortants égale celle des flux vides entrants. Les deux sommes portent sur u allant de 1 à 4.\n=Σᵤ f<sub>wu</sub> = Σᵤ fᴱ<sub>uw</sub> pour w = 1, 2, 3, 4',1)
exercise('44','Agencement et scores de proximité','blocks',10,
'Six départements de 200 m × 100 m utilisent la distance rectilinéaire. Les seuls flux bidirectionnels non nuls sont AC et DF (10 chacun), AE et CF (5 chacun). Les coûts symétriques par charge et par mètre valent 2 € pour AC et DF, 3 € pour AE et CF. '+scale,'','Graphique de relations et plan actuel')
q('Coût total et adjacence','Calcule le coût total de manutention et le score d’adjacence STPA du plan actuel.',
'Les distances AC et DF valent 400 m, AE vaut 300 m et CF vaut 100 m. En multipliant chaque distance par le flux et le coût associés, on obtient le coût total.\n=C = 400 × 10 × 2 + 400 × 10 × 2 + 300 × 5 × 3 + 100 × 5 × 3 = 22 000 €\nLes adjacences AB, AD, BC, BE, CF, DE et EF comptent six relations U et une relation I.\n=STPA = 6 × 1 + 4 = 10',2)
q('Recherche locale','Peut-on améliorer le STPA par recherche locale ? Propose un plan et justifie le gain.',
'Le corrigé propose deux échanges possibles à partir du plan initial.\nEn échangeant A et B, les relations AC, AE et BD remplacent BC, BE et AD.\n=ΔSTPA = V(A) + V(I) + V(U) − 3 V(U) = 18\nEn échangeant A et F, les relations FB, FD, AC et AE remplacent AB, AD, FC et FE.\n=ΔSTPA = V(U) + 2 V(A) + V(I) − [3 V(U) + V(I)] = 30',1)
q('Sens d’optimisation du STPD','Faut-il maximiser ou minimiser le score total de proximité pondéré par la distance (STPD) ? Pourquoi ?',
'Il faut minimiser le STPD. Le score additionne, pour chaque paire, le produit de la valeur de relation par la distance. Plus la relation entre deux départements est importante, plus on cherche à les rapprocher.\n=STPD = Σ<sub>i &lt; j</sub> V(rᵢⱼ) × dᵢⱼ',1)
q('Construction d’un plan','Construis un plan initial avec une méthode vue en cours. Donne-lui si possible une forme rectangulaire.',
'En ignorant la relation X, le corrigé obtient les valeurs suivantes.\n#Département|A|B|C|D|E|F;STP|23|5|22|19|8|23\nL’ordre retenu est A, F, C, D, E, B. On place A au centre, puis chaque département suivant à la périphérie du plan partiel.\n#C|A|E;B|F|D',2)
q('Graphe et maximalité','Représente le plan actuel par un graphe planaire. Combien a-t-il d’arcs et de faces ? Est-il maximal ?',
'Le graphe compte 7 arcs et 3 faces. Avec M = 6 sommets, les valeurs correspondant au cas maximal seraient 3M − 6 = 12 arcs et 2M − 4 = 8 faces. Le graphe n’est donc pas maximal.\n@44e',2)
q('Dual et plan de masse','Construis le graphe dual du graphe obtenu en e et transforme-le en plan de masse.',
'Le corrigé indique que le dual reprend la disposition du plan initial de la figure 3. Ce même plan donne le plan de masse demandé.\n#A|B|C;D|E|F',2)

exercise('31','Chemins de guidage des VGA','truck',5,
'Deux départements sont desservis par des véhicules à guidage automatique. Pᵢ est le point de ramassage, Dᵢ celui de livraison. D₁ et D₂ sont confondus. I₁ et I₂ sont les intersections. Les distances sont en mètres. Utilise le chemin orienté de la figure 1b et les flux journaliers du tableau.',
'Flux|Dépt. 1|Dépt. 2;Dépt. 1|–|20;Dépt. 2|5|–','Distances et circuit orienté')
q('Longueurs minimales','Pour chaque couple de départements distincts w et u, calcule les longueurs des plus courts chemins de P<sub>w</sub> à Dᵤ et de D<sub>w</sub> à Pᵤ.',
'Le corrigé distingue les deux trajets chargés et les deux trajets à vide.\n#Trajet|Calcul|Distance;P₁ vers D₂|18 + 5|23 m;P₂ vers D₁|13 + 5|18 m;D₁ vers P₂|3 + 17|20 m;D₂ vers P₁|3 + 12|15 m')
q('Variables de décision','Donne les valeurs des variables de décision Zᵢⱼ, Xᵢⱼʷᵘ et Yᵢⱼʷᵘ du modèle de conception pour les arcs de la figure 1b, avec w et u distincts.',
'Le corrigé identifie les six arcs du circuit pour Z. Il précise ensuite les arcs empruntés par chacun des deux trajets chargés X et des deux trajets à vide Y. Les variables indiquées ci-dessous valent 1.\n@31b')
q('Programmation linéaire','Formule le programme linéaire de détermination des flux à vide. Utilise seulement les deux variables fᴱ₁₂ et fᴱ₂₁.',
'La fonction objectif minimise la distance parcourue à vide. Les contraintes imposent les flux nécessaires dans les deux sens.\n=min fᴱ₁₂ × L(D₁,P₂) + fᴱ₂₁ × L(D₂,P₁)\n=fᴱ₁₂ = f₂₁ = 5 et fᴱ₂₁ = f₁₂ = 20')
q('Flux à vide','Résous le modèle de la question c pour obtenir fᴱ₁₂ et fᴱ₂₁.',
'Le modèle donne 5 déplacements à vide du département 1 vers le 2 et 20 du département 2 vers le 1.\n=fᴱ₁₂ = 5 et fᴱ₂₁ = 20')
q('Distance totale','Calcule la distance totale parcourue par tous les VGA en une journée.',
'On additionne les distances des trajets en charge et à vide, pondérées par leurs flux respectifs.\n=20 × 23 + 5 × 18 + 5 × 20 + 20 × 15 = 950 m',0,950,'m par jour')
exercise('32','Formation des îlots de fabrication','grid-2x2',5,
'Sept produits de deux gammes S et R utilisent cinq types de machines. Le tableau donne les taux d’utilisation hors réglage. Passer d’une gamme à l’autre fait perdre 20 % de capacité. Au sein d’une même gamme, le réglage est nul. Chaque îlot peut réunir au maximum trois machines.',
'Type|S1|S2|S3|R4|R5|R6|R7;A|0,3|0,2|–|–|–|–|–;B|0,2|0,3|0,1|0,2|–|–|–;C|–|0,2|0,4|0,3|–|–|–;D|–|–|–|0,1|0,2|0,4|–;E|–|–|–|–|0,3|–|0,2')
q('Îlots indépendants','Constitue les îlots de façon qu’aucun produit ne passe d’un îlot à l’autre.',
'Le rangement binaire donne l’ordre S2, S1, R4, S3, R5, R6, R7 pour les produits et B, A, C, D, E pour les machines. Avec les réglages, les bornes inférieures sont une machine de chaque type sauf C, qui en exige deux.\nLa méthode à un seul passage aboutit aux trois groupes suivants. Le détail des sept itérations figure dans l’extrait original.\n#Îlot|Machines|Produits;G1|B, A, C|S2, S1, S3;G2|B, C, D|R4, R6;G3|D, E|R5, R7',4)
q('Réduction des machines','Si des produits peuvent circuler entre îlots, propose une formation alternative. Combien de machines peut-on économiser au maximum ?',
'La formation proposée permet de supprimer deux machines, une B et une D. Le produit R4 passe par G1 et G2, et R5 par G2 et G3.\n#Îlot|Machines|Produits;G1|B, C, A|S2, S1, S3, R4;G2|C, D|R4, R5, R6;G3|E|R5, R7',1)
exercise('33','Agencement et graphes planaires','blocks',10,
'L’atelier comporte cinq départements. D1 mesure 40 m × 10 m. D2 et D4 sont des carrés de 20 m de côté. D3 et D5 mesurent 20 m × 10 m. '+scale,'','Relations entre départements et plan actuel')
q('Score d’adjacence','Calcule le score d’adjacence STPA du plan actuel.',
'Les paires adjacentes sont D1–D2, D1–D5, D2–D3, D2–D4, D2–D5, D3–D4 et D4–D5. Les relations sont respectivement I, U, I, U, O, E et U.\n=STPA = 4 + 1 + 4 + 1 + 2 + 8 + 1 = 21',1,21,'points')
q('Échange de départements','Existe-t-il un échange de deux départements qui améliore le STPA ? Propose le nouveau placement et calcule le gain.',
'Il faut échanger D2 et D4. Une fois les termes communs supprimés, seule la relation avec D1 intervient dans la variation.\n=ΔSTPA = V(A) − V(I) = 16 − 4 = 12 > 0',1)
q('Variation du STPD','Si D2 et D4 échangent leurs emplacements, comment varie le score total de proximité pondéré par la distance ? L’échange est-il profitable ?',
'Le corrigé utilise cette matrice triangulaire de distances rectilinéaires.\n#Distance|D1|D2|D3|D4|D5;D1|0|25|40|35|20;D2||0|15|30|25;D3|||0|25|40;D4||||0|15;D5|||||0\n=ΔSTPD = (16 − 4) × 25 + (8 − 4) × 15 + (1 − 2) × 25 + (4 − 16) × 35 + (4 − 8) × 25 + (2 − 1) × 15 = −170\nLe corrigé conclut que l’échange est profitable puisque le STPD est à minimiser.',2,null,'','Le calcul du professeur indique −170, tandis que sa phrase de conclusion indique une diminution de 70. Les deux passages sont conservés dans l’extrait. Il n’y a pas de validation numérique pour cette question.')
q('Graphe planaire','Représente le plan actuel par un graphe planaire et donne son nombre de faces. Ce graphe est-il maximal ?',
'Le graphe possède 5 sommets, 7 arcs et 4 faces. Il n’est pas maximal puisque 3M − 6 = 9 pour M = 5, alors qu’il n’a que 7 arcs.\n@33d',2)
q('Dual et plan de masse','Dessine le dual du graphe obtenu en d, puis transforme-le en plan de masse.',
'Le schéma du corrigé ajoute le sommet extérieur EX et repère les faces f1 à f8. Le second dessin montre le passage au plan de masse.\n@33e\n@33e2',2)
q('Méthode heuristique','Construis un plan initial de l’atelier en appliquant une méthode heuristique du cours de SY17.',
'Les scores indiqués pour D1 à D5 sont respectivement 22, 11, 13, 26 et 4. Le corrigé traite donc les départements dans l’ordre D4, D1, D3, D2, D5. Il illustre l’insertion colonne-somme, puis la construction progressive du plan.\n@33f',2)
