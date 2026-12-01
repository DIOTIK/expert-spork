const GAINS = [5000,10000,20000,30000,50000,75000,100000,150000,200000,300000,400000,500000,600000,750000,1000000];
const QUESTIONS = [
// ===== 100 CAPITALES =====
{q:"Capitale de la Côte d'Ivoire ?",a:["Abidjan","Yamoussoukro","Bouaké","Daloa"],c:1},
{q:"Capitale du Sénégal ?",a:["Bamako","Dakar","Conakry","Accra"],c:1},
{q:"Capitale du Mali ?",a:["Niamey","Ouagadougou","Bamako","Lomé"],c:2},
{q:"Capitale du Ghana ?",a:["Accra","Abidjan","Lagos","Cotonou"],c:0},
{q:"Capitale du Nigeria ?",a:["Lagos","Abuja","Kano","Ibadan"],c:1},
{q:"Capitale du Cameroun ?",a:["Douala","Yaoundé","Libreville","Brazzaville"],c:1},
{q:"Capitale du Gabon ?",a:["Libreville","Yaoundé","Kinshasa","Luanda"],c:0},
{q:"Capitale du Congo ?",a:["Kinshasa","Brazzaville","Pointe-Noire","Bangui"],c:1},
{q:"Capitale de la RDC ?",a:["Brazzaville","Lubumbashi","Kinshasa","Kigali"],c:2},
{q:"Capitale du Togo ?",a:["Lomé","Cotonou","Accra","Abidjan"],c:0},
{q:"Capitale du Bénin ?",a:["Cotonou","Porto-Novo","Parakou","Abomey"],c:1},
{q:"Capitale du Burkina Faso ?",a:["Bobo-Dioulasso","Ouagadougou","Niamey","Koudougou"],c:1},
{q:"Capitale du Niger ?",a:["Zinder","Maradi","Niamey","Agadez"],c:2},
{q:"Capitale de la Guinée ?",a:["Conakry","Dakar","Bissau","Freetown"],c:0},
{q:"Capitale de la Sierra Leone ?",a:["Monrovia","Freetown","Conakry","Banjul"],c:1},
{q:"Capitale du Liberia ?",a:["Monrovia","Freetown","Abidjan","Accra"],c:0},
{q:"Capitale de la Gambie ?",a:["Banjul","Dakar","Bissau","Conakry"],c:0},
{q:"Capitale de la Guinée-Bissau ?",a:["Bissau","Praia","Dakar","Conakry"],c:0},
{q:"Capitale du Cap-Vert ?",a:["Praia","Mindelo","Bissau","Dakar"],c:0},
{q:"Capitale de la Mauritanie ?",a:["Nouakchott","Nouadhibou","Dakar","Bamako"],c:0},
{q:"Capitale de l'Algérie ?",a:["Oran","Alger","Tunis","Rabat"],c:1},
{q:"Capitale du Maroc ?",a:["Casablanca","Rabat","Marrakech","Fès"],c:1},
{q:"Capitale de la Tunisie ?",a:["Tunis","Alger","Tripoli","Le Caire"],c:0},
{q:"Capitale de la Libye ?",a:["Benghazi","Tripoli","Le Caire","Alger"],c:1},
{q:"Capitale de l'Égypte ?",a:["Alexandrie","Gizeh","Le Caire","Louxor"],c:2},
{q:"Capitale de l'Éthiopie ?",a:["Addis-Abeba","Nairobi","Mogadiscio","Khartoum"],c:0},
{q:"Capitale du Kenya ?",a:["Mombasa","Nairobi","Kampala","Dar es Salaam"],c:1},
{q:"Capitale de la Tanzanie ?",a:["Dar es Salaam","Dodoma","Arusha","Zanzibar"],c:1},
{q:"Capitale de l'Ouganda ?",a:["Kampala","Entebbe","Nairobi","Kigali"],c:0},
{q:"Capitale du Rwanda ?",a:["Kigali","Bujumbura","Kampala","Dodoma"],c:0},
{q:"Capitale du Burundi ?",a:["Bujumbura","Gitega","Kigali","Dodoma"],c:1},
{q:"Capitale de l'Afrique du Sud ?",a:["Johannesburg","Le Cap","Pretoria","Durban"],c:2},
{q:"Capitale de Madagascar ?",a:["Toamasina","Antananarivo","Antsirabe","Mahajanga"],c:1},
{q:"Capitale de l'Angola ?",a:["Luanda","Huambo","Benguela","Lobito"],c:0},
{q:"Capitale de la Zambie ?",a:["Lusaka","Ndola","Harare","Lilongwe"],c:0},
{q:"Capitale du Zimbabwe ?",a:["Bulawayo","Harare","Lusaka","Maputo"],c:1},
{q:"Capitale du Mozambique ?",a:["Beira","Maputo","Nampula","Quelimane"],c:1},
{q:"Capitale du Malawi ?",a:["Blantyre","Lilongwe","Mzuzu","Zomba"],c:1},
{q:"Capitale du Botswana ?",a:["Gaborone","Francistown","Maun","Kasane"],c:0},
{q:"Capitale de la Namibie ?",a:["Windhoek","Walvis Bay","Swakopmund","Rundu"],c:0},
{q:"Capitale de la France ?",a:["Lyon","Paris","Marseille","Bordeaux"],c:1},
{q:"Capitale de la Belgique ?",a:["Anvers","Gand","Bruxelles","Bruges"],c:2},
{q:"Capitale de la Suisse ?",a:["Zurich","Genève","Berne","Lausanne"],c:2},
{q:"Capitale de l'Espagne ?",a:["Barcelone","Madrid","Séville","Valence"],c:1},
{q:"Capitale du Portugal ?",a:["Porto","Lisbonne","Braga","Coimbra"],c:1},
{q:"Capitale de l'Italie ?",a:["Milan","Naples","Rome","Venise"],c:2},
{q:"Capitale de l'Allemagne ?",a:["Munich","Hambourg","Berlin","Francfort"],c:2},
{q:"Capitale du Royaume-Uni ?",a:["Londres","Manchester","Édimbourg","Dublin"],c:0},
{q:"Capitale de l'Irlande ?",a:["Cork","Dublin","Belfast","Galway"],c:1},
{q:"Capitale des Pays-Bas ?",a:["Rotterdam","La Haye","Amsterdam","Utrecht"],c:2},
{q:"Capitale du Luxembourg ?",a:["Luxembourg","Esch","Dudelange","Differdange"],c:0},
{q:"Capitale de l'Autriche ?",a:["Salzbourg","Vienne","Graz","Innsbruck"],c:1},
{q:"Capitale de la Grèce ?",a:["Thessalonique","Athènes","Patras","Héraklion"],c:1},
{q:"Capitale de la Turquie ?",a:["Istanbul","Ankara","Izmir","Antalya"],c:1},
{q:"Capitale de la Russie ?",a:["Saint-Pétersbourg","Moscou","Novossibirsk","Kazan"],c:1},
{q:"Capitale de l'Ukraine ?",a:["Lviv","Odessa","Kyiv","Kharkiv"],c:2},
{q:"Capitale de la Pologne ?",a:["Cracovie","Varsovie","Gdansk","Poznan"],c:1},
{q:"Capitale de la Suède ?",a:["Göteborg","Stockholm","Malmö","Uppsala"],c:1},
{q:"Capitale de la Norvège ?",a:["Bergen","Oslo","Trondheim","Stavanger"],c:1},
{q:"Capitale du Danemark ?",a:["Aarhus","Copenhague","Odense","Aalborg"],c:1},
{q:"Capitale de la Finlande ?",a:["Tampere","Helsinki","Turku","Oulu"],c:1},
{q:"Capitale de l'Islande ?",a:["Akureyri","Reykjavik","Kopavogur","Hafnarfjordur"],c:1},
{q:"Capitale des États-Unis ?",a:["New York","Washington","Los Angeles","Chicago"],c:1},
{q:"Capitale du Canada ?",a:["Toronto","Vancouver","Ottawa","Montréal"],c:2},
{q:"Capitale du Mexique ?",a:["Guadalajara","Monterrey","Mexico","Cancún"],c:2},
{q:"Capitale du Brésil ?",a:["Rio de Janeiro","São Paulo","Brasilia","Salvador"],c:2},
{q:"Capitale de l'Argentine ?",a:["Buenos Aires","Córdoba","Rosario","Mendoza"],c:0},
{q:"Capitale du Chili ?",a:["Valparaíso","Santiago","Concepción","Antofagasta"],c:1},
{q:"Capitale du Pérou ?",a:["Cusco","Arequipa","Lima","Trujillo"],c:2},
{q:"Capitale de la Colombie ?",a:["Medellín","Cali","Bogota","Cartagena"],c:2},
{q:"Capitale du Venezuela ?",a:["Caracas","Maracaibo","Valencia","Barquisimeto"],c:0},
{q:"Capitale de l'Équateur ?",a:["Guayaquil","Quito","Cuenca","Ambato"],c:1},
{q:"Capitale de la Bolivie ?",a:["La Paz","Sucre","Santa Cruz","Cochabamba"],c:1},
{q:"Capitale de l'Uruguay ?",a:["Montevideo","Salto","Paysandú","Rivera"],c:0},
{q:"Capitale du Paraguay ?",a:["Asunción","Ciudad del Este","Encarnación","Luque"],c:0},
{q:"Capitale de la Chine ?",a:["Shanghai","Pékin","Canton","Shenzhen"],c:1},
{q:"Capitale du Japon ?",a:["Osaka","Kyoto","Tokyo","Nagoya"],c:2},
{q:"Capitale de la Corée du Sud ?",a:["Busan","Séoul","Incheon","Daegu"],c:1},
{q:"Capitale de la Corée du Nord ?",a:["Pyongyang","Kaesong","Hamhung","Chongjin"],c:0},
{q:"Capitale de l'Inde ?",a:["Mumbai","Calcutta","New Delhi","Bangalore"],c:2},
{q:"Capitale du Pakistan ?",a:["Karachi","Lahore","Islamabad","Rawalpindi"],c:2},
{q:"Capitale du Bangladesh ?",a:["Chittagong","Dhaka","Khulna","Rajshahi"],c:1},
{q:"Capitale de la Thaïlande ?",a:["Chiang Mai","Bangkok","Pattaya","Phuket"],c:1},
{q:"Capitale du Vietnam ?",a:["Hô Chi Minh-Ville","Da Nang","Hanoï","Huế"],c:2},
{q:"Capitale de l'Indonésie ?",a:["Surabaya","Jakarta","Bandung","Medan"],c:1},
{q:"Capitale des Philippines ?",a:["Cebu","Manille","Davao","Quezon"],c:1},
{q:"Capitale de la Malaisie ?",a:["Kuala Lumpur","Penang","Johor Bahru","Malacca"],c:0},
{q:"Capitale de Singapour ?",a:["Singapour","Jurong","Tampines","Woodlands"],c:0},
{q:"Capitale de l'Australie ?",a:["Sydney","Melbourne","Canberra","Perth"],c:2},
{q:"Capitale de la Nouvelle-Zélande ?",a:["Auckland","Christchurch","Wellington","Hamilton"],c:2},
{q:"Capitale d'Israël ?",a:["Tel-Aviv","Jérusalem","Haïfa","Beer-Sheva"],c:1},
{q:"Capitale de l'Arabie Saoudite ?",a:["Djeddah","Riyad","La Mecque","Médine"],c:1},
{q:"Capitale des Émirats Arabes Unis ?",a:["Dubaï","Abou Dabi","Sharjah","Ajman"],c:1},
{q:"Capitale du Qatar ?",a:["Doha","Al Rayyan","Al Wakrah","Lusail"],c:0},
{q:"Capitale du Koweït ?",a:["Koweït City","Hawally","Salmiya","Farwaniya"],c:0},
{q:"Capitale de l'Iran ?",a:["Mashhad","Téhéran","Ispahan","Tabriz"],c:1},
{q:"Capitale de l'Irak ?",a:["Mossoul","Bagdad","Bassorah","Erbil"],c:1},
{q:"Capitale de la Jordanie ?",a:["Aqaba","Amman","Irbid","Zarqa"],c:1},
{q:"Capitale du Liban ?",a:["Tripoli","Beyrouth","Sidon","Tyr"],c:1},
{q:"Capitale de la Syrie ?",a:["Alep","Damas","Homs","Hama"],c:1},
{q:"Capitale du Yémen ?",a:["Aden","Sanaa","Taiz","Hodeïda"],c:1},
{q:"Capitale du Soudan ?",a:["Khartoum","Omdurman","Port-Soudan","Kassala"],c:0},
{q:"Capitale du Soudan du Sud ?",a:["Juba","Malakal","Wau","Bor"],c:0},
{q:"Capitale de la Somalie ?",a:["Mogadiscio","Hargeisa","Kismayo","Baidoa"],c:0},
{q:"Capitale de Djibouti ?",a:["Djibouti","Ali Sabieh","Tadjourah","Obock"],c:0},
// ===== 100 GEOGRAPHIE CÔTE D'IVOIRE =====
{q:"Plus grande ville de Côte d'Ivoire ?",a:["Yamoussoukro","Abidjan","Bouaké","Daloa"],c:1},
{q:"Capitale politique de Côte d'Ivoire ?",a:["Abidjan","Yamoussoukro","Bouaké","Korhogo"],c:1},
{q:"Capitale économique de Côte d'Ivoire ?",a:["Yamoussoukro","Bouaké","Abidjan","San-Pédro"],c:2},
{q:"Quelle ville est surnommée capitale du centre ?",a:["Daloa","Bouaké","Man","Gagnoa"],c:1},
{q:"Quelle est la 2e ville portuaire ?",a:["Abidjan","San-Pédro","Grand-Bassam","Sassandra"],c:1},
{q:"Où se trouve la Basilique Notre-Dame de la Paix ?",a:["Abidjan","Yamoussoukro","Bouaké","Daloa"],c:1},
{q:"Quel fleuve traverse Abidjan ?",a:["Bandama","Comoé","Ébrié","Sassandra"],c:2},
{q:"Quel est le plus long fleuve de Côte d'Ivoire ?",a:["Comoé","Bandama","Sassandra","Cavally"],c:1},
{q:"Quel fleuve fait frontière avec le Ghana ?",a:["Bandama","Comoé","Bia","Tanoé"],c:2},
{q:"Quel fleuve fait frontière avec le Liberia ?",a:["Cavally","Sassandra","Bandama","Comoé"],c:0},
{q:"Quelle est la plus grande région de Côte d'Ivoire ?",a:["Savanes","Denguélé","Woroba","Bas-Sassandra"],c:1},
{q:"Combien de districts en Côte d'Ivoire ?",a:["12","14","10","31"],c:1},
{q:"Combien de régions en Côte d'Ivoire ?",a:["31","14","28","33"],c:0},
{q:"Quelle ville est chef-lieu du district des Savanes ?",a:["Korhogo","Ferké","Boundiali","Odienné"],c:0},
{q:"Quelle ville est chef-lieu du district du Denguélé ?",a:["Odienné","Korhogo","Man","Séguéla"],c:0},
{q:"Quelle ville est chef-lieu du district des Montagnes ?",a:["Daloa","Man","Guiglo","Duékoué"],c:1},
{q:"Quelle ville est chef-lieu du district du Sassandra-Marahoué ?",a:["Daloa","Bouaflé","Sinfra","Zuénoula"],c:0},
{q:"Quelle ville est chef-lieu du district du Bas-Sassandra ?",a:["San-Pédro","Soubré","Sassandra","Tabou"],c:0},
{q:"Quelle ville est chef-lieu du district de la Vallée du Bandama ?",a:["Bouaké","Katiola","Béoumi","Dabakala"],c:0},
{q:"Quelle ville est chef-lieu du district du Zanzan ?",a:["Bondoukou","Bouna","Nassian","Tanda"],c:0},
{q:"Quelle ville est chef-lieu du district du Lacs ?",a:["Yamoussoukro","Toumodi","Tiébissou","Didiévi"],c:0},
{q:"Quelle ville est chef-lieu du district de la Comoé ?",a:["Abengourou","Agnibilékrou","Bettié","Tanda"],c:0},
{q:"Quelle ville est chef-lieu du district des Lagunes ?",a:["Dabou","Abidjan","Grand-Bassam","Tiassalé"],c:1},
{q:"Quelle ville est chef-lieu du district du Gôh-Djiboua ?",a:["Gagnoa","Oumé","Divo","Lakota"],c:0},
{q:"Quelle ville est chef-lieu du district du Woroba ?",a:["Séguéla","Touba","Mankono","Koro"],c:0},
{q:"Quelle ville est chef-lieu du district du Haut-Sassandra ?",a:["Daloa","Vavoua","Issia","Zoukougbeu"],c:0},
{q:"Quelle ville est connue pour ses tisserands ?",a:["Korhogo","Man","Boundiali","Kong"],c:0},
{q:"Quelle ville est connue pour ses masques ?",a:["Man","Abidjan","Bouaké","Daloa"],c:0},
{q:"Quelle ville est connue pour son beurre de karité ?",a:["Korhogo","Abidjan","San-Pédro","Divo"],c:0},
{q:"Quelle ville est connue pour le cacao ?",a:["Daloa","Soubré","San-Pédro","Gagnoa"],c:1},
{q:"Quelle ville est la capitale du cacao ?",a:["Daloa","Soubré","Abidjan","Divo"],c:1},
{q:"Quelle ville est connue pour le café ?",a:["Daloa","Man","Abengourou","Divo"],c:2},
{q:"Quelle est la première capitale de Côte d'Ivoire ?",a:["Grand-Bassam","Abidjan","Bingerville","Yamoussoukro"],c:0},
{q:"Quelle ville a été capitale avant Abidjan ?",a:["Bingerville","Grand-Bassam","Yamoussoukro","Bouaké"],c:0},
{q:"Quel est le premier président de Côte d'Ivoire ?",a:["Laurent Gbagbo","Félix Houphouët-Boigny","Henri Konan Bédié","Alassane Ouattara"],c:1},
{q:"Quelle est la devise de Côte d'Ivoire ?",a:["Union-Discipline-Travail","Paix-Justice-Travail","Unité-Progrès-Justice","Liberté-Égalité-Fraternité"],c:0},
{q:"Quelle est la monnaie de Côte d'Ivoire ?",a:["Cedi","Naira","Franc CFA","Dalasi"],c:2},
{q:"Quelle est la langue officielle en Côte d'Ivoire ?",a:["Anglais","Français","Espagnol","Portugais"],c:1},
{q:"Quel pays est au Nord de la Côte d'Ivoire ?",a:["Ghana","Mali et Burkina","Liberia","Guinée"],c:1},
{q:"Quel pays est à l'Est de la Côte d'Ivoire ?",a:["Liberia","Ghana","Guinée","Mali"],c:1},
{q:"Quel pays est à l'Ouest de la Côte d'Ivoire ?",a:["Ghana","Guinée et Liberia","Mali","Burkina"],c:1},
{q:"Quel océan borde la Côte d'Ivoire au Sud ?",a:["Océan Indien","Océan Atlantique","Océan Pacifique","Mer Rouge"],c:1},
{q:"Quelle est la superficie de Côte d'Ivoire ?",a:["322 462 km²","210 000 km²","410 000 km²","150 000 km²"],c:0},
{q:"Quel est le point culminant de Côte d'Ivoire ?",a:["Mont Nimba","Mont Tonkoui","Mont Péko","Mont Sangbé"],c:0},
{q:"Où se trouve le Parc de Taï ?",a:["Sud-Ouest","Nord","Centre","Est"],c:0},
{q:"Où se trouve le Parc de la Comoé ?",a:["Nord-Est","Sud-Ouest","Centre","Nord-Ouest"],c:0},
{q:"Où se trouve le Parc du Banco ?",a:["Abidjan","Bouaké","Yamoussoukro","Daloa"],c:0},
{q:"Quelle ville est célèbre pour son lac aux caïmans ?",a:["Yamoussoukro","Abidjan","Bouaké","Korhogo"],c:0},
{q:"Quelle ville est célèbre pour ses plages ?",a:["Assinie","Korhogo","Man","Odienné"],c:0},
{q:"Quelle ville est célèbre pour la cascade de Man ?",a:["Man","Daloa","Guiglo","Bangolo"],c:0},
{q:"Quelle région produit le plus d'anacarde ?",a:["Nord","Sud","Est","Ouest"],c:0},
{q:"Quelle ville est le carrefour du centre-ouest ?",a:["Daloa","Issia","Vavoua","Bouaflé"],c:0},
{q:"Quelle ville est au centre de la Côte d'Ivoire ?",a:["Bouaké","Yamoussoukro","Daloa","Toumodi"],c:1},
{q:"Quelle ville est connue pour l'igname ?",a:["Bouaké","Abidjan","San-Pédro","Divo"],c:0},
{q:"Quelle ville est connue pour le pagne baoulé ?",a:["Bouaké","Man","Korhogo","Daloa"],c:0},
{q:"Quelle est la fête nationale de Côte d'Ivoire ?",a:["7 Août","7 Décembre","1er Janvier","14 Juillet"],c:0},
{q:"Quel est l'hymne national de Côte d'Ivoire ?",a:["L'Abidjanaise","La Marseillaise","L'Ivoirienne","La Liberté"],c:0},
{q:"Quelle est la plus grande lagune ?",a:["Lagune Ébrié","Lagune Aby","Lagune de Grand-Lahou","Lagune de Fresco"],c:0},
{q:"Quelle ville est sur la lagune Ébrié ?",a:["Abidjan","Bouaké","Daloa","Korhogo"],c:0},
{q:"Quelle ville est le grand port d'exportation de cacao ?",a:["San-Pédro","Abidjan","Grand-Bassam","Sassandra"],c:0},
{q:"Quelle ville est appelée la ville aux 1000 mosquées ?",a:["Kong","Korhogo","Odienné","Bondoukou"],c:0},
{q:"Quelle ville abrite la mosquée de Kong ?",a:["Kong","Korhogo","Odienné","Boundiali"],c:0},
{q:"Quelle ville est célèbre pour les singes sacrés ?",a:["Soko","Man","Daloa","Korhogo"],c:0},
{q:"Quelle ville est proche du Mont Nimba ?",a:["Danané","Man","Biankouma","Zouan-Hounien"],c:0},
{q:"Quelle est la 3e plus grande ville ?",a:["Daloa","Bouaké","Korhogo","Yamoussoukro"],c:0},
{q:"Quelle ville est la capitale du district du Denguélé ?",a:["Odienné","Korhogo","Touba","Séguéla"],c:0},
{q:"Quelle ville est célèbre pour l'attiéké ?",a:["Abidjan","Bouaké","Daloa","Man"],c:0},
{q:"Quel plat est le plus célèbre en Côte d'Ivoire ?",a:["Attiéké-poisson","Riz gras","Foutou","Placali"],c:0},
{q:"Quel peuple vit majoritairement à Abidjan ?",a:["Ébrié","Baoulé","Bété","Sénoufo"],c:0},
{q:"Quel peuple vit majoritairement à Bouaké ?",a:["Baoulé","Bété","Yacouba","Malinké"],c:0},
{q:"Quel peuple vit majoritairement à Korhogo ?",a:["Sénoufo","Baoulé","Bété","Agni"],c:0},
{q:"Quel peuple vit majoritairement à Man ?",a:["Yacouba","Baoulé","Bété","Gouro"],c:0},
{q:"Quel peuple vit majoritairement à Daloa ?",a:["Bété","Baoulé","Sénoufo","Agni"],c:0},
{q:"Quel peuple vit majoritairement à Abengourou ?",a:["Agni","Baoulé","Bété","Sénoufo"],c:0},
{q:"Quelle est la saison des pluies au Sud ?",a:["Avril à Juillet","Janvier à Mars","Novembre à Décembre","Février à Avril"],c:0},
{q:"Quelle ville est la plus au Nord ?",a:["Tengréla","Korhogo","Odienné","Ferké"],c:0},
{q:"Quelle ville est à la frontière du Mali ?",a:["Tengréla","Abidjan","Daloa","Bouaké"],c:0},
{q:"Quelle ville est à la frontière du Ghana ?",a:["Noé","Abidjan","Bouaké","Daloa"],c:0},
{q:"Quelle ville est à la frontière du Liberia ?",a:["Tabou","Abidjan","San-Pédro","Sassandra"],c:0},
{q:"Quel aéroport est le plus grand ?",a:["Aéroport Félix Houphouët-Boigny","Aéroport de Bouaké","Aéroport de Korhogo","Aéroport de Yamoussoukro"],c:0},
{q:"Quelle autoroute relie Abidjan à Yamoussoukro ?",a:["Autoroute du Nord","Autoroute du Sud","Autoroute de l'Est","Autoroute de l'Ouest"],c:0},
{q:"Quelle ville est célèbre pour le pont de liane ?",a:["Man","Daloa","Korhogo","Bouaké"],c:0},
{q:"Quelle ville est célèbre pour le marché de Treichville ?",a:["Abidjan","Bouaké","Daloa","Yamoussoukro"],c:0},
{q:"Quelle commune est le Plateau ?",a:["Centre des affaires d'Abidjan","Quartier de Bouaké","Quartier de Daloa","Quartier de Man"],c:0},
{q:"Quelle ville est appelée la ville lumière ?",a:["Yamoussoukro","Abidjan","Bouaké","Daloa"],c:0},
{q:"Quelle est la couleur du drapeau ivoirien au milieu ?",a:["Blanc","Orange","Vert","Rouge"],c:0},
{q:"Que représente l'orange du drapeau ?",a:["Savane du Nord","Forêt du Sud","Paix","Espoir"],c:0},
{q:"Que représente le vert du drapeau ?",a:["Forêt du Sud","Savane","Paix","Soleil"],c:0},
{q:"Quel animal est sur les armoiries ?",a:["Éléphant","Lion","Léopard","Buffle"],c:0},
{q:"Quel est le surnom de la Côte d'Ivoire ?",a:["Pays des éléphants","Pays des lions","Pays des aigles","Pays des chevaux"],c:0},
{q:"Quelle ville est la capitale du Hambol ?",a:["Katiola","Dabakala","Niakara","Bouaké"],c:0},
{q:"Quelle ville est la capitale du Béré ?",a:["Mankono","Séguéla","Touba","Koro"],c:0},
{q:"Quelle ville est la capitale du Gbêkê ?",a:["Bouaké","Béoumi","Sakassou","Botro"],c:0},
{q:"Quelle ville est la capitale du Poro ?",a:["Korhogo","Sinématiali","Dikodougou","M'Bengué"],c:0},
{q:"Quelle ville est la capitale du Tchologo ?",a:["Ferkessédougou","Kong","Ouangolodougou","Korhogo"],c:0},
{q:"Quelle ville est la capitale du Bagoue ?",a:["Boundiali","Kouto","Tengréla","Gbon"],c:0},
{q:"Quelle ville est la capitale du Kabadougou ?",a:["Odienné","Gbéléban","Séguélon","Madinani"],c:0},
{q:"Quelle ville est la capitale du Folon ?",a:["Minignan","Kaniasso","Odienné","Gbéléban"],c:0},
{q:"Quelle ville est la capitale du Tonkpi ?",a:["Man","Danané","Biankouma","Zouan-Hounien"],c:0},
{q:"Quelle ville est la capitale du Guémon ?",a:["Duékoué","Bangolo","Kouibly","Facobly"],c:0},
{q:"Quelle ville est la capitale du Cavally ?",a:["Guiglo","Taï","Toulepleu","Blolequin"],c:0},
// ===== 100 LOGIQUE & MATHS =====
{q:"2 + 2 x 3 = ?",a:["12","8","10","6"],c:1},
{q:"10 - 4 + 2 = ?",a:["4","8","6","10"],c:1},
{q:"5 x 5 = ?",a:["20","25","30","15"],c:1},
{q:"100 / 4 = ?",a:["20","25","30","40"],c:1},
{q:"7 x 8 = ?",a:["54","56","48","64"],c:1},
{q:"9 x 9 = ?",a:["81","72","99","90"],c:0},
{q:"12 x 3 = ?",a:["32","36","30","39"],c:1},
{q:"15 + 17 = ?",a:["30","32","31","33"],c:1},
{q:"50 - 23 = ?",a:["27","25","28","26"],c:0},
{q:"100 - 1 = ?",a:["98","99","100","101"],c:1},
{q:"Suite : 2,4,6,8, ?",a:["9","10","12","11"],c:1},
{q:"Suite : 1,3,5,7, ?",a:["8","9","10","11"],c:1},
{q:"Suite : 5,10,15,20, ?",a:["22","25","30","24"],c:1},
{q:"Suite : 2,4,8,16, ?",a:["24","32","20","18"],c:1},
{q:"Suite : 100,90,80, ?",a:["70","60","75","85"],c:0},
{q:"Suite : 1,1,2,3,5,8, ?",a:["11","13","12","10"],c:1},
{q:"Si tu as 3 pommes et tu en manges 1, il reste ?",a:["2","3","1","0"],c:0},
{q:"Combien de côtés a un triangle ?",a:["4","3","5","6"],c:1},
{q:"Combien de côtés a un carré ?",a:["3","4","5","6"],c:1},
{q:"Combien de côtés a un pentagone ?",a:["4","6","5","7"],c:2},
{q:"Combien de côtés a un hexagone ?",a:["5","6","7","8"],c:1},
{q:"Combien de minutes dans 1 heure ?",a:["50","60","100","90"],c:1},
{q:"Combien de secondes dans 1 minute ?",a:["50","60","100","30"],c:1},
{q:"Combien de jours dans une semaine ?",a:["6","7","5","8"],c:1},
{q:"Combien de mois dans une année ?",a:["10","11","12","13"],c:2},
{q:"Combien de jours dans une année non bissextile ?",a:["365","366","360","364"],c:0},
{q:"Quel nombre est pair ?",a:["7","9","8","11"],c:2},
{q:"Quel nombre est impair ?",a:["10","12","15","20"],c:2},
{q:"Quel est le double de 15 ?",a:["25","30","20","35"],c:1},
{q:"Quel est le triple de 10 ?",a:["20","30","40","15"],c:1},
{q:"La moitié de 100 ?",a:["40","50","60","25"],c:1},
{q:"Le quart de 100 ?",a:["20","25","30","50"],c:1},
{q:"10% de 200 ?",a:["10","20","30","40"],c:1},
{q:"50% de 80 ?",a:["30","40","50","20"],c:1},
{q:"Quel est le plus grand : 99 ou 101 ?",a:["99","101","Égaux","Aucun"],c:1},
{q:"Quel est le plus petit : 5, 2, 9 ?",a:["5","9","2","7"],c:2},
{q:"Si un livre coûte 500F et tu payes 1000F, on te rend ?",a:["500F","400F","600F","1000F"],c:0},
{q:"Tu as 10 bonbons, tu en donnes 4, il reste ?",a:["5","6","4","7"],c:1},
{q:"3 x 4 + 2 = ?",a:["12","14","10","16"],c:1},
{q:"20 / 2 + 5 = ?",a:["12","15","10","20"],c:1},
{q:"Si hier était lundi, demain sera ?",a:["Mardi","Mercredi","Jeudi","Dimanche"],c:1},
{q:"Combien de zéros dans 1 million ?",a:["5","6","7","8"],c:1},
{q:"Combien de zéros dans 1 milliard ?",a:["6","8","9","10"],c:2},
{q:"Quel chiffre vient après 99 ?",a:["98","100","101","99"],c:1},
{q:"Quel est le carré de 5 ?",a:["10","25","20","15"],c:1},
{q:"Quel est le carré de 10 ?",a:["20","100","50","1000"],c:1},
{q:"Racine carrée de 16 ?",a:["2","4","8","16"],c:1},
{q:"Racine carrée de 81 ?",a:["8","9","7","18"],c:1},
{q:"Si 1 + 1 = 2, 2 + 2 = ?",a:["3","4","5","6"],c:1},
{q:"Un père a 40 ans, son fils 10 ans, dans 10 ans père aura ?",a:["45","50","55","60"],c:1},
{q:"Combien de pattes ont 2 chiens ?",a:["4","6","8","10"],c:2},
{q:"Combien de pattes ont 3 poulets ?",a:["4","6","8","9"],c:1},
{q:"Si tu coupes une pomme en 4, combien de morceaux ?",a:["2","3","4","5"],c:2},
{q:"Quel nombre est multiple de 3 ?",a:["10","11","12","13"],c:2},
{q:"Quel nombre est multiple de 5 ?",a:["21","22","25","26"],c:2},
{q:"1 km = combien de mètres ?",a:["100","1000","10000","10"],c:1},
{q:"1 m = combien de cm ?",a:["10","100","1000","50"],c:1},
{q:"Quel est le périmètre d'un carré de côté 5 ?",a:["15","20","25","10"],c:1},
{q:"Aire d'un carré de côté 4 ?",a:["8","12","16","20"],c:2},
{q:"Si un train va à 60 km/h pendant 2h, il parcourt ?",a:["60 km","120 km","180 km","100 km"],c:1},
{q:"Quel est le nombre suivant : 10,20,30, ?",a:["35","40","45","50"],c:1},
{q:"Si A=1, B=2, C=3, que vaut D ?",a:["3","4","5","6"],c:1},
{q:"Combien de faces a un dé ?",a:["4","5","6","7"],c:2},
{q:"Si tu lances un dé, quelle est la probabilité de faire 6 ?",a:["1/6","1/2","1/3","1/4"],c:0},
{q:"2 dizaines + 3 unités = ?",a:["23","32","20","30"],c:0},
{q:"5 centaines = ?",a:["50","500","5000","5"],c:1},
{q:"Quel est le tiers de 30 ?",a:["5","10","15","20"],c:1},
{q:"Quel est le double du double de 5 ?",a:["10","15","20","25"],c:2},
{q:"Si 5 ouvriers font un travail en 5 jours, 1 ouvrier en ?",a:["5 jours","25 jours","1 jour","10 jours"],c:1},
{q:"Combien font 0 x 100 ?",a:["100","0","1","10"],c:1},
{q:"Combien font 1 x 100 ?",a:["0","100","1000","10"],c:1},
{q:"Quel est le plus grand chiffre ?",a:["8","9","10","100"],c:2},
{q:"Si tu as 1 000F et tu dépenses 250F, il reste ?",a:["700F","750F","800F","650F"],c:1},
{q:"Quel est le nombre manquant : 3,6,9,?,15",a:["10","11","12","13"],c:2},
{q:"Un rectangle a 4 côtés, combien d'angles droits ?",a:["2","3","4","1"],c:2},
{q:"Quel angle fait 90 degrés ?",a:["Angle plat","Angle droit","Angle aigu","Angle obtus"],c:1},
{q:"Combien de minutes dans 2 heures ?",a:["60","100","120","180"],c:2},
{q:"Combien d'heures dans 3 jours ?",a:["48","72","24","60"],c:1},
{q:"Si aujourd'hui est vendredi, après-demain c'est ?",a:["Samedi","Dimanche","Lundi","Jeudi"],c:1},
{q:"Quel est le résultat de 7-3+2 ?",a:["2","6","5","4"],c:1},
{q:"Quel est le résultat de 100-99 ?",a:["0","1","2","3"],c:1},
{q:"Si x=5, 2x = ?",a:["5","10","15","20"],c:1},
{q:"Si x=3, x+10 = ?",a:["10","13","12","11"],c:1},
{q:"Quel nombre est divisible par 2 et 3 ?",a:["5","6","7","9"],c:1},
{q:"Combien de dizaines dans 100 ?",a:["1","10","100","5"],c:1},
{q:"Combien de centaines dans 1000 ?",a:["1","10","100","5"],c:1},
{q:"Un triangle a 3 angles, leur somme ?",a:["90°","180°","360°","270°"],c:1},
{q:"Un cercle a combien de côtés ?",a:["0","1","2","Infini"],c:0},
{q:"Quel est le chiffre des unités de 247 ?",a:["2","4","7","24"],c:2},
{q:"Quel est le chiffre des dizaines de 247 ?",a:["2","4","7","24"],c:1},
{q:"Si tu partages 12 oranges entre 3 enfants, chacun a ?",a:["3","4","5","6"],c:1},
{q:"Si tu partages 20 bonbons entre 4 enfants, chacun a ?",a:["4","5","6","7"],c:1},
{q:"Quel est le suivant : Lundi, Mardi, ?",a:["Jeudi","Mercredi","Vendredi","Dimanche"],c:1},
{q:"Combien de lettres dans le mot 'million' ?",a:["6","7","8","5"],c:1},
{q:"Si 1+2+3 = 6, 4+5+6 = ?",a:["12","14","15","16"],c:2},
{q:"Quel est le plus petit nombre à 2 chiffres ?",a:["9","10","11","99"],c:1},
{q:"Quel est le plus grand nombre à 2 chiffres ?",a:["90","99","100","89"],c:1},
{q:"Si une poule pond 1 œuf par jour, en 7 jours ?",a:["5","6","7","8"],c:2},
{q:"Un paquet a 10 biscuits, 3 paquets = ?",a:["20","30","40","10"],c:1},
{q:"Combien de pièces de 100F pour faire 1000F ?",a:["5","10","15","20"],c:1},
{q:"Si tu as 5 doigts par main, 2 mains = ?",a:["8","10","12","5"],c:1},
// ===== 100 ANIMAUX & FRUITS =====
{q:"Quel animal est le roi des animaux ?",a:["Tigre","Lion","Éléphant","Léopard"],c:1},
{q:"Quel animal dit 'Miaou' ?",a:["Chien","Chat","Vache","Chèvre"],c:1},
{q:"Quel animal dit 'Ouaf' ?",a:["Chat","Chien","Âne","Cheval"],c:1},
{q:"Quel animal donne du lait ?",a:["Poule","Vache","Chat","Chien"],c:1},
{q:"Quel animal pond des œufs ?",a:["Vache","Poule","Chèvre","Mouton"],c:1},
{q:"Quel animal est le plus grand terrestre ?",a:["Lion","Éléphant","Girafe","Hippopotame"],c:1},
{q:"Quel animal a un long cou ?",a:["Éléphant","Girafe","Zèbre","Lion"],c:1},
{q:"Quel animal a des rayures noires et blanches ?",a:["Lion","Zèbre","Tigre","Cheval"],c:1},
{q:"Quel animal a des rayures orange et noires ?",a:["Zèbre","Tigre","Lion","Léopard"],c:1},
{q:"Quel animal vole ?",a:["Poule","Oiseau","Vache","Chat"],c:1},
{q:"Quel animal nage et a des nageoires ?",a:["Poisson","Chat","Chien","Oiseau"],c:0},
{q:"Quel animal est le meilleur ami de l'homme ?",a:["Chat","Chien","Cheval","Lapin"],c:1},
{q:"Quel animal mange des carottes ?",a:["Lapin","Chien","Chat","Vache"],c:0},
{q:"Quel animal mange des bananes ?",a:["Singe","Lion","Chien","Chat"],c:0},
{q:"Quel animal est très lent ?",a:["Guépard","Tortue","Cheval","Lapin"],c:1},
{q:"Quel animal est le plus rapide ?",a:["Tortue","Guépard","Lion","Cheval"],c:1},
{q:"Quel fruit est jaune et courbé ?",a:["Orange","Banane","Pomme","Mangue"],c:1},
{q:"Quel fruit est rouge et rond ?",a:["Banane","Pomme","Mangue","Ananas"],c:1},
{q:"Quel fruit est orange et rond ?",a:["Pomme","Orange","Banane","Raisin"],c:1},
{q:"Quel fruit est vert à l'extérieur et rouge dedans ?",a:["Pastèque","Mangue","Orange","Pomme"],c:0},
{q:"Quel fruit a des piquants dehors ?",a:["Ananas","Banane","Pomme","Orange"],c:0},
{q:"Quel fruit est le plus sucré en Côte d'Ivoire ?",a:["Mangue","Citron","Orange","Pomme"],c:0},
{q:"Quel fruit donne du jus d'orange ?",a:["Citron","Orange","Banane","Mangue"],c:1},
{q:"Quel fruit est acide ?",a:["Banane","Citron","Mangue","Pomme"],c:1},
{q:"Quel fruit pousse sur un palmier ?",a:["Noix de coco","Pomme","Orange","Banane"],c:0},
{q:"Quel animal vit dans la savane ?",a:["Lion","Pingouin","Ours","Baleine"],c:0},
{q:"Quel animal vit dans l'eau ?",a:["Lion","Baleine","Tigre","Éléphant"],c:1},
{q:"Quel animal a une trompe ?",a:["Éléphant","Lion","Girafe","Zèbre"],c:0},
{q:"Quel animal a des cornes ?",a:["Chèvre","Chat","Chien","Lapin"],c:0},
{q:"Quel animal a une bosse ?",a:["Chameau","Cheval","Vache","Âne"],c:0},
{q:"Quel animal a des ailes mais ne vole pas ?",a:["Autruche","Aigle","Pigeon","Moineau"],c:0},
{q:"Quel oiseau est le plus grand ?",a:["Moineau","Autruche","Pigeon","Aigle"],c:1},
{q:"Quel animal est nocturne ?",a:["Hibou","Poule","Chien","Cheval"],c:0},
{q:"Quel fruit est petit et violet ?",a:["Raisin","Banane","Mangue","Orange"],c:0},
{q:"Quel fruit est en grappe ?",a:["Raisin","Mangue","Ananas","Pomme"],c:0},
{q:"Quel fruit est appelé 'roi des fruits' en Afrique ?",a:["Mangue","Banane","Orange","Pomme"],c:0},
{q:"Quel légume est orange et long ?",a:["Carotte","Tomate","Oignon","Chou"],c:0},
{q:"Quel animal mange de l'herbe ?",a:["Lion","Mouton","Chat","Chien"],c:1},
{q:"Quel animal mange de la viande ?",a:["Lion","Lapin","Mouton","Chèvre"],c:0},
{q:"Quel animal est un herbivore ?",a:["Lion","Vache","Tigre","Chat"],c:1},
{q:"Quel animal est un carnivore ?",a:["Vache","Lion","Lapin","Chèvre"],c:1},
{q:"Quel animal a 8 pattes ?",a:["Araignée","Fourmi","Abeille","Mouche"],c:0},
{q:"Quel insecte fait du miel ?",a:["Mouche","Abeille","Fourmi","Papillon"],c:1},
{q:"Quel insecte est très travailleur ?",a:["Fourmi","Mouche","Moustique","Papillon"],c:0},
{q:"Quel animal a des plumes ?",a:["Poisson","Oiseau","Chat","Chien"],c:1},
{q:"Quel animal a des écailles ?",a:["Poisson","Oiseau","Chat","Lapin"],c:0},
{q:"Quel animal a une carapace ?",a:["Tortue","Lion","Chien","Chat"],c:0},
{q:"Quel animal change de couleur ?",a:["Caméléon","Lion","Chien","Chat"],c:0},
{q:"Quel animal saute très haut ?",a:["Kangourou","Tortue","Vache","Chèvre"],c:0},
{q:"Quel animal est rayé et vit en Côte d'Ivoire ?",a:["Léopard","Pingouin","Ours","Loup"],c:0},
{q:"Quel fruit est rouge et a des pépins noirs ?",a:["Goyave","Banane","Orange","Pomme"],c:0},
{q:"Quel fruit est vert et utilisé pour l'avocat ?",a:["Avocat","Mangue","Banane","Citron"],c:0},
{q:"Quel fruit est appelé 'pomme de terre' ?",a:["Fruit","Légume","Viande","Poisson"],c:1},
{q:"Quel animal donne de la laine ?",a:["Mouton","Vache","Chèvre","Porc"],c:0},
{q:"Quel animal donne des œufs d'or dans les contes ?",a:["Poule","Canard","Oie","Dinde"],c:0},
{q:"Quel animal est le symbole de la Côte d'Ivoire ?",a:["Éléphant","Lion","Tigre","Léopard"],c:0},
{q:"Quel fruit est le plus consommé au monde ?",a:["Banane","Pomme","Mangue","Orange"],c:0},
{q:"Quel animal a une queue qui pique ?",a:["Scorpion","Chat","Chien","Lapin"],c:0},
{q:"Quel animal est le plus gros mammifère marin ?",a:["Baleine bleue","Requin","Dauphin","Tortue"],c:0},
{q:"Quel animal est intelligent et vit dans la mer ?",a:["Dauphin","Requin","Baleine","Pieuvre"],c:0},
{q:"Quel fruit a la forme d'une étoile quand on le coupe ?",a:["Carambole","Banane","Orange","Pomme"],c:0},
{q:"Quel fruit est aussi appelé 'fruit de la passion' ?",a:["Maracuja","Mangue","Banane","Ananas"],c:0},
{q:"Quel animal a des dents très longues ?",a:["Éléphant","Lion","Chat","Chien"],c:0},
{q:"Quel animal dort tout l'hiver ?",a:["Ours","Lion","Chien","Chat"],c:0},
{q:"Quel animal est le plus fidèle ?",a:["Chien","Chat","Lion","Tigre"],c:0},
{q:"Quel animal a des oreilles très longues ?",a:["Lapin","Chat","Chien","Lion"],c:0},
{q:"Quel animal a un bec ?",a:["Oiseau","Chat","Chien","Vache"],c:0},
{q:"Quel fruit est jaune et acide comme le citron ?",a:["Pamplemousse","Banane","Mangue","Pomme"],c:0},
{q:"Quel fruit est marron dehors et blanc dedans ?",a:["Noix de coco","Banane","Orange","Mangue"],c:0},
{q:"Quel animal est le plus petit ?",a:["Fourmi","Éléphant","Lion","Chien"],c:0},
{q:"Quel animal est appelé 'meilleur chasseur' ?",a:["Guépard","Tortue","Lapin","Mouton"],c:0},
{q:"Quel fruit pousse en régime ?",a:["Banane","Pomme","Orange","Raisin"],c:0},
{q:"Quel animal vit dans un terrier ?",a:["Lapin","Lion","Tigre","Éléphant"],c:0},
{q:"Quel animal a des moustaches ?",a:["Chat","Chien","Vache","Cheval"],c:0},
{q:"Quel fruit est utilisé pour faire du jus de bissap ?",a:["Hibiscus","Banane","Mangue","Orange"],c:0},
{q:"Quel animal a des sabots ?",a:["Cheval","Chat","Chien","Lapin"],c:0},
{q:"Quel animal est le plus dangereux en Afrique ?",a:["Moustique","Lion","Éléphant","Serpent"],c:0},
{q:"Quel fruit est riche en vitamine C ?",a:["Orange","Banane","Pomme","Raisin"],c:0},
{q:"Quel animal a une langue très longue ?",a:["Girafe","Lion","Chat","Chien"],c:0},
{q:"Quel animal mange du bambou ?",a:["Panda","Lion","Tigre","Chien"],c:0},
{q:"Quel fruit est le fruit du cacaoyer ?",a:["Cabosse","Banane","Mangue","Orange"],c:0},
{q:"Quel animal est le plus grand oiseau qui vole ?",a:["Albatros","Moineau","Pigeon","Aigle"],c:0},
{q:"Quel animal a des nageoires et des dents pointues ?",a:["Requin","Dauphin","Baleine","Tortue"],c:0},
{q:"Quel fruit est vert et piquant ?",a:["Corossol","Banane","Mangue","Pomme"],c:0},
{q:"Quel animal est le roi de la jungle dans les dessins ?",a:["Lion","Tigre","Éléphant","Singe"],c:0},
{q:"Quel fruit est rouge et en forme de cœur ?",a:["Fraise","Banane","Orange","Mangue"],c:0},
{q:"Quel animal fait 'Bêê' ?",a:["Mouton","Vache","Chèvre","Chat"],c:0},
{q:"Quel animal fait 'Meuh' ?",a:["Vache","Mouton","Chèvre","Chat"],c:0},
{q:"Quel animal fait 'Cocorico' ?",a:["Coq","Poule","Canard","Oie"],c:0},
{q:"Quel animal fait 'Coin coin' ?",a:["Canard","Coq","Poule","Oie"],c:0},
{q:"Quel fruit est le préféré des singes ?",a:["Banane","Pomme","Orange","Raisin"],c:0},
{q:"Quel animal a des taches ?",a:["Girafe","Zèbre","Tigre","Lion"],c:0},
{q:"Quel animal est un reptile ?",a:["Serpent","Chien","Chat","Oiseau"],c:0},
{q:"Quel animal est un amphibien ?",a:["Grenouille","Serpent","Poisson","Oiseau"],c:0},
{q:"Quel fruit pousse sur un arbre épineux ?",a:["Citron","Banane","Mangue","Ananas"],c:0},
{q:"Quel animal a une crinière ?",a:["Lion","Tigre","Éléphant","Zèbre"],c:0},
{q:"Quel animal a des défenses en ivoire ?",a:["Éléphant","Lion","Tigre","Girafe"],c:0},
{q:"Quel fruit est aussi un légume selon certains ?",a:["Tomate","Banane","Pomme","Orange"],c:0},
// ===== 200 HISTOIRES DE LA BIBLE =====
{q:"Qui a construit l'arche ?",a:["Moïse","Noé","Abraham","David"],c:1},
{q:"Qui a été avalé par un grand poisson ?",a:["Jonas","Moïse","David","Salomon"],c:0},
{q:"Qui a tué Goliath ?",a:["Saül","David","Salomon","Samson"],c:1},
{q:"Qui a ouvert la Mer Rouge ?",a:["Aaron","Moïse","Josué","Abraham"],c:1},
{q:"Qui est né à Bethléem ?",a:["Moïse","Jésus","David","Salomon"],c:1},
{q:"Qui a trahi Jésus ?",a:["Pierre","Judas","Jean","Thomas"],c:1},
{q:"Qui a renié Jésus 3 fois ?",a:["Jean","Pierre","Judas","Paul"],c:1},
{q:"Qui est la mère de Jésus ?",a:["Élisabeth","Marie","Marthe","Ruth"],c:1},
{q:"Qui est le père adoptif de Jésus ?",a:["Joseph","Moïse","David","Zacharie"],c:0},
{q:"Qui a reçu les 10 commandements ?",a:["Abraham","Moïse","David","Josué"],c:1},
{q:"Qui a été jeté dans la fosse aux lions ?",a:["Daniel","David","Joseph","Jonas"],c:0},
{q:"Qui a interprété les rêves du Pharaon ?",a:["Moïse","Joseph","Daniel","Aaron"],c:1},
{q:"Qui a été vendu par ses frères ?",a:["Joseph","Moïse","David","Samuel"],c:0},
{q:"Qui a eu un fils à 100 ans ?",a:["Moïse","Abraham","Noé","Jacob"],c:1},
{q:"Quelle est la femme d'Abraham ?",a:["Rachel","Sarah","Rébecca","Léa"],c:1},
{q:"Qui a lutté avec Dieu toute la nuit ?",a:["Jacob","Ésaü","Joseph","Moïse"],c:0},
{q:"Qui a eu 12 fils ?",a:["Abraham","Jacob","Isaac","Moïse"],c:1},
{q:"Qui a été le premier roi d'Israël ?",a:["David","Saül","Salomon","Samuel"],c:1},
{q:"Qui a écrit beaucoup de Psaumes ?",a:["Salomon","David","Moïse","Samuel"],c:1},
{q:"Qui a construit le Temple de Jérusalem ?",a:["David","Salomon","Saül","Josué"],c:1},
{q:"Qui était le plus sage ?",a:["David","Salomon","Moïse","Abraham"],c:1},
{q:"Qui a coupé les cheveux de Samson ?",a:["Dalila","Ruth","Esther","Marie"],c:0},
{q:"Quelle est la force de Samson ?",a:["Ses cheveux","Ses muscles","Son épée","Sa foi"],c:0},
{q:"Qui a vaincu les Philistins avec une mâchoire d'âne ?",a:["Samson","David","Gédéon","Saül"],c:0},
{q:"Qui a été prophète et a été enlevé au ciel ?",a:["Élie","Moïse","Aaron","Samuel"],c:0},
{q:"Qui a succédé à Élie ?",a:["Élisée","Samuel","David","Jérémie"],c:0},
{q:"Qui a fait tomber les murs de Jéricho ?",a:["Moïse","Josué","David","Gédéon"],c:1},
{q:"Combien de jours a duré le déluge ?",a:["40 jours","7 jours","100 jours","30 jours"],c:0},
{q:"Combien de temps Noé est resté dans l'arche ?",a:["1 an","40 jours","7 jours","6 mois"],c:0},
{q:"Quel oiseau Noé a envoyé en premier ?",a:["Colombe","Corbeau","Aigle","Moineau"],c:1},
{q:"Quel signe Dieu a donné après le déluge ?",a:["Arc-en-ciel","Étoile","Nuage","Tonnerre"],c:0},
{q:"Qui a été créé le premier ?",a:["Ève","Adam","Caïn","Abel"],c:1},
{q:"Qui a mangé le fruit défendu ?",a:["Adam et Ève","Caïn et Abel","Noé","Abraham"],c:0},
{q:"Qui a tué Abel ?",a:["Caïn","Seth","Adam","Noé"],c:0},
{q:"Qui a vécu le plus longtemps ?",a:["Adam","Mathusalem","Noé","Abraham"],c:1},
{q:"Combien d'années Mathusalem a vécu ?",a:["969 ans","900 ans","1000 ans","800 ans"],c:0},
{q:"Qui a construit la Tour de Babel ?",a:["Les hommes","Noé","Abraham","Moïse"],c:0},
{q:"Pourquoi Dieu a confondu les langues ?",a:["Tour de Babel","Déluge","Idolâtrie","Guerre"],c:0},
{q:"Qui est le père de la foi ?",a:["Moïse","Abraham","David","Jacob"],c:1},
{q:"Qui a quitté Ur pour Canaan ?",a:["Abraham","Lot","Isaac","Jacob"],c:0},
{q:"Qui a offert Isaac en sacrifice ?",a:["Abraham","Moïse","Jacob","David"],c:0},
{q:"Qui a été lié sur l'autel ?",a:["Isaac","Ismaël","Jacob","Joseph"],c:0},
{q:"Qui est la mère d'Isaac ?",a:["Sarah","Agar","Rachel","Léa"],c:0},
{q:"Qui est le fils d'Agar ?",a:["Ismaël","Isaac","Jacob","Ésaü"],c:0},
{q:"Qui a acheté le droit d'aînesse avec un plat de lentilles ?",a:["Jacob","Ésaü","Isaac","Joseph"],c:0},
{q:"Qui a volé la bénédiction d'Ésaü ?",a:["Jacob","Joseph","Isaac","Laban"],c:0},
{q:"Qui a rêvé d'une échelle qui monte au ciel ?",a:["Jacob","Joseph","Abraham","Moïse"],c:0},
{q:"Qui a travaillé 14 ans pour Rachel ?",a:["Jacob","Ésaü","Laban","Joseph"],c:0},
{q:"Qui est la femme de Jacob qu'il aimait ?",a:["Léa","Rachel","Bilna","Zilpa"],c:1},
{q:"Qui a eu la tunique multicolore ?",a:["Joseph","Benjamin","Ruben","Juda"],c:0},
{q:"Qui a interprété le rêve des 7 vaches grasses ?",a:["Joseph","Moïse","Daniel","Pharaon"],c:0},
{q:"Où Joseph a été vendu comme esclave ?",a:["Égypte","Canaan","Babel","Babylone"],c:0},
{q:"Qui est devenu gouverneur d'Égypte ?",a:["Joseph","Moïse","Aaron","Josué"],c:0},
{q:"Qui a été trouvé dans un panier sur le Nil ?",a:["Moïse","Aaron","Joseph","Samuel"],c:0},
{q:"Qui est la sœur de Moïse ?",a:["Myriam","Sarah","Rachel","Ruth"],c:0},
{q:"Qui est le frère de Moïse ?",a:["Aaron","Josué","Caleb","Samuel"],c:0},
{q:"Quel buisson a brûlé sans se consumer ?",a:["Buisson ardent","Buisson de roses","Buisson d'épines","Olivier"],c:0},
{q:"Combien de plaies en Égypte ?",a:["7","10","12","5"],c:1},
{q:"Quelle a été la dernière plaie ?",a:["Mort des premiers-nés","Grenouilles","Sauterelles","Ténèbres"],c:0},
{q:"Quelle fête rappelle la sortie d'Égypte ?",a:["Pâque","Pentecôte","Tabernacles","Hanouka"],c:0},
{q:"Combien d'années dans le désert ?",a:["40 ans","30 ans","10 ans","7 ans"],c:0},
{q:"Qu'est-ce que Dieu a donné à manger dans le désert ?",a:["Manne","Pain","Viande","Fruits"],c:0},
{q:"Quel animal a parlé à Balaam ?",a:["Ânesse","Cheval","Serpent","Chameau"],c:0},
{q:"Qui a frappé le rocher pour avoir de l'eau ?",a:["Moïse","Aaron","Josué","Caleb"],c:0},
{q:"Qui a vu la Terre Promise mais n'y est pas entré ?",a:["Moïse","Josué","Caleb","Aaron"],c:0},
{q:"Qui a remplacé Moïse ?",a:["Josué","Caleb","Aaron","Samuel"],c:0},
{q:"Qui a arrêté le soleil ?",a:["Josué","Moïse","David","Gédéon"],c:0},
{q:"Qui a été juge et a vaincu avec 300 hommes ?",a:["Gédéon","Samson","Déborah","Samuel"],c:0},
{q:"Qui était la prophétesse juge ?",a:["Déborah","Ruth","Esther","Hannah"],c:0},
{q:"Qui a dit 'Ton Dieu sera mon Dieu' ?",a:["Ruth","Naomi","Esther","Marie"],c:0},
{q:"Qui est la belle-mère de Ruth ?",a:["Naomi","Orpa","Esther","Ruth"],c:0},
{q:"Qui a épousé Ruth ?",a:["Boaz","Noé","David","Samuel"],c:0},
{q:"Qui est l'arrière-grand-mère de David ?",a:["Ruth","Naomi","Esther","Abigaïl"],c:0},
{q:"Qui a oint David comme roi ?",a:["Samuel","Saül","Nathan","Gad"],c:0},
{q:"Qui était le meilleur ami de David ?",a:["Jonathan","Saül","Joab","Abner"],c:0},
{q:"Qui a commis adultère avec Bath-Schéba ?",a:["David","Salomon","Saül","Absalom"],c:0},
{q:"Qui a repris David pour son péché ?",a:["Nathan","Samuel","Gad","Joab"],c:0},
{q:"Qui est le fils de David qui est devenu roi ?",a:["Salomon","Absalom","Adonija","Nathan"],c:0},
{q:"Qui a demandé la sagesse à Dieu ?",a:["Salomon","David","Saül","Samuel"],c:0},
{q:"Qui a jugé entre deux femmes pour un bébé ?",a:["Salomon","David","Saül","Samuel"],c:0},
{q:"Qui a été la reine de Saba ?",a:["Reine qui visita Salomon","Esther","Ruth","Jézabel"],c:0},
{q:"Qui a été jeté dans une citerne ?",a:["Jérémie","Daniel","Joseph","Élie"],c:0},
{q:"Qui a été nourri par des corbeaux ?",a:["Élie","Élisée","Moïse","David"],c:0},
{q:"Qui a défié les prophètes de Baal ?",a:["Élie","Élisée","Samuel","Jérémie"],c:0},
{q:"Sur quelle montagne Élie a défié Baal ?",a:["Mont Carmel","Mont Sinaï","Mont des Oliviers","Mont Nébo"],c:0},
{q:"Qui a fait flotter une hache ?",a:["Élisée","Élie","Samuel","Jérémie"],c:0},
{q:"Qui a guéri Naaman de la lèpre ?",a:["Élisée","Élie","Samuel","Jésus"],c:0},
{q:"Qui a été reine et a sauvé son peuple ?",a:["Esther","Ruth","Marie","Déborah"],c:0},
{q:"Qui était l'oncle d'Esther ?",a:["Mardochée","Haman","Assuérus","Daniel"],c:0},
{q:"Qui voulait tuer les Juifs ?",a:["Haman","Mardochée","Assuérus","Esther"],c:0},
{q:"Qui a été pendu à la potence qu'il avait préparée ?",a:["Haman","Mardochée","Daniel","Joseph"],c:0},
{q:"Qui a écrit le livre de l'Apocalypse ?",a:["Jean","Pierre","Paul","Luc"],c:0},
{q:"Qui a écrit la plupart des épîtres ?",a:["Paul","Pierre","Jean","Jacques"],c:0},
{q:"Comment s'appelait Paul avant ?",a:["Saul","Simon","Jean","Thomas"],c:0},
{q:"Sur quel chemin Paul a vu Jésus ?",a:["Chemin de Damas","Chemin de Jéricho","Chemin d'Emmaüs","Chemin de Béthanie"],c:0},
{q:"Qui a accompagné Paul dans ses voyages ?",a:["Barnabas","Pierre","Jean","Jacques"],c:0},
{q:"Qui a trahi Jésus pour 30 pièces d'argent ?",a:["Judas","Pierre","Thomas","Jean"],c:0},
{q:"Qui a coupé l'oreille du serviteur ?",a:["Pierre","Jean","Judas","Thomas"],c:0},
{q:"Qui a lavé les pieds des disciples ?",a:["Jésus","Pierre","Jean","Judas"],c:0},
{q:"Quelle a été la dernière Cène ?",a:["Dernier repas de Jésus","Premier repas","Repas de Pâque","Repas de noces"],c:0},
{q:"Où Jésus a prié avant son arrestation ?",a:["Gethsémané","Bethléem","Nazareth","Jéricho"],c:0},
{q:"Qui a condamné Jésus à mort ?",a:["Pilate","Hérode","Caïphe","César"],c:0},
{q:"Qui a porté la croix de Jésus ?",a:["Simon de Cyrène","Pierre","Jean","Joseph"],c:0},
{q:"Où Jésus a été crucifié ?",a:["Golgotha","Bethléem","Nazareth","Jérusalem"],c:0},
{q:"Combien de jours après, Jésus est ressuscité ?",a:["3 jours","7 jours","1 jour","40 jours"],c:0},
{q:"Qui a vu Jésus ressuscité en premier ?",a:["Marie-Madeleine","Pierre","Jean","Thomas"],c:0},
{q:"Qui a douté de la résurrection ?",a:["Thomas","Pierre","Jean","Jacques"],c:0},
{q:"Qu'a dit Thomas quand il a vu Jésus ?",a:["Mon Seigneur et mon Dieu","C'est impossible","Je ne crois pas","C'est un fantôme"],c:0},
{q:"Où Jésus est monté au ciel ?",a:["Mont des Oliviers","Mont Sinaï","Mont Carmel","Mont Nébo"],c:0},
{q:"Quel jour le Saint-Esprit est descendu ?",a:["Pentecôte","Pâque","Noël","Tabernacles"],c:0},
{q:"Combien de personnes se sont converties à la Pentecôte ?",a:["3000","1000","500","120"],c:0},
{q:"Qui a prêché à la Pentecôte ?",a:["Pierre","Jean","Paul","Jacques"],c:0},
{q:"Qui a été le premier martyr ?",a:["Étienne","Pierre","Paul","Jacques"],c:0},
{q:"Qui a été lapidé ?",a:["Étienne","Paul","Pierre","Jean"],c:0},
{q:"Qui a baptisé Jésus ?",a:["Jean-Baptiste","Pierre","Jean","Paul"],c:0},
{q:"Où Jésus a été baptisé ?",a:["Jourdain","Nil","Euphrate","Mer Rouge"],c:0},
{q:"Combien de jours Jésus a jeûné dans le désert ?",a:["40 jours","30 jours","7 jours","10 jours"],c:0},
{q:"Qui a tenté Jésus dans le désert ?",a:["Satan","Hérode","Pilate","Judas"],c:0},
{q:"Quel est le premier miracle de Jésus ?",a:["Eau changée en vin","Guérison d'un aveugle","Multiplication des pains","Marche sur l'eau"],c:0},
{q:"Où Jésus a changé l'eau en vin ?",a:["Cana","Nazareth","Bethléem","Jérusalem"],c:0},
{q:"Combien de pains pour nourrir 5000 hommes ?",a:["5 pains","7 pains","12 pains","2 pains"],c:0},
{q:"Combien de pains pour nourrir 4000 hommes ?",a:["7 pains","5 pains","12 pains","3 pains"],c:0},
{q:"Qui a marché sur l'eau avec Jésus ?",a:["Pierre","Jean","Jacques","Thomas"],c:0},
{q:"Qui a été ressuscité après 4 jours ?",a:["Lazare","Jairus","Tabitha","Jésus"],c:0},
{q:"Qui était la sœur de Lazare ?",a:["Marthe et Marie","Ruth","Esther","Élisabeth"],c:0},
{q:"Qui a été guéri de sa cécité en criant ?",a:["Bartimée","Lazare","Zachée","Nicodème"],c:0},
{q:"Qui est monté sur un sycomore pour voir Jésus ?",a:["Zachée","Bartimée","Nicodème","Lazare"],c:0},
{q:"Qui est venu voir Jésus la nuit ?",a:["Nicodème","Zachée","Pilate","Hérode"],c:0},
{q:"Qui a demandé 'Que dois-je faire pour être sauvé' ?",a:["Geôlier de Philippes","Nicodème","Zachée","Pilate"],c:0},
{q:"Quelle parabole parle du fils perdu ?",a:["Fils prodigue","Bon Samaritain","Semeur","Talents"],c:0},
{q:"Quelle parabole parle d'un homme aidé sur la route ?",a:["Bon Samaritain","Fils prodigue","Semeur","Pharisien"],c:0},
{q:"Quelle parabole parle d'une graine ?",a:["Semeur","Talents","Bon Samaritain","Fils prodigue"],c:0},
{q:"Combien de vierges dans la parabole ?",a:["10","5","12","7"],c:0},
{q:"Combien de talents le maître a donné ?",a:["5,2,1","10,5,1","3,2,1","7,3,1"],c:0},
{q:"Qui est le Bon Berger ?",a:["Jésus","David","Moïse","Abraham"],c:0},
{q:"Qui a dit 'Je suis le chemin, la vérité, la vie' ?",a:["Jésus","Moïse","David","Paul"],c:0},
{q:"Qui a dit 'Aime ton prochain comme toi-même' ?",a:["Jésus","Moïse","David","Salomon"],c:0},
{q:"Combien de commandements Dieu a donnés ?",a:["10","12","7","5"],c:0},
{q:"Quel est le premier commandement ?",a:["Tu n'auras pas d'autres dieux","Tu ne tueras point","Tu ne voleras point","Honore ton père"],c:0},
{q:"Quel est le plus grand commandement ?",a:["Aimer Dieu","Ne pas tuer","Ne pas voler","Honorer ses parents"],c:0},
{q:"Qui a écrit les 5 premiers livres de la Bible ?",a:["Moïse","David","Salomon","Samuel"],c:0},
{q:"Comment s'appellent les 5 premiers livres ?",a:["Pentateuque","Évangiles","Psaumes","Proverbes"],c:0},
{q:"Combien de livres dans la Bible ?",a:["66","70","60","72"],c:0},
{q:"Combien de livres dans l'Ancien Testament ?",a:["39","27","40","30"],c:0},
{q:"Combien de livres dans le Nouveau Testament ?",a:["27","39","20","30"],c:0},
{q:"Quel est le premier livre de la Bible ?",a:["Genèse","Exode","Matthieu","Psaumes"],c:0},
{q:"Quel est le dernier livre de la Bible ?",a:["Apocalypse","Malachie","Jean","Actes"],c:0},
{q:"Quel est le premier Évangile ?",a:["Matthieu","Marc","Luc","Jean"],c:0},
{q:"Combien d'Évangiles ?",a:["4","5","3","6"],c:0},
{q:"Qui a écrit l'Évangile de Luc ?",a:["Luc","Matthieu","Jean","Marc"],c:0},
{q:"Qui était médecin ?",a:["Luc","Matthieu","Marc","Jean"],c:0},
{q:"Qui était collecteur d'impôts ?",a:["Matthieu","Luc","Jean","Pierre"],c:0},
{q:"Qui a écrit Actes des Apôtres ?",a:["Luc","Paul","Pierre","Jean"],c:0},
{q:"Qui a eu une vision sur l'île de Patmos ?",a:["Jean","Pierre","Paul","Jacques"],c:0},
{q:"Quel livre parle de la création ?",a:["Genèse","Exode","Lévitique","Nombres"],c:0},
{q:"Quel livre parle de la sortie d'Égypte ?",a:["Exode","Genèse","Lévitique","Josué"],c:0},
{q:"Quel livre contient les Psaumes ?",a:["Psaumes","Proverbes","Job","Ésaïe"],c:0},
{q:"Quel livre contient 'Le Seigneur est mon berger' ?",a:["Psaume 23","Psaume 1","Psaume 100","Psaume 150"],c:0},
{q:"Qui a dit 'L'Éternel est mon berger' ?",a:["David","Salomon","Moïse","Samuel"],c:0},
{q:"Quel prophète a été avalé ?",a:["Jonas","Élie","Jérémie","Ézéchiel"],c:0},
{q:"Quelle ville Jonas devait avertir ?",a:["Ninive","Babylone","Jérusalem","Jéricho"],c:0},
{q:"Qui a été dans la fournaise ardente ?",a:["Schadrac, Méschac, Abed-Nego","Daniel","Joseph","David"],c:0},
{q:"Qui a vu l'écriture sur le mur ?",a:["Belschatsar","Daniel","Nabuchodonosor","Cyrus"],c:0},
{q:"Qui a interprété l'écriture sur le mur ?",a:["Daniel","Joseph","Élie","Samuel"],c:0},
{q:"Qui a été roi de Babylone et est devenu fou ?",a:["Nabuchodonosor","Belschatsar","Cyrus","Darius"],c:0},
{q:"Qui a décrété le retour des Juifs ?",a:["Cyrus","Darius","Nabuchodonosor","Belschatsar"],c:0},
{q:"Qui a reconstruit le mur de Jérusalem ?",a:["Néhémie","Esdras","Zorobabel","Daniel"],c:0},
{q:"Qui a reconstruit le Temple ?",a:["Zorobabel","Néhémie","Esdras","Daniel"],c:0},
{q:"Quel prophète a épousé une prostituée ?",a:["Osée","Joël","Amos","Michée"],c:0},
{q:"Quel prophète a vu des ossements desséchés ?",a:["Ézéchiel","Jérémie","Ésaïe","Daniel"],c:0},
{q:"Quel prophète a pleuré sur Jérusalem ?",a:["Jérémie","Ésaïe","Ézéchiel","Daniel"],c:0},
{q:"Quel prophète a annoncé la naissance de Jésus ?",a:["Ésaïe","Jérémie","Ézéchiel","Daniel"],c:0},
{q:"Quel prophète a dit 'Voici, la vierge enfantera' ?",a:["Ésaïe","Jérémie","Michée","Zacharie"],c:0},
{q:"Où Jésus devait naître selon Michée ?",a:["Bethléem","Nazareth","Jérusalem","Jéricho"],c:0},
{q:"Qui a cherché à tuer l'enfant Jésus ?",a:["Hérode","Pilate","César","Caïphe"],c:0},
{q:"Où Joseph a fui avec Jésus ?",a:["Égypte","Babylone","Nazareth","Galilée"],c:0},
{q:"Où Jésus a grandi ?",a:["Nazareth","Bethléem","Jérusalem","Égypte"],c:0},
{q:"Quel âge avait Jésus quand il a commencé son ministère ?",a:["30 ans","20 ans","40 ans","12 ans"],c:0},
{q:"Qui a dit 'Voici l'Agneau de Dieu' ?",a:["Jean-Baptiste","Pierre","Jean","Paul"],c:0},
{q:"Quel est le nom de la mère de Jean-Baptiste ?",a:["Élisabeth","Marie","Marthe","Anne"],c:0},
{q:"Quel est le nom du père de Jean-Baptiste ?",a:["Zacharie","Joseph","Siméon","Anne"],c:0},
{q:"Qui a présenté Jésus au Temple ?",a:["Siméon","Anne","Zacharie","Joseph"],c:0},
{q:"Qui a offert de l'or, de l'encens et de la myrrhe ?",a:["Mages","Bergers","Disciples","Pharisiens"],c:0},
{q:"Combien de mages ?",a:["3 selon la tradition","2","4","12"],c:0},
{q:"Qui a annoncé la naissance de Jésus aux bergers ?",a:["Ange","Mage","Prophète","Prêtre"],c:0},
{q:"Quel chant les anges ont chanté ?",a:["Gloire à Dieu","Alléluia","Saint Saint Saint","Hosanna"],c:0},
{q:"Combien de disciples Jésus a choisis ?",a:["12","10","7","70"],c:0},
{q:"Qui étaient les premiers disciples ?",a:["Pierre et André","Jean et Jacques","Matthieu et Thomas","Philippe et Nathanaël"],c:0},
{q:"Qui était pêcheur ?",a:["Pierre","Matthieu","Luc","Paul"],c:0},
{q:"Qui a écrit 'Au commencement était la Parole' ?",a:["Jean","Matthieu","Luc","Marc"],c:0},
{q:"Qui a dit 'Tu es Pierre, sur cette pierre je bâtirai mon Église' ?",a:["Jésus","Moïse","David","Paul"],c:0},
{q:"Qui a été crucifié à côté de Jésus et s'est repenti ?",a:["Un brigand","Un soldat","Un pharisien","Un scribe"],c:0},
{q:"Que signifie 'Il est ressuscité' ?",a:["Il est vivant","Il dort","Il est parti","Il est caché"],c:0},
{q:"Qui a dit 'Allez, faites de toutes les nations des disciples' ?",a:["Jésus","Pierre","Paul","Jean"],c:0},
{q:"Quel est le fruit de l'Esprit en premier ?",a:["Amour","Joie","Paix","Patience"],c:0}
];

function stopAllMusic(){
  ['musicConnexion','musicAccueil','musicJeu','musicVictoire','musicPerdu'].forEach(id=>{
    let a = document.getElementById(id);
    if(a){ a.pause(); a.currentTime = 0; }
  });
}
function playMusic(page){
  if(!isSound()) return;
  stopAllMusic();
  let id = '';
  if(page==='connexion') id='musicConnexion';
  if(page==='accueil') id='musicAccueil';
  if(page==='jeu') id='musicJeu';
  if(page==='victoire') id='musicVictoire';
  if(page==='perdu') id='musicPerdu'; // NOUVEAU
  let audio = document.getElementById(id);
  if(audio){
    audio.volume = 0.4;
    audio.play().catch(()=>{});
  }
}

// ---------- COMPTE ----------
let currentUser = null;
let isRegisterMode = false;

function getUsers(){ return JSON.parse(localStorage.getItem('million_users')||'{}'); }
function saveUsers(u){ localStorage.setItem('million_users', JSON.stringify(u)); }

function toggleAuth(e){
  e.preventDefault();
  isRegisterMode = !isRegisterMode;
  document.getElementById('authTitle').innerText = isRegisterMode ? "📝 Créer un compte" : "🔐 Se connecter";
  document.getElementById('authBtn').innerText = isRegisterMode ? "CRÉER MON COMPTE" : "SE CONNECTER";
  document.getElementById('authPass2').classList.toggle('hidden', !isRegisterMode);
  document.querySelector('#authPage a').innerText = isRegisterMode ? "Déjà un compte ? Se connecter" : "Pas de compte ? Créer un compte";
  document.getElementById('authError').innerText='';
}

function handleAuth(){
  let pseudo = document.getElementById('authPseudo').value.trim();
  let pass = document.getElementById('authPass').value;
  let pass2 = document.getElementById('authPass2').value;
  let err = document.getElementById('authError');
  if(!pseudo || !pass){ err.innerText="Remplis pseudo et mot de passe !"; return; }
  if(pseudo.length < 3){ err.innerText="Pseudo trop court (min 3 lettres)"; return; }
  let users = getUsers();
  if(isRegisterMode){
    if(users[pseudo]){ err.innerText="Ce pseudo existe déjà ! Choisis un autre."; return; }
    if(pass !== pass2){ err.innerText="Les mots de passe ne correspondent pas."; return; }
    users[pseudo] = { pass: pass, created: new Date().toLocaleDateString() };
    saveUsers(users);
    loginSuccess(pseudo);
  } else {
    if(!users[pseudo]){ err.innerText="Compte introuvable. Crée un compte d'abord."; return; }
    if(users[pseudo].pass !== pass){ err.innerText="Mot de passe incorrect !"; return; }
    loginSuccess(pseudo);
  }
}
function loginSuccess(pseudo){
  currentUser = pseudo;
  localStorage.setItem('million_current_user', pseudo);
  document.getElementById('authPage').classList.add('hidden');
  document.getElementById('home').classList.remove('hidden');
  document.getElementById('welcomeUser').innerHTML = `👋 Salut <b>${pseudo}</b>`;
  document.getElementById('mainPlayerName').innerText = pseudo;
  playBeep(800,0.2);
  playMusic('accueil');
}
function logout(){
  currentUser=null; localStorage.removeItem('million_current_user');
  document.getElementById('home').classList.add('hidden');
  document.getElementById('game').classList.add('hidden');
  document.getElementById('end').classList.add('hidden');
  document.getElementById('scoresPage').classList.add('hidden');
  document.getElementById('authPage').classList.remove('hidden');
  document.getElementById('authPseudo').value=''; document.getElementById('authPass').value='';
  playMusic('connexion');
}
function checkSession(){
  let saved = localStorage.getItem('million_current_user');
  if(saved && getUsers()[saved]) loginSuccess(saved);
}
window.onload = window.onload = function(){
  document.getElementById('authPage').classList.remove('hidden');
  document.getElementById('home').classList.add('hidden');
}

// ---------- JEU ----------
let players=[], currentPlayer=0, level=0, timerInt, timeLeft=30, usedQuestions=[], currentQ=null, nbPlayers=1;
let scoresData={};
let audioCtx=null;
function isSound(){ return document.getElementById('musicToggle').checked; }
function playBeep(freq=800,dur=0.15){ if(!isSound()) return; try{ if(!audioCtx) audioCtx=new (window.AudioContext||window.webkitAudioContext)(); let o=audioCtx.createOscillator(); let g=audioCtx.createGain(); o.connect(g); g.connect(audioCtx.destination); o.frequency.value=freq; o.start(); g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+dur); o.stop(audioCtx.currentTime+dur);}catch(e){} }
function playWin(){ [523,659,784,1046].forEach((f,i)=>setTimeout(()=>playBeep(f,0.3),i*180)); }
function playLose(){ [400,300,200,100].forEach((f,i)=>setTimeout(()=>playBeep(f,0.25),i*180)); }
function playTick(){ playBeep(1000,0.05); }
function selectPlayers(n){ nbPlayers=n; for(let i=2;i<=4;i++){ document.getElementById('p'+i).classList.toggle('hidden', i>n); } playBeep(600,0.1); }
function shuffle(a){ return a.sort(()=>Math.random()-0.5); }

function startGame(){
  players=[currentUser]; scoresData={}; scoresData[currentUser]=0;
  for(let i=2;i<=nbPlayers;i++){
    let v=document.getElementById('p'+i).value.trim() || "Invité "+i;
    players.push(v); scoresData[v]=0;
    playMusic('jeu');
  }
  currentPlayer=0; level=0; usedQuestions=[];
  document.getElementById('home').classList.add('hidden');
  document.getElementById('game').classList.remove('hidden');
  resetJokers(); nextQuestion();
}
function resetJokers(){ ['joker5050','jokerCall','jokerPublic','jokerSwitch'].forEach(id=>{let b=document.getElementById(id); b.disabled=false; b.classList.remove('used')}); document.getElementById('jokerResult').innerHTML=''; }
function renderScoreboard(){
  let html=''; players.forEach((p,i)=>{ html+=`<div class="player-card ${i===currentPlayer?'active':''}">👤 <b>${p}</b><br>💰 ${scoresData[p].toLocaleString()} FCFA</div>`; });
  document.getElementById('scoreboard').innerHTML=html;
}
function renderLadder(){
  let lad=document.getElementById('ladder'); lad.innerHTML='<b style="color:gold">💰 GAINS</b><br>';
  for(let i=GAINS.length-1;i>=0;i--){ let cls=''; if(i===level) cls='active'; else if(i<level) cls='passed'; if(i===4||i===11) cls+=' palier'; lad.innerHTML+=`<div class="${cls}">${i+1}. ${GAINS[i].toLocaleString()} FCFA ${i===4?'⭐':''} ${i===11?'⭐':''}</div>`; }
}
function nextQuestion(){
  if(level>=15){ winGame(); return; }
  let idx=Math.floor(Math.random()*QUESTIONS.length);
  while(usedQuestions.includes(idx)) idx=Math.floor(Math.random()*QUESTIONS.length);
  usedQuestions.push(idx); currentQ=QUESTIONS[idx];
  renderScoreboard();
  document.getElementById('playerTurn').innerHTML=`🎮 <b>${players[currentPlayer]}</b> - Question ${level+1}/15 - Gain du tour : <b class="gold">${level===0?0:GAINS[level-1]} FCFA</b>`;
  document.getElementById('questionText').innerText=currentQ.q;
  document.getElementById('message').innerText=''; document.getElementById('jokerResult').innerHTML='';
  let box=document.getElementById('answersBox'); box.innerHTML='';
  let letters=['A','B','C','D'];
  currentQ.a.forEach((ans,i)=>{ let btn=document.createElement('button'); btn.className='answer'; btn.id='ans'+i; btn.innerHTML=`<b>${letters[i]} :</b> ${ans}`; btn.onclick=()=>checkAnswer(i); box.appendChild(btn); });
  renderLadder(); startTimer();
}
function startTimer(){ clearInterval(timerInt); timeLeft=30; updateTimer(); timerInt=setInterval(()=>{ timeLeft--; if(timeLeft<=5) playTick(); updateTimer(); if(timeLeft<=0){ clearInterval(timerInt); timeoutLose(); } },1000); }
function updateTimer(){ let t=document.getElementById('timer'); t.innerText=timeLeft; t.className='timer'+(timeLeft<=10?' danger':''); }
function checkAnswer(i){
  clearInterval(timerInt); let btns=document.querySelectorAll('.answer');
  if(i===currentQ.c){ playWin(); btns[i].classList.add('correct'); document.getElementById('message').innerText='✅ Bonne réponse !'; scoresData[players[currentPlayer]] = GAINS[level]; level++; setTimeout(()=>{ currentPlayer=(currentPlayer+1)%players.length; nextQuestion(); },1200); }
  else { playLose(); btns[i].classList.add('wrong'); btns[currentQ.c].classList.add('correct'); document.getElementById('message').innerText='❌ Mauvaise réponse !'; setTimeout(()=>loseGame(),1500); }
}
function timeoutLose(){ 
    playLose(); document.getElementById('message').innerText='⏰ Temps écoulé !'; 
    setTimeout(()=>loseGame(),1000); 
    playMusic('perdu'); 
}
function getSafeGain(){ 
    if(level>11) return 500000; if(level>4) return 50000;
     return 0;
     }
function loseGame(){
  let gain=getSafeGain(); saveAllScores();
  document.getElementById('game').classList.add('hidden'); document.getElementById('end').classList.remove('hidden');
  document.getElementById('endTitle').innerText='Partie Terminée !';
  document.getElementById('endText').innerHTML=`${players[currentPlayer]} s'est trompé et repart avec <b class="gold">${gain.toLocaleString()} FCFA</b>`;
  showFinalRanking();
  playMusic('perdu'); 
}
function winGame(){
  playWin(); saveAllScores();
  document.getElementById('game').classList.add('hidden'); document.getElementById('end').classList.remove('hidden');
  document.getElementById('endTitle').innerText='🎉 MILLIONNAIRE !!!';
  document.getElementById('endText').innerHTML=`Félicitations ${players[currentPlayer]} ! Tu as gagné <b class="gold">1.000.000 FCFA</b> !`;
  showFinalRanking();
  playMusic('victoire');
}
function abandon(){
  clearInterval(timerInt); let gain=level===0?0:GAINS[level-1]; saveAllScores();
  document.getElementById('game').classList.add('hidden'); document.getElementById('end').classList.remove('hidden');
  document.getElementById('endTitle').innerText='Abandon';
  document.getElementById('endText').innerHTML=`${players[currentPlayer]} abandonne et repart avec <b class="gold">${gain.toLocaleString()} FCFA</b>`;
  showFinalRanking();
  playMusic('perdu'); 
}
function showFinalRanking(){
  let sorted=[...players].sort((a,b)=>scoresData[b]-scoresData[a]);
  let html='<h3>🏆 Classement de la partie</h3><table><tr><th>Place</th><th>Joueur</th><th>Gain</th></tr>';
  sorted.forEach((p,i)=>{ html+=`<tr><td>${i+1} ${i===0?'🥇':i===1?'🥈':i===2?'🥉':''}</td><td>${p}</td><td>${scoresData[p].toLocaleString()} FCFA</td></tr>`; });
  html+='</table>'; document.getElementById('finalRanking').innerHTML=html;
}
function use5050(){
  let b=document.getElementById('joker5050'); b.disabled=true; b.classList.add('used'); playBeep(600,0.2);
  let wrong=[]; currentQ.a.forEach((_,i)=>{ if(i!==currentQ.c) wrong.push(i); }); shuffle(wrong);
  document.getElementById('ans'+wrong[0]).classList.add('eliminated');
  document.getElementById('ans'+wrong[1]).classList.add('eliminated');
  document.getElementById('jokerResult').innerHTML='✨ 50:50 : 2 mauvaises réponses éliminées !';
}
function useCall(){
  let b=document.getElementById('jokerCall'); b.disabled=true; b.classList.add('used'); playBeep(700,0.2);
  let letters=['A','B','C','D']; let guess=Math.random()<0.75?currentQ.c:Math.floor(Math.random()*4);
  document.getElementById('jokerResult').innerHTML=`📞 <b>Ton ami dit :</b> "Je suis sûr à 80%, c'est la réponse <b>${letters[guess]}</b> !"`;
}
function usePublic(){
  let b=document.getElementById('jokerPublic'); b.disabled=true; b.classList.add('used'); playBeep(700,0.2);
  let perc=[0,0,0,0]; let correctPerc=55+Math.floor(Math.random()*25); perc[currentQ.c]=correctPerc; let rest=100-correctPerc;
  let others=[0,1,2,3].filter(i=>i!==currentQ.c); perc[others[0]]=Math.floor(rest/3); perc[others[1]]=Math.floor(rest/3); perc[others[2]]=rest-perc[others[0]]-perc[others[1]];
  let letters=['A','B','C','D']; let html='<div class="audience"><b>👥 Avis du public :</b><br>';
  perc.forEach((p,i)=>{ html+=`${letters[i]} : <div class="bar" style="width:${p}%">${p}%</div>`; }); html+='</div>';
  document.getElementById('jokerResult').innerHTML=html;
}
function useSwitch(){
  let currentGain = level===0 ? 0 : GAINS[level-1];
  let newGain = Math.max(0, currentGain - 5000);
  scoresData[players[currentPlayer]] = newGain;
  if(newGain===0) level=0; else { let idx=GAINS.indexOf(newGain); if(idx!==-1) level=idx+1; }
  let b=document.getElementById('jokerSwitch'); b.disabled=true; b.classList.add('used'); playBeep(800,0.2);
  document.getElementById('jokerResult').innerHTML=`🔄 Question changée ! <b>-5000 FCFA</b>. Nouveau gain : ${newGain.toLocaleString()} FCFA`;
  renderScoreboard(); renderLadder();
  setTimeout(()=>{ clearInterval(timerInt); nextQuestion(); },900);
}
function saveAllScores(){
  let scores=JSON.parse(localStorage.getItem('million_scores')||'[]');
  players.forEach(p=>{ scores.push({name:p, gain:scoresData[p]||0, date:new Date().toLocaleDateString(), account: p===currentUser ? "✅ Compte" : "Invité"}); });
  scores.sort((a,b)=>b.gain-a.gain); scores=scores.slice(0,20);
  localStorage.setItem('million_scores', JSON.stringify(scores));
}
function showScores(){
  document.getElementById('home').classList.add('hidden'); document.getElementById('game').classList.add('hidden'); document.getElementById('end').classList.add('hidden');
  document.getElementById('scoresPage').classList.remove('hidden');
  document.getElementById('scoresTitle').innerText='🏆 Classement Général';
  let scores=JSON.parse(localStorage.getItem('million_scores')||'[]');
  let html='<table><tr><th>Place</th><th>Joueur</th><th>Gain</th><th>Type</th><th>Date</th></tr>';
  if(scores.length===0) html+='<tr><td colspan="5">Aucun score pour le moment</td></tr>';
  scores.forEach((s,i)=>{ html+=`<tr><td>${i+1} ${i===0?'🥇':i===1?'🥈':i===2?'🥉':''}</td><td>${s.name}</td><td>${s.gain.toLocaleString()} FCFA</td><td>${s.account||''}</td><td>${s.date}</td></tr>`; });
  html+='</table>'; document.getElementById('scoresList').innerHTML=html;
}
function showMyScores(){
  document.getElementById('home').classList.add('hidden'); document.getElementById('scoresPage').classList.remove('hidden');
  document.getElementById('scoresTitle').innerText=`👤 Mes scores - ${currentUser}`;
  let scores=JSON.parse(localStorage.getItem('million_scores')||'[]').filter(s=>s.name===currentUser);
  let html='<table><tr><th>Place</th><th>Gain</th><th>Date</th></tr>';
  if(scores.length===0) html+='<tr><td colspan="3">Tu n\'as pas encore joué</td></tr>';
  scores.forEach((s,i)=>{ html+=`<tr><td>${i+1}</td><td>${s.gain.toLocaleString()} FCFA</td><td>${s.date}</td></tr>`; });
  html+='</table>'; document.getElementById('scoresList').innerHTML=html;
}
function clearScores(){ localStorage.removeItem('million_scores'); showScores(); }
function goHome(){ clearInterval(timerInt); document.getElementById('scoresPage').classList.add('hidden'); document.getElementById('game').classList.add('hidden'); document.getElementById('end').classList.add('hidden'); document.getElementById('home').classList.remove('hidden'); }