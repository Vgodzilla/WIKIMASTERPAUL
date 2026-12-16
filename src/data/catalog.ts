import type { AtlasCard, CategoryId, ProfileTheme, RarityId } from '../types/atlas';

const LOT1_RAW: Omit<AtlasCard, 'provisional' | 'is_drawable'>[] = [
  {
    id: 'A-001',
    display_number: 1,
    category_id: 'A',
    subcategory: 'penseurs de la ville',
    rarity_id: 1,
    name: 'Jane Jacobs',
    short_description:
      'Journaliste et militante américano-canadienne, Jane Jacobs (1916-2006) a défendu une ville vivante, à hauteur de rue et d’habitants, face aux grands projets d’urbanisme de l’après-guerre.',
    long_description:
      'Née à Scranton (Pennsylvanie) le 4 mai 1916, morte à Toronto le 25 avril 2006, Jane Jacobs n’était pas urbaniste de formation : elle écrivait et militait. Son livre The Death and Life of Great American Cities (1961) invite les aménageurs de l’après-guerre à penser la communauté et l’échelle humaine. En 1961, elle présidait un collectif d’habitants de Greenwich Village, à New York, qui se mobilisait pour le quartier. Aujourd’hui encore, des promenades citoyennes appelées « Jane’s Walk » portent son nom.',
    key_points: ['Une ville se comprend d’abord depuis la rue et ceux qui l’habitent.'],
    sources: [
      {
        title: 'ArchDaily, Spotlight: Jane Jacobs',
        source_type: 'complementary',
        consulted: true,
        url: 'https://www.archdaily.com/502096/happy-birthday-jane-jacobs',
        verified_on: '2026-11-08',
      },
      {
        title: 'EBSCO Research Starters, Jane Jacobs',
        source_type: 'complementary',
        consulted: true,
        url: 'https://ebsco.com/research-starters/biography/jane-jacobs',
        verified_on: '2026-11-08',
      },
      {
        title: 'Planetizen, Happy 100th Birthday Jane Jacobs (4 mai 2016)',
        source_type: 'complementary',
        consulted: true,
        url: 'https://dev.planetizen.com/node/86083/happy-100th-birthday-jane-jacobs',
        verified_on: '2026-11-08',
      },
      {
        title: 'Wikimedia Commons, catégorie Jane Jacobs',
        source_type: 'complementary',
        consulted: true,
        url: 'https://commons.wikimedia.org/wiki/Category:Jane_Jacobs',
        verified_on: '2026-11-08',
      },
    ],
    editorial_status: 'to_verify',
  },
  {
    id: 'A-002',
    display_number: 2,
    category_id: 'A',
    subcategory: 'géographes',
    rarity_id: 3,
    name: 'Jean Gottmann',
    short_description:
      'Géographe français né à Kharkiv, Jean Gottmann (1915-1994) a popularisé le terme « Mégalopolis » pour désigner la vaste région urbaine qui s’étire de Boston à Washington.',
    long_description:
      'Né le 10 octobre 1915 à Kharkiv, Jean Gottmann arrive à Paris en 1921 et devient assistant de recherche en géographie économique à la Sorbonne. Il se réfugie ensuite aux États-Unis, où il enseigne notamment à l’université Johns Hopkins (1943-1948). Son livre Megalopolis: The Urbanized Northeastern Seaboard of the United States (1961) analyse la côte nord-est américaine, de Boston à Washington, comme un chapelet de villes qui tendent à fusionner en une immense conurbation littorale. Il publie aussi en France Essais sur l’aménagement de l’espace habité (1966). Professeur de géographie à l’université d’Oxford de 1968 à 1983, il y meurt le 28 février 1994.',
    key_points: [
      'Les grandes villes forment des régions urbaines en réseau, ici le long d’une côte.',
    ],
    sources: [
      {
        title: 'Wikipédia anglais, Jean Gottmann (porte d’entrée)',
        source_type: 'complementary',
        consulted: true,
        url: 'https://en.wikipedia.org/wiki/Jean_Gottmann',
        verified_on: '2026-11-08',
      },
      {
        title: 'Revue Conflits, Les penseurs de la géographie urbaine',
        source_type: 'complementary',
        consulted: true,
        url: 'https://www.revueconflits.com/penseurs-geographie-urbaine-florian-louis',
        verified_on: '2026-11-08',
      },
      {
        title: 'Sanguin et Prevelakis, Annales de géographie, 1996 (citée, non consultée)',
        source_type: 'scientific',
        consulted: false,
        url: 'https://www.persee.fr/doc/geo_0003-4010_1996_num_105_587_20728',
      },
      {
        title: 'Megalopolis, MIT Press (cité, non consulté)',
        source_type: 'scientific',
        consulted: false,
      },
      {
        title: 'New York Times, nécrologie du 2 mars 1994 (citée, non consultée)',
        source_type: 'complementary',
        consulted: false,
      },
    ],
    editorial_status: 'to_verify',
  },
  {
    id: 'C-001',
    display_number: 3,
    category_id: 'C',
    subcategory: 'ingénierie territoriale (établissement public)',
    rarity_id: 3,
    name: 'Cerema',
    short_description:
      'Le Cerema est un établissement public qui appuie l’État et les collectivités sur les risques, l’environnement, la mobilité et l’aménagement.',
    long_description:
      'Cerema signifie « Centre d’études et d’expertise sur les risques, l’environnement, la mobilité et l’aménagement ». Créé par la loi du 28 mai 2013, il est opérationnel depuis le 1er janvier 2014 : il réunit alors les compétences de onze services de l’État, avec un siège à Bron. C’est un établissement public à caractère administratif placé sous la tutelle de ministères chargés de la transition écologique et de l’aménagement. Son statut a été modifié par un décret de juin 2022, avec l’ambition de travailler à la fois pour l’État et pour les collectivités. Parmi ses productions utiles aux urbanistes : l’inventaire national des friches, Cartofriches.',
    key_points: [
      'Un opérateur public d’expertise technique présent dans de nombreux projets d’aménagement.',
    ],
    sources: [
      {
        title: 'AIDA-INERIS, loi n° 2013-431 du 28 mai 2013',
        source_type: 'institutional',
        consulted: true,
        url: 'https://aida.ineris.fr/node/26647',
        verified_on: '2026-11-08',
      },
      {
        title: 'DEAL de Guadeloupe, présentation du Cerema',
        source_type: 'institutional',
        consulted: true,
        url: 'https://www.guadeloupe.developpement-durable.gouv.fr/IMG/pdf/01_presentation_cerema.pdf',
        verified_on: '2026-11-08',
      },
      {
        title: 'Aides-territoires, fiche partenaire Cerema',
        source_type: 'institutional',
        consulted: true,
        url: 'https://aides-territoires.beta.gouv.fr/partenaires/58-cerema/',
        verified_on: '2026-11-08',
      },
      {
        title: 'Documentation Cartofriches',
        source_type: 'institutional',
        consulted: true,
        url: 'https://doc-datafoncier.cerema.fr/doc/export/513',
        verified_on: '2026-11-08',
      },
    ],
    editorial_status: 'to_verify',
  },
  {
    id: 'E-001',
    display_number: 4,
    category_id: 'E',
    subcategory: 'environnement et planification',
    rarity_id: 1,
    name: 'Zéro artificialisation nette (ZAN)',
    short_description:
      'Le ZAN vise à réduire de moitié l’artificialisation des sols entre 2021 et 2031, puis à ne plus artificialiser « net » d’ici 2050 : un hectare bétonné doit être compensé par un hectare renaturé.',
    long_description:
      'L’objectif a été fixé par la loi Climat et Résilience du 22 août 2021 : diviser par deux le rythme d’artificialisation sur 2021-2031, puis atteindre l’absence d’artificialisation nette en 2050. Les territoires déclinent ces objectifs dans leurs documents de planification et d’urbanisme. Une loi de 2023 en a assoupli les modalités sans en changer les objectifs. Situation en 2026 : la loi n° 2026-403 du 26 mai 2026 de simplification de la vie économique devait l’assouplir de nouveau (par exemple en autorisant les collectivités à dépasser jusqu’à 20 % de leur enveloppe foncière). Le Conseil constitutionnel, par sa décision n° 2026-903 DC du 21 mai 2026, a censuré ces dispositions comme « cavaliers législatifs » : le cadre applicable aux communes et intercommunalités reste donc celui des lois de 2021 et 2023.',
    key_points: [
      'Deux dates (2031, 2050), un principe (compenser par la renaturation), et un cadre qui bouge : toujours vérifier la version en vigueur.',
    ],
    sources: [
      {
        title: 'AURG, veille Légibase sur la loi de simplification',
        source_type: 'complementary',
        consulted: true,
        url: 'https://veille.aurg.fr/paysages-patrimoines/zero-artificialisation-nette-la-loi-de-simplification-de-la-vie-economique-rebat-elle-les-cartes-de-la-strategie-fonciere-des-collectivites/',
        verified_on: '2026-11-08',
      },
      {
        title: 'APVF, ZFE/ZAN : le retour après la décision du Conseil constitutionnel',
        source_type: 'complementary',
        consulted: true,
        url: 'https://www.apvf.asso.fr/actualite_evenement/zfe-zan-le-retour-apres-la-decision-du-conseil-constitutionnel/',
        verified_on: '2026-11-08',
      },
      {
        title: 'La Gazette des communes, 21 mai 2026',
        source_type: 'complementary',
        consulted: true,
        url: 'https://www.lagazettedescommunes.com/1037434/zfe-zan-le-conseil-constitutionnel-censure-la-loi-simplification-de-la-vie-economique/',
        verified_on: '2026-11-08',
      },
      {
        title: 'Banque des Territoires, loi de simplification de la vie économique',
        source_type: 'complementary',
        consulted: true,
        url: 'https://www.banquedesterritoires.fr/loi-de-simplification-de-la-vie-economique-socialistes-et-ecologistes-saisissent-le-conseil',
        verified_on: '2026-11-08',
      },
      {
        title: 'Sénat, proposition de loi n° 205',
        source_type: 'institutional',
        consulted: true,
        url: 'https://conferenceconsensuslogement.senat.fr/leg/ppl22-205.pdf',
        verified_on: '2026-11-08',
      },
      {
        title: 'Pleinchamp, rapport FNH sur le ZAN',
        source_type: 'complementary',
        consulted: true,
        url: 'https://www.pleinchamp.com/actualite/selon-la-fnh-le-zero-artificialisation-nette-est-enterre-sous-le-beton',
        verified_on: '2026-11-08',
      },
    ],
    editorial_status: 'to_verify',
  },
  {
    id: 'E-002',
    display_number: 5,
    category_id: 'E',
    subcategory: 'littoral et risques',
    rarity_id: 2,
    name: 'Recul du trait de côte',
    short_description:
      'Le recul du trait de côte est le déplacement vers l’intérieur des terres de la limite entre mer et terre ; les communes les plus exposées doivent désormais l’intégrer dans leur urbanisme.',
    long_description:
      'Le trait de côte peut reculer sous l’effet de l’érosion, aggravée par l’élévation du niveau de la mer. La loi Climat et Résilience (22 août 2021) prévoit une liste, fixée par décret, des communes qui doivent adapter leur urbanisme : la première liste date du décret n° 2022-750 du 29 avril 2022 (126 communes volontaires). Un décret publié le 17 février 2026 a porté la liste à 363 communes. Ces communes doivent cartographier l’exposition à 30 ans et entre 30 et 100 ans (carte locale d’exposition, sauf si un plan de prévention des risques littoraux en tient lieu), et la traduire dans leur PLU. Elles peuvent aussi utiliser un droit de préemption spécifique et le bail réel d’adaptation à l’érosion côtière. Pour les autorisations d’urbanisme déposées depuis le 16 avril 2026, une consignation financière est exigée pour certaines constructions en zone exposée à 30-100 ans.',
    key_points: [
      'Deux horizons (30 ans, 30-100 ans), une liste de communes, et des outils pour gérer l’exposition.',
    ],
    sources: [
      {
        title: 'vie-publique.fr, consultation sur le projet de décret',
        source_type: 'institutional',
        consulted: true,
        url: 'https://www.vie-publique.fr/consultations/305219-decret-liste-des-communes-phenomenes-hydrosedimentaires',
        verified_on: '2026-11-08',
      },
      {
        title: 'Maire-info, édition du 17 février 2026 (lien à reprendre)',
        source_type: 'complementary',
        consulted: true,
        verified_on: '2026-11-08',
      },
      {
        title: 'Actu-Juridique, cartographie des traits de côte (29 juillet 2025)',
        source_type: 'complementary',
        consulted: true,
        url: 'https://www.actu-juridique.fr/breves/immobilier/mise-en-place-par-les-collectivites-de-la-cartographie-des-traits-de-cotes/',
        verified_on: '2026-11-08',
      },
      {
        title: 'DREAL Hauts-de-France, fiche consignation',
        source_type: 'institutional',
        consulted: true,
        url: 'https://www.hauts-de-france.developpement-durable.gouv.fr/IMG/pdf/consignation.pdf',
        verified_on: '2026-11-08',
      },
      {
        title: 'Cerema, REX Villes littorales résilientes',
        source_type: 'institutional',
        consulted: true,
        url: 'https://www.energiesdelamer.eu/wp-content/uploads/2025/06/CEREMA-Rex__Villes_Littorales_Resilientes.pdf',
        verified_on: '2026-11-08',
      },
    ],
    editorial_status: 'to_verify',
  },
  {
    id: 'E-003',
    display_number: 6,
    category_id: 'E',
    subcategory: 'documents d’urbanisme',
    rarity_id: 1,
    name: 'PLUi (plan local d’urbanisme intercommunal)',
    short_description:
      'Le PLUi est un plan d’urbanisme élaboré à l’échelle d’une intercommunalité : un projet commun d’aménagement et des règles qui précisent où et comment construire.',
    long_description:
      'Établi à l’échelle d’un groupement de communes (EPCI), le PLUi fixe un projet global d’urbanisme et d’aménagement, puis traduit ce projet en règles d’utilisation des sols. Il comprend un rapport de présentation (diagnostic), un projet d’aménagement et de développement durables (PADD), des orientations d’aménagement et de programmation (OAP), un règlement écrit et graphique, et des annexes. Les OAP exposent la manière dont la collectivité souhaite mettre en valeur ou aménager des quartiers ou des secteurs. Une fois approuvé, le PLUi remplace les documents d’urbanisme communaux existants (PLU, cartes communales, règlement national d’urbanisme). Il doit être compatible avec le SCoT, se projette à 10-15 ans et doit être évalué au plus tard neuf ans après sa mise en application.',
    key_points: [
      'Le PADD est le projet ; les OAP et le règlement sont les règles opposables.',
    ],
    sources: [
      {
        title: 'Ministère, Club PLUi (journée DGALN)',
        source_type: 'institutional',
        consulted: true,
        url: 'https://www.club-plui.logement.gouv.fr/IMG/pdf/131108_PLUi_Journee_Bourgogne-DGALN-PLUi_et_Club_PLUi_cle0e1a13.pdf',
        verified_on: '2026-11-08',
      },
      {
        title: 'DGALN, diaporama Le PLU(i)',
        source_type: 'institutional',
        consulted: true,
        url: 'https://www.martinique.developpement-durable.gouv.fr/IMG/pdf/diaporama1_-_le_plu.pdf',
        verified_on: '2026-11-08',
      },
      {
        title: 'CETE de l’Ouest, contexte de la planification',
        source_type: 'institutional',
        consulted: true,
        url: 'https://www.pays-de-la-loire.developpement-durable.gouv.fr/IMG/pdf/1_contexte_planification_urba_seminaire_300112.pdf',
        verified_on: '2026-11-08',
      },
      {
        title: 'AUDAP, le PLUi, projet communautaire',
        source_type: 'complementary',
        consulted: true,
        url: 'https://audap.org/fileadmin/2-Ressources/mediatheque/etudes/fichiers/amu_4p_plui_projetcommunautaire_2022.pdf',
        verified_on: '2026-11-08',
      },
      {
        title: 'Communauté de communes du Haut-Béarn, PLUi et PADD',
        source_type: 'institutional',
        consulted: true,
        url: 'https://www.hautbearn.fr/fileadmin/documents/actus/Urbanisme/PLUi_CCHB__Re__unions_publiques_PADD_avril_2024.pdf',
        verified_on: '2026-11-08',
      },
    ],
    editorial_status: 'to_verify',
  },
  {
    id: 'E-004',
    display_number: 7,
    category_id: 'E',
    subcategory: 'documents d’urbanisme',
    rarity_id: 2,
    name: 'SCoT (schéma de cohérence territoriale)',
    short_description:
      'Le SCoT est un document de planification stratégique, à environ 20 ans, qui met en cohérence les choix d’aménagement de plusieurs intercommunalités.',
    long_description:
      'Créés par la loi SRU de décembre 2000, les SCoT sont des documents de planification stratégique à long terme, environ 20 ans. Ils sont élaborés par un EPCI ou un syndicat mixte et couvrent une grande échelle, souvent une aire urbaine. Le SCoT est dit « intégrateur » : il intègre les documents supérieurs (SDAGE, SAGE, SRCE, SRADDET), si bien que les PLU, PLUi et cartes communales n’ont à se référer qu’à lui. Un guide du ministère signale que le contenu du SCoT évolue (apparition d’un projet d’aménagement stratégique, PAS, à la place du PADD).',
    key_points: [
      'Le SCoT fixe la vision à grande échelle ; le PLUi doit lui être compatible.',
    ],
    sources: [
      {
        title: 'DDT du Cher, Portrait de la planification (janvier 2023)',
        source_type: 'institutional',
        consulted: true,
        url: 'https://www.cher.gouv.fr/index.php/contenu/telechargement/24710/169586/file/Portrait_Planification_Janv2023.pdf',
        verified_on: '2026-11-08',
      },
      {
        title: 'Club PLUi, guide SCoT-PLUi',
        source_type: 'institutional',
        consulted: true,
        url: 'https://www.club-plui.logement.gouv.fr/IMG/pdf/scotplui_vf.pdf',
        verified_on: '2026-11-08',
      },
      {
        title: 'CETE de l’Ouest, contexte de la planification',
        source_type: 'institutional',
        consulted: true,
        url: 'https://www.pays-de-la-loire.developpement-durable.gouv.fr/IMG/pdf/1_contexte_planification_urba_seminaire_300112.pdf',
        verified_on: '2026-11-08',
      },
    ],
    editorial_status: 'to_verify',
  },
];

const DEMO_RAW: Omit<AtlasCard, 'is_drawable'>[] = [
  {
    id: 'D-004',
    display_number: 8,
    category_id: 'E',
    subcategory: 'démonstration',
    rarity_id: 4,
    name: 'Carte de démonstration : Super rare',
    short_description: 'Emplacement réservé à une future carte réelle.',
    long_description:
      'Cette carte de démonstration n’a aucun contenu réel : elle permet seulement de voir l’effet visuel d’une carte Super rare dans le jeu. Elle sera remplacée par une vraie carte du catalogue validé.',
    key_points: ['Illustre l’effet visuel de cette rareté.'],
    sources: [],
    demo: true,
  },
  {
    id: 'D-005',
    display_number: 9,
    category_id: 'E',
    subcategory: 'démonstration',
    rarity_id: 5,
    name: 'Carte de démonstration : Ultra rare',
    short_description: 'Emplacement réservé à une future carte réelle.',
    long_description:
      'Cette carte de démonstration n’a aucun contenu réel : elle permet seulement de voir l’effet visuel d’une carte Ultra rare dans le jeu. Elle sera remplacée par une vraie carte du catalogue validé.',
    key_points: ['Illustre l’effet visuel de cette rareté.'],
    sources: [],
    demo: true,
  },
  {
    id: 'D-006',
    display_number: 10,
    category_id: 'E',
    subcategory: 'démonstration',
    rarity_id: 6,
    name: 'Carte de démonstration : Légendaire',
    short_description: 'Emplacement réservé à une future carte réelle.',
    long_description:
      'Cette carte de démonstration n’a aucun contenu réel : elle permet seulement de voir l’effet visuel d’une carte Légendaire dans le jeu. Elle sera remplacée par une vraie carte du catalogue validé.',
    key_points: ['Illustre l’effet visuel de cette rareté.'],
    sources: [],
    demo: true,
  },
];

const MASTER_PAUL_RAW: Array<{
  id: string;
  display_number: number;
  rarity_id: RarityId;
  name: string;
  facts: string[];
}> = [
  {
    id: 'MP-001',
    display_number: 8,
    rarity_id: 4,
    name: 'Terence',
    facts: [
      'Grand sportif du trail Lillois 1ère position',
      'Déjà fait 1V1 avec un gorille sous K.O',
      'Père fondateur du « en mode » mouvement',
    ],
  },
  {
    id: 'MP-002',
    display_number: 9,
    rarity_id: 6,
    name: 'Matheo',
    facts: [
      'Distributeur 0 – Matheo 4',
      'Breton n’ayant jamais eu peur d’une bagarre',
      'Auteur à succès de la nouvelle : « … »',
    ],
  },
  {
    id: 'MP-003',
    display_number: 10,
    rarity_id: 2,
    name: 'Edern',
    facts: [
      'Peut manger 1 kilo de tenders',
      'Ressemble à un prof de théâtre',
      'A déjà quitté puis réintégré en moins de deux semaines',
      'Profession : squatteur à 27 ans',
    ],
  },
  {
    id: 'MP-004',
    display_number: 11,
    rarity_id: 1,
    name: 'Aglaé',
    facts: [
      'Meuf de la plage',
      'Pas dispo car aquagym ou lagune',
      'Ne tolère pas le moindre écart sur Toto Wattez',
    ],
  },
  {
    id: 'MP-005',
    display_number: 12,
    rarity_id: 1,
    name: 'Hippo',
    facts: [
      'Ressemble au fils de Gameiro',
      'Hippocogneur (avec son cuir)',
      'Faux cinéphile mais a quand même une culture',
    ],
  },
  {
    id: 'MP-006',
    display_number: 13,
    rarity_id: 3,
    name: 'Yoro',
    facts: [
      'Onomatopée iconique : « ouahhh »',
      'Père fondateur du « ouah » mouvement',
      'Sénégal en force',
    ],
  },
  {
    id: 'MP-007',
    display_number: 14,
    rarity_id: 1,
    name: 'Élisa',
    facts: [
      'Phrase fétiche : « on est tous copain »',
      'Travaille à Linkcity (de droite, CAC40)',
      'Elle est née blonde',
    ],
  },
  {
    id: 'MP-008',
    display_number: 15,
    rarity_id: 2,
    name: 'Charles',
    facts: [
      'A un ami flic mais il dit « acab »',
      'Entretient une relation privilégiée avec Julien de l’Abordage',
      'Présent dans toutes les malices',
    ],
  },
  {
    id: 'MP-009',
    display_number: 16,
    rarity_id: 6,
    name: 'Joanny',
    facts: [
      'Petit penchant sur les blagues axées forces de l’Axe',
      'Grand amateur de tunnel / barrage',
      'Ne pas déranger, peut dégainer son airsoft',
    ],
  },
  {
    id: 'MP-010',
    display_number: 17,
    rarity_id: 1,
    name: 'Sarah Abiz',
    facts: [
      'Heatmap comprise entre Grande-Synthe et la CUD',
      'Peut griffer',
      'Relation très intime avec la Kasteel Rouge',
    ],
  },
  {
    id: 'MP-011',
    display_number: 18,
    rarity_id: 1,
    name: 'Eva Luna',
    facts: [
      'Se fait appeler Eva (mais où est Luna ?)',
      'Concurrente officielle de Sarah à la CUD',
      'Pense mettre K.O. Junde',
      'Veut connaître la skincare de Wattez',
    ],
  },
  {
    id: 'MP-012',
    display_number: 19,
    rarity_id: 6,
    name: 'Tidiane',
    facts: [
      'Fan incontesté du Maestro (tacos tuesday)',
      'Autant de contacts sur LinkedIn que de matchs sur Tinder',
    ],
  },
  {
    id: 'MP-013',
    display_number: 20,
    rarity_id: 6,
    name: 'Jon',
    facts: [
      'A probablement gagné le site',
      'A déjà failli provoquer une bagarre, motif : « je te déteste tu veux choper ma cousine »',
      'Héros du Pays basque',
    ],
  },
  {
    id: 'MP-014',
    display_number: 21,
    rarity_id: 5,
    name: 'Marc',
    facts: [
      'Grand fêtard du Picon (même après minuit)',
      'Professionnel mais besoin de l’accord de sa mère pour rester le soir (#onestaulycéeouuu)',
      '12 route Nationale 42 WC',
    ],
  },
  {
    id: 'MP-015',
    display_number: 22,
    rarity_id: 6,
    name: 'Abir',
    facts: [
      'Expert géomatique (mais c’est un mythe)',
      'Achète ses puffs au Candyshop',
      'S’est fait voler son vélo',
    ],
  },
  {
    id: 'MP-016',
    display_number: 23,
    rarity_id: 1,
    name: 'Sera',
    facts: [
      'Grand photographe et fan de son appareil',
      'Toujours en claquettes même s’il fait froid',
      'A le regard de « The Rock »',
    ],
  },
  {
    id: 'MP-017',
    display_number: 24,
    rarity_id: 3,
    name: 'Oumaima',
    facts: [
      'Avait les cheveux longs',
      'La légende raconte qu’elle a des lunettes',
      'Dort beaucoup',
    ],
  },
  {
    id: 'MP-018',
    display_number: 25,
    rarity_id: 3,
    name: 'Shirine',
    facts: [
      'Est libanaise',
      'Je ne sais pas si elle verra ce jeu',
      'A de grandes compétences et parle bien anglais',
    ],
  },
];

const MASTER_PAUL_CARDS: AtlasCard[] = MASTER_PAUL_RAW.map((c) => ({
  id: c.id,
  display_number: c.display_number,
  category_id: 'A',
  subcategory: 'Master Paul',
  rarity_id: c.rarity_id,
  name: c.name,
  short_description: c.facts.join(' · '),
  long_description: '',
  key_points: [],
  facts: c.facts,
  sources: [],
  provisional: false,
  is_drawable: true,
}));

const FAIT_RAW: Array<{
  id: string;
  display_number: number;
  rarity_id: RarityId;
  name: string;
  subject: string;
  quote: string;
  facts?: string[];
  score_override?: { prime: number; cool: number };
}> = [
  {
    id: 'F-001',
    display_number: 26,
    rarity_id: 1,
    name: 'Fait sur Terence',
    subject: 'Terence',
    quote: 'Le moment où Terence a tutoyé : « En mode, ton stage, tu l’as chopé comment ? »',
  },
  {
    id: 'F-002',
    display_number: 27,
    rarity_id: 1,
    name: 'Fait sur Mathéo',
    subject: 'Mathéo',
    quote: 'Sa tête a pris tarif dans les escaliers d’un bar.',
  },
  {
    id: 'F-003',
    display_number: 28,
    rarity_id: 6,
    name: 'Fait sur Marc',
    subject: 'Marc',
    quote: '« Ça ne te va pas, le violet. »',
  },
  {
    id: 'F-004',
    display_number: 29,
    rarity_id: 1,
    name: 'Fait sur Joanny',
    subject: 'Joanny',
    quote: 'Typiquement.',
  },
  {
    id: 'F-005',
    display_number: 30,
    rarity_id: 2,
    name: 'Fait sur Abir',
    subject: 'Abir',
    quote: 'Fume de la puff.',
  },
  {
    id: 'F-006',
    display_number: 31,
    rarity_id: 5,
    name: 'Fait de Marion',
    subject: 'Marion',
    quote: 'A une Porsche, mais ne sait pas la conduire.',
  },
  {
    id: 'F-007',
    display_number: 32,
    rarity_id: 5,
    name: 'Fait d’Hippo',
    subject: 'Hippo',
    quote: 'A dit des dingueries hyper homo-refoulées sur Charles.',
  },
  {
    id: 'F-008',
    display_number: 33,
    rarity_id: 6,
    name: 'Fait de Charles',
    subject: 'Charles',
    quote: 'Flop du siècle avec « Dansedora ».',
  },
  {
    id: 'F-009',
    display_number: 34,
    rarity_id: 6,
    name: 'Fait sur Joanny',
    subject: 'Joanny',
    quote: 'Adore les chars.',
  },
  {
    id: 'F-010',
    display_number: 35,
    rarity_id: 1,
    name: 'Fait sur Marc',
    subject: 'Marc',
    quote: '« Je ne fume plus », puis il achète un paquet.',
  },
  {
    id: 'F-011',
    display_number: 36,
    rarity_id: 1,
    name: 'Fait sur Charles',
    subject: 'Charles',
    quote: 'A le même nom que le roi d’Angleterre.',
  },
  {
    id: 'F-012',
    display_number: 37,
    rarity_id: 3,
    name: 'Fait sur Terence',
    subject: 'Terence',
    quote: 'A failli arriver en retard à la soutenance.',
  },
  {
    id: 'F-013',
    display_number: 38,
    rarity_id: 3,
    name: 'Fait sur Joanny',
    subject: 'Joanny',
    quote: 'Aime les rousses.',
  },
  {
    id: 'F-014',
    display_number: 39,
    rarity_id: 6,
    name: 'Fait sur Jon',
    subject: 'Jon',
    quote: '« Un petit Ricard. »',
  },
  {
    id: 'F-015',
    display_number: 40,
    rarity_id: 1,
    name: 'Fait sur Tidiane',
    subject: 'Tidiane',
    quote: '« EHeh » : cette onomatopée ne l’a jamais lâché.',
  },
  {
    id: 'F-016',
    display_number: 41,
    rarity_id: 1,
    name: 'Fait sur Yoro',
    subject: 'Yoro',
    quote: 'Connaît sa géographie.',
  },
  {
    id: 'F-017',
    display_number: 42,
    rarity_id: 1,
    name: 'Fait sur Sarah',
    subject: 'Sarah',
    quote: 'Le Seigneur des anneaux est sa saga préférée.',
  },
  {
    id: 'F-018',
    display_number: 43,
    rarity_id: 1,
    name: 'Fait sur Jon',
    subject: 'Jon',
    quote: 'Bon ragoût avant Rosendal.',
  },
  {
    id: 'F-019',
    display_number: 44,
    rarity_id: 1,
    name: 'Fait sur Mathéo',
    subject: 'Mathéo',
    quote: 'Met le feu à la Méduse.',
  },
  {
    id: 'F-020',
    display_number: 45,
    rarity_id: 1,
    name: 'Fait sur Marion',
    subject: 'Marion',
    quote: '« Un expresso Martinique, s’il vous plaît. »',
  },
  {
    id: 'F-021',
    display_number: 46,
    rarity_id: 1,
    name: 'Fait sur Marc',
    subject: 'Marc',
    quote: 'Transformers 2 est son meilleur film.',
  },
  {
    id: 'F-022',
    display_number: 47,
    rarity_id: 1,
    name: 'Fait sur Hippolyte',
    subject: 'Hippolyte',
    quote: 'Préfère Zendaya à sa mère.',
  },
  {
    id: 'F-023',
    display_number: 48,
    rarity_id: 6,
    name: 'Fait sur Oumaima',
    subject: 'Oumaima',
    quote: 'A été à l’Européen un jour.',
  },
  {
    id: 'F-024',
    display_number: 49,
    rarity_id: 1,
    name: 'Fait sur Edern',
    subject: 'Edern',
    quote: 'Adore fumer des cigarettes.',
  },
  {
    id: 'F-025',
    display_number: 50,
    rarity_id: 3,
    name: 'Fait sur Edern',
    subject: 'Edern',
    quote: 'A vu Alterego.',
  },
  {
    id: 'F-026',
    display_number: 51,
    rarity_id: 1,
    name: 'Fait sur Marc',
    subject: 'Marc',
    quote: 'Est le meilleur pote de Mygaloblackhurricane.',
  },
  {
    id: 'F-027',
    display_number: 52,
    rarity_id: 3,
    name: 'Fait sur Abir',
    subject: 'Abir',
    quote: 'A beaucoup aimé Le Crotoy.',
  },
  {
    id: 'F-028',
    display_number: 53,
    rarity_id: 1,
    name: 'Fait sur Élisa',
    subject: 'Élisa',
    quote: 'A des Salomon comme chaussures.',
  },
  {
    id: 'F-029',
    display_number: 54,
    rarity_id: 1,
    name: 'Fait sur Aglaé',
    subject: 'Aglaé',
    quote: 'Veut embaucher Hippolyte dans son bar.',
  },
  {
    id: 'F-030',
    display_number: 55,
    rarity_id: 5,
    name: 'Fait sur Hippolyte',
    subject: 'Hippolyte',
    quote: 'A mis un escargot dans la salade d’un client.',
  },
  {
    id: 'F-031',
    display_number: 56,
    rarity_id: 3,
    name: 'Fait sur Marion',
    subject: 'Marion',
    quote:
      'Vote pour un certain parti, mais il ne faut pas le dire. · Elle fait du cheval, mais elle court mdr. · Adore fumer en cours.',
    facts: [
      'Vote pour un certain parti, mais il ne faut pas le dire.',
      'Elle fait du cheval, mais elle court mdr.',
      'Adore fumer en cours.',
    ],
  },
  {
    id: 'F-032',
    display_number: 57,
    rarity_id: 3,
    name: 'Fait sur Mathéo',
    subject: 'Mathéo',
    quote: 'A mangé deux Crousty en une soirée.',
  },
  {
    id: 'F-033',
    display_number: 58,
    rarity_id: 1,
    name: 'Fait sur Marc',
    subject: 'Marc',
    quote: 'Joue à Clash Royale.',
  },
  {
    id: 'F-034',
    display_number: 59,
    rarity_id: 1,
    name: 'Fait sur Hippolyte',
    subject: 'Hippolyte',
    quote: 'Croise les jambes en cours.',
  },
  {
    id: 'F-035',
    display_number: 60,
    rarity_id: 1,
    name: 'Fait sur Charles',
    subject: 'Charles',
    quote: 'I’M GAYYYYY !',
  },
  {
    id: 'F-036',
    display_number: 61,
    rarity_id: 3,
    name: 'Fait sur Aglaé',
    subject: 'Aglaé',
    quote: 'Écoute des chansons de daronne.',
  },
  {
    id: 'F-037',
    display_number: 62,
    rarity_id: 1,
    name: 'Fait sur Élisa',
    subject: 'Élisa',
    quote: 'A déjà invité Mygaloblackhurricane à sa crémaillère.',
  },
  {
    id: 'F-038',
    display_number: 63,
    rarity_id: 5,
    name: 'Fait sur Tidiane',
    subject: 'Tidiane',
    quote: 'A dit une dinguerie à It Pizza un jour.',
  },
  {
    id: 'F-039',
    display_number: 64,
    rarity_id: 3,
    name: 'Fait sur Marion',
    subject: 'Marion',
    quote: 'Adore les chevaux et les bad boys. · A un faible pour les cowboys.',
    facts: [
      'Adore les chevaux et les bad boys.',
      'A un faible pour les cowboys.',
    ],
  },
  {
    id: 'F-040',
    display_number: 65,
    rarity_id: 6,
    name: 'Fait sur Terence',
    subject: 'Terence',
    quote: 'Arrive toujours avant tous les Lillois.',
  },
  {
    id: 'F-041',
    display_number: 66,
    rarity_id: 1,
    name: 'Fait sur Edern',
    subject: 'Edern',
    quote: 'S’habille sans marque.',
  },
  {
    id: 'F-042',
    display_number: 67,
    rarity_id: 1,
    name: 'Fait sur Eva Luna',
    subject: 'Eva Luna',
    quote: 'Veut un stage à la CUD.',
  },
  {
    id: 'F-043',
    display_number: 68,
    rarity_id: 3,
    name: 'Fait sur Oumaima',
    subject: 'Oumaima',
    quote: 'Dessine en cours.',
  },
  {
    id: 'F-044',
    display_number: 69,
    rarity_id: 3,
    name: 'Fait sur Abir',
    subject: 'Abir',
    quote: 'Est allée à Nice.',
  },
  {
    id: 'F-045',
    display_number: 70,
    rarity_id: 5,
    name: 'Fait sur Hippolyte',
    subject: 'Hippolyte',
    quote: 'S’est fait engueuler par le prof parce qu’il travaillait.',
  },
  {
    id: 'F-046',
    display_number: 71,
    rarity_id: 7,
    name: 'Fait sur Oumaima',
    subject: 'Oumaima',
    quote: 'A été la meuf de Mygaloblackhurricane.',
    score_override: { prime: 0, cool: 0 },
  },
  {
    id: 'F-047',
    display_number: 72,
    rarity_id: 7,
    name: 'Fait sur Marc',
    subject: 'Marc',
    quote: 'Peut cracher et réaspirer son crachat.',
  },
  {
    id: 'F-048',
    display_number: 73,
    rarity_id: 7,
    name: 'Fait sur Joanny',
    subject: 'Joanny',
    quote: 'A un penchant pour une meuf fan de Desigual.',
  },
];

const FAIT_CARDS: AtlasCard[] = FAIT_RAW.map((c) => ({
  id: c.id,
  display_number: c.display_number,
  category_id: 'F',
  subcategory: c.subject,
  rarity_id: c.rarity_id,
  name: c.name,
  short_description: c.quote,
  long_description: '',
  key_points: [],
  facts: c.facts,
  card_type: 'fait',
  score_override: c.score_override,
  sources: [],
  provisional: false,
  is_drawable: true,
}));

export const CATALOG: AtlasCard[] = [
  ...LOT1_RAW.map((c) => ({ ...c, provisional: true, is_drawable: true })),
  ...MASTER_PAUL_CARDS,
  ...FAIT_CARDS,
  ...DEMO_RAW.map((c) => ({ ...c, is_drawable: false })),
];

export const BY_ID: Record<string, AtlasCard> = Object.fromEntries(
  CATALOG.map((c) => [c.id, c]),
);

export const CONFIG = {
  CARDS_PER_BOOSTER: 5,
  BOOSTERS_PER_SLOT: 1,
  INITIAL_BOOSTERS: 3,
  STOCK_CAP_BOOSTERS: 10,
  STOCK_CAP_CARDS: 50,
  SLOT_MS: 30 * 60000, // 1 paquet toutes les 30 minutes
} as const;

/**
 * Probabilités réelles par niveau de rareté (somme = 1 000 000) :
 * - Cartes 1 à 4 (standard) : C 54,5%, PC 24%, R 12%, SR 5%, UR 3%, L 1%, PRIME 0,5%
 * - Carte 5 (garantie PC+)  : C 0%,    PC 50%, R 26%, SR 11%, UR 7%, L 4%, PRIME 2%
 * => Chance d'obtenir au moins une Ultra Légendaire (PRIME) par paquet : ~3,95% (~1/25 paquets)
 */
export const DRAW = {
  standard: [545000, 240000, 120000, 50000, 30000, 10000, 5000] as const,
  guaranteed: [0, 500000, 260000, 110000, 70000, 40000, 20000] as const,
};

export const CATS: Record<CategoryId, { label: string }> = {
  A: { label: 'Personnalité' },
  B: { label: 'Métier' },
  C: { label: 'Organisme' },
  D: { label: 'Territoire' },
  E: { label: 'Concept' },
  F: { label: 'Fait' },
};

export const RAR: Record<RarityId, { label: string; ab: string }> = {
  1: { label: 'Commune', ab: 'C' },
  2: { label: 'Peu commune', ab: 'PC' },
  3: { label: 'Rare', ab: 'R' },
  4: { label: 'Super rare', ab: 'SR' },
  5: { label: 'Ultra rare', ab: 'UR' },
  6: { label: 'Légendaire', ab: 'L' },
  7: { label: 'Ultra Légendaire', ab: 'PRIME' },
};

export const THEMES: ProfileTheme[] = [
  { id: 'emeraude', label: 'Émeraude', c: '#34d399' },
  { id: 'ocean', label: 'Océan', c: '#38bdf8' },
  { id: 'violet', label: 'Violet', c: '#a78bfa' },
  { id: 'rose', label: 'Rose', c: '#f472b6' },
  { id: 'ambre', label: 'Ambre', c: '#fbbf24' },
  { id: 'glacier', label: 'Glacier', c: '#e5e7eb' },
  { id: 'orange', label: 'Orange', c: '#fb923c' },
  { id: 'turquoise', label: 'Turquoise', c: '#2dd4bf' },
  { id: 'indigo', label: 'Indigo', c: '#818cf8' },
  { id: 'fuchsia', label: 'Fuchsia', c: '#e879f9' },
];

export const VIT_MAX = 5;
