// Une fiche relie les notions du cours aux sous-questions des annales.
const lessons=[]
function lesson(slug,group,name,summary,sources,ids,steps,choices,quiz){
 lessons.push({slug,group,name,summary,sources,ids:ids.split(' '),steps,choices,quiz})
}
const subjects=[
 ['Agencement','blocks'],['Manutention','truck'],['Technologie de groupe','grid-2x2'],
 ['Optimisation','refresh-cw'],['Production','factory']
]
lesson('scores',0,'STPA et STPD','Reconnaître les voisins et choisir le bon sens d’optimisation.',
 'Séance 11, diapos 19 et 23–24 · Séance 12, diapos 14–18 · A2024, ex. 4',
 '33a 33b 33c 44a 44b 44c 53a 53e',[
 ['Lis la relation entre les deux départements','Dans le triangle des relations, suis les deux départements jusqu’au losange commun. Les lettres vont de A (proximité indispensable) à X (à éviter), en passant par E, I, O et U. Utilise les valeurs du sujet. En 2024, A vaut 16. En 2025, A vaut 40.'],
 ['Pour le STPA, compte les frontières','Deux départements sont adjacents s’ils partagent un côté, même partiel. Un coin commun ne suffit pas. Additionne une fois la valeur de chaque paire adjacente. Pour évaluer un échange, retire les paires perdues et ajoute les nouvelles.','Maximiser le STPA = Σ<sub>i &lt; j</sub> δᵢⱼ × V(rᵢⱼ), avec δᵢⱼ = 1 si les départements sont voisins, 0 sinon.'],
 ['Pour le STPD, mesure les distances','Prends toutes les paires, y compris les départements qui ne se touchent pas. Une relation forte et positive coûte davantage quand les départements sont éloignés.','Minimiser le STPD = Σ<sub>i &lt; j</sub> V(rᵢⱼ) × dᵢⱼ']
 ],['Plan initial','Échanger A et B','Échanger A et F'],
 ['Deux départements ne se touchent que par un coin. Leur relation compte-t-elle dans le STPA ?',['Oui','Non'],1,'Il faut une frontière de longueur non nulle. Leur distance intervient en revanche dans le STPD.'])
lesson('cout',0,'Distances et coût de manutention','Passer du plan aux mètres, puis des flux aux euros.',
 'Séance 11, diapos 14–18 · Séance 12, diapos 15–17 · A2024, ex. 4a · A2025, ex. 3g',
 '44a 53g 33c',[
 ['Place les centres','Lis les coordonnées du centre de chaque département. Pour une distance rectilinéaire, additionne le décalage horizontal et le décalage vertical en valeur absolue. La distance euclidienne suit la ligne droite.','dᵢⱼ = |xᵢ − xⱼ| + |yᵢ − yⱼ|'],
 ['Pondère chaque distance','Multiplie le flux f par le coût unitaire h puis par la distance d. Avec un tableau orienté, traite chaque sens. Si le sujet donne déjà un flux bidirectionnel comme en 2024, compte cette paire une seule fois.','cᵢⱼ = fᵢⱼ × hᵢⱼ × dᵢⱼ'],
 ['Précise le sens de la soustraction','La séance 12 calcule une économie en faisant coût avant moins coût après. Le corrigé 2025 calcule la variation dans l’autre sens. Un coût plus faible donne donc une économie positive et une variation négative.']
 ],['A et C','D et F','A et E','C et F'],
 ['Dans le plan de 2024, combien mesure le trajet rectilinéaire de A à E ?',['100 m','200 m','300 m'],2,'Un déplacement horizontal de 200 m et un déplacement vertical de 100 m donnent 300 m.'])
lesson('construction',0,'Construire un premier plan','Classer les départements puis les placer un à un.',
 'Séance 12, diapos 8–13 · Séance 13, diapos 17–23 · A2023, ex. 3f · A2024, ex. 4d',
 '33f 44d',[
 ['Classe les départements','Additionne les valeurs des relations de chaque département avec tous les autres. Classe les totaux du plus grand au plus petit. La séance 12 permet de conserver ou d’ignorer X. En 2024, le corrigé l’ignore.','STPᵢ = Σ<sub>j ≠ i</sub> V(rᵢⱼ)'],
 ['Construis le plan par ajouts successifs','Place le premier département au centre. Pour chaque suivant, compare les positions en périphérie du plan provisoire. Choisis celle qui ajoute le plus de points d’adjacence avec les départements déjà en place.'],
 ['Autre méthode du cours, l’insertion colonne-somme','Relie entre eux les quatre premiers départements sous forme de tétraèdre. Pour le département suivant, additionne les valeurs de ses trois relations avec les sommets de chaque face triangulaire. Insère-le dans la meilleure face et relie-le à ses trois sommets. Répète pour les suivants.']
 ],['D4','+ D1','+ D3','+ D2','+ D5'],
 ['En insertion colonne-somme, combien de sommets de la face faut-il relier au nouveau département ?',['Deux','Trois','Quatre'],1,'Une face triangulaire a trois sommets. La première structure, le tétraèdre, en a quatre.'])
lesson('dual',0,'Graphe planaire et dual','Compter les faces, tester la maximalité et tracer le dual.',
 'Séance 13, diapos 4–14 et 16 · A2025, ex. 3b à 3d',
 '33d 33e 44e 44f 53b 53c 53d',[
 ['Traduis les frontières en arcs','Dessine un sommet par département et un arc par paire partageant une frontière. Choisis une disposition sans croisement. Compte les régions délimitées par le graphe en incluant la face extérieure.'],
 ['Vérifie la maximalité','Pour un graphe planaire simple de M sommets avec M ≥ 3, compare le nombre d’arcs à 3M − 6. Écarte le sommet auxiliaire EX et ses arcs pour ce test.','Au maximum, on compte 3M − 6 arcs et 2M − 4 faces, toutes triangulaires.'],
 ['Construis le dual','Quand le dessin le demande, ajoute EX et ses liaisons aux départements en périphérie. Numérote les faces du graphe obtenu, extérieur compris. Place un sommet dans chaque face et relie les sommets à travers chaque frontière commune. Le dual conserve le nombre d’arcs et échange les rôles des faces et des sommets.'],
 ['Passe au plan de masse','Chaque département redevient une région. Redessine les limites en conservant les adjacences. Vérifie chaque contact à l’aide du graphe de départ.']
 ],['Plan','Graphe','Dual et plan de masse'],
 ['Un graphe planaire simple à 6 sommets et 9 arcs est-il maximal ?',['Oui','Non'],1,'La borne vaut 3 × 6 − 6 = 12 arcs. Le graphe du sujet 2025 n’en compte que 9.'])
lesson('arcs',0,'Remplacement d’arcs','Repérer une diagonale qui améliore le score.',
 'Séance 13, diapos 24–25 · A2025, ex. 3f',
 '53f',[
 ['Trouve deux triangles voisins','Leur côté commun est une diagonale du quadrilatère formé par les deux triangles. Vérifie que l’autre diagonale est absente et que son ajout après retrait de la première préserve la planarité.'],
 ['Compare les deux relations','Seule la diagonale change. Soustrais sa valeur initiale de celle de l’arc proposé. Conserve un remplacement si le gain est strictement positif.','Gain = V(nouvel arc) − V(ancien arc)'],
 ['Recommence après chaque remplacement','Les triangles voisins peuvent avoir changé. Dans le corrigé 2025, après le remplacement de BF par DE, les essais AE par BC, BE par AD et DE par BF ne procurent plus de gain.']
 ],['Avant','Essayer AE par BC','Essayer BF par DE'],
 ['Quand faut-il conserver une nouvelle diagonale admissible ?',['Si sa valeur est supérieure','Si elle est plus courte'],0,'Ici, l’objectif est le score d’adjacence. On compare donc les valeurs des relations.'])
lesson('trajets',1,'Trajets chargés et retours à vide','Suivre les flèches du circuit et calculer la durée des déplacements.',
 'Séance 7, diapos 26–28 · Séance 8, diapos 5–8, 16–18 et 25–28 · A2025, ex. 2',
 '31a 31e 43a 43b 52a 52b 52c 52d',[
 ['Repère le départ et l’arrivée','Une charge unitaire est un ensemble transporté en une fois, par exemple une palette. Un véhicule à guidage automatique (VGA) chargé part du ramassage P et rejoint la livraison D. À vide, il repart de D vers le prochain P.'],
 ['Suis le chemin autorisé','Additionne les longueurs des arcs du plus court chemin orienté. Repars de zéro pour le trajet inverse, car les sens uniques peuvent l’allonger. Multiplie chaque longueur par le nombre de voyages. Vérifie si les distances sont en mètres ou en centaines de mètres.','Temps de déplacement = Σ (nombre de voyages × longueur du trajet) / vitesse'],
 ['Dimensionne le parc','Additionne cinq durées sur la même période. Compte les trajets chargés, les retours à vide, les chargements, les déchargements et les attentes dues aux blocages. Divise par le temps disponible par véhicule, puis arrondis à l’entier supérieur.','Nombre de VGA = ⌈temps total d’utilisation / temps disponible par VGA⌉']
 ],['P₄ vers D₅','D₂ vers P₃','D₄ vers P₁'],
 ['Pour un déplacement à vide, quel est le point de départ ?',['Un ramassage P','Une livraison D'],1,'Le véhicule a déposé sa charge en D. Il rejoint le prochain ramassage P.'])
lesson('flux',1,'Variables et équilibre des flux','Distinguer le sens des arcs, les chemins et le nombre de voyages.',
 'Séance 8, diapos 13–24 · A2023, ex. 1 · A2024, ex. 3',
 '31b 31c 31d 31e 43a 43b 43c 52b',[
 ['Sépare réseau et trajet','Zᵢⱼ vaut 1 si l’arc orienté de i vers j est retenu. Pour un trajet donné, Xᵢⱼ vaut 1 si le véhicule chargé emprunte cet arc et Yᵢⱼ vaut 1 si le véhicule vide l’emprunte. Un trajet ne peut emprunter qu’un arc autorisé.','Xᵢⱼ ≤ Zᵢⱼ et Yᵢⱼ ≤ Zᵢⱼ'],
 ['Équilibre chaque département','En régime équilibré, le nombre de départs chargés doit égaler celui des arrivées à vide. De même, chaque arrivée chargée correspond à un départ à vide. Dans la matrice, les lignes donnent les départs et les colonnes les arrivées.','Pour chaque w, Σᵤ f<sub>wu</sub> = Σᵤ f<sup>E</sup><sub>uw</sub>'],
 ['Formule le programme','Le chemin est fixé dans l’exercice 2023. Les longueurs et les flux chargés sont connus. Les variables à déterminer sont les nombres de trajets à vide. Minimise la somme des produits de ces flux par leurs longueurs, sous les contraintes d’équilibre.']
 ],['Réseau Z','En charge X','À vide Y'],
 ['Un arc est autorisé, mais le trajet chargé étudié ne le traverse pas. Quelles valeurs retenir ?',['Z = 1 et X = 0','Z = 0 et X = 1','Z = 1 et X = 1'],0,'Z décrit le réseau disponible. X décrit le chemin chargé effectivement emprunté.'])
lesson('ilots',2,'Familles de pièces et îlots','Trier une matrice machine-pièce et vérifier la capacité des machines.',
 'Séance 9, diapos 3–6, 9–12 et 21–28 · Séance 10, diapos 3–12 · A2023, ex. 2',
 '32a 32b 42a 51d',[
 ['Identifie les familles','Regroupe les pièces proches par leur géométrie ou leurs opérations. Un îlot réunit les machines nécessaires à une famille pour limiter les transferts. Dans un code hiérarchique, le sens dépend des caractères précédents. Dans un code à enchaînement, chaque caractère a un sens propre. Un code hybride associe les deux.'],
 ['Range les lignes puis les colonnes','Inscris 1 si une pièce nécessite une machine, 0 sinon. Lis chaque ligne comme un nombre binaire, avec le poids fort à gauche. Trie par valeur décroissante, puis fais de même avec les colonnes, poids fort en haut. Alterne jusqu’à stabilisation des blocs.'],
 ['Applique la méthode à un seul passage','Remplace les 1 par les taux d’utilisation. Parcours les pièces dans l’ordre obtenu. Choisis le premier îlot déjà capable de traiter la pièce. Sinon, ajoute les machines manquantes à l’îlot courant si sa taille le permet. Si la limite est dépassée, crée un nouvel îlot.','Taux d’utilisation = (temps de réglage + temps de production) / temps disponible'],
 ['Contrôle la capacité','En 2023, les taux du tableau excluent les réglages. Le passage entre gammes coûte 20 % de capacité et chaque îlot est limité à trois machines. Si les transferts sont permis, vérifie quelles machines peuvent être partagées.']
 ],['Matrice initiale','Trier les lignes','Trier les colonnes','Former les îlots'],
 ['Que permet de vérifier la méthode à un seul passage en plus du rangement binaire ?',['La capacité et la taille des îlots','La distance entre départements'],0,'Les 1 indiquent un besoin. Les taux indiquent la part de capacité utilisée.'])
lesson('recherche',3,'Recherche locale et recuit simulé','Comprendre le voisinage et sortir d’un optimum local.',
 'Séance 12, diapos 14–15 et 21–29 · A2025, ex. 1b–c',
 '51b 51c 33b 44b 53e 53g',[
 ['Définis un voisinage admissible','Décris la solution puis la modification autorisée. Un échange de deux départements produit un plan voisin. Pour les stocks de 2025, le corrigé autorise par exemple un écart maximal de 1 par stock autour de (2, 2, 2, 2), avec une somme égale à 8.'],
 ['Reconnais un optimum local','La recherche locale accepte une amélioration et recommence autour de la nouvelle solution. Si aucun voisin ne fait mieux, elle peut s’arrêter sans avoir trouvé le meilleur résultat global.'],
 ['Distingue les mécanismes de sortie','La recherche taboue mémorise les solutions récentes et peut retenir une solution moins bonne hors de cette liste. Le recuit simulé accepte toujours une amélioration. Pour une dégradation de coût ΔE positive, la probabilité d’acceptation diminue avec la température T.','P(acceptation) = exp(−ΔE / T), pour ΔE > 0 et T > 0']
 ],[],['À dégradation égale, que se passe-t-il quand la température baisse ?',['L’acceptation devient plus probable','L’acceptation devient moins probable'],1,'Quand T diminue, l’exposant −ΔE / T devient plus négatif et la probabilité baisse.'])
lesson('tampons',4,'Fiabilité et stocks tampons','Relier les pannes, le temps de cycle et la production journalière.',
 'Corrigés A2024, ex. 1a–d et A2025, ex. 1a–b · Hors séances 7 à 13',
 '41a 41b 41c 41d 51a 51b',[
 ['Convertis les temps en cycles','En 2024, une réparation dure 10 minutes, soit 600 secondes ou 30 cycles de 20 secondes. Dans le corrigé, p = 1/250 et q = 1/30. Les six stations sont identiques.','Sans stock en 2024, E₀ = 1 / (1 + 6p/q) = 0,5814'],
 ['Passe de l’efficacité à la production','Calcule combien de cycles rentrent dans la journée, puis applique l’efficacité. Pour la charge du réparateur de 2024, multiplie la durée de la journée par la fraction d’arrêt 1 − E₀.','Production journalière = efficacité × durée journalière / temps de cycle'],
 ['Sépare efficacité obtenue et maximum théorique','En 2024, le stock de cinq unités sépare deux blocs de trois stations. Le corrigé calcule alors une efficacité de 0,5943. En 2025, la question porte sur la borne maximale. Compare les rapports réparation / cycles avant panne de chaque station.','Efficacité maximale = 1 / [1 + maxᵢ (cycles de réparationᵢ / cycles avant panneᵢ)]']
 ],['Sans stock','Avec stock'],
 ['Un cycle dure 20 s. Combien de cycles représentent 10 min de réparation ?',['20','30','50'],1,'Convertis les 10 minutes en 600 secondes, puis divise par 20.'])
lesson('cloud',4,'Fabrication en cloud','Distinguer la mise en réseau, les services et les quatre modèles.',
 'Corrigés A2024, ex. 2b et A2025, ex. 1e · Hors séances 7 à 13',
 '42b 51e',[
 ['Fabrication en réseau','Une plateforme relie les ressources de plusieurs ateliers ou usines. Machines, logiciels, matières, main-d’œuvre et expertise deviennent visibles et accessibles pour fabriquer un produit ensemble.'],
 ['Fabrication orientée services','Les ressources et capacités de fabrication sont proposées sous forme de services virtualisés, accessibles à la demande sur Internet.'],
 ['Retrouve les quatre sigles','Le corrigé cite l’infrastructure (IaaS), la plateforme (PaaS), le logiciel (SaaS) et le matériel (HaaS). Les quatre partagent la terminaison « as a Service ».']
 ],['IaaS','PaaS','SaaS','HaaS'],['Quel sigle correspond au matériel proposé comme service ?',['PaaS','HaaS','SaaS'],1,'H signifie Hardware. Le corrigé cite bien HaaS parmi les quatre modèles.'])


// Les vues SVG sont tracées à partir des plans et des valeurs des annales.
const ink='#1d3971',sky='#245ee8',sea='#047e71',violet='#784bcc',red='#bc4235'
const svg=(body,label,h=188)=>`<svg role="img" aria-label="${label}" class="figure" viewBox="0 0 400 ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
const labelAt=(x,y,text,size=16,color=ink)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${color}" font-weight="650">${text}</text>`
const stroke=(d,color=ink,w=3,cls='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" class="${cls}"/>`
const rect=(x,y,w,h,fill,r=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const point=(x,y,t,c=sky)=>`<circle cx="${x}" cy="${y}" r="16" stroke="${c}" stroke-width="2.5" fill="#fff"/>`+labelAt(x,y+5,t,15,c)
const dotAt=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`
const deptColors=['#b5d4ff','#d7ccff','#b3eee0','#ffdbb0','#ffcae2','#bfe6ff']
function floorPlan(names,focus=''){
 return [...names].map((t,i)=>{
  if(t===' ')return ''
  const x=34+i%3*112,y=26+Math.floor(i/3)*68
  const idx=Number(t)?Number(t)-1:t.charCodeAt(0)-65
  return `<g class="floor-cell" style="animation-delay:${i*35}ms" opacity="${!focus||focus.includes(t)?1:.36}">${rect(x,y,108,64,deptColors[idx])}${labelAt(x+54,y+39,Number(t)?'D'+t:t,22)}</g>`
 }).join('')
}
function moveAlong(d,c){
 return stroke(d,c,5,'trace')+`<g class="vehicle"><circle r="10" stroke="white" fill="${c}" stroke-width="3"/><animateMotion path="${d}" dur="3s" fill="freeze"/></g>`
}
function diagram(slug,k=0){
 switch(slug){
 case 'scores':{
  const names=['ABCDEF','BACDEF','FBCDEA'][k],score=[10,28,40][k]
  return [svg(floorPlan(names),names),`STPA = ${score}${k?' · Gain de '+(score-10)+' points':''}`,[
  'A2024 · Les sept frontières donnent six relations U et une I. Le score vaut 6 × 1 + 4.',
  'AC, AE et BD remplacent BC, BE et AD. Le gain vaut (16 + 4 + 1) − (1 + 1 + 1).',
  'FB, FD, AC et AE remplacent AB, AD, FC et FE. Le gain vaut (1 + 16 + 16 + 4) − (1 + 1 + 4 + 1).'][k]]
 }
 case 'cout':{
  const [pair,d,f,h,path]=[['AC',400,10,2,'M88 76H312'],['DF',400,10,2,'M88 144H312'],['AE',300,5,3,'M88 76H200V144'],['CF',100,5,3,'M312 76V144']][k]
  return [svg(floorPlan('ABCDEF',pair)+stroke(path,sky,4,'trace'),pair+' · '+d+' m'),`${d} m × ${f} × ${h} = ${(d*f*h).toLocaleString('fr-FR')} €`,'A2024 · Chaque département mesure 200 m sur 100 m. En additionnant les coûts des quatre flux, tu retrouves 22 000 €.']
 }
 case 'construction':{
  // Disposition progressive de la dernière figure du corrigé 2023.
  const plan=['4     ','41    ','41 3  ','41 32 ','41 325'][k]
  return [svg(floorPlan(plan),'Plan à '+(k+1)+' départements'),`${k+1} sur 5 · Placement de D${'41325'[k]}`,'A2023 · Le corrigé classe D4 (26), D1 (22), D3 (13), D2 (11) et D5 (4). Les cases indiquent les positions relatives.']
 }
 case 'dual':
 case 'arcs':{
  const isDual=slug==='dual'
  if(isDual&&k===0){
   const parts=[['A',0,0,4],['B',4,0,4],['D',8,0,2],['C',0,1,2],['E',2,1,4],['F',6,1,4]]
   return [svg(parts.map(([t,x,y,w])=>rect(30+x*34,26+y*68,w*34-2,66,deptColors[t.charCodeAt()-65],2)+labelAt(29+(x+w/2)*34,66+y*68,t,20)).join(''),'Plan A2025'),'Six départements, neuf adjacences','A2025 · La frontière horizontale met A en contact avec C et E, B avec E et F, puis D avec F.']
  }
  if(isDual&&k===2)return [img('53d','A2025 · Faces, dual et plan de masse'),'Des faces au plan de masse','A2025 · Agrandis le dessin du corrigé. À gauche, repère EX et les faces numérotées. Au centre, les faces sont devenues des sommets. À droite, vérifie les contacts entre départements.']
  const swap=isDual?0:k
  const fixed=stroke('M66 38H334V150H66ZM200 38V150','#8095bc')
  const left=stroke(swap===1?'M66 150L200 38':'M66 38L200 150',swap===1?red:sky,4,'trace')
  const right=stroke(swap===2?'M200 150L334 38':'M200 38L334 150',swap===2?sea:sky,4,'trace')
  const nodes=[...'ABDCEF'].map((t,i)=>point(66+i%3*134,i>2?150:38,t)).join('')
  return [svg(fixed+left+right+nodes,'Graphe avec '+(swap===1?'BC et BF':swap===2?'AE et DE':'AE et BF')),isDual?'9 arcs sur un maximum de 12':['Deux diagonales à tester','Gain de −40 points · À écarter','Gain de 40 points · À retenir'][k],isDual?'A2025 · Les traits bleus représentent les adjacences AE et BF. Les quatre triangles et la région extérieure donnent cinq faces avant l’ajout de EX.':['A2025 · Compare chacune des deux substitutions au graphe initial.','BC vaut X (−40), AE vaut U (0). Le remplacement ferait baisser le score.','DE vaut A (40), BF vaut U (0). Le remplacement augmente le score.'][k]]
 }
 case 'trajets':{
  const d=['M182 194H140V26H308V194H266','M182 26H266','M182 194H56V110'][k],c=k?sea:sky
  const track=stroke('M56 26H308V194H56ZM140 194V26','#9badcc',3)
  const arrows=stroke('M91 20l9 6-9 6M215 20l9 6-9 6M302 99l6 9 6-9M50 119l6-9 6 9M134 119l6-9 6 9M104 188l-9 6 9 6M229 188l-9 6 9 6',ink,2.4)
  const stops=[[56,110,1],[182,26,2],[266,26,3],[182,194,4],[266,194,5]].map(([x,y,n])=>dotAt(x,y,ink)+labelAt(n===1?94:x,n===1?115:y<100?51:180,'P'+n+' / D'+n,13)).join('')
  return [svg(track+moveAlong(d,c)+arrows+stops+labelAt(351,115,'20 m',16)+labelAt(182,217,'30 m',15),'Trajet du circuit 2025',224),[ 'En charge · 70 m','À vide · 10 m','À vide · 25 m'][k],['A2025 · Remonte par le raccourci central. Le trajet mesure 5 + 20 + 20 + 20 + 5 = 70 m.','A2025 · Sur la branche haute, D₂ et P₃ sont séparés de deux intervalles de 5 m.','A2025 · Il faut parcourir 15 m vers la gauche, puis remonter de 10 m.'][k]]
 }
 case 'flux':{
  const network=stroke('M200 27H65V161H335V27H200V161','#93a8cb',3)
  const arrows=stroke('M140 21l-9 6 9 6 M260 21l9 6-9 6 M59 104l6 9 6-9 M329 104l6 9 6-9 M140 155l9 6-9 6 M260 155l-9 6 9 6 M194 72l6-9 6 9 M194 133l6-9 6 9',ink,2.4)
  const nodes=point(200,27,'I₁')+point(200,161,'I₂')+point(65,62,'P₁')+point(335,129,'P₂')+rect(163,81,74,29,'#c7dcff')+labelAt(200,101,'D₁ / D₂')
  return [svg(network+(k?moveAlong(k===1?'M65 62V161H200V95':'M200 95V27H335V129',k===1?sky:sea):'')+arrows+nodes,'Réseau orienté A2023'),['Z · Les deux livraisons coïncident','X · De P₁ à D₂ en charge','Y · De D₁ à P₂ à vide'][k],['A2023 · Un arc peut être choisi dans le réseau sans servir à tous les trajets. Schéma sans échelle.','A2023 · Les deux arcs du trajet passent par I₂. Leur longueur totale est de 18 + 5 = 23 m.','A2023 · Le véhicule rejoint I₁ puis P₂. Le trajet mesure 3 + 17 = 20 m.'][k]]
 }
 case 'ilots':{
  const a=['1100000','1111000','0111000','0001110','0000101'],rows=k?[1,0,2,3,4]:[0,1,2,3,4],cols=k>=2?[1,0,3,2,4,5,6]:[0,1,2,3,4,5,6]
  if(k===3)return [table('Îlot|Machines|Produits;G1|B, A, C|S2, S1, S3;G2|B, C, D|R4, R6;G3|D, E|R5, R7'),'Trois îlots sans transfert','A2023 · Le rangement fixe l’ordre des pièces. La capacité, les réglages et la limite de trois machines déterminent ensuite les affectations.']
  const matrix=cols.map((c,j)=>labelAt(81+j*43,20,'SSSRRRR'[c]+(c+1),14)).join('')+rows.map((r,i)=>labelAt(37,49+i*31,'ABCDE'[r])+cols.map((c,j)=>`<g class="floor-cell" style="animation-delay:${i*36+j*22}ms">${rect(62+43*j,30+i*31,38,27,a[r][c]==='1'?sky:'#e2ebfb',5)}${labelAt(81+43*j,49+i*31,a[r][c],14,a[r][c]==='1'?'white':'#7384a4')}</g>`).join('')).join('')
  return [svg(matrix,'Matrice binaire machine-pièce de 2023'),['1 = machine nécessaire','B passe devant A','S2 passe devant S1'][k],['A2023 · Chaque taux non nul donne un 1. Lis les lignes de gauche à droite.','B donne 1111000, soit 120. A donne 1100000, soit 96. La ligne B vient en premier.','Avec les lignes triées, S2 vaut 11100 et S1 vaut 11000. R4 passe aussi devant S3. Un nouveau tri des lignes ne change plus leur ordre.'][k]]
 }
 case 'recherche':{
  const t=k||5,p=100*Math.exp(-2/t)
  return [svg(labelAt(200,49,'Probabilité d’acceptation',16)+rect(35,77,330,25,'#dbe6fa',12)+rect(35,77,3.3*p,25,violet,12)+labelAt(200,148,p.toFixed(1).replace('.',',')+' %',28,violet),'Acceptation d’une dégradation',170),'T = '+t+' · Dégradation fixée à 2','Simulation illustrative · Fais varier T pour observer la probabilité exp(−2 / T). Les paramètres servent uniquement à illustrer la formule.']
 }
 case 'tampons':{
  const boxes=Array.from({length:6},(_,i)=>{const x=8+i*57+(i>2?50:0);return rect(x,67,46,54,i<3?'#b4d7ff':'#c6ebdf')+labelAt(x+23,100,'S'+(i+1),16)}).join('')
  const buffer=Array.from({length:5},(_,i)=>`<g class="floor-cell" style="animation-delay:${i*120}ms">${rect(181,119-i*12,36,9,'#e6852e',2)}</g>`).join('')
  return [svg(stroke('M20 95H381','#899fc9',5)+boxes+(k?buffer:'')+labelAt(200,42,k?'Stock de 5 unités':'Ligne sans stock',17)+labelAt(200,161,k?'E = 0,5943':'E = 0,5814',19),'Ligne à six stations'),k?'856 unités par jour':'837 unités par jour','A2024 · '+(k?'Avec deux blocs de trois stations, le corrigé donne 0,5943 × (8 × 3 600 / 20) ≈ 856.':'Sans stock, le corrigé donne 0,5814 × (8 × 3 600 / 20) ≈ 837.')]
 }
 case 'cloud':{
  const word=['Infrastructure','Platform','Software','Hardware'][k]
  return [svg(`<g class="floor-cell">${rect(84,23,232,82,'#e4eaff',18)}${labelAt(200,80,word[0]+'aaS',42,violet)}${labelAt(200,147,word+' as a Service',20)}</g>`,word),['Infrastructure','Plateforme','Logiciel','Matériel'][k]+' à la demande','A2024 et A2025 · Change de sigle et essaie de retrouver le mot anglais avant de le lire.']
 }
 }
}


function related(q){
 const matches=lessons.filter(l=>l.ids.includes(q.id))
 return `<div class="reminders">${matches.map(l=>go('cours/'+l.slug+'/'+q.id,icon('notebook-text',17)+'<span>Rappel · '+l.name+'</span>','recall')).join('')}</div>`
}
const coverIcons=['chart-no-axes-column','calculator','blocks','layers','refresh-cw','truck','list-checks','grid-2x2','target','factory','cloud']
function lessonIndex(){
 main.innerHTML=`<div class="intro"><div><h1>Rappels de cours</h1><p>11 fiches interactives inspirées des séances 7 à 13 et des corrigés.</p></div>${act('pickLesson',icon('shuffle',18)+'Fiche aléatoire','btn primary')}</div>
 <div class="filters" aria-label="Thèmes">${['Tous les thèmes',...subjects.map(x=>x[0])].map((x,i)=>`<button data-filter="${i-1}" aria-pressed="${i===0}">${x}</button>`).join('')}</div>
 <div class="catalog">${lessons.map((l,i)=>`<a href="#cours/${l.slug}" class="course-card panel group${l.group}" data-group="${l.group}">
 <div class="cardline"><span class="tile">${icon(coverIcons[i],23)}</span><span class="over">${subjects[l.group][0]}</span></div>
 <h2>${l.name}</h2><p>${l.summary}</p>
 <div class="cardline small">${icon('book-open',16)}${l.ids.length} question${l.ids.length>1?'s':''} liée${l.ids.length>1?'s':''} ${icon('chevron-right',17)}</div></a>`).join('')}</div>`
 for(const b of main.querySelectorAll('[data-filter]'))b.onclick=()=>{
  for(const other of main.querySelectorAll('[data-filter]'))other.setAttribute('aria-pressed',String(other===b))
  for(const tile of main.querySelectorAll('[data-group]'))tile.hidden=!(b.dataset.filter==='-1'||tile.dataset.group===b.dataset.filter)
 }
 main.querySelector('[data-act=pickLesson]').onclick=()=>{location.hash='cours/'+lessons[Math.floor(Math.random()*lessons.length)].slug}
}
function lessonView(l,origin){
 const [quiz,answers,correct,explain]=l.quiz
 const source=l.ids.includes(origin)?lookup(origin):null
 const back=source?go(source.id,icon('chevron-left',16)+'Reprendre '+source.ex.year+' · '+source.ex.n+source.letter,'btn returnQ'):''
 const nav=go('cours',icon('notebook-text',17)+'Toutes les fiches','link')
 main.innerHTML=`<div class="lesson-nav">${nav} ${back}</div>
 <div class="lesson-title"><h1>${l.name}</h1><p>${l.summary}</p></div>
 <div class="lesson-layout group${l.group}"><div>
 <section class="panel lab"><div class="cardline"><span class="tile">${icon(subjects[l.group][1],22)}</span><h2>${({scores:'Compare les scores',cout:'Suis chaque flux',construction:'Place les départements',dual:'Du plan au dual',arcs:'Teste les deux diagonales',trajets:'Suis le véhicule',flux:'Observe les arcs utilisés',ilots:'Trie la matrice',recherche:'Fais varier la température',tampons:'Compare les deux lignes',cloud:'Décompose les sigles'})[l.slug]}</h2></div>
 <div class="switches">${l.choices.length?l.choices.map((v,i)=>`<button data-mode="${i}" aria-pressed="${!i}">${v}</button>`).join(''):'<label>Température T<input type="range" min="1" max="20" value="5" aria-label="Température"></label>'}</div>
 <div class="scene"></div>
 <div class="readout" aria-live="polite"></div></section>
 <section class="panel method"><h2>À retenir</h2>${l.steps.map(([title,text,formula])=>`<h3>${title}</h3><p>${text}</p>${formula?`<div class="math">${formula}</div>`:''}`).join('')}
 <div class="source">${icon('book-open',17)}<span>${l.sources}</span></div></section>
 <section class="panel quiz"><h2>Teste-toi</h2><p>${quiz}</p><div class="quiz-options">${answers.map((answer,i)=>`<button class="btn" data-option="${i}">${answer}</button>`).join('')}</div><div role="status"></div></section>
 <div class="lesson-nav">${nav} ${back}</div></div>
 <aside class="panel related"><h2>Questions liées</h2>${l.ids.map(id=>qLink(lookup(id),true)).join('')}</aside></div>`
 const scene=main.querySelector('.scene'),readout=main.querySelector('.readout')
 function change(n){
  const [visual,result,desc]=diagram(l.slug,n)
  scene.innerHTML=visual
  readout.innerHTML=`<strong>${result}</strong><p>${desc}</p>`
  main.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.mode)===n)))
 }
 change(l.slug==='recherche'?5:0)
 for(const b of main.querySelectorAll('[data-mode]'))b.onclick=()=>change(Number(b.dataset.mode))
 const slider=main.querySelector('input[type=range]')
 if(slider)slider.oninput=()=>change(Number(slider.value))
 for(const b of main.querySelectorAll('[data-option]'))b.onclick=()=>{
  const ok=Number(b.dataset.option)===correct
  main.querySelectorAll('[data-option]').forEach(btn=>{btn.className='btn';btn.setAttribute('aria-pressed',String(btn===b))})
  b.classList.add(ok?'okBtn':'retryBtn')
  main.querySelector('.quiz [role=status]').innerHTML=`<div class="feedback ${ok?'good':''}">${ok?'Bonne réponse ! ':'Reprends la méthode. '}${explain}</div>`
 }
}
function courses(path){
 const [,slug,id]=path.split('/'),l=lessons.find(x=>x.slug===slug)
 if(l)lessonView(l,id)
 else lessonIndex()
}
