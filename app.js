const ICONS = {"can": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"24\" r=\"6.5\" fill=\"#3C9DA8\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M24 10v4M24 34v4M10 24h4M34 24h4M14 14l3 3M31 31l3 3M34 14l-3 3M17 31l-3 3\"/>", "epi": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"24\" r=\"7\" fill=\"#3C9DA8\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M24 17v-6M24 37v-6M17 24h-6M37 24h-6M19 19l-4-4M33 33l-4-4M29 19l4-4M15 33l4-4\"/>", "elec": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"#3C9DA8\" d=\"M26 10L14 27h9l-2 11 13-18h-9z\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M26 10L14 27h9l-2 11 13-18h-9z\"/>", "inc": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#D64527\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M24 10c2 6 9 8 9 17a9 9 0 0 1-18 0c0-4 2-6 4-8 0 3 1 4 3 5 1-5-1-9 2-14z\"/>", "ino": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13 23l11-10 11 10M17 21v7M31 21v7\"/><path fill=\"none\" stroke=\"#3C9DA8\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M10 32c3-3 5-3 7 0s5 3 7 0 5-3 7 0 5 3 7 0M10 38c3-3 5-3 7 0s5 3 7 0 5-3 7 0 5 3 7 0\"/>", "air": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15 28a6 6 0 0 1 1-12 8 8 0 0 1 15 2 5 5 0 0 1 2 10z\"/><g fill=\"#3C9DA8\"><circle cx=\"17\" cy=\"34\" r=\"1.8\"/><circle cx=\"24\" cy=\"36\" r=\"1.8\"/><circle cx=\"31\" cy=\"34\" r=\"1.8\"/></g>", "poll": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"20\" r=\"4\" fill=\"#3C9DA8\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M24 16c-3-7 3-7 0 0zM28 20c7-3 7 3 0 0zM20 20c-7-3-7 3 0 0zM24 24v14M24 32c4 0 6-2 7-5\"/>", "fum": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13 38V26l7 4v-4l7 4v-8h6v16z\"/><path fill=\"none\" stroke=\"#3C9DA8\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M30 17c-3-3 3-4 0-7M36 17c-3-3 3-4 0-7\"/>", "app": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#3C9DA8\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17 12c5 7 7 10 7 14a7 7 0 0 1-14 0c0-4 2-7 7-14z\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M31 12v26M28 12v7c0 4 6 4 6 0v-7\"/>", "eva": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M27 11H13v26h14\"/><path fill=\"none\" stroke=\"#3C9DA8\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21 24h17M32 18l6 6-6 6\"/>", "si": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><rect x=\"11\" y=\"13\" width=\"26\" height=\"17\" rx=\"2.5\" fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19 36h10M24 30v6\"/><path fill=\"none\" stroke=\"#D64527\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20 18l8 7M28 18l-8 7\"/>", "securite": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M24 10l12 4v9c0 8-5 13-12 15-7-2-12-7-12-15v-9z\"/><rect x=\"19\" y=\"22\" width=\"10\" height=\"8\" rx=\"1.5\" fill=\"#3C9DA8\"/><path fill=\"none\" stroke=\"#3C9DA8\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21 22v-2a3 3 0 0 1 6 0v2\"/>", "alerte": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#D64527\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M24 11l14 25H10zM24 20v7M24 31v.5\"/>", "environnement": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#3C9DA8\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M23 35c-9 0-12-8-11-17 8 0 12 6 11 17z\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M25 35c0-10 4-17 12-20 1 11-3 19-12 20z\"/>", "equipe": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"18\" r=\"4.5\" fill=\"#3C9DA8\"/><path fill=\"#3C9DA8\" d=\"M16 34c0-6 3-9 8-9s8 3 8 9z\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M14 22a3.5 3.5 0 1 1 1-6M34 22a3.5 3.5 0 1 0-1-6M10 33c0-4 1-7 4-8M38 33c0-4-1-7-4-8\"/>", "procedure": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><rect x=\"14\" y=\"12\" width=\"20\" height=\"26\" rx=\"3\" fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20 12v-2h8v2M26 21h4M26 29h4\"/><path fill=\"none\" stroke=\"#3C9DA8\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M18 21l1.500 1.500 3-3M18 29l1.500 1.500 3-3\"/>", "actualisation": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#3C9DA8\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13 22a11 11 0 0 1 20-5M35 26a11 11 0 0 1-20 5\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M34 11v7h-7M14 37v-7h7\"/>", "document": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15 10h12l7 7v21H15zM27 10v7h7\"/><path fill=\"none\" stroke=\"#3C9DA8\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20 24h9M20 30h9\"/>", "communication": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 13h17v12H19l-5 4v-4h-2z\"/><path fill=\"none\" stroke=\"#3C9DA8\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M33 20h4v12h-3v4l-5-4h-8v-3\"/>", "analyse": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><g fill=\"#3C9DA8\"><rect x=\"11\" y=\"27\" width=\"4.500\" height=\"9\"/><rect x=\"18\" y=\"21\" width=\"4.500\" height=\"15\"/><rect x=\"25\" y=\"14\" width=\"4.500\" height=\"9\"/></g><circle cx=\"31\" cy=\"29\" r=\"5.500\" fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M35 33l4 4\"/>", "sante": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M24 37C16 31 11 26 11 20a7 7 0 0 1 13-3.500A7 7 0 0 1 37 20c0 6-5 11-13 17z\"/><path fill=\"none\" stroke=\"#3C9DA8\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 25h7l2.500-5 4 9 2.500-4h8\"/>", "territoire": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M24 38c-7-9-11-14-11-19a11 11 0 0 1 22 0c0 5-4 10-11 19z\"/><circle cx=\"24\" cy=\"19\" r=\"4.500\" fill=\"#3C9DA8\"/>", "patients": "<rect x=\"2\" y=\"2\" width=\"44\" height=\"44\" rx=\"11\" fill=\"#fff\" stroke=\"#1B3F6B\" stroke-width=\"2\"/><circle cx=\"20\" cy=\"17\" r=\"5\" fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path fill=\"none\" stroke=\"#1B3F6B\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M11 36c0-7 3-11 9-11 2 0 4 .5 5 1.500\"/><path fill=\"none\" stroke=\"#D64527\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M32 24l7 13H25zM32 29v3.500M32 35v.3\"/>"};
const IMAGES = {"declenchement": "declenchement.webp", "pilotage": "pilotage.webp", "retex": "retex.webp", "scenarios": "scenarios.webp", "telephone": "telephone.webp"};
const PHOTOS = {"Clara Valque": "portrait-1.jpg", "Imane Messaoudi": "portrait-2.jpg", "Anne-Laure Facq": "portrait-3.jpg", "Thierry Pruvost": "portrait-4.jpg", "Yassine Sbai": "portrait-5.jpg", "Abdelhakim Boudra": "portrait-6.jpg", "Clémence Bigot": "portrait-7.jpg", "Daïna Nguissi Nguegang": "portrait-8.jpg", "Mathis Vaz Carrondo": "portrait-9.jpg", "Ademonla Ade Gounte": "portrait-10.jpg"};
/* Scénarios de démonstration, repris du prototype CARECUS. n : nom, c : criticité, r : résidents concernés sur 85,
   t : déclencheurs, e : conséquences, p : profils, a : [minute, action, rôle, priorité], m : [ressource, disponible, nécessaire] */
const CRISES = [
  {"id": "can", "n": "Canicule", "c": "Très élevée", "o": "Protéger les résidents les plus exposés, organiser l’hydratation et rafraîchir les locaux pendant plusieurs jours.", "r": 42, "t": ["Vigilance canicule orange ou rouge pour le département", "Température intérieure supérieure au seuil défini par l’établissement", "Décision de la cellule de crise"], "e": ["Risque accru pour les résidents ayant besoin d’aide pour boire", "Chambres en façade sud difficiles à rafraîchir", "Charge de travail accrue (tournées supplémentaires)", "Tension sur les stocks d’eau et le matériel de rafraîchissement"], "p": [["Besoin d’aide à l’hydratation", 20, "Proposer à boire à chaque tournée, aider à la prise et tracer acceptée, partielle ou refusée."], ["Difficulté à exprimer la soif", 14, "Ne pas attendre la demande : proposer systématiquement des boissons fraîches."], ["Surveillance particulière prescrite", 7, "Appliquer la surveillance définie dans le dossier de soins et signaler tout changement à l’IDE."], ["Fragilité identifiée par l’équipe", 14, "Installer en espace rafraîchi plusieurs heures par jour ; vigilance renforcée lors des tournées."], ["Chambre exposée à la chaleur (façade sud)", 8, "Fermer volets et stores dès le matin ; proposer l’installation en espace rafraîchi."]], "a": [[5, "Activer la cellule de crise et diffuser l’alerte canicule", "Cadre", "Critique"], [12, "Vérifier la liste des résidents concernés et briefer l’équipe, par unité", "IDE", "Haute"], [20, "Fermer volets et stores — chambres exposées, par secteur", "AS", "Haute"], [20, "Installer les climatiseurs mobiles dans les espaces rafraîchis", "Technique", "Haute"], [25, "Tournée d’hydratation renforcée n°1, par secteur", "AS", "Critique"], [25, "Ouvrir l’espace rafraîchi, par unité", "ASH", "Haute"], [30, "Surveillance renforcée selon le dossier de soins, par résident", "IDE", "Haute"], [30, "Vérifier le stock d’eau et de boissons fraîches", "Cuisine", "Normale"], [35, "Relever les températures, par unité", "ASH", "Normale"], [35, "Point avec les IDE sur les résidents en vigilance renforcée", "Médecin", "Haute"], [45, "Installer en espace rafraîchi les résidents fragiles, par secteur", "AS", "Haute"], [60, "Adapter les menus : repas frais et aliments riches en eau", "Cuisine", "Normale"], [60, "Adapter le programme d’animation (activités au frais)", "Animation", "Basse"], [60, "Point de situation de la cellule de crise", "Cadre", "Normale"], [75, "Informer les familles (message type validé)", "Administratif", "Normale"], [90, "Tournée d’hydratation renforcée n°2, par secteur", "AS", "Critique"]], "m": [["Climatiseurs mobiles", 4, 4], ["Ventilateurs sur pied", 24, 20], ["Brumisateurs", 9, 12], ["Stock d’eau en bouteilles", 64, 60], ["Thermomètres d’ambiance", 12, 10], ["Fontaines à eau fraîche", 3, 3]]},
  {"id": "epi", "n": "Épidémie", "c": "Très élevée", "o": "Appliquer les précautions validées et limiter la diffusion d’une infection respiratoire ou gastro-intestinale.", "r": 22, "t": ["Plusieurs situations signalées en peu de temps dans une unité", "Décision du médecin coordonnateur", "Information des autorités sanitaires"], "e": ["Précautions particulières à appliquer pour certains résidents", "Organisation des repas et des visites modifiée", "Absences possibles dans les équipes", "Consommation accrue de matériel de protection"], "p": [["Précautions particulières validées", 7, "Appliquer les précautions définies et validées pour ce résident."], ["Fragilité identifiée par l’équipe", 14, "Vigilance renforcée : transmettre toute observation inhabituelle à l’IDE."], ["Surveillance spécifique", 2, "Appliquer la surveillance spécifique définie par l’IDE et tracer les observations."]], "a": [[5, "Activer la cellule de crise et informer les équipes", "Cadre", "Critique"], [20, "Recenser les situations signalées par l’équipe, par unité", "IDE", "Haute"], [20, "Vérifier les stocks de matériel de protection", "Technique", "Haute"], [30, "Mettre en place les mesures collectives", "Cadre", "Haute"], [30, "Appliquer les précautions validées, par secteur", "AS", "Haute"], [30, "Surveillance spécifique, par résident", "IDE", "Haute"], [45, "Renforcer le bionettoyage des points de contact, par unité", "ASH", "Normale"], [60, "Informer les familles et adapter les visites", "Administratif", "Normale"]], "m": [["Masques chirurgicaux", 40, 20], ["Masques FFP2", 12, 6], ["Surblouses", 300, 200], ["Solution hydroalcoolique", 60, 40]]},
  {"id": "elec", "n": "Panne électrique", "c": "Critique", "o": "Sécuriser les résidents qui dépendent d’un équipement électrique, les circulations et les appels malades.", "r": 31, "t": ["Coupure du réseau électrique", "Défaut sur le tableau général", "Alerte du fournisseur"], "e": ["Équipements électriques des résidents sur batterie ou secours", "Ascenseurs à l’arrêt", "Éclairage réduit dans les circulations", "Appels malades et téléphonie possiblement perturbés"], "p": [["Dépendance à un équipement électrique", 7, "Vérifier le fonctionnement de l’équipement sur secours ou batterie ; prévenir la technique en cas d’anomalie."], ["Besoin d’assistance spécifique", 3, "Passage de sécurité régulier ; vérifier que le résident peut appeler."], ["Mobilité réduite", 29, "Ne pas utiliser l’ascenseur ; aider aux déplacements nécessaires."]], "a": [[5, "Activer la cellule de crise", "Cadre", "Critique"], [5, "Vérifier le démarrage du groupe électrogène", "Technique", "Critique"], [10, "Vérifier l’équipement électrique, par résident", "IDE", "Critique"], [10, "Distribuer lampes et sécuriser les circulations, par unité", "ASH", "Haute"], [10, "Sécuriser les ascenseurs", "Technique", "Haute"], [15, "Passage de sécurité, par secteur", "AS", "Haute"], [20, "Contacter le fournisseur d’énergie", "Administratif", "Normale"], [30, "Préserver la chaîne du froid", "Cuisine", "Haute"]], "m": [["Groupe électrogène principal", 1, 1], ["Groupe électrogène mobile", 0, 1], ["Batteries de secours (onduleurs équipements)", 6, 6], ["Lampes frontales et torches", 18, 20], ["Talkies-walkies", 8, 4]]},
  {"id": "inc", "n": "Incendie", "c": "Critique", "o": "Alerter, compartimenter et évacuer horizontalement en accompagnant chaque résident selon ses besoins.", "r": 11, "t": ["Déclenchement de la détection incendie", "Constat d’un départ de feu", "Exercice programmé"], "e": ["Évacuation horizontale de la zone", "Résidents à mobilité réduite à transférer", "Résidents désorientés à accompagner individuellement", "Coordination avec les secours"], "p": [["Mobilité réduite", 7, "Évacuation horizontale prioritaire avec matériel de transfert."], ["Besoin d’accompagnement humain", 3, "Un professionnel accompagne le résident pendant tout le déplacement."], ["Troubles cognitifs nécessitant une assistance", 5, "Accompagner, rassurer et ne jamais laisser seul·e."], ["Dépendance à un équipement électrique", 1, "Signaler l’équipement aux secours et le sécuriser."]], "a": [[2, "Donner l’alerte (en exercice : appel simulé)", "Cadre", "Critique"], [5, "Fermer les portes coupe-feu et vérifier le compartimentage", "Technique", "Critique"], [10, "Évacuation horizontale, par secteur", "AS", "Critique"], [10, "Accueillir les secours et transmettre la liste des résidents", "Direction", "Haute"], [15, "Faire l’appel des résidents, par unité", "IDE", "Critique"]], "m": [["Matelas d’évacuation", 12, 8], ["Talkies-walkies", 8, 6]]},
  {"id": "ino", "n": "Inondation", "c": "Très élevée", "o": "Protéger les locaux et transférer les résidents du rez-de-chaussée vers les étages.", "r": 28, "t": ["Vigilance crues", "Rupture de canalisation", "Infiltration au rez-de-chaussée"], "e": ["Transfert des résidents du rez-de-chaussée", "Coupure électrique des zones exposées", "Hébergement temporaire dans les étages"], "p": [["Chambre en rez-de-chaussée", 28, "Préparer le transfert vers les étages selon l’ordre défini."], ["Mobilité réduite", 14, "Transfert prioritaire avec matériel adapté."], ["Troubles cognitifs nécessitant une assistance", 21, "Accompagnement individuel et repères visuels dans la nouvelle chambre."]], "a": [[10, "Couper l’électricité des zones exposées", "Technique", "Critique"], [15, "Installer batardeaux et protections", "Technique", "Haute"], [20, "Préparer l’hébergement temporaire dans les étages", "Cadre", "Haute"], [30, "Transférer les résidents vers les étages, par secteur", "AS", "Haute"], [30, "Mettre en hauteur le matériel, par unité", "ASH", "Normale"]], "m": [["Kit inondation (batardeaux, sacs absorbants)", 1, 2], ["Matelas d’évacuation", 12, 4]]},
  {"id": "air", "n": "Pollution de l’air", "c": "Élevée", "o": "Limiter l’exposition des résidents sensibles, reporter les sorties et adapter l’aération.", "r": 31, "t": ["Procédure préfectorale d’information ou d’alerte", "Indice de qualité de l’air « mauvais » ou « très mauvais »", "Décision de la cellule de crise"], "e": ["Gêne possible pour les résidents dont une sensibilité respiratoire est signalée", "Promenades et activités extérieures à reporter", "Aération des locaux à adapter aux heures les moins polluées", "Souvent associé à une canicule (pollution à l’ozone)"], "p": [["Sensibilité respiratoire signalée", 12, "Appliquer la surveillance définie dans le dossier de soins ; signaler sans délai toute gêne inhabituelle à l’IDE."], ["Fragilité identifiée par l’équipe", 14, "Limiter les efforts et les sorties ; vigilance renforcée lors des passages."], ["Sorties extérieures habituelles", 12, "Reporter la promenade habituelle et proposer une activité à l’intérieur."]], "a": [[10, "Activer le dispositif « pic de pollution » et informer les équipes", "Cadre", "Haute"], [15, "Vérifier la liste des résidents concernés et briefer l’équipe, par unité", "IDE", "Haute"], [20, "Reporter les sorties et proposer une activité à l’intérieur, par secteur", "AS", "Haute"], [20, "Adapter l’aération : fenêtres fermées aux heures de pointe, par unité", "ASH", "Normale"], [30, "Surveillance selon le dossier de soins, par résident", "IDE", "Haute"], [30, "Installer les purificateurs d’air dans les salons", "Technique", "Normale"], [35, "Passage de vigilance auprès des résidents concernés, par secteur", "AS", "Haute"], [45, "Reprogrammer les activités extérieures", "Animation", "Basse"], [60, "Informer les familles et les visiteurs (message type)", "Administratif", "Normale"], [60, "Point de situation et suivi de l’indice de qualité de l’air", "Cadre", "Normale"]], "m": [["Purificateurs d’air mobiles (filtres HEPA)", 2, 2]]},
  {"id": "poll", "n": "Épisode de pollens", "c": "Modérée", "o": "Protéger les résidents dont une sensibilité est signalée, adapter les sorties et l’entretien.", "r": 32, "t": ["Risque allergique lié aux pollens élevé à très élevé", "Période de pollinisation des graminées (mai à juillet)", "Plusieurs résidents gênés signalés par l’équipe"], "e": ["Gêne possible pour les résidents sensibles", "Sorties au jardin et aération du matin à adapter", "Linge séché en extérieur et tonte à éviter"], "p": [["Sensibilité aux pollens signalée", 13, "Éviter les sorties aux heures de forte concentration ; signaler toute gêne inhabituelle à l’IDE."], ["Sensibilité respiratoire signalée", 12, "Vigilance renforcée : transmettre toute gêne inhabituelle à l’IDE."], ["Sorties extérieures habituelles", 12, "Privilégier les sorties en fin de journée ou après la pluie."]], "a": [[15, "Diffuser l’alerte pollens aux équipes", "Cadre", "Normale"], [25, "Adapter les sorties des résidents concernés, par secteur", "AS", "Haute"], [30, "Garder fermées en journée les fenêtres des résidents sensibles, par secteur", "AS", "Normale"], [30, "Aérer tôt le matin ou le soir, fenêtres fermées en journée, par unité", "ASH", "Normale"], [45, "Point de vigilance avec le résident, par résident", "IDE", "Normale"], [45, "Sécher le linge à l’intérieur (lingerie)", "ASH", "Basse"], [60, "Reporter la tonte des espaces verts", "Technique", "Basse"]], "m": [["Purificateurs d’air mobiles (filtres HEPA)", 2, 2]]},
  {"id": "fum", "n": "Fumées extérieures", "c": "Très élevée", "o": "Mettre à l’abri dans le bâtiment lors d’un feu de végétation ou d’un incendie industriel proche.", "r": 48, "t": ["Consigne de mise à l’abri des autorités", "Fumées ou odeurs persistantes autour de l’établissement", "Décision de la direction"], "e": ["Fermeture des fenêtres et arrêt des prises d’air extérieur", "Résidents désorientés pouvant chercher à sortir", "Résidents dont une sensibilité respiratoire est signalée à surveiller", "Visites et livraisons suspendues"], "p": [["Sensibilité respiratoire signalée", 12, "Surveillance renforcée selon le dossier de soins ; prévenir l’IDE de toute gêne."], ["Troubles cognitifs nécessitant une assistance", 30, "Accompagner et rassurer ; veiller à ce que le résident reste à l’intérieur."], ["Sorties extérieures habituelles", 12, "Faire rentrer le résident et lui proposer une activité à l’intérieur."]], "a": [[5, "Décider la mise à l’abri et informer les équipes", "Direction", "Critique"], [10, "Arrêter la ventilation extérieure et fermer les accès", "Technique", "Critique"], [10, "Fermer les fenêtres des espaces collectifs et les portes extérieures, par unité", "ASH", "Haute"], [10, "Fermer les fenêtres de toutes les chambres, par secteur", "AS", "Critique"], [15, "Vérifier que les résidents sont à l’intérieur, par secteur", "AS", "Critique"], [20, "Surveillance renforcée, par résident", "IDE", "Haute"], [20, "Suspendre visites et livraisons, informer les familles", "Administratif", "Normale"], [30, "Point de situation avec les autorités", "Cadre", "Haute"]], "m": [["Purificateurs d’air mobiles (filtres HEPA)", 2, 3], ["Masques FFP2", 12, 6], ["Talkies-walkies", 8, 4]]},
  {"id": "app", "n": "Rupture d’eau ou de repas", "c": "Élevée", "o": "Prioriser les besoins des résidents et activer le fournisseur de secours.", "r": 37, "t": ["Livraison non effectuée", "Coupure du réseau d’eau", "Défaillance d’un fournisseur"], "e": ["Autonomie limitée en eau et repas", "Repas à texture adaptée à prioriser", "Réorganisation des distributions"], "p": [["Repas à texture adaptée", 22, "Prioriser la préparation des repas à texture adaptée."], ["Besoin d’aide à l’hydratation", 20, "Prioriser la distribution d’eau et l’aide à la prise."]], "a": [[15, "Faire l’inventaire des stocks (eau, repas, consommables)", "Cuisine", "Critique"], [30, "Activer le fournisseur de secours", "Administratif", "Haute"], [30, "Prioriser la distribution d’eau", "Cuisine", "Haute"], [45, "Organiser les repas à texture adaptée, par secteur", "AS", "Haute"], [60, "Informer la cellule de l’autonomie restante", "Cadre", "Normale"]], "m": [["Stock d’eau en bouteilles", 64, 70], ["Fontaines à eau fraîche", 3, 3], ["Véhicule de service (9 places)", 1, 1]]},
  {"id": "eva", "n": "Évacuation partielle", "c": "Critique", "o": "Évacuer une unité vers un lieu d’accueil en préparant chaque résident.", "r": 11, "t": ["Décision de la direction ou des autorités", "Locaux rendus inutilisables"], "e": ["Transferts avec véhicules adaptés", "Accompagnement individuel des résidents désorientés", "Documents de liaison à préparer"], "p": [["Mobilité réduite", 7, "Préparer le matériel de transfert et un véhicule adapté."], ["Besoin d’accompagnement humain", 3, "Prévoir un professionnel dédié."], ["Troubles cognitifs nécessitant une assistance", 5, "Accompagnement individuel, objets repères, ne jamais laisser seul·e."]], "a": [[5, "Activer le plan d’évacuation", "Direction", "Critique"], [15, "Préparer les résidents à mobilité réduite, par secteur", "AS", "Critique"], [15, "Accompagnement individuel, par secteur", "AS", "Critique"], [20, "Préparer les documents de liaison, par unité", "IDE", "Haute"], [30, "Organiser les véhicules et le lieu d’accueil", "Technique", "Haute"], [45, "Informer les familles", "Administratif", "Normale"]], "m": [["Véhicule de service (9 places)", 1, 1], ["Véhicule adapté PMR", 0, 1], ["Matelas d’évacuation", 12, 6]]},
  {"id": "si", "n": "Panne informatique ou téléphonie", "c": "Élevée", "o": "Passer en mode dégradé sans perdre les consignes essentielles.", "r": 9, "t": ["Indisponibilité du réseau", "Panne de l’autocommutateur", "Cyberattaque"], "e": ["Accès aux dossiers informatisés impossible", "Appels malades et téléphonie perturbés", "Besoin de supports papier"], "p": [["Besoin d’assistance spécifique", 3, "Passage de sécurité régulier (appel malade possiblement indisponible)."], ["Dépendance à un équipement électrique", 7, "Vérifier que l’équipement fonctionne normalement."]], "a": [[10, "Activer le mode dégradé", "Cadre", "Critique"], [10, "Distribuer les talkies-walkies", "Technique", "Haute"], [15, "Mettre à disposition la liste papier des résidents et consignes, par unité", "IDE", "Haute"], [20, "Passage de sécurité, par secteur", "AS", "Haute"], [20, "Contacter le prestataire informatique", "Administratif", "Normale"]], "m": [["Talkies-walkies", 8, 4], ["Ligne téléphonique de secours", 1, 1]]}
];
'use strict';
/* ================= CONFIGURATION À MODIFIER ICI ================= */
const CONFIG = {
  // Identifiant ou adresse FormSubmit qui reçoit les messages. Vide : rien n'est envoyé.
  // Adresse encodée en base64 pour limiter la collecte par les robots ; à remplacer par l'identifiant FormSubmit.
  formId: atob('Y2FyZWN1c2xhYmVsQGdtYWlsLmNvbQ=='),
  // Coordonnées affichées sur la page Contact (laisser vide pour masquer).
  contact: { email: '', telephone: '', adresse: 'ILIS, Université de Lille, 42 rue Ambroise Paré, 59120 Loos' },
  // photo : facultative, au format data:image/jpeg;base64,...
  // Formations et contributions : texte du document « CARECUS_equipe_et_roles.pdf ». Portraits : src/img/portraits.
  team: [
    { nom: 'Clara Valque', master: 'Master Management sectoriel', role: 'Responsable de la compréhension des ESSMS', texte: 'Responsable de la compréhension des établissements et services sociaux et médico-sociaux (ESSMS). Elle contribue à analyser leur fonctionnement, leurs besoins et leurs contraintes afin d’adapter CARECUS à leurs réalités de terrain.', tags: ["Établissements ESSMS", "Réalités de terrain"], photo: '' },
    { nom: 'Imane Messaoudi', master: 'Master HBRC – Parcours Recherche clinique', role: 'Responsable de l’évaluation scientifique', texte: 'Responsable de l’évaluation scientifique de CARECUS. Elle contribue à apprécier la pertinence de la démarche, la qualité des méthodes mobilisées et la solidité des éléments scientifiques du projet.', tags: ["Évaluation scientifique", "Recherche clinique"], photo: '' },
    { nom: 'Anne-Laure Facq', master: 'Master Ergonomie, santé et développement', role: 'Ergonome', texte: 'Analyse l’activité réelle et les besoins des professionnels. Elle accompagne l’intégration du logiciel dans leur quotidien afin de favoriser son appropriation et son utilisation.', tags: ["Activité réelle", "Appropriation du logiciel"], photo: '' },
    { nom: 'Thierry Pruvost', master: 'Master HBRC', role: 'Chef de projet', texte: 'Chef de projet. Il contribue à définir la stratégie marketing, à coordonner les actions et à animer le travail d’équipe pour assurer l’avancement du projet.', tags: ["Stratégie marketing", "Coordination"], photo: '' },
    { nom: 'Yassine Sbai', master: 'Master Ingénierie de la santé – Parcours Qualité, environnement, santé et toxicologie', role: 'Chargé QSE', texte: 'Participe à l’identification et à l’évaluation des risques environnementaux. Il contribue à intégrer les enjeux de qualité, de sécurité et d’environnement dans la démarche CARECUS.', tags: ["Risques environnementaux", "Qualité et sécurité"], photo: '' },
    { nom: 'Abdelhakim Boudra', master: 'Master Management de l’intelligence artificielle en santé', role: 'Intelligence artificielle et modèles prédictifs', texte: 'Conçoit les approches d’intelligence artificielle permettant d’exploiter les données environnementales et sanitaires, d’anticiper les événements de crise et de développer des modèles prédictifs et des systèmes d’alerte pour aider les établissements à adapter leur réponse.', tags: ["Intelligence artificielle", "Systèmes d’alerte"], photo: '' },
    { nom: 'Clémence Bigot', master: 'Master HBRC – Parcours Healthcare Business', role: 'Chargée de développement et marketing', texte: 'Chargée de développement et marketing. Elle participe à la stratégie de développement de CARECUS, à l’analyse du marché, à la valorisation de l’offre et à la communication auprès des acteurs concernés.', tags: ["Analyse du marché", "Communication"], photo: '' },
    { nom: 'Daïna Nguissi Nguegang', master: 'Master Santé publique – Data Science en santé', role: 'Gestion et qualité des données', texte: 'Participe à la gestion, au nettoyage, à l’analyse et à l’harmonisation des données afin d’en améliorer la qualité, la cohérence et l’exploitation pour le projet.', tags: ["Data science en santé", "Harmonisation"], photo: '' },
    { nom: 'Mathis Vaz Carrondo', master: 'Master Management sectoriel', role: 'Responsable de la compréhension des ESSMS', texte: 'Responsable de la compréhension des ESSMS. Il contribue à étudier les caractéristiques, le fonctionnement et les besoins des établissements et services sociaux et médico-sociaux afin de guider l’adaptation de CARECUS.', tags: ["Établissements ESSMS", "Analyse des besoins"], photo: '' },
    { nom: 'Ademonla Ade Gounte', master: 'Master Santé publique – Épidémiologie et biostatistique avancée', role: 'Modèles prédictifs et analyse statistique', texte: 'Conçoit des modèles prédictifs afin d’anticiper la survenue des crises et contribue à la gestion et à l’analyse des données statistiques nécessaires à leur suivi.', tags: ["Épidémiologie", "Biostatistique"], photo: '' }
  ]
};
/* ================================================================ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const nf = n => Math.round(n).toLocaleString('fr-FR');
const hm = h => { const m = Math.round(h * 60); return `${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`; };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = { navy: '#1B3F6B', teal: '#3C9DA8', tealD: '#1B3F6B', tealT: 'rgba(60,157,168,.3)', red: '#D64527', redD: '#D64527', mid: 'rgba(214,69,39,.45)' };
const level = v => v < 800 ? C.teal : v <= 1500 ? C.mid : C.red;
// Deux versions partagent ce script : site multipage (une page par fichier) ou fichier HTML unique (pages masquées).
const MULTI = document.body.dataset.multi === '1';
// Adresse d'une page : L('contact/demo') donne contact.html#demo en multipage, #/contact/demo en fichier unique.
const L = path => { if (!MULTI) return '#/' + path; const [id, ...rest] = path.split('/'); return (id === 'accueil' ? './' : id + '.html') + (rest.length ? '#' + rest.join('/') : ''); };
const icon = k => `<svg class="ico" viewBox="0 0 48 48" aria-hidden="true">${ICONS[k] || ''}</svg>`;

/* ---------- Onglets accessibles ---------- */
function bindTabs(list, onSelect) {
  const tabs = $$('[role=tab]', list);
  const select = (t, focus) => {
    tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; });
    if (list.scrollWidth > list.clientWidth) list.scrollLeft = t.offsetLeft - list.offsetLeft - 16;
    if (focus) t.focus();
    if (onSelect) onSelect(t);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault(); select(tabs[(to + tabs.length) % tabs.length], true);
    });
  });
  select(tabs[0]);
  return k => { const t = tabs.find(x => x.dataset.k === k); if (t) select(t); };
}
const press = (group, b) => $$('button', group).forEach(x => x.setAttribute('aria-pressed', x === b));

/* ---------- Simulation du CO₂ : bilan de matière, pas de 5 minutes ---------- */
// occ : [début, fin, personnes], air : [début, fin, renouvellement par heure]
function simulate({ v, ach = 0.8, g = 16, occ = [], air = [], start = 480 }) {
  const out = []; let c = start;
  for (let i = 0; i <= 288; i++) {
    const h = i / 12;
    out.push(c);
    const n = occ.reduce((s, [a, b, p]) => h >= a && h < b ? s + p : s, 0);
    const q = air.reduce((s, [a, b, r]) => h >= a && h < b ? r : s, ach);
    const eq = 420 + n * g * 1000 / (q * v);
    c = eq + (c - eq) * Math.exp(-q / 12);
  }
  return out;
}
const R = (nom, type, p) => ({ nom, type, s: simulate(p) });
const PROFILES = {
  ehpad: [
    R('Chambre 112', 'lit', { v: 50, ach: 0.75, occ: [[0, 8, 1], [13, 15, 1], [20, 24, 1]], air: [[8, 9.5, 4]], start: 840 }),
    R('Salon', 'salon', { v: 200, ach: 1.6, occ: [[9.5, 11.75, 18], [14, 17.5, 24]], air: [[12, 12.5, 4]] }),
    R('Infirmerie', 'bureau', { v: 60, ach: 2, occ: [[6.5, 21, 2]] }),
    R('Salle à manger', 'table', { v: 340, ach: 1.7, occ: [[8, 9.25, 26], [11.75, 13.25, 45], [18.5, 19.75, 40]], air: [[13.4, 14.2, 5]] }),
    R('Kinésithérapie', 'salle', { v: 120, ach: 1.5, occ: [[9, 12, 4], [14, 17, 4]] }),
    R('Hall', 'bureau', { v: 180, ach: 3, occ: [[8, 19, 6]] })
  ],
  creche: [
    R('Salle de sieste', 'lit', { v: 95, ach: 0.6, g: 8, occ: [[12.5, 15, 16]], air: [[15.1, 15.6, 6]], start: 520 }),
    R('Section des grands', 'salle', { v: 170, ach: 1.1, g: 8, occ: [[8, 11.5, 19], [15.5, 18, 17]], air: [[10, 10.4, 5]] }),
    R('Bureau', 'bureau', { v: 45, ach: 1.4, occ: [[8, 17.5, 1.5]] }),
    R('Salle de repas', 'table', { v: 110, ach: 1.2, g: 9, occ: [[11.25, 12.4, 24], [15.5, 16.2, 22]], air: [[12.4, 13, 5]] }),
    R('Section des bébés', 'salon', { v: 130, ach: 1.3, g: 8, occ: [[7.75, 18, 13]] }),
    R('Motricité', 'salle', { v: 160, ach: 2, g: 10, occ: [[9.5, 11, 14], [16, 17, 10]] })
  ],
  esms: [
    R('Espace d’apaisement', 'salon', { v: 35, ach: 0.7, occ: [[10, 11.5, 2], [14.5, 16, 2]] }),
    R('Atelier', 'table', { v: 130, ach: 1, occ: [[9.5, 11.5, 10], [14, 16.5, 12]], air: [[11.5, 12.2, 5]] }),
    R('Bureau éducatif', 'bureau', { v: 50, ach: 1.4, occ: [[8, 18, 2.5]] }),
    R('Salle à manger', 'table', { v: 260, ach: 1.8, occ: [[7.5, 8.75, 20], [12, 13.25, 34], [19, 20, 22]] }),
    R('Chambre 8', 'lit', { v: 42, ach: 0.8, occ: [[0, 7.5, 1], [21, 24, 1]], air: [[8, 9, 4]], start: 830 }),
    R('Salle de soins', 'salle', { v: 55, ach: 2.4, occ: [[9, 12, 2], [13.5, 17, 2]] })
  ]
};

/* ---------- Graphique en courbe ---------- */
// series : {d:[valeurs], x0, dx, color, dash, name, w}
function lineChart(el, o) {
  const W = 640, H = o.h || 290, L = 48, Rr = 16, T = 16, B = 30;
  const X = v => L + (v - o.x[0]) / (o.x[1] - o.x[0]) * (W - L - Rr);
  const Y = v => T + (1 - (v - o.y[0]) / (o.y[1] - o.y[0])) * (H - T - B);
  const pts = s => s.d.map((v, i) => [s.x0 + i * s.dx, v]).filter(p => p[0] >= o.x[0] - 1e-6 && p[0] <= o.x[1] + 1e-6);
  const path = p => p.map((q, i) => (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join('');
  let g = '';
  (o.yt || []).forEach(t => { g += `<path d="M${L} ${Y(t)}H${W - Rr}" stroke="rgba(27,63,107,.15)"/><text x="${L - 8}" y="${Y(t) + 4}" text-anchor="end">${nf(t)}</text>`; });
  (o.xt || []).forEach(t => { g += `<text x="${X(t)}" y="${H - 8}" text-anchor="middle">${o.xf(t)}</text>`; });
  if (o.window) g += `<rect x="${X(o.window[0])}" y="${T}" width="${X(o.window[1]) - X(o.window[0])}" height="${H - T - B}" fill="${C.teal}" opacity=".26"/><path d="M${X(o.window[0])} ${T}V${H - B}M${X(o.window[1])} ${T}V${H - B}" stroke="${C.tealD}" stroke-width="1.5"/>`;
  if (o.band) { const a = pts(o.band.hi), b = pts(o.band.lo).reverse(); g += `<path d="${path(a)}${path(b).replace('M', 'L')}Z" fill="${C.tealT}" opacity=".85"/>`; }
  (o.lines || []).forEach(l => { g += `<path d="M${L} ${Y(l.v)}H${W - Rr}" stroke="${l.c || C.redD}" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${o.tl ? L + 4 : W - Rr}" y="${Y(l.v) - 6}" text-anchor="${o.tl ? 'start' : 'end'}" style="font-weight:700;fill:${l.c || C.redD}">${l.t}</text>`; });
  o.series.forEach(s => { g += `<path d="${path(pts(s))}" fill="none" stroke="${s.color || C.navy}" stroke-width="${s.w || 2.5}" stroke-linejoin="round" ${s.dash ? `stroke-dasharray="${s.dash}"` : ''}/>`; });
  (o.dots || []).forEach(d => { g += `<circle cx="${X(d[0])}" cy="${Y(d[1])}" r="5.5" fill="${C.red}" stroke="#fff" stroke-width="2"/>`; });
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.label}">${g}<g class="cur" style="display:none"><path stroke="${C.navy}" d="M0 ${T}V${H - B}"/><circle r="5" fill="${C.navy}" stroke="#fff" stroke-width="2"/></g></svg><div class="tip" style="left:0;top:0"></div>`;
  el.style.position = 'relative';
  const svg = $('svg', el), cur = $('.cur', el), tip = $('.tip', el);
  svg.addEventListener('pointermove', e => {
    const r = svg.getBoundingClientRect(), x = o.x[0] + ((e.clientX - r.left) / r.width * W - L) / (W - L - Rr) * (o.x[1] - o.x[0]);
    let best = null;
    o.series.forEach(s => pts(s).forEach(p => { const d = Math.abs(p[0] - x); if (!best || d < best.d) best = { d, p, s }; }));
    if (!best) return;
    cur.style.display = ''; $('path', cur).setAttribute('transform', `translate(${X(best.p[0])})`);
    $('circle', cur).setAttribute('cx', X(best.p[0])); $('circle', cur).setAttribute('cy', Y(best.p[1]));
    tip.textContent = `${o.xl ? o.xl(best.p[0]) : o.xf(best.p[0])} : ${nf(best.p[1])} ${o.unit || 'ppm'}`;
    tip.style.left = Math.min(Math.max(X(best.p[0]) / W * r.width, 62), r.width - 62) + 'px';
    tip.style.top = (Y(best.p[1]) / H * r.height - 12) + 'px'; tip.style.opacity = 1;
  });
  svg.addEventListener('pointerleave', () => { cur.style.display = 'none'; tip.style.opacity = 0; });
}
const CO2 = [{ v: 800, t: '800 ppm', c: C.tealD }, { v: 1500, t: '1 500 ppm' }];
const hf = h => `${h} h`;

/* ---------- Accueil : coupe du bâtiment ---------- */
const FURN = {
  lit: '<path d="M18 112V78M18 100h92v12M18 92h92q0-12-12-12H44v12"/><circle cx="30" cy="85" r="6"/>',
  salon: '<path d="M14 112V88q0-8 8-8h50q8 0 8 8v24M14 98h66M104 112V90h22v22"/><circle cx="32" cy="70" r="6"/><circle cx="58" cy="70" r="6"/>',
  bureau: '<path d="M24 112V90h86v22M62 90V70h34v20"/><circle cx="42" cy="66" r="7"/><path d="M32 90q0-14 10-14t10 14"/>',
  table: '<path d="M14 88h112M28 88v24M112 88v24"/><circle cx="36" cy="66" r="6"/><path d="M27 88q0-13 9-13t9 13"/><circle cx="70" cy="66" r="6"/><path d="M61 88q0-13 9-13t9 13"/><circle cx="104" cy="66" r="6"/><path d="M95 88q0-13 9-13t9 13"/>',
  salle: '<circle cx="40" cy="70" r="7"/><path d="M28 112V92q0-12 12-12t12 12v20M76 112V92h30v20M106 112V74h22v38"/>'
};
function initBuilding() {
  const box = $('#bat'), big = $('svg[role=img]', box);
  const range = $('input', box), out = $('output', box), lect = $('.lect', box), play = $('.play', box);
  let prof = 'ehpad', timer = null;
  const draw = () => {
    const rooms = PROFILES[prof];
    big.innerHTML = '<path d="M20 66 360 8l340 58" fill="none" stroke="#3C9DA8" stroke-width="5" stroke-linejoin="round"/><path d="M0 418h720" stroke="#3C9DA8" stroke-width="3"/>' + rooms.map((r, i) => {
      const x = 30 + (i % 3) * 222, y = 72 + Math.floor(i / 3) * 174;
      return `<g class="room" transform="translate(${x} ${y})"><rect class="bg" width="216" height="168" fill="#3C9DA8"/><g class="pt"></g><g transform="translate(34 48)" fill="none" stroke="#1B3F6B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${FURN[r.type]}</g><rect width="216" height="36" fill="#1B3F6B"/><text x="10" y="24" font-size="16" font-weight="700" fill="#fff">${r.nom}</text><rect x="126" y="44" width="82" height="32" rx="4" fill="#fff"/><text class="v" x="167" y="66" text-anchor="middle" font-size="18" font-weight="800" fill="#1B3F6B"></text></g>`;
    }).join('');
    update();
  };
  const update = () => {
    const i = +range.value * 2, rooms = PROFILES[prof], h = i / 12;
    out.textContent = hm(h); range.setAttribute('aria-valuetext', hm(h));
    let worst = null, ok = 0;
    $$('.room', big).forEach((g, k) => {
      const v = rooms[k].s[i]; if (v < 800) ok++;
      if (!worst || v > worst.v) worst = { v, nom: rooms[k].nom };
      $('.bg', g).setAttribute('fill', level(v)); $('.v', g).textContent = nf(v);
      const n = Math.min(34, Math.round((v - 420) / 45)); let p = '';
      for (let a = 0; a < n; a++) p += `<circle cx="${8 + (a * 71 + k * 13) % 200}" cy="${84 + (a * 37 + k * 29) % 78}" r="2.6" fill="#1B3F6B" opacity=".38"/>`;
      $('.pt', g).innerHTML = p;
    });
    lect.textContent = `${ok} pièce${ok > 1 ? 's' : ''} sur 6 sous 800 ppm. ` + (worst.v > 1500 ? `${worst.nom} : ${nf(worst.v)} ppm, aérer dès que possible.` : worst.v > 800 ? `${worst.nom} : ${nf(worst.v)} ppm, prévoir une aération au prochain changement d'activité.` : 'Aucune action nécessaire.');
  };
  const stop = () => { clearInterval(timer); timer = null; play.setAttribute('aria-label', 'Lancer la journée'); $('path', play).setAttribute('d', 'M4 2l12 7-12 7z'); };
  play.addEventListener('click', () => {
    if (timer) return stop();
    play.setAttribute('aria-label', 'Mettre en pause'); $('path', play).setAttribute('d', 'M4 2h4v14H4zM11 2h4v14h-4z');
    timer = setInterval(() => { range.value = +range.value >= +range.max ? range.min : +range.value + 1; update(); if ($('#p-air').hidden) stop(); }, 260);
  });
  range.addEventListener('input', () => { stop(); update(); });
  $$('[data-prof]', box).forEach(b => b.addEventListener('click', () => { prof = b.dataset.prof; press(b.parentNode, b); draw(); }));
  draw();
}

/* ---------- Accueil : avancement d'un exercice de crise ---------- */
// Par espace : [début, fin, action, critique] en minutes après l'alerte ; null : espace non concerné
const DRILL_ROOMS = [['Chambres', 'lit'], ['Salon', 'salon'], ['Infirmerie', 'bureau'], ['Salle à manger', 'table'], ['Technique', 'salle'], ['Hall', 'bureau']];
const DRILLS = [
  ['Canicule', 'can', [[20, 40, 'Fermer volets et stores'], [25, 45, 'Ouvrir l’espace rafraîchi'], [12, 24, 'Lister les résidents concernés'], [25, 55, 'Tournée d’hydratation n° 1', 1], [20, 50, 'Installer les climatiseurs'], [75, 88, 'Informer les familles']]],
  ['Épidémie', 'epi', [[30, 55, 'Appliquer les précautions validées'], [30, 50, 'Mettre en place les mesures collectives'], [20, 38, 'Recenser les situations signalées'], [45, 65, 'Nettoyer les points de contact'], [20, 35, 'Vérifier les stocks de protection'], [60, 75, 'Adapter les visites']]],
  ['Panne électrique', 'elec', [[15, 35, 'Passage de sécurité'], [10, 24, 'Distribuer les lampes'], [10, 22, 'Vérifier les équipements des résidents', 1], [30, 45, 'Préserver la chaîne du froid'], [5, 14, 'Démarrer le groupe électrogène', 1], [20, 32, 'Contacter le fournisseur']]],
  ['Incendie', 'inc', [[10, 26, 'Évacuation horizontale', 1], [15, 28, 'Faire l’appel des résidents', 1], null, null, [5, 10, 'Fermer les portes coupe-feu', 1], [10, 30, 'Accueillir les secours']]],
  ['Inondation', 'ino', [[30, 75, 'Transférer vers les étages'], [20, 45, 'Préparer l’hébergement temporaire'], [30, 50, 'Mettre le matériel en hauteur'], null, [10, 18, 'Couper les zones exposées', 1], [15, 40, 'Installer les protections']]],
  ['Pollution', 'air', [[20, 34, 'Fermer aux heures de pointe'], [30, 46, 'Installer les purificateurs'], [15, 28, 'Lister les résidents sensibles'], [20, 50, 'Proposer une activité à l’intérieur'], null, [60, 75, 'Informer les visiteurs']]]
];
function initDrill() {
  const box = $('#cri'), big = $('svg[role=img]', box), range = $('input', box), out = $('output', box), lect = $('.lect', box), play = $('.play', box), seg = $('.seg', box);
  let k = 0, timer = null;
  seg.innerHTML = DRILLS.map((d, i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${d[0]}</button>`).join('');
  big.innerHTML = '<path d="M20 66 360 8l340 58" fill="none" stroke="#3C9DA8" stroke-width="5" stroke-linejoin="round"/><path d="M0 418h720" stroke="#3C9DA8" stroke-width="3"/>' + DRILL_ROOMS.map((r, i) => `<g class="room" transform="translate(${30 + (i % 3) * 222} ${72 + Math.floor(i / 3) * 174})"><rect class="bg" width="216" height="168"/><g class="ic2" transform="translate(40 34) scale(.86)" fill="none" stroke="#1B3F6B" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${FURN[r[1]]}</g><rect width="216" height="36" fill="#1B3F6B"/><text x="10" y="24" font-size="16" font-weight="700" fill="#fff">${r[0]}</text><text class="s" x="206" y="24" text-anchor="end" font-size="14" font-weight="700" fill="#fff"></text><rect class="lb" y="134" width="216" height="34" fill="#fff"/><text class="v" x="108" y="156" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1B3F6B"></text></g>`).join('');
  const update = () => {
    const m = +range.value, [name, id, plan] = DRILLS[k], c = CRISES.find(x => x.id === id);
    out.textContent = `T + ${m}`; range.setAttribute('aria-valuetext', `${m} minutes après l’alerte`);
    const now = [];
    $$('.room', big).forEach((g, i) => {
      const a = plan[i], st = !a ? 0 : m < a[0] ? 1 : m < a[1] ? 2 : 3;
      if (st === 2) now.push(a);
      $('.bg', g).setAttribute('fill', ['#fff', 'rgba(27,63,107,.18)', a && a[3] ? C.red : C.mid, C.teal][st]);
      $('.ic2', g).setAttribute('stroke', st ? '#1B3F6B' : 'rgba(27,63,107,.35)'); $('.lb', g).setAttribute('fill', '#fff');
      $('.s', g).textContent = ['', `dans ${a ? a[0] - m : 0} min`, 'en cours', 'fait'][st]; $('.v', g).textContent = a ? a[2] : ''; 
    });
    const tot = plan.filter(Boolean).length, done = plan.filter(a => a && m >= a[1]).length, crit = now.find(a => a[3]) || now[0];
    lect.textContent = `${name} : ${c.r} résidents concernés sur 85. ${done} étape${done > 1 ? 's' : ''} sur ${tot} terminée${done > 1 ? 's' : ''}. ` + (crit ? `En ce moment : ${crit[2].charAt(0).toLowerCase() + crit[2].slice(1)}.` : done === tot ? 'Place au retour d’expérience.' : 'La cellule de crise s’active.');
  };
  const stop = () => { clearInterval(timer); timer = null; play.setAttribute('aria-label', 'Lancer l’exercice'); $('path', play).setAttribute('d', 'M4 2l12 7-12 7z'); };
  play.addEventListener('click', () => {
    if (timer) return stop();
    if (+range.value >= +range.max) range.value = 0;
    play.setAttribute('aria-label', 'Mettre en pause'); $('path', play).setAttribute('d', 'M4 2h4v14H4zM11 2h4v14h-4z');
    timer = setInterval(() => { range.value = +range.value + 1; update(); if (+range.value >= +range.max || $('#p-accueil').hidden) stop(); }, 220);
  });
  range.addEventListener('input', () => { stop(); update(); });
  seg.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; k = +b.dataset.i; press(seg, b); update(); });
  update();
  $('#cgrid').innerHTML = CRISES.map(c => `<li><a href="${L('crises/' + c.id)}">${icon(c.id)}<div><b>${c.n}</b><span>${c.r} résidents concernés</span><span>${c.a.length} actions types</span></div></a></li>`).join('');
}

/* ---------- Page Crises ---------- */
let showCrisis = null;
const plural = (n, s) => `${n} ${s}${n > 1 ? 's' : ''}`;
function initCrises() {
  const el = $('#crlist'), li = a => `<ul class="dash">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  el.innerHTML = `<div role="tablist" aria-label="Situations de crise" aria-orientation="vertical">${CRISES.map(c => `<button type="button" role="tab" id="ct-${c.id}" data-k="${c.id}" aria-controls="cp-${c.id}">${c.n} <small>${c.r}</small></button>`).join('')}</div><div>${CRISES.map(c => `<div role="tabpanel" id="cp-${c.id}" aria-labelledby="ct-${c.id}" tabindex="0"><div class="chead">${icon(c.id)}<h3>${c.n}</h3><span class="crit ${/Crit|Très/.test(c.c) ? 'h' : ''}">Criticité ${c.c.toLowerCase()}</span></div><p class="lede">${c.o}</p>
<div class="kp"><div><b>${c.r}</b> résidents concernés sur 85</div><div><b>${c.a.length}</b> actions types</div><div><b>${c.a[0][0]} min</b> avant la première action</div></div>
<div class="split top0 cdet"><div><h4>Chronologie des actions</h4><ol class="acts">${c.a.map(a => `<li class="${a[3] === 'Critique' ? 'h' : ''}"><time>T + ${a[0]}</time><span>${a[1]}</span><small>${a[2]}${a[3] === 'Critique' ? ', critique' : ''}</small></li>`).join('')}</ol></div>
<div><h4>Déclencheurs</h4>${li(c.t)}<h4>Conséquences possibles</h4>${li(c.e)}<h4>Résidents à protéger en priorité</h4><ul class="prof">${c.p.map(p => `<li><b>${p[0]} <em>${plural(p[1], 'résident')}</em></b><span>${p[2]}</span></li>`).join('')}</ul><h4>Moyens nécessaires</h4><ul class="res">${c.m.map(m => `<li class="${m[1] < m[2] ? 'h' : ''}"><span>${m[0]}</span><b>${m[1]} / ${m[2]}${m[1] < m[2] ? ', manque ' + (m[2] - m[1]) : ''}</b></li>`).join('')}</ul></div></div></div>`).join('')}</div>`;
  showCrisis = bindTabs($('[role=tablist]', el));
}

/* ---------- Captures du logiciel ---------- */
const SHOTS = [
  ['Préparer', 'scenarios', 'Bibliothèque de scénarios avec résidents concernés, actions et ressources manquantes', 'Choisir un scénario prêt à l’emploi', 'Chaque carte résume la situation : résidents concernés, actions prévues, rôles mobilisés. Une étiquette rouge prévient quand un moyen manque ou qu’un protocole n’est pas validé.'],
  ['Déclencher', 'declenchement', 'Écran de déclenchement d’une canicule avec aperçu des actions et des ressources', 'Voir les effets avant de lancer', 'Zone, niveau, responsable, mode exercice ou événement réel. Le moteur annonce aussitôt 42 résidents, 51 actions et 20 professionnels, répartis par métier.'],
  ['Agir', 'telephone', 'Application soignant : tâches d’une aide-soignante pendant un exercice canicule', 'Recevoir seulement ses propres actions', 'L’aide-soignante voit ses chambres, ses résidents, l’heure limite et la priorité. Elle confirme, signale un problème ou ouvre la fiche réflexe, sans chercher dans un classeur.'],
  ['Piloter', 'pilotage', 'Console de pilotage : 53 % des actions terminées, 3 en retard, 1 bloquée', 'Repérer ce qui coince', 'Après 34 minutes, 27 actions sont terminées, 3 sont en retard et 1 est bloquée : un climatiseur ne démarre pas. La cellule de crise le voit sans passer un seul appel.'],
  ['Apprendre', 'retex', 'Page Retours d’expérience avec l’historique des exercices fictifs', 'Comparer les exercices', 'Actions terminées, délai de première action, participants : chaque exercice laisse un rapport. Les recommandations sont suivies jusqu’à l’exercice suivant.']
];
function initShots() {
  const el = $('#shots');
  el.innerHTML = `<div role="tablist" aria-label="Étapes d'un exercice">${SHOTS.map((s, i) => `<button type="button" role="tab" id="xt${i}" aria-controls="xp${i}">${i + 1}. ${s[0]}</button>`).join('')}</div>${SHOTS.map((s, i) => `<div role="tabpanel" id="xp${i}" aria-labelledby="xt${i}" tabindex="0"><div class="split ${s[1] === 'telephone' ? 'tel' : 'shots'}"><figure class="shot"><img src="${IMAGES[s[1]]}" alt="${s[2]}" loading="lazy" width="${s[1] === 'telephone' ? 404 : 1280}" height="${s[1] === 'telephone' ? 792 : 800}"></figure><div><h3 style="font-size:1.45rem">${s[3]}</h3><p style="margin-top:10px">${s[4]}</p><p class="sim">Capture du prototype, données fictives</p></div></div></div>`).join('')}`;
  bindTabs($('[role=tablist]', el));
}

/* ---------- Problématique ---------- */
const POLL = [
  ['Dioxyde de carbone', 'CO₂', 'Un témoin du renouvellement de l’air', 'La respiration des occupants.', 'Aux niveaux courants, il signale surtout un air confiné, associé à une gêne et à une baisse de concentration.', 'Moins de 800 ppm : satisfaisant. De 800 à 1 500 ppm : moyen. Au-delà : insuffisant (guide du CO₂, évaluation annuelle).', 'Aérer, vérifier la ventilation, réduire le nombre d’occupants ou la durée.'],
  ['Particules fines', 'PM2,5', 'Assez petites pour atteindre les alvéoles', 'Trafic, chauffage au bois, cuisine, bougies, ménage.', 'Effets respiratoires et cardiovasculaires, documentés surtout pour l’air extérieur.', 'OMS 2021 : 5 µg/m³ en moyenne annuelle, 15 µg/m³ sur 24 heures.', 'Décaler l’aération hors des pics extérieurs, utiliser la hotte, entretenir les filtres.'],
  ['Particules', 'PM10', 'Remises en suspension par le mouvement', 'Poussières, pollens, textiles, air extérieur.', 'Association avec l’essoufflement et la toux dans l’étude menée en maisons de retraite.', 'OMS 2021 : 15 µg/m³ en moyenne annuelle, 45 µg/m³ sur 24 heures.', 'Préférer le nettoyage humide, aérer après le ménage.'],
  ['Formaldéhyde', 'HCHO', 'Un composé présent dans de nombreux matériaux', 'Panneaux de bois, colles, mobilier neuf, certains produits.', 'Irritant et sensibilisant, classé cancérogène.', 'Investigations complémentaires au-delà de 30 µg/m³, information du préfet au-delà de 100 µg/m³.', 'Choisir des matériaux peu émissifs, aérer après travaux, faire mesurer par un organisme accrédité.'],
  ['Benzène', 'C₆H₆', 'Surtout lié à la combustion', 'Trafic, garages, fumée de tabac, combustion.', 'Toxique, classé cancérogène par l’Union européenne.', 'Information du préfet au-delà de 10 µg/m³.', 'Identifier la source et éloigner les prises d’air des véhicules.'],
  ['Composés volatils', 'COV', 'Une famille, pas une molécule', 'Nettoyants, désinfectants, peintures, parfums d’ambiance.', 'Très variables selon la substance : de l’odeur gênante à l’irritation.', 'Pas de repère unique pour un total de COV : on suit les variations.', 'Réduire les sprays, doser correctement, aérer pendant et après l’usage.'],
  ['Dioxyde d’azote', 'NO₂', 'Un marqueur du trafic et des flammes', 'Véhicules, cuisson au gaz, chaudières.', 'Irritant des voies respiratoires ; association avec l’essoufflement et la toux en maisons de retraite.', 'OMS 2021 : 10 µg/m³ en moyenne annuelle, 25 µg/m³ sur 24 heures.', 'Aérer côté cour, entretenir les appareils à combustion.'],
  ['Température et humidité', 'T°, HR', 'Le confort, et bien plus', 'Météo, chauffage, douches, linge, respiration.', 'Chaleur : déshydratation et hyperthermie. Humidité durable : moisissures.', 'Repères à fixer par l’établissement selon la pièce et le public.', 'Rafraîchir une pièce, aérer aux heures fraîches, traiter l’infiltration.']
];
function initPollutants() {
  const el = $('#polluants');
  el.innerHTML = `<div role="tablist" aria-label="Paramètres de l'air intérieur" aria-orientation="vertical">${POLL.map((p, i) => `<button type="button" role="tab" id="pt${i}" aria-controls="pp${i}">${p[0]} <small>${p[1]}</small></button>`).join('')}</div><div>${POLL.map((p, i) => `<div role="tabpanel" id="pp${i}" aria-labelledby="pt${i}" tabindex="0"><h3 style="font-size:1.45rem">${p[0]} <span style="color:#3C9DA8">${p[1]}</span></h3><p class="lede" style="margin-top:8px">${p[2]}</p><dl class="dl"><dt>Sources</dt><dd>${p[3]}</dd><dt>Effets connus</dt><dd>${p[4]}</dd><dt>Repère public</dt><dd>${p[5]}</dd><dt>Premiers gestes</dt><dd>${p[6]}</dd></dl></div>`).join('')}</div>`;
  bindTabs($('[role=tablist]', el));
}
function initSimulator() {
  let g = 16; const el = $('#simu');
  const run = () => {
    const n = +$('#s-n').value, v = +$('#s-v').value, a = +$('#s-a').value;
    $('#o-n').textContent = n; $('#o-v').textContent = `${v} m³`; $('#o-a').textContent = `${a.toLocaleString('fr-FR')} vol/h`;
    const eq = 420 + n * g * 1000 / (a * v), f = t => eq + (420 - eq) * Math.exp(-a * t);
    const d = Array.from({ length: 91 }, (_, i) => f(i / 30)), when = s => eq <= s ? null : -Math.log((s - eq) / (420 - eq)) / a * 60;
    const top = Math.max(2000, Math.ceil(Math.max(...d) / 1000) * 1000), st = top / 4;
    lineChart($('#c-simu'), { h: 320, x: [0, 3], y: [0, top], yt: [0, st, 2 * st, 3 * st, top], xt: [0, 1, 2, 3], xf: hf, xl: hm, lines: CO2, series: [{ d, x0: 0, dx: 1 / 30 }], label: 'Évolution estimée du CO₂ sur trois heures' });
    const t8 = when(800), t15 = when(1500), m = t => t < 1 ? 'moins d’une minute' : `${Math.round(t)} minutes`;
    $('#s-r').textContent = t8 === null || t8 > 180 ? 'La pièce reste sous 800 ppm pendant trois heures.' : `Le repère de 800 ppm est franchi après ${m(t8)}` + (t15 !== null && t15 <= 180 ? `, celui de 1 500 ppm après ${m(t15)}.` : '. Celui de 1 500 ppm n’est pas atteint en trois heures.');
  };
  $$('input', el).forEach(i => i.addEventListener('input', run));
  $$('[data-g]', el).forEach(b => b.addEventListener('click', () => { g = +b.dataset.g; press(b.parentNode, b); run(); }));
  run();
}

/* ---------- Solution ---------- */
const STEPS = [
  ['Collecte', '<rect x="5" y="5" width="20" height="20" rx="4"/><circle cx="15" cy="15" r="4"/>', 'c', 'Le capteur lit l’air de la pièce', 'Placé à hauteur de respiration, loin d’une fenêtre ou d’un radiateur, il relève plusieurs paramètres à intervalle régulier. Il ne contient ni caméra ni microphone.', 'Relevé brut', 'zone      salle-a-manger\nheure     12:40\nCO2       1620 ppm\nPM2,5     11 µg/m³\nT°        23,4 °C\nhumidité  52 %'],
  ['Transmission', '<path d="M6 12q9-9 18 0M10 17q5-5 10 0"/><circle cx="15" cy="22" r="1.6"/>', 'c', 'Le relevé quitte la pièce, chiffré', 'Un réseau radio à faible consommation l’envoie à une passerelle locale. Si Internet est coupé, la passerelle garde les mesures en mémoire et les transmet au retour du réseau.', 'Enveloppe transmise', 'capteur   C-07\npasserelle  rez-de-chaussée\nchiffrement  actif\nbatterie  81 %\nmise en attente  non'],
  ['Centralisation', '<ellipse cx="15" cy="8" rx="9" ry="3.5"/><path d="M6 8v14q0 3.5 9 3.5t9-3.5V8M6 15q0 3.5 9 3.5t9-3.5"/>', 'c', 'Toutes les zones au même endroit', 'La plateforme range le relevé avec l’historique de la pièce. Les données environnementales restent séparées des informations relatives aux personnes.', 'Historique de la zone', 'hier 12:40        1480 ppm\nlundi 12:40       1430 ppm\ndimanche 12:40    1710 ppm (visites)\nmoyenne du midi   1460 ppm'],
  ['Analyse', '<path d="M4 25h22M7 21v-6M13 21V9M19 21v-9M25 21V5"/>', 'c', 'La mesure est contrôlée, puis replacée dans son contexte', 'Le système vérifie que la valeur est plausible, puis la compare à l’usage de la pièce. Ici, le service du midi explique une partie de la hausse.', 'Lecture en contexte', 'valeur plausible    oui\noccupation prévue   42 personnes\nCO2 extérieur       430 ppm\ntendance            + 95 ppm en 10 min'],
  ['Anomalie', '<path d="M3 20l6-2 4 2 4-14 4 16 6-3"/>', 'e', 'Un écart à l’habitude est repéré', 'Le niveau dépasse celui des midis comparables. Ce n’est pas une urgence, mais le signe possible d’une extraction affaiblie ou d’une fenêtre restée fermée.', 'Écart calculé', 'attendu à 12:40   1 380 à 1 540 ppm\nmesuré            1 620 ppm\nécart             + 80 ppm au-dessus de la plage\nconfiance         moyenne'],
  ['Risque', '<path d="M15 4l12 21H3zM15 12v6M15 21.5v.5"/>', 'c', 'La situation est qualifiée avec les règles de l’établissement', 'Seuil dépassé, durée, public présent : ces critères définissent le niveau. Ils sont choisis et validés par l’établissement, et restent consultables.', 'Niveau retenu', 'règle      > 1500 ppm pendant 10 min\npublic     résidents présents\nniveau     ACTION\nescalade   si non confirmé à 13:45'],
  ['Visualisation', '<rect x="4" y="6" width="22" height="15" rx="2"/><path d="M11 26h8M8 16l4-4 4 3 6-6"/>', 'p', 'La console explique avant d’alerter', 'L’encadrement voit la zone concernée, la raison et l’historique utile. Une phrase remplace le code couleur seul, pour que l’information soit comprise par tous.', 'Message affiché', 'Salle à manger\nAir confiné depuis 10 minutes.\nPlus élevé que les midis habituels.\nÀ traiter après le service.'],
  ['Décision', '<rect x="8" y="3" width="14" height="24" rx="3"/><path d="M12 14l3 3 5-6"/>', 'p', 'La bonne personne reçoit la consigne et confirme', 'L’équipe ouvre les fenêtres dès la sortie des résidents. La baisse mesurée ensuite permet de vérifier l’effet. Si l’extraction est en cause, la maintenance est informée.', 'Suivi de l’action', '13:18   consigne confirmée\n13:20   fenêtres ouvertes\n13:35   780 ppm\n13:40   signalement maintenance créé']
];
const ST = { p: '<span class="st p">Démontré dans le prototype</span>', c: '<span class="st c">En conception</span>', e: '<span class="st e">À l’étude</span>' };
function initPipe() {
  const el = $('#pipe');
  el.innerHTML = `<div role="tablist" class="pipe" style="border:0;display:grid" aria-label="Étapes du parcours de la donnée">${STEPS.map((s, i) => `<button type="button" role="tab" id="st${i}" aria-controls="sp${i}"><span class="ic"><svg viewBox="0 0 30 30" aria-hidden="true">${s[1]}</svg></span>${i + 1}. ${s[0]}</button>`).join('')}</div>${STEPS.map((s, i) => `<div role="tabpanel" class="stage" id="sp${i}" aria-labelledby="st${i}" tabindex="0"><div>${ST[s[2]]}<h3>${s[3]}</h3><p>${s[4]}</p>${i < 7 ? `<button type="button" class="btn alt" data-next="${i + 1}" style="background:#fff;color:#1B3F6B;border-color:#1B3F6B;margin-top:10px">Étape suivante : ${STEPS[i + 1][0].toLowerCase()}</button>` : ''}</div><div class="ex"><span>${s[5]}, exemple fictif</span><pre>${s[6]}</pre></div></div>`).join('')}`;
  bindTabs($('[role=tablist]', el));
  $$('[data-next]', el).forEach(b => b.addEventListener('click', () => { const t = $('#st' + b.dataset.next); t.click(); t.focus(); }));
}
/* ---------- Technologies ---------- */
function initAnomaly() {
  const jitter = i => 22 * Math.sin(i * 1.7) + 16 * Math.sin(i * 0.63 + 1);
  const occ = [[9, 11.75, 14], [14, 17.5, 14]], base = simulate({ v: 190, ach: 1.7, occ }), real = simulate({ v: 190, ach: 1.7, occ, air: [[15, 17.5, 0.35]] }).map((v, i) => v + jitter(i));
  let m = 'seuil'; const inp = $('#a-s');
  const run = () => {
    const t = +inp.value; let isHit, extra;
    if (m === 'seuil') { const s = Math.round((800 + t * 8) / 10) * 10; $('#a-sl').textContent = 'Seuil'; $('#a-o').textContent = `${nf(s)} ppm`; isHit = v => v > s; extra = { lines: [{ v: s, t: `${nf(s)} ppm` }] }; }
    else { const w = 40 + t * 2.2; $('#a-sl').textContent = 'Écart toléré'; $('#a-o').textContent = `± ${nf(w)} ppm`; isHit = (v, i) => v > base[i] + w; extra = { band: { hi: { d: base.map(v => v + w), x0: 0, dx: 1 / 12 }, lo: { d: base.map(v => Math.max(400, v - w)), x0: 0, dx: 1 / 12 } } }; }
    // Une alerte = un dépassement maintenu 10 minutes ; nouvelle alerte après retour à la normale.
    const dots = []; let n = 0;
    real.forEach((v, i) => { if (i < 84 || i > 252) return; n = isHit(v, i) ? n + 1 : 0; if (n === 3) dots.push([i / 12, v]); });
    lineChart($('#c-ano'), { h: 310, x: [7, 21], y: [400, 2400], yt: [400, 800, 1200, 1600, 2000, 2400], xt: [7, 9, 12, 15, 18, 21], xf: hf, xl: hm, ...extra, dots, series: [{ d: real, x0: 0, dx: 1 / 12 }], label: 'Série simulée du CO₂ avec arrêt de la ventilation à 15 h et alertes' });
    const false_ = dots.filter(d => d[0] < 15).length, good = dots.find(d => d[0] >= 15 && d[0] < 18);
    $('#a-r').textContent = (good ? `Incident détecté en ${Math.round((good[0] - 15) * 60)} minutes.` : 'Incident non signalé par une nouvelle alerte.') + ` ${false_ === 0 ? 'Aucune fausse alerte' : false_ === 1 ? '1 fausse alerte' : `${false_} fausses alertes`} avant 15 h.`;
  };
  inp.addEventListener('input', run);
  $$('[data-m]').forEach(b => b.addEventListener('click', () => { m = b.dataset.m; press(b.parentNode, b); run(); }));
  run();
}
/* ---------- Applications, impact ---------- */
let showApp = null;
function initApps() {
  const el = $('#apps');
  $$('[role=tab]', el).forEach(t => { const k = t.dataset.k, p = $(`[role=tabpanel][data-k="${k}"]`, el); t.id = 'at-' + k; t.type = 'button'; p.id = 'ap-' + k; p.tabIndex = 0; t.setAttribute('aria-controls', p.id); p.setAttribute('aria-labelledby', t.id); });
  showApp = bindTabs($('[role=tablist]', el));
  const day = { creches: simulate({ v: 95, ach: 0.75, g: 8.5, occ: [[11.6, 12.4, 10], [12.5, 15, 15]], air: [[15.1, 15.6, 6]] }), 'medico-social': PROFILES.esms[1].s };
  Object.entries(day).forEach(([k, d]) => lineChart($('#c-' + k), { x: [6, 22], y: [400, 2400], yt: [400, 800, 1200, 1600, 2000, 2400], xt: [6, 10, 14, 18, 22], xf: hf, xl: hm, lines: CO2, series: [{ d, x0: 0, dx: 1 / 12 }], label: 'CO₂ simulé sur une journée' }));
}
function initEco() {
  const run = () => {
    const [p, r, d, h] = ['p', 'r', 'd', 'h'].map(k => +$('#e-' + k).value), t = p * r * d;
    $('#eo-p').textContent = p; $('#eo-r').textContent = r; $('#eo-d').textContent = `${d.toLocaleString('fr-FR')} h`; $('#eo-h').textContent = `${h} €`;
    $('#e-o').textContent = `Soit environ ${nf(t)} h de travail par an, pour une valeur de ${nf(t * h)} €.`;
  };
  $$('#eco input').forEach(i => i.addEventListener('input', run)); run();
}

// Seuil d'équilibre : prix de l'abonnement divisé par le coût horaire. Arithmétique simple, aucun gain supposé.
function initSeuil() {
  const seg = $('#seuil .seg'); let k = 1;
  seg.innerHTML = OFFERS.map((o, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 1}">${o.n}</button>`).join('');
  const run = () => {
    const h = +$('#q-h').value, r = +$('#q-r').value, y = OFFERS[k].m * 12, d = (x, n) => x.toLocaleString('fr-FR', { minimumFractionDigits: n, maximumFractionDigits: n });
    $('#qo-h').textContent = `${h} €`; $('#qo-r').textContent = r;
    $('#q-o').innerHTML = `<div><b>${nf(y / h)} h</b><span>à économiser par an</span></div><div><b>${d(y / h / 52, 1)} h</b><span>par semaine, pour tout l’établissement</span></div><div><b>${d(OFFERS[k].m / r, 2)} €</b><span>par résident et par mois</span></div>`;
  };
  seg.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; k = +b.dataset.i; press(seg, b); run(); });
  ['#q-h', '#q-r'].forEach(s => $(s).addEventListener('input', run)); run();
}

/* ---------- Offres ---------- */
const OFFERS = [
  { n: 'Essentiel', m: 190, q: 'Pour démarrer avec des consignes communes', t: 'Les crises sanitaires générales signalées par l’ARS, avec des fiches standardisées.', plus: 'L’essentiel pour réagir', f: ['Alertes grippe, Covid-19, gastro-entérite', 'Fiches réflexes standardisées', 'Application mobile des soignants'], a: 'Assistance standard' },
  { n: 'Confort', m: 240, q: 'Pour adapter le plan et s’exercer', t: 'La prévention environnementale et une coordination sanitaire personnalisée.', plus: 'Tout Essentiel, et en plus', f: ['Protocoles sanitaires personnalisés', 'Alertes pollution, pollen et canicule', 'Notifications ciblées par service', 'Suivi en temps réel et historique', 'Exercices de simulation'], a: 'Assistance renforcée' },
  { n: 'Premium', m: 360, q: 'Pour un site exposé à des risques particuliers', t: 'La gestion élargie aux risques propres au site et à sa localisation.', plus: 'Tout Confort, et en plus', f: ['Inondations, crues et submersions', 'Coupures d’eau ou d’électricité', 'Cartographie des risques du site', 'Évacuation personnalisée', 'Rapports de retour d’expérience'], a: 'Assistance prioritaire' }
];
const TRAINING = 690;
const PRESTA = [['Alertes sanitaires ARS (grippe, Covid-19, gastro-entérite)', 1], ['Fiches réflexes standardisées', 1], ['Application mobile pour les soignants', 1], ['Personnalisation des protocoles sanitaires', 2], ['Alertes environnementales : pollution, pollen, canicule', 2], ['Notifications ciblées par service', 2], ['Suivi des actions en temps réel', 2], ['Historique des crises', 2], ['Exercices de simulation de crise', 2], ['Inondations, crues et submersions', 3], ['Risques de coupure électrique ou d’eau', 3], ['Cartographie des risques propres au site', 3], ['Protocoles d’évacuation personnalisés', 3], ['Rapports de retour d’expérience personnalisés', 3]];
function initOffers() {
  let year = 1;
  const count = OFFERS.map((_, i) => PRESTA.filter(p => p[1] <= i + 1).length);
  const draw = () => { $('#offers').innerHTML = OFFERS.map((o, i) => `<article class="offer${i === 1 ? ' mid' : ''}"><p class="who">${o.q}</p><h3>${o.n}</h3><p>${o.t}</p><div class="pr">${nf(o.m * 12 + (year === 1 ? TRAINING : 0))} €</div><p class="pu">${year === 1 ? `HT la première année : ${nf(o.m * 12)}\u00a0€ d’abonnement et ${TRAINING}\u00a0€ de formation initiale` : `HT par an à partir de l’année 2, soit ${o.m} € par mois, sans frais de formation`}</p><div class="jauge" role="img" aria-label="${count[i]} prestations sur ${PRESTA.length}">${PRESTA.map((p, k) => `<i class="${k < count[i] ? 'l' + p[1] : ''}"></i>`).join('')}</div><p class="cnt">${count[i]} prestations sur ${PRESTA.length}</p><h4>${o.plus}</h4><ul class="plus">${o.f.map(f => `<li>${f}</li>`).join('')}</ul><p class="ass">${o.a}</p><a class="btn" href="${L('contact/demo/' + o.n)}">Choisir ${o.n}</a></article>`).join(''); };
  $$('#an button').forEach(b => b.addEventListener('click', () => { year = +b.dataset.a; press(b.parentNode, b); draw(); }));
  draw();
  const yes = '<td class="yes"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#1B3F6B"/><path d="M5.5 10.5l3 3 6-7" fill="none" stroke="#fff" stroke-width="2.2"/></svg><span class="vh">Inclus</span></td>', no = '<td class="no"><span aria-hidden="true">–</span><span class="vh">Non inclus</span></td>';
  $('#presta').innerHTML = `<caption class="vh">Prestations incluses dans chaque offre</caption><thead><tr><th scope="col">Prestation</th>${OFFERS.map(o => `<th scope="col">${o.n}<small>${o.m} € par mois</small></th>`).join('')}</tr></thead>${['Socle commun aux trois offres', 'Ajouté à partir de Confort', 'Ajouté par Premium'].map((g, i) => `<tbody><tr class="grp"><th scope="rowgroup" colspan="4">${g}</th></tr>${PRESTA.filter(p => p[1] === i + 1).map(([x, l]) => `<tr><th scope="row">${x}</th>${[1, 2, 3].map(k => k >= l ? yes : no).join('')}</tr>`).join('')}</tbody>`).join('')}<tbody><tr class="grp"><th scope="rowgroup" colspan="4">Accompagnement</th></tr><tr><th scope="row">Assistance</th><td>Standard</td><td>Renforcée</td><td>Prioritaire</td></tr><tr><th scope="row">Formation initiale, la première année</th><td>690 €</td><td>690 €</td><td>690 €</td></tr></tbody>`;
  const NEEDS = [['Recevoir les alertes sanitaires de l’ARS', 1], ['Donner une application aux soignants', 1], ['Adapter les protocoles à mon établissement', 2], ['Organiser des exercices de simulation', 2], ['Suivre les actions en temps réel', 2], ['Anticiper canicule, pollution et pollens', 2], ['Me préparer aux inondations ou aux coupures', 3], ['Personnaliser l’évacuation du bâtiment', 3]];
  $('#needs').insertAdjacentHTML('beforeend', NEEDS.map((n, i) => `<label><input type="checkbox" value="${n[1]}" ${i < 3 ? 'checked' : ''}><span>${n[0]}</span></label>`).join(''));
  const advise = () => {
    const lv = Math.max(0, ...$$('#needs :checked').map(x => +x.value)), o = OFFERS[lv - 1];
    $('#reco').innerHTML = o ? `<small>Offre conseillée</small><b>${o.n}</b><span>${o.m} € par mois</span><p>${o.q}</p><a class="btn" href="${L('contact/demo/' + o.n)}">Choisir ${o.n}</a>` : '<small>Offre conseillée</small><p>Cochez au moins un besoin.</p>';
  };
  $('#needs').addEventListener('change', advise); advise();
  const run = () => {
    const n = +$('#b-n').value, e = +$('#b-e').value, tot = OFFERS.map(o => (o.m * 12 * n + TRAINING) * e), max = Math.max(...tot);
    $('#b-no').textContent = `${n} an${n > 1 ? 's' : ''}`; $('#b-eo').textContent = e;
    $('#b-t').textContent = `Budget sur ${n} an${n > 1 ? 's' : ''} pour ${e} établissement${e > 1 ? 's' : ''}`;
    $('#c-bud').innerHTML = `<svg viewBox="0 0 640 230" role="img" aria-label="${OFFERS.map((o, i) => `${o.n} : ${nf(tot[i])} euros`).join(', ')}">${OFFERS.map((o, i) => { const y = 12 + i * 74, f = TRAINING * e / max * 400, a = tot[i] / max * 400 - f; return `<text x="0" y="${y + 29}" style="font-size:16px;font-weight:700;fill:#1B3F6B">${o.n}</text><rect x="96" y="${y}" width="${a}" height="44" fill="#1B3F6B"/><rect x="${98 + a}" y="${y}" width="${Math.max(2, f - 2)}" height="44" fill="#3C9DA8"/><text x="${108 + a + f}" y="${y + 29}" style="font-size:18px;font-weight:800;fill:#1B3F6B">${nf(tot[i])} €</text>`; }).join('')}</svg>`;
  };
  ['#b-n', '#b-e'].forEach(s => $(s).addEventListener('input', run)); run();
}

/* ---------- Prototype incrusté ---------- */
// Fichier unique : prototype compressé dans la page (bloc #proto). Multipage : fichier prototype-app.html, chargé au premier lancement.
const VIEWS = [['#/presentation', 'Côte à côte'], ['#/console', 'Console'], ['#/soignant', 'Appli soignant']];
const START = [['can', 'canicule', 'Canicule'], ['epi', 'epidemie', 'Épidémie'], ['elec', 'panne_electrique', 'Panne électrique'], ['inc', 'incendie', 'Incendie'], ['ino', 'inondation', 'Inondation'], ['air', 'pollution', 'Pollution de l’air']];
let protoUrl = null;
async function protoSource() {
  if (MULTI) return 'prototype-app.html';
  if (protoUrl) return protoUrl;
  const raw = Uint8Array.from(atob($('#proto').textContent.trim()), c => c.charCodeAt(0));
  const html = await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  protoUrl = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  return protoUrl;
}
function mountProto(root) {
  root.innerHTML = `<div class="pquick"><b>Lancer une crise</b><div>${START.map(s => `<button type="button" data-go="#/console/declencher/${s[1]}?scenario=SC-${s[0].toUpperCase()}">${icon(s[0])}<span>${s[2]}</span></button>`).join('')}</div></div>
<div class="pwin"><div class="pbar"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><div class="seg" role="group" aria-label="Vue du prototype">${VIEWS.map((v, i) => `<button type="button" data-go="${v[0]}" aria-pressed="${!i}">${v[1]}</button>`).join('')}</div><button type="button" class="pfull">Plein écran</button></div>
<div class="pframe"><img src="${IMAGES.pilotage}" alt="" loading="lazy" width="1280" height="800"><div class="pstart"><button type="button" class="btn" data-go="#/presentation"><svg width="20" height="20" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M4 2l12 7-12 7z"/></svg><span>Lancer le prototype</span></button><p role="status">Le chargement prend quelques secondes.</p></div></div></div>`;
  const box = $('.pframe', root), seg = $('.seg', root), msg = $('[role=status]', root); let frame = null, busy = false;
  const open = async view => {
    if (busy) return;
    const kind = VIEWS.find(v => view.startsWith(v[0])); $$('button', seg).forEach(b => b.setAttribute('aria-pressed', b.dataset.go === kind[0]));
    if (frame) { frame.src = await protoSource() + view; return; }
    busy = true; msg.textContent = 'Chargement du prototype…';
    try {
      const src = await protoSource();
      frame = document.createElement('iframe'); frame.title = 'Prototype CARECUS'; frame.name = 'carecus:' + lang; frame.allow = 'fullscreen'; frame.src = src + view; box.replaceChildren(frame);
    } catch (err) { msg.textContent = 'Le prototype n’a pas pu se charger. Mettez votre navigateur à jour, puis réessayez.'; }
    busy = false;
  };
  root.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b) return; open(b.dataset.go); if (b.closest('.pquick')) box.scrollIntoView({ behavior: calm ? 'instant' : 'smooth', block: 'center' }); });
  $('.pfull', root).addEventListener('click', async () => { const w = $('.pwin', root); if (w.requestFullscreen) w.requestFullscreen().catch(() => {}); if (!frame) await open('#/presentation'); });
}
const initProto = () => $$('.proto', $('.page:not([hidden])')).forEach(mountProto);

/* ---------- Équipe et contact ---------- */
const text = (tag, cls, t) => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = t; return e; };
// Ordre d'affichage demandé par l'équipe ; chaque membre porte le pôle auquel il contribue.
const POLES = { pilotage: ['equipe', 'Pilotage et établissements'], donnees: ['analyse', 'Données et prévision'], risques: ['environnement', 'Risques et usages'], offre: ['procedure', 'Offre et évaluation'] };
const ORDER = [['Clara Valque', 'pilotage'], ['Imane Messaoudi', 'offre'], ['Anne-Laure Facq', 'risques'], ['Thierry Pruvost', 'pilotage'], ['Yassine Sbai', 'risques'], ['Abdelhakim Boudra', 'donnees'], ['Clémence Bigot', 'offre'], ['Daïna Nguissi Nguegang', 'donnees'], ['Mathis Vaz Carrondo', 'pilotage'], ['Ademonla Ade Gounte', 'donnees']];
function initTeam() {
  // Textes issus de CONFIG, rédigés dans ce fichier : aucune saisie extérieure n'est insérée ici.
  const card = ([nom, pole]) => {
    const p = CONFIG.team.find(x => x.nom === nom), w = nom.split(' '), img = p.photo || PHOTOS[nom];
    return `<li data-pole="${pole}"><div class="face">${img ? `<img src="${img}" alt="Portrait de ${nom}" width="480" height="600" loading="lazy" decoding="async">` : `<span aria-hidden="true">${w[0][0]}${w[1][0]}</span>`}</div><div class="id"><h3>${nom}</h3><p class="deg">${p.master}</p></div><div class="job"><p class="role">${p.role}</p><p>${p.texte}</p><ul class="tags">${p.tags.map(x => `<li>${x}</li>`).join('')}</ul><p class="pl">${icon(POLES[pole][0])}<span>${POLES[pole][1]}</span></p></div></li>`;
  };
  $('#team').innerHTML = `<div class="tfilter" role="group" aria-label="Filtrer par responsabilité"><button type="button" data-f="" aria-pressed="true">Toute l’équipe</button>${Object.entries(POLES).map(([k, v]) => `<button type="button" data-f="${k}" aria-pressed="false">${icon(v[0])}<span>${v[1]}</span></button>`).join('')}</div><ul class="crew">${ORDER.map(card).join('')}</ul>`;
  const bar = $('.tfilter');
  bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press(bar, b); $$('.crew>li').forEach(c => c.classList.toggle('dim', !!b.dataset.f && c.dataset.pole !== b.dataset.f)); });
}
const setKind = k => {
  const r = $(`#form [value="${k}"]`); if (r) r.checked = true;
  $$('#form [data-for]').forEach(e => { e.hidden = !e.dataset.for.split(' ').includes(k); });
  $('#l-msg').textContent = { message: 'Votre message', demo: 'Décrivez votre situation', partenariat: 'Présentez votre projet' }[k];
  $('#f-go').textContent = { message: 'Envoyer le message', demo: 'Demander la démonstration', partenariat: 'Proposer le partenariat' }[k];
};
function initContact() {
  const f = $('#form'), res = $('#f-res'), go = $('#f-go'), { email, telephone, adresse } = CONFIG.contact;
  [email && ['mailto:' + email, email], telephone && ['tel:' + telephone.replace(/\s/g, ''), telephone]].filter(Boolean).forEach(([h, t]) => { const a = text('a', '', t); a.href = h; const p = document.createElement('p'); p.append(a); $('#coord').append(p); });
  $('#coord').append(text('p', '', adresse));
  $$('[name=objet]', f).forEach(r => r.addEventListener('change', () => setKind(r.value))); setKind('message');
  const rules = {
    'f-nom': v => v.trim().length < 2 && 'Indiquez votre nom et votre prénom.',
    'f-mail': v => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) && 'Indiquez une adresse e-mail valide, par exemple nom@domaine.fr.',
    'f-org': v => v.trim().length < 2 && 'Indiquez votre établissement ou organisme.',
    'f-tel': v => v.trim() && !/^[+\d][\d\s().-]{7,}$/.test(v.trim()) && 'Vérifiez ce numéro de téléphone.',
    'f-msg': v => v.trim().length < 15 && 'Écrivez au moins 15 caractères pour que nous puissions vous répondre.',
    'f-ok': (v, e) => !e.checked && 'Cochez cette case pour nous autoriser à vous répondre.'
  };
  const check = id => { const e = $('#' + id), m = rules[id](e.value, e) || ''; $('#e-' + id.slice(2)).textContent = m; if (m) e.setAttribute('aria-invalid', 'true'); else e.removeAttribute('aria-invalid'); return !m; };
  Object.keys(rules).forEach(id => $('#' + id).addEventListener('change', () => check(id)));
  const say = (ok, t) => { res.className = 'full fmsg ' + (ok ? 'ok' : 'ko'); res.textContent = t; res.focus(); };
  let sending = false;
  f.addEventListener('submit', async e => {
    e.preventDefault(); if (sending) return;
    const bad = Object.keys(rules).filter(id => !check(id));
    if (bad.length) { res.className = 'full fmsg'; res.textContent = ''; $('#' + bad[0]).focus(); return; }
    const data = Object.fromEntries($$('[name]', f).filter(x => !x.closest('[hidden]') && (x.type !== 'radio' || x.checked)).map(x => [x.name, x.value.trim()]));
    if (data._honey) return say(true, 'Message envoyé.');
    if (!CONFIG.formId) return say(false, 'L’envoi n’est pas encore activé sur ce site. Votre message n’a pas été transmis ; votre saisie est conservée dans la page.');
    const label = { message: 'Question', demo: 'Démonstration', partenariat: 'Partenariat' }[data.objet], old = go.textContent;
    sending = true; go.disabled = true; go.textContent = 'Envoi en cours…';
    // Le service d'envoi peut être lent : on rassure après 5 s, on abandonne après 2 min.
    const ctl = new AbortController(), limit = setTimeout(() => ctl.abort(), 120000);
    const wait = setTimeout(() => { res.className = 'full fmsg ok'; res.textContent = 'L’envoi prend un peu plus de temps que d’habitude. Gardez cette page ouverte, une confirmation va s’afficher.'; }, 5000);
    try {
      const r = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(CONFIG.formId), { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...data, _subject: `[Site CARECUS] ${label} – ${data.organisme}`, _template: 'table' }) });
      const j = await r.json();
      if (!r.ok || String(j.success) !== 'true') throw new Error(j.message || 'Réponse ' + r.status);
      clearTimeout(wait); const k = data.objet; f.reset(); setKind(k); say(true, 'Merci, votre message est envoyé. Nous vous répondrons par e-mail.');
    } catch (err) { say(false, err.name === 'AbortError' ? 'Le service d’envoi ne répond pas. Votre message est peut-être parti sans confirmation. Votre saisie est conservée : réessayez dans quelques minutes.' : 'Le message n’a pas pu être envoyé. Votre saisie est conservée : vérifiez votre connexion, puis réessayez.'); }
    finally { clearTimeout(wait); clearTimeout(limit); sending = false; go.disabled = false; go.textContent = old; }
  });
}

/* ---------- Langue : français (source) ou anglais ---------- */
// EN_TEXT associe chaque texte français à sa traduction ; les phrases contenant des nombres passent par RULES.
const norm = s => s.replace(/\s+/g, ' ').trim();
let EN_TEXT = window.EN_DATA || {}, FR_TEXT = new Map();
const indexDict = () => { EN_TEXT = window.EN_DATA || {}; FR_TEXT = new Map(Object.entries(EN_TEXT).map(([f, e]) => [norm(e), f])); };
if (window.EN_DATA) indexDict();
const num = s => s.replace(/ (?=\d{3})/g, ',');
const low = s => s.charAt(0).toLowerCase() + s.slice(1), cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const N = '(\\d[\\d ]*)';
const minutes = s => s.replace('moins d’une minute', 'less than a minute');
const RULES = [
  [`^${N} €$`, m => `€${num(m[1])}`], [`^${N} ppm$`, m => `${num(m[1])} ppm`], ['^\\d{1,3}( \\d{3})+$', m => num(m[0])], [`^± ${N} ppm$`, m => `± ${num(m[1])} ppm`],
  ['^(\\d+) h (\\d\\d)$', m => `${m[1]}:${m[2]}`], ['^(\\d+) h$', m => +m[1] < 25 ? `${m[1]}:00` : m[0]], ['^(\\d+),(\\d) h$', m => `${m[1]}.${m[2]} h`], ['^([\\d,]+) vol/h$', m => `${m[1].replace(',', '.')} air changes/h`],
  [`^(\\d+) h( \\d\\d)? : ${N} ppm$`, m => `${m[1]}:${(m[2] || '00').trim()}, ${num(m[3])} ppm`],
  ['^(\\d+) %$', m => `${m[1]}%`], ['^dans (\\d+) min$', m => `in ${m[1]} min`], ['^(\\d+) minutes après l’alerte$', m => `${m[1]} minutes after the alert`], [`^(\\d+) prestations sur (\\d+)$`, m => `${m[1]} of ${m[2]} features`], [`^${N} € par mois$`, m => `€${num(m[1])} per month`], [`^${N} h$`, m => `${num(m[1])} h`], ['^(\\d+),(\\d\\d) €$', m => `€${m[1]}.${m[2]}`], ['^(\\d+) ans?$', m => `${m[1]} year${m[1] > 1 ? 's' : ''}`],
  ['^(.+) : (\\d+) résidents concernés sur 85\\. (\\d+) étapes? sur (\\d+) terminées?\\. (?:En ce moment : (.+)\\.|(.+))$', m => `${tr(m[1])}: ${m[2]} of 85 residents affected. ${m[3]} of ${m[4]} steps completed. ${m[5] ? `Right now: ${low(tr(cap(m[5])))}.` : tr(m[6])}`],
  [`^(\\d) pièces? sur 6 sous 800 ppm\\. (?:(.+) : ${N} ppm, (aérer|prévoir).+|(.+))$`, m => `${m[1]} of 6 rooms below 800 ppm. ` + (m[2] ? `${tr(m[2])}: ${num(m[3])} ppm, ${m[4] === 'aérer' ? 'air the room as soon as possible.' : 'plan to air the room at the next change of activity.'}` : tr(m[5]))],
  ['^Le repère de 800 ppm est franchi après (.+?)(?:, celui de 1 500 ppm après (.+)\\.|\\. Celui.+)$', m => `The 800 ppm mark is passed after ${minutes(m[1])}` + (m[2] ? `, and 1,500 ppm after ${minutes(m[2])}.` : '. The 1,500 ppm mark is not reached within three hours.')],
  ['^(?:Incident détecté en (\\d+) minutes\\.|Incident non signalé par une nouvelle alerte\\.) (Aucune|\\d+) fausses? alertes? avant 15 h\\.$', m => (m[1] ? `Incident detected in ${m[1]} minutes.` : 'Incident not flagged by a new alert.') + ` ${m[2] === 'Aucune' ? 'No' : m[2]} false alert${m[2] === '1' ? '' : 's'} before 15:00.`],
  [`^Soit environ ${N} h de travail par an, pour une valeur de ${N} €\\.$`, m => `About ${num(m[1])} hours of work per year, worth €${num(m[2])}.`],
  ['^Budget sur (\\d) ans? pour (\\d+) établissements?$', m => `Budget over ${m[1]} year${m[1] > 1 ? 's' : ''} for ${m[2]} home${m[2] > 1 ? 's' : ''}`],
  [`^HT la première année : ${N} € d’abonnement et ${N} € de formation initiale$`, m => `excl. VAT in the first year: €${num(m[1])} subscription and €${m[2]} initial training`],
  [`^HT par an à partir de l’année 2, soit ${N} € par mois, sans frais de formation$`, m => `excl. VAT per year from year 2, or €${m[1]} per month, with no training fee`]
].map(([re, fn]) => [new RegExp(re), fn]);
function tr(s) {
  const n = norm(s); if (!n) return s;
  let e = EN_TEXT[n];
  if (e === undefined) for (const [re, fn] of RULES) { const m = n.match(re); if (m) { e = fn(m); break; } }
  return e === undefined ? s : s.match(/^\s*/)[0] + e + s.match(/\s*$/)[0];
}
const ATTRS = ['aria-label', 'alt', 'aria-valuetext'], memo = new WeakMap();
let lang = 'fr';
// Applique la langue à un texte ou à un attribut en gardant l'original français en mémoire.
function swap(key, slot, now, set) {
  const all = memo.get(key) || {}; let rec = all[slot];
  if (!rec || (now !== rec.fr && now !== rec.en)) { const back = FR_TEXT.get(norm(now)), fr = back && EN_TEXT[norm(now)] === undefined ? back : now; rec = { fr, en: tr(fr) }; memo.set(key, { ...all, [slot]: rec }); }
  if (now !== rec[lang]) set(rec[lang]);
}
function localize(root) {
  if (root.nodeType === 3) { if (root.parentElement && !root.parentElement.closest('script,style,[data-notr]')) swap(root, 't', root.data, v => { root.data = v; }); return; }
  if (root.nodeType !== 1) return;
  const w = document.createTreeWalker(root, 4); while (w.nextNode()) localize(w.currentNode);
  [root, ...$$('[aria-label],[alt],[aria-valuetext]', root)].forEach(e => ATTRS.forEach(a => { if (e.hasAttribute(a) && !e.closest('[data-notr]')) swap(e, a, e.getAttribute(a), v => e.setAttribute(a, v)); }));
}
const watch = new MutationObserver(list => list.forEach(m => { if (m.type === 'childList') m.addedNodes.forEach(localize); else if (m.type === 'characterData') localize(m.target); else swap(m.target, m.attributeName, m.target.getAttribute(m.attributeName) || '', v => m.target.setAttribute(m.attributeName, v)); }));
const setTitle = () => { const p = $('.page:not([hidden])'); document.title = lang === 'en' ? tr(p.dataset.title) : p.dataset.title; };
function setLang(l) {
  if (l === 'en' && !window.EN_DATA) {
    const s = document.createElement('script'); s.src = 'en.js' + (document.body.dataset.v ? '?v=' + document.body.dataset.v : '');
    s.onload = () => { indexDict(); setLang('en'); }; document.head.append(s); return;
  }
  watch.disconnect(); lang = l === 'en' ? 'en' : 'fr';
  document.documentElement.lang = lang;
  // Le prototype incrusté suit la langue du site.
  $$('.pframe iframe').forEach(f => f.contentWindow.postMessage({ carecus: 'lang', lang }, '*')); localize(document.body); setTitle();
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
  if (lang === 'en') watch.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  try { localStorage.setItem('carecus-lang', lang); } catch (e) { /* stockage indisponible : le choix vaut pour cette visite */ }
}
$$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));

/* ---------- Navigation ---------- */
const ready = new Set();
const INIT = { accueil: [initDrill, initProto], crises: [initCrises], problematique: [], solution: [initShots], prototype: [initProto], technologies: [], air: [initBuilding, initPollutants, initSimulator, initPipe, initAnomaly], applications: [initApps], impact: [initSeuil, initEco], offres: [initOffers], projet: [initTeam], contact: [initContact] };
let first = true;
$$('img[data-img]').forEach(i => { i.src = IMAGES[i.dataset.img]; });
function route() {
  // Anciennes adresses du type index.html#/crises/can : elles mènent à la bonne page.
  if (MULTI && location.hash.startsWith('#/')) { location.replace(L(location.hash.slice(2))); return; }
  const [id0, sub, extra] = MULTI ? [document.body.dataset.page, ...location.hash.slice(1).split('/')] : location.hash.replace(/^#\/?/, '').split('/');
  if (MULTI && sub === 'contenu') { $('h1').focus(); return; }
  if (id0 === 'contenu') { const h = $('.page:not([hidden]) h1'); if (h) h.focus(); return; }
  const page = document.getElementById('p-' + id0) || $('#p-accueil') || $('.page'), id = page.id.slice(2), same = !page.hidden && !first;
  $$('.page').forEach(p => { p.hidden = p !== page; });
  $$('.nav a').forEach(a => { if (a.dataset.id === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  $$('.nav .grp').forEach(g => g.classList.toggle('on', !!$('[aria-current]', g)));
  setTitle(); closeMenu();
  // Les blocs déjà visibles ne sont pas animés : pas de clignotement au chargement.
  if (first) { $$('.rv', page).forEach(e => { if (e.getBoundingClientRect().top < innerHeight) e.classList.add('in'); }); document.documentElement.classList.add('js'); }
  if (!ready.has(id)) { ready.add(id); (INIT[id] || []).forEach(fn => fn()); $$('.rv', page).forEach(e => io ? io.observe(e) : e.classList.add('in')); }
  let target = sub && document.getElementById(`${id}-${sub}`);
  if (id === 'crises' && CRISES.some(c => c.id === sub)) { showCrisis(sub); target = $('#crises-scenarios'); }
  if (id === 'applications' && sub) { showApp(sub); target = $('#apps'); }
  if (id === 'contact' && ['message', 'demo', 'partenariat'].includes(sub)) { setKind(sub); if (OFFERS.some(o => o.n === extra)) $('#f-off').value = extra; target = $('#contact-form'); }
  if (target) { target.scrollIntoView({ behavior: same && !calm ? 'smooth' : 'instant', block: 'start' }); const h = $('h2,[role=tab][aria-selected=true],[name=objet]:checked', target); if (h) { if (h.tagName === 'H2') h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  else { scrollTo({ top: 0, behavior: 'instant' }); if (!first) $('h1', page).focus({ preventScroll: true }); }
  first = false;
}
const io = 'IntersectionObserver' in window && !calm ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' }) : null;
const burger = $('.burger'), nav = $('#nav');
const groups = $$('.nav .grp > button');
const shut = keep => groups.forEach(b => { if (b !== keep) b.setAttribute('aria-expanded', 'false'); });
groups.forEach(b => b.addEventListener('click', () => { shut(b); b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); }));
document.addEventListener('click', e => { if (!e.target.closest('.grp')) shut(); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const b = groups.find(x => x.getAttribute('aria-expanded') === 'true'); if (b) { shut(); b.focus(); } });
function closeMenu() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); shut(); }
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', nav.classList.toggle('open')));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); burger.focus(); } });
// Recliquer sur un lien déjà actif doit aussi fonctionner.
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); } });
addEventListener('hashchange', route);
// Les valeurs envoyées par le formulaire restent en français, quelle que soit la langue affichée.
$$('#form option').forEach(o => { o.value = o.textContent; });
// Langue : lien ?lang=en, sinon dernier choix, sinon français.
let saved = ''; try { saved = localStorage.getItem('carecus-lang') || ''; } catch (e) { saved = ''; }
setLang(new URLSearchParams(location.search).get('lang') || saved || 'fr');
route();
