{
const part=session({
 code:'SY40',prefix:'s26',year:2026,kind:'Examen blanc',duration:'1 h',title:'Ordonnancement en ligne',
 info:'4 parties de 5 points, soit 20 points. Chaque réponse au QCM doit être justifiée.',
 parts:[
 ['Notions et algorithmes',5,'Distingue les modèles d’arrivée et les informations connues. Pour le QCM, entraîne-toi à expliquer chaque choix en une phrase.'],
 ['Recharge de véhicules',5,'Passe en revue les arrivées et les libérations des bornes avant de calculer les dates de fin. La question SPT vaut 2 points.'],
 ['Trois machines en parallèle',5,'Compare LS et LPT sur la même liste de pièces. Les deux affectations et la preuve d’optimalité représentent 3 points.'],
 ['Surveillance vibratoire',5,'Sépare les décisions hors ligne et en ligne. Prépare le calcul du ratio et sa preuve par un adversaire.']
 ]})
part('1','Questions à choix multiple','list-checks',5,'',[
 mcq('Arrivée des tâches',.5,'Dans le modèle en ligne « over-list », quelle règle s’applique à une tâche qui arrive ?',[
 'Elle attend que toutes les tâches de la liste soient connues.','Elle est affectée immédiatement et définitivement, puis la tâche suivante est révélée.','Elle devient disponible à une date rⱼ connue dès le début.','Elle peut changer de machine à chaque nouvelle arrivée.'],'B',
 'Les tâches arrivent une à une. L’affectation est irrévocable dès l’arrivée. La date de disponibilité de la réponse C correspond au modèle « over-time ».'),
 mcq('Ratio de compétitivité',.5,'Pour un problème de minimisation, comment définit-on le ratio de compétitivité ρ d’un algorithme A ?',[
 'Le rapport entre les temps de calcul de A et de l’algorithme hors ligne.','La moyenne des rapports Cₐ(I)/C*(I) sur les instances.','Le plus petit rapport Cₐ(I)/C*(I) sur les instances.','Le plus grand rapport Cₐ(I)/C*(I) sur toutes les instances I.'],'D',
 'Le ratio mesure le pire cas. Sur toute instance I, à une constante près, Cₐ(I) ≤ ρ C*(I), où C* est l’optimum hors ligne. On a ρ ≥ 1.'),
 mcq('Optimalité en ligne',.5,'Que signifie « algorithme en ligne optimal » ?',[
 'Son ratio de compétitivité est égal à la borne inférieure du problème.','Il produit la solution optimale pour chaque instance.','Son ratio de compétitivité vaut toujours 1.','Il est le plus rapide à calculer.'],'A',
 'Aucun autre algorithme en ligne pour ce problème n’a de ratio plus petit. Sur certaines instances, sa solution peut rester moins bonne que l’optimum hors ligne.'),
 mcq('Garantie de List Scheduling',.5,'Quel est le ratio de compétitivité de List Scheduling (LS) pour minimiser Cₘₐₓ sur quatre machines identiques ?',['1,25','1,5','1,75','2'],'C',
 'La borne de Graham donne le résultat pour m = 4.\n=ρ = 2 − 1/m = 2 − 1/4 = 1,75'),
 mcq('Deux machines identiques',.5,'Trois tâches de durées 1, 1 et 2 arrivent dans cet ordre sur deux machines identiques. Que vaut C<sub>LS</sub>/C* ?',['1','1,5','2','3'],'B',
 'LS sépare les deux tâches courtes puis place la tâche de durée 2. Sa date de fin est 3. L’optimum regroupe les deux tâches courtes et termine à 2.\n=3 / 2 = 1,5'),
 mcq('Information utile',.5,'Avant la première arrivée, quelle information facilite le problème semi-en ligne sur machines parallèles (information « valuable ») ?',[
 'Le nombre de tâches.','L’arrivée des tâches par durée croissante.','La plus petite durée.','La durée totale des tâches.'],'D',
 'D’après le corrigé, les informations sum, max, opt et decr abaissent le ratio de compétitivité. Les informations num, incr et min le laissent inchangé.'),
 mcq('Non-clairvoyance',.5,'Qu’est-ce qui caractérise un algorithme non clairvoyant ?',[
 'La durée d’une tâche est connue seulement quand la tâche se termine.','La durée d’une tâche est connue dès son arrivée.','Les dates d’arrivée sont toutes connues au départ.','Les tâches sont triées par durée décroissante.'],'A',
 'La durée reste inconnue pendant l’exécution. La connaître dès l’arrivée rendrait l’algorithme clairvoyant.'),
 mcq('Interruption d’une tâche',.5,'Dans le modèle « preemption-restart », que devient une tâche interrompue ?',[
 'Elle reprend là où elle s’est arrêtée.','Elle est supprimée de la liste.','Elle recommence depuis le début et le travail déjà réalisé est perdu.','Elle change obligatoirement de machine.'],'C',
 'Le travail déjà fait est perdu. Le modèle « preemption-resume » permettrait de le conserver.'),
 mcq('List Scheduling aléatoire',.5,'Pourquoi introduire du hasard dans List Scheduling (RLS) face à un adversaire qui fixe toute l’instance au départ ?',[
 'Pour réduire le temps de calcul.','Pour empêcher l’adversaire de prévoir les affectations et réduire l’espérance du pire cas.','Pour garantir un Cₘₐₓ optimal à chaque exécution.','Pour connaître la durée des tâches futures.'],'B',
 'L’adversaire prévoit les décisions de LS pour construire le pire cas. Avec RLS sur (1, 1, 2), l’espérance 2p² − p + 3 atteint 2,875 pour p = 0,25. Le rapport vaut alors 1,4375, inférieur à 1,5.'),
 mcq('Mise en veille',.5,'Une machine au repos consomme 1 unité d’énergie par minute, contre 0 en veille. Son réveil coûte D unités. La durée du repos est inconnue. Quelle stratégie a le plus petit ratio de compétitivité ?',[
 'La mise en veille immédiate.','Le maintien en marche permanent.','La mise en veille après D minutes de repos.','La mise en veille après 2D minutes de repos.'],'C',
 'Jusqu’à D minutes de repos, le coût est optimal. Au-delà, le coût vaut D + D = 2D pour un optimum de D. Le ratio 2 est le meilleur possible pour une stratégie déterministe.')
])
part('2','Recharge de véhicules électriques','truck',5,
 'Deux bornes B1 et B2 sont disponibles. Chaque véhicule annonce sa durée de recharge à son arrivée. Une recharge commencée ne peut pas être interrompue. On minimise la somme des dates de fin ∑ Cⱼ.\n#Véhicule|V1|V2|V3|V4|V5|V6;Arrivée|9 h|9 h 30|10 h|11 h|12 h|12 h 30;Durée (h)|4|3|1|2|3|1',[
 ['Modèle et clairvoyance',1,'Le problème est-il « over-list » ou « over-time » ? Est-il clairvoyant ? Justifie.','Le problème est « over-time ». Chaque véhicule possède une date d’arrivée et peut attendre son tour. Il est clairvoyant puisque la durée est connue dès l’arrivée.'],
 ['Planning des recharges',2,'Applique SPT. Dès qu’une borne se libère, choisis le temps de recharge le plus court parmi les véhicules présents. En cas d’égalité, le premier arrivé passe en premier. Indique la borne, le début et la fin pour chaque véhicule, puis calcule ∑ Cⱼ et la date de fin moyenne.',
 '#Véhicule|V1|V2|V3|V6|V4|V5;Borne|B1|B2|B2|B1|B2|B1;Début|9 h|9 h 30|12 h 30|13 h|13 h 30|14 h;Fin|13 h|12 h 30|13 h 30|14 h|15 h 30|17 h\nÀ 12 h 30, V3 et V6 ont besoin d’une heure. V3 est arrivé avant V6 et passe en premier.\n=∑ Cⱼ = 13 + 12,5 + 13,5 + 14 + 15,5 + 17 = 85,5 h\nLa moyenne vaut 85,5 / 6 = 14,25 h, soit <b>14 h 15</b>.',{grid:['Véhicule|V1|V2|V3|V4|V5|V6','Borne','Début','Fin']}],
 ['Durées inconnues',1,'Les clients cessent d’annoncer la durée de recharge. Que devient le problème ? Entre SPT et FIFO, quelle règle reste applicable ? Justifie.','Le problème devient non clairvoyant. La durée n’est connue qu’à la fin de la recharge. FIFO reste applicable car seul l’ordre d’arrivée compte. SPT exige de connaître les durées.'],
 ['Qualité du service',1,'Propose deux indicateurs pour évaluer le service et précise ce que chacun mesure.','Deux indicateurs sont attendus, pour 0,5 point chacun. L’attente moyenne mesure le délai entre arrivée et début. Le séjour moyen mesure le temps total passé sur place, Cⱼ − rⱼ.\nLe corrigé accepte aussi l’attente maximale pour l’équité, le taux d’utilisation des bornes ou le rapport à l’optimum hors ligne.']
])
part('3','Ordonnancement sur trois machines','factory',5,
 'Douze pièces arrivent une par une sur trois machines identiques M1, M2 et M3. Chaque durée est connue à l’arrivée. On affecte immédiatement et définitivement la pièce avant de découvrir la suivante. Minimise Cₘₐₓ. En cas d’égalité, choisis la machine de plus petit indice.\n#Pièce|1|2|3|4|5|6|7|8|9|10|11|12;Durée|6|6|3|2|4|3|5|2|7|4|4|8',[
 ['Objectif de l’atelier',.5,'Explique l’intérêt de minimiser Cₘₐₓ dans cet atelier.','Cₘₐₓ correspond à la fin de la dernière pièce. Le minimiser permet de finir la production au plus tôt et d’équilibrer la charge des trois machines.'],
 ['Modèle et algorithme',.5,'Donne le type d’ordonnancement en ligne et l’algorithme classique adapté.','Il s’agit d’un modèle « over-list » clairvoyant. List Scheduling (LS) affecte chaque pièce à la machine la moins chargée.'],
 ['Affectation en ligne',1.5,'Applique cet algorithme. Donne l’affectation des pièces et Cₘₐₓ.',
 '#Machine|Pièces|Charge;M1|1, 6, 8, 10, 12|6 + 3 + 2 + 4 + 8 = 23;M2|2, 7, 11|6 + 5 + 4 = 15;M3|3, 4, 5, 9|3 + 2 + 4 + 7 = 16\n= C<sub>LS</sub> = 23',{num:23,grid:['Machine|Pièces|Charge','M1','M2','M3'],chart:[[1,6,8,10,12],[2,7,11],[3,4,5,9]]}],
 ['Affectation hors ligne',1.5,'La liste complète est connue. Applique LPT et montre que la solution obtenue est optimale.',
 'Ordre décroissant des durées pour LPT dans le corrigé, 8, 7, 6, 6, 5, 4, 4, 4, 3, 3, 2, 2.\n#Machine|Pièces|Charge;M1|12, 5, 10, 4|8 + 4 + 4 + 2 = 18;M2|9, 7, 11, 8|7 + 5 + 4 + 2 = 18;M3|1, 2, 3, 6|6 + 6 + 3 + 3 = 18\nLa somme des durées est 54. Toute solution vérifie Cₘₐₓ ≥ 54 / 3 = 18. LPT atteint cette borne, ce qui prouve son optimalité sur cette instance.\n=C<sub>LPT</sub> = C* = 18',{grid:['Machine|Pièces|Charge','M1','M2','M3'],chart:[[12,5,10,4],[9,7,11,8],[1,2,3,6]]}],
 ['Comparaison au pire cas',1,'Calcule le rapport entre la solution en ligne et l’optimum. Compare-le au ratio de compétitivité théorique.','=C<sub>LS</sub> / C* = 23 / 18 ≈ 1,28\nSur trois machines, la garantie théorique au pire cas vaut 2 − 1/3 = 5/3 ≈ 1,67. Le rapport observé respecte la borne. La perte vient de la dernière pièce, qui est la plus longue.']
])
part('4','Surveillance vibratoire en ligne','chart-no-axes-column',5,
 'Une usine surveille une machine critique. Chaque diagnostic externe coûte 800 €. Installer un capteur coûte 12 000 € en une fois et permet ensuite des diagnostics gratuits et illimités pour l’année. Le nombre annuel n de diagnostics est inconnu. À chaque besoin, l’usine peut payer le diagnostic ou installer le capteur.',[
 ['Seuil hors ligne',1.5,'Si n est connu à l’avance, quelle décision minimise le coût ? Calcule le seuil et exprime le coût optimal C*(n).',
 '=12 000 / 800 = 15 diagnostics\nAvant 15 diagnostics, l’externalisation coûte 800n. Au-delà, il faut installer le capteur dès le premier besoin. À 15, les deux coûts sont identiques.\n=C*(n) = min(800n, 12 000)',{num:15,unit:'diagnostics'}],
 ['Stratégie en ligne',2,'Si n est inconnu, propose la stratégie en ligne la plus compétitive et calcule son ratio de compétitivité.',
 'Paie les 14 premiers diagnostics, puis installe le capteur au 15ᵉ besoin.\nPour n ≤ 14, le coût est optimal et le rapport vaut 1. Pour n ≥ 15, on paie 14 × 800 + 12 000 = 23 200 € contre 12 000 € à l’optimum.\n=ρ = 23 200 / 12 000 = 29/15 ≈ 1,93\nPayer 15 diagnostics et installer au 16ᵉ donne un ratio de 2. Le corrigé prévoit un crédit partiel pour cette stratégie.'],
 ['Preuve d’optimalité',1.5,'Montre qu’aucune stratégie déterministe n’a un ratio plus petit. Un adversaire peut arrêter les besoins juste après l’installation du capteur.',
 'Soit k le rang de l’installation. L’adversaire choisit n = k. La stratégie paie 800(k − 1) + 12 000 = 800(k + 14). L’optimum vaut 800 min(k, 15).\n=Si k ≤ 15, (k + 14)/k = 1 + 14/k ≥ 29/15, avec égalité à k = 15.\n=Si k > 15, (k + 14)/15 ≥ 2 > 29/15.\nSans installation, le rapport 800n / 12 000 croît sans limite. Le meilleur ratio est donc 29/15, atteint à k = 15.']
])
}
