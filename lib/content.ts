export const langs = ["fr", "en"] as const;
export type Lang = (typeof langs)[number];
export type T = Record<Lang, string>;

export const site = "https://elgaouej.xyz";
export const email = "a.elgaouej03@gmail.com";
export const github = "https://github.com/emohamedd";
export const linkedin = "https://www.linkedin.com/in/mohamed-amine-el-gaouej-3a908623b";
export const cv: T = { fr: "/cv-amine-el-gaouej-fr.pdf", en: "/cv-amine-el-gaouej-en.pdf" };
export const portrait = "/soie/amine-el-gaouej.webp";

/** The same person, described once for search engines and referenced from every page. */
export const personId = `${site}/#amine-el-gaouej`;
export const jsonLd = (x: object) => ({ __html: JSON.stringify(x).replace(/</g, "\\u003c") });

export const section: T = { fr: "projets", en: "projects" };

export type Project = {
  slug: string;
  name: string;
  ground: string;
  ink: string;
  dark: boolean;
  line: T;
  text: T;
  role: T;
  when: T;
  stack: string;
  links: { label: T; href: string }[];
  shots: { src: string; w: number; h: number; alt: T }[];
  study: { title: T; body: T[] }[];
};

export const projects: Project[] = [
  {
    slug: "palier",
    name: "Palier",
    ground: "#dcab45",
    ink: "#1f1503",
    dark: false,
    line: {
      fr: "La machine s’arrête. Palier ouvre la notice à la bonne page.",
      en: "The machine stops. Palier opens the manual at the right page.",
    },
    text: {
      fr: "Un technicien tape un code d’erreur, décrit la panne ou photographie le pupitre. L’application surligne la phrase du constructeur et guide la réparation, étape par étape. Si la notice ne répond pas, elle le dit.",
      en: "A technician types an error code, describes the fault or photographs the display. The app highlights the manufacturer’s sentence and guides the repair, step by step. If the manual has no answer, it says so.",
    },
    role: { fr: "Projet personnel", en: "Personal project" },
    when: { fr: "Décembre 2026", en: "December 2026" },
    stack: "Python, FastAPI, PostgreSQL, pgvector, Next.js, TypeScript, Three.js, Docker",
    links: [{ label: { fr: "Code sur GitHub", en: "Code on GitHub" }, href: "https://github.com/emohamedd/palier" }],
    shots: [
      { src: "/ecrans/palier-1.webp", w: 1600, h: 900, alt: { fr: "Réponse de Palier à côté de la page de la notice, avec l’étape surlignée", en: "Palier’s answer next to the manual page, with the step highlighted" } },
      { src: "/ecrans/palier-2.webp", w: 1600, h: 900, alt: { fr: "Réparation guidée : les étapes de mise en sécurité à cocher d’abord", en: "Guided repair: the lockout steps to tick first" } },
    ],
    study: [
      {
        title: { fr: "Le problème", en: "The problem" },
        body: [{
          fr: "Dans un atelier, la réponse à une panne existe presque toujours. Elle se trouve quelque part dans une notice PDF que personne n’a le temps de parcourir devant une machine arrêtée. Un assistant qui invente une valeur de serrage serait pire que pas d’assistant du tout.",
          en: "On a shop floor, the answer to a fault almost always exists. It sits somewhere in a PDF manual that nobody has time to read in front of a stopped machine. An assistant that makes up a torque value would be worse than no assistant at all.",
        }],
      },
      {
        title: { fr: "Le parti pris", en: "The rule I set" },
        body: [
          {
            fr: "L’IA cherche la réponse, elle ne l’écrit pas. Chaque étape, chaque couple de serrage et chaque avertissement est recopié mot pour mot depuis la notice, avec son numéro de page. Sans passage qui répond, Palier refuse et transmet la question au responsable.",
            en: "The AI finds the answer, it does not write it. Every step, torque value and warning is copied word for word from the manual, with its page number. With no passage that answers, Palier refuses and sends the question to the manager.",
          },
          {
            fr: "La réparation reste verrouillée, côté serveur aussi, tant que les étapes de mise en sécurité ne sont pas cochées.",
            en: "The repair stays locked, on the server too, until the lockout steps are ticked.",
          },
        ],
      },
      {
        title: { fr: "Comment ça marche", en: "How it works" },
        body: [{
          fr: "La recherche se fait en deux temps. PostgreSQL et pgvector présélectionnent des passages par mots et par sens, puis un second modèle relit chaque passage avec la question et lui donne une note. Tout tourne sur le serveur, sans service d’IA externe. Les codes d’erreur sont lus sur photo avec Tesseract.",
          en: "Search runs in two stages. PostgreSQL and pgvector shortlist passages by words and by meaning, then a second model reads each passage together with the question and scores it. Everything runs on the server, with no outside AI service. Error codes are read from photos with Tesseract.",
        }],
      },
      {
        title: { fr: "Le résultat, erreurs comprises", en: "The result, mistakes included" },
        body: [
          {
            fr: "45 bonnes réponses sur 50 questions que je n’ai jamais utilisées pour régler la recherche : 12 sur 12 pour les codes, 8 sur 8 pour les valeurs, 11 refus justes sur 12, et 14 sur 18 pour les symptômes décrits avec des mots de tous les jours. Le code est couvert par 55 tests automatisés.",
            en: "45 right answers out of 50 questions I never used to tune the search: 12 out of 12 for codes, 8 out of 8 for values, 11 correct refusals out of 12, and 14 out of 18 for symptoms described in everyday words. The code is covered by 55 automated tests.",
          },
          {
            fr: "Les limites : ces questions portent sur trois notices courtes et fictives. De vraies notices sont plus longues et moins propres, il faudrait refaire la mesure. J’ai développé ce projet avec l’aide de Claude Code.",
            en: "The limits: these questions cover three short, fictional manuals. Real ones are longer and messier, so the test would need to be run again. I built this project with the help of Claude Code.",
          },
        ],
      },
    ],
  },
  {
    slug: "dar-yemma",
    name: "Dar Yemma",
    ground: "#d98257",
    ink: "#260d03",
    dark: false,
    line: {
      fr: "Visiter une maison de Marrakech avant d’y entrer.",
      en: "Walk through a Marrakech house before you enter it.",
    },
    text: {
      fr: "Le site d’un duplex de 216 m² à louer, construit autour d’une maquette 3D que l’on tourne, que l’on ouvre étage par étage et où l’on choisit une pièce pour voir ses photos.",
      en: "The website of a 216 m² duplex to rent, built around a 3D model you can turn, open floor by floor, and click to see photos of each room.",
    },
    role: { fr: "Conception et développement", en: "Design and development" },
    when: { fr: "Novembre 2026", en: "November 2026" },
    stack: "Next.js, React, TypeScript, Three.js, MapLibre GL, Tailwind CSS",
    links: [{ label: { fr: "Voir le site en ligne", en: "Open the live site" }, href: "https://dar-yemma-eight.vercel.app" }],
    shots: [
      { src: "/ecrans/dar-1.webp", w: 1600, h: 1000, alt: { fr: "La maquette 3D de la maison, étages séparés, avec la liste des pièces", en: "The 3D model of the house, floors apart, with the list of rooms" } },
      { src: "/ecrans/dar-2.webp", w: 1600, h: 1000, alt: { fr: "Page d’accueil de Dar Yemma, avec la terrasse", en: "Dar Yemma home page, showing the terrace" } },
    ],
    study: [
      {
        title: { fr: "Le problème", en: "The problem" },
        body: [{
          fr: "Une annonce montre des photos, rarement la maison. Le visiteur ne sait pas quelle pièce donne sur la terrasse, ni où mène l’escalier. Je voulais répondre à ces questions avant la première visite.",
          en: "A listing shows photos, rarely the house. Visitors can’t tell which room opens onto the terrace or where the stairs lead. I wanted to answer that before the first visit.",
        }],
      },
      {
        title: { fr: "Ce que j’ai fait", en: "What I did" },
        body: [
          {
            fr: "J’ai reconstruit le duplex en 3D à partir du plan. On fait tourner la maquette, on sépare les étages, on choisit une pièce et ses photos s’ouvrent. Ceux qui préfèrent lire un plan passent en 2D d’un clic.",
            en: "I rebuilt the duplex in 3D from its floor plan. You turn the model, pull the floors apart, pick a room and its photos open. Anyone who would rather read a plan can switch to 2D in one click.",
          },
          {
            fr: "Autour de la maquette : une porte qui s’ouvre au défilement, et une carte interactive pour découvrir le quartier de M’Hamid.",
            en: "Around the model: a door that opens as you scroll, and an interactive map of the M’Hamid neighbourhood.",
          },
        ],
      },
      {
        title: { fr: "Ce que ça montre", en: "What it shows" },
        body: [{
          fr: "La 3D n’est utile que si elle répond à une question. Ici elle remplace un paragraphe de description, et le site reste lisible sans elle. La maquette est indicative : elle suit le plan, pas un relevé au centimètre.",
          en: "3D only earns its place when it answers a question. Here it replaces a paragraph of description, and the site still reads well without it. The model is indicative: it follows the plan, not a measured survey.",
        }],
      },
    ],
  },
  {
    slug: "casapus",
    name: "CASAPUS",
    ground: "#1a5564",
    ink: "#f3ecdc",
    dark: true,
    line: {
      fr: "Les services d’un campus dans une seule application.",
      en: "A campus’s services in a single app.",
    },
    text: {
      fr: "Réserver une salle, prévoir la restauration, préparer l’accueil, vérifier le matériel. Pendant mon stage de fin d’études à l’UM6P, j’ai réuni ces étapes dans un outil où chaque métier a son propre espace.",
      en: "Book a room, plan the catering, prepare reception, check the equipment. During my graduation internship at UM6P, I brought these steps into one tool where every team has its own space.",
    },
    role: { fr: "Développeur full-stack, en stage", en: "Full-stack developer, internship" },
    when: { fr: "Novembre 2024 à mai 2025", en: "November 2024 to May 2025" },
    stack: "React, Node.js, Express, MongoDB, JWT, Docker",
    links: [],
    shots: [
      { src: "/ecrans/casapus-1.webp", w: 1600, h: 1000, alt: { fr: "Demandes de salle en attente de validation", en: "Room requests waiting for approval" } },
      { src: "/ecrans/casapus-2.webp", w: 1600, h: 1000, alt: { fr: "Contrôle du matériel informatique, salle par salle", en: "IT equipment check, room by room" } },
    ],
    study: [
      {
        title: { fr: "Le problème", en: "The problem" },
        body: [{
          fr: "Une réservation de salle à l’UM6P Casablanca concerne plusieurs équipes : l’administration valide, la réception accueille, la restauration prépare, la sécurité laisse entrer, l’informatique vérifie le matériel. Il fallait que tous voient la même demande.",
          en: "One room booking at UM6P Casablanca involves several teams: administration approves, reception welcomes, catering prepares, security lets people in, IT checks the equipment. They all needed to see the same request.",
        }],
      },
      {
        title: { fr: "Ce que j’ai fait", en: "What I did" },
        body: [
          {
            fr: "J’ai développé l’application de bout en bout, de l’analyse des besoins jusqu’à la recette, la documentation et le support.",
            en: "I developed the app end to end, from needs analysis to acceptance testing, documentation and support.",
          },
          {
            fr: "L’API REST est écrite avec Node.js et Express, les données sont dans MongoDB et l’interface est en React. L’accès dépend du rôle : un agent de réception ne voit pas ce que voit un administrateur. Les administrateurs valident les demandes, consultent l’historique et les statistiques, et exportent vers Excel. Des e-mails suivent chaque demande.",
            en: "The REST API is written with Node.js and Express, data lives in MongoDB and the interface is in React. Access depends on the role: a receptionist does not see what an administrator sees. Administrators approve requests, browse history and statistics, and export to Excel. Emails follow every request.",
          },
        ],
      },
      {
        title: { fr: "Ce que ça montre", en: "What it shows" },
        body: [{
          fr: "Un outil de travail réel, avec des rôles, des validations et des équipes qui ne font pas le même métier. Le code n’est pas public et les captures montrent des données de démonstration.",
          en: "A real working tool, with roles, approvals and teams who do very different jobs. The code is not public, and the screenshots show demo data.",
        }],
      },
    ],
  },
  {
    slug: "linder",
    name: "Linder",
    ground: "#e6a697",
    ink: "#3a0713",
    dark: false,
    line: {
      fr: "On se plaît, on matche, on discute.",
      en: "Like, match, talk.",
    },
    text: {
      fr: "Une application de rencontre complète, avec un classement des profils selon la ville, les centres d’intérêt et la popularité. J’ai développé l’interface Next.js et sa connexion à l’API Flask.",
      en: "A complete dating app that ranks profiles by city, shared interests and popularity. I built the Next.js interface and connected it to the Flask API.",
    },
    role: { fr: "Interface et intégration, en binôme", en: "Interface and integration, team of two" },
    when: { fr: "Janvier à juin 2026", en: "January to June 2026" },
    stack: "Next.js, React, TypeScript, Python, Flask, PostgreSQL, Docker",
    links: [],
    shots: [
      { src: "/ecrans/linder-1.webp", w: 1600, h: 1000, alt: { fr: "Messagerie de Linder entre deux profils fictifs", en: "Linder chat between two fictional profiles" } },
      { src: "/ecrans/linder-2.webp", w: 1600, h: 1000, alt: { fr: "Liste des matchs, profils fictifs et illustrés", en: "List of matches, fictional illustrated profiles" } },
    ],
    study: [
      {
        title: { fr: "Le projet", en: "The project" },
        body: [{
          fr: "Un projet du cursus 42, mené à deux : reproduire une application de rencontre de bout en bout, de l’inscription vérifiée par e-mail à la messagerie, avec une base de données relationnelle.",
          en: "A 42 project for two: rebuild a dating app end to end, from email-verified sign-up to messaging, on a relational database.",
        }],
      },
      {
        title: { fr: "Mon rôle", en: "My part" },
        body: [{
          fr: "J’ai pris l’interface Next.js, sa connexion à l’API Flask, la réinitialisation du mot de passe et le lancement de toute l’application avec Docker. Une commande démarre l’interface, l’API et PostgreSQL.",
          en: "I took the Next.js interface, its connection to the Flask API, the password reset and the Docker setup for the whole app. One command starts the interface, the API and PostgreSQL.",
        }],
      },
      {
        title: { fr: "Ce que ça montre", en: "What it shows" },
        body: [{
          fr: "Travailler à deux sur deux langages oblige à s’accorder d’abord sur l’API. Les profils visibles sur les captures sont fictifs et illustrés.",
          en: "Working in pairs across two languages means agreeing on the API first. The profiles in the screenshots are fictional and illustrated.",
        }],
      },
    ],
  },
  {
    slug: "camagru",
    name: "Camagru",
    ground: "#1b4180",
    ink: "#eef3ff",
    dark: true,
    line: {
      fr: "Un photomaton en ligne, sans aucun framework.",
      en: "An online photo booth, with no framework at all.",
    },
    text: {
      fr: "Un selfie, un filtre ASCII, un canard en plastique. L’aperçu est en direct dans le navigateur, puis le serveur recompose l’image finale. Tout est écrit à la main en PHP et en JavaScript.",
      en: "A selfie, an ASCII filter, a rubber duck. The preview runs live in the browser, then the server builds the final picture. All of it is hand-written PHP and JavaScript.",
    },
    role: { fr: "Projet 42, seul", en: "42 project, solo" },
    when: { fr: "Septembre à décembre 2026", en: "September to December 2026" },
    stack: "PHP, JavaScript, MariaDB, Docker",
    links: [],
    shots: [
      { src: "/ecrans/camagru-1.webp", w: 1600, h: 1000, alt: { fr: "Le studio de Camagru avec ses filtres", en: "The Camagru studio and its filters" } },
      { src: "/ecrans/camagru-2.webp", w: 1600, h: 1000, alt: { fr: "La galerie publique de Camagru", en: "The public Camagru gallery" } },
    ],
    study: [
      {
        title: { fr: "La contrainte", en: "The constraint" },
        body: [{
          fr: "Aucun framework, ni côté serveur ni côté navigateur. Il faut donc écrire soi-même ce qu’on reçoit d’habitude tout fait : le routage, les sessions, la protection des formulaires, l’envoi d’e-mails.",
          en: "No framework, on the server or in the browser. So you write what usually comes ready-made: routing, sessions, form protection, email.",
        }],
      },
      {
        title: { fr: "Ce que j’ai fait", en: "What I did" },
        body: [{
          fr: "Une architecture MVC en PHP, des requêtes préparées avec PDO, une protection CSRF et un contrôle des fichiers envoyés. Côté studio : webcam ou import, 14 filtres, 13 effets de visage et 17 stickers. L’aperçu se calcule dans le navigateur, mais c’est le serveur qui recompose l’image enregistrée.",
          en: "An MVC architecture in PHP, prepared statements with PDO, CSRF protection and checks on uploaded files. In the studio: webcam or upload, 14 filters, 13 face effects and 17 stickers. The preview is computed in the browser, but the server builds the saved picture.",
        }],
      },
      {
        title: { fr: "Ce que ça montre", en: "What it shows" },
        body: [{
          fr: "Je sais ce que React et Next.js font à ma place, parce que je l’ai déjà écrit sans eux.",
          en: "I know what React and Next.js do for me, because I have written it without them.",
        }],
      },
    ],
  },
];

export const base42 = {
  ground: "#214a3f",
  ink: "#e9f3e7",
  items: [
    { name: "webserv", stack: "C++", href: "https://github.com/emohamedd/webserver", text: { fr: "Un serveur HTTP écrit de zéro : requêtes, réponses, CGI, envoi par morceaux. En équipe de trois.", en: "An HTTP server written from scratch: requests, responses, CGI, chunked transfer. Team of three." } },
    { name: "ft_transcendence", stack: "Django, WebSocket, PostgreSQL, Docker", href: "https://github.com/emohamedd/WePong", text: { fr: "Un Pong multijoueur en temps réel, avec chat, tournois et connexion OAuth. En équipe de quatre.", en: "A real-time multiplayer Pong with chat, tournaments and OAuth login. Team of four." } },
    { name: "MiniShell", stack: "C", href: "https://github.com/emohamedd/MiniShell", text: { fr: "Un shell Unix : pipes, redirections, variables d’environnement et signaux. En binôme.", en: "A Unix shell: pipes, redirections, environment variables and signals. Team of two." } },
    { name: "cub3D", stack: "C", href: "https://github.com/emohamedd/cub3D", text: { fr: "Un moteur 3D par lancer de rayons, à la manière des premiers jeux de tir. C’est le couloir tissé à côté.", en: "A raycasting 3D engine in the style of early shooters. It is the corridor woven beside this text." } },
    { name: "Inception", stack: "Docker, Nginx, MariaDB", href: "https://github.com/emohamedd/Inception-docker", text: { fr: "Une infrastructure web complète en conteneurs, avec réseau isolé et TLS.", en: "A complete web infrastructure in containers, with an isolated network and TLS." } },
  ] as { name: string; stack: string; href: string; text: T }[],
};

/* Which project uses what. Every filled square can be checked in the project. */
export const draftCols = [
  { name: "Palier", c: "#dcab45" }, { name: "Dar Yemma", c: "#d0693a" }, { name: "CASAPUS", c: "#1a5564" }, { name: "Linder", c: "#d4786a" }, { name: "Camagru", c: "#1b4180" },
  { name: "ft_transcendence", c: "#7a2f86" }, { name: "webserv", c: "#214a3f" }, { name: "MiniShell", c: "#3f7a5e" }, { name: "cub3D", c: "#5f8f78" }, { name: "Inception", c: "#86654a" },
];
export const draftRows: { name: T; on: number[] }[] = [
  { name: { fr: "React, Next.js", en: "React, Next.js" }, on: [0, 1, 2, 3] },
  { name: { fr: "TypeScript", en: "TypeScript" }, on: [0, 1, 3] },
  { name: { fr: "JavaScript sans framework", en: "Framework-free JavaScript" }, on: [4, 5] },
  { name: { fr: "Node.js, Express", en: "Node.js, Express" }, on: [2] },
  { name: { fr: "Python (FastAPI, Flask, Django)", en: "Python (FastAPI, Flask, Django)" }, on: [0, 3, 5] },
  { name: { fr: "PHP", en: "PHP" }, on: [4] },
  { name: { fr: "C, C++", en: "C, C++" }, on: [6, 7, 8] },
  { name: { fr: "SQL (PostgreSQL, MariaDB)", en: "SQL (PostgreSQL, MariaDB)" }, on: [0, 3, 4, 5, 9] },
  { name: { fr: "MongoDB", en: "MongoDB" }, on: [2] },
  { name: { fr: "Docker", en: "Docker" }, on: [0, 2, 3, 4, 5, 9] },
  { name: { fr: "Temps réel, WebSocket", en: "Real time, WebSocket" }, on: [5] },
  { name: { fr: "3D dans le navigateur ou en C", en: "3D, in the browser or in C" }, on: [0, 1, 8] },
  { name: { fr: "Recherche par IA, mesurée", en: "AI search, measured" }, on: [0] },
];

export const roles: { name: T; text: T }[] = [
  {
    name: { fr: "Développeur full-stack", en: "Full-stack developer" },
    text: {
      fr: "Prendre un outil métier de l’analyse du besoin jusqu’à la mise en service, comme CASAPUS : interface, API, base de données, droits d’accès.",
      en: "Take a business tool from needs analysis to release, as with CASAPUS: interface, API, database, access rights.",
    },
  },
  {
    name: { fr: "Développeur C/C++", en: "C/C++ developer" },
    text: {
      fr: "Écrire du code proche du système et l’expliquer : processus, sockets, mémoire, threads. C’est la base de mes quatre ans à 1337.",
      en: "Write code close to the system and explain it: processes, sockets, memory, threads. That is what my four years at 1337 were built on.",
    },
  },
  {
    name: { fr: "IA dans un vrai produit", en: "AI inside a real product" },
    text: {
      fr: "Ajouter une recherche par IA qui cite ses sources, sait refuser et dont on mesure les erreurs, comme dans Palier.",
      en: "Add AI search that quotes its sources, knows when to refuse, and has its mistakes measured, as in Palier.",
    },
  },
];

export const path: { when: T; name: T; place: T; text: T }[] = [
  {
    when: { fr: "Depuis janvier 2026", en: "Since January 2026" },
    name: { fr: "Spécialisation en informatique", en: "Advanced software specialisation" },
    place: { fr: "42 Lyon Auvergne-Rhône-Alpes", en: "42 Lyon Auvergne-Rhône-Alpes" },
    text: { fr: "Formation par projets, sans horaires de cours imposés. Titres RNCP de niveau 6 et 7 visés.", en: "Project-based, with no fixed class hours. Working towards the French RNCP level 6 and 7 titles (bachelor’s and master’s level)." },
  },
  {
    when: { fr: "Novembre 2024 à mai 2025", en: "November 2024 to May 2025" },
    name: { fr: "Développeur full-stack, stage de fin d’études", en: "Full-stack developer, graduation internship" },
    place: { fr: "UM6P, Casablanca", en: "UM6P, Casablanca" },
    text: { fr: "CASAPUS, l’application qui réunit les services du campus. De l’analyse des besoins au support.", en: "CASAPUS, the app that brings campus services together. From needs analysis to support." },
  },
  {
    when: { fr: "Depuis mars 2023", en: "Since March 2023" },
    name: { fr: "Développeur web freelance", en: "Freelance web developer" },
    place: { fr: "Upwork et clients directs", en: "Upwork and direct clients" },
    text: { fr: "Des sites et des applications pour des clients, de la maquette à la maintenance. Avant cela, deux ans de design graphique en freelance.", en: "Websites and apps for clients, from mock-up to maintenance. Before that, two years of freelance graphic design." },
  },
  {
    when: { fr: "2021 à 2025", en: "2021 to 2025" },
    name: { fr: "Tronc commun 42, validé en entier", en: "42 core curriculum, fully completed" },
    place: { fr: "1337, Maroc", en: "1337, Morocco" },
    text: { fr: "C, C++, systèmes, réseau, web. J’y ai fondé le 1337 Web Club, avec des ateliers pour les autres étudiants.", en: "C, C++, systems, networking, web. I founded the 1337 Web Club there and ran workshops for other students." },
  },
  {
    when: { fr: "2019 à 2021", en: "2019 to 2021" },
    name: { fr: "Sciences mathématiques et informatiques", en: "Mathematics and computer science" },
    place: { fr: "FSSM, Marrakech", en: "FSSM, Marrakech" },
    text: { fr: "Premières années d’université, après un bac sciences mathématiques.", en: "First years of university, after a science and mathematics baccalaureate." },
  },
];

export const clients: { name: string; text: T; href?: string; img: string; w: number; h: number }[] = [
  { name: "Facilipro", text: { fr: "Étudier au Canada : site en trois langues, suivi des demandes", en: "Studying in Canada: site in three languages, request tracking" }, img: "/ecrans/facilipro.webp", w: 1200, h: 611 },
  { name: "7or Zahra", text: { fr: "Vente de miel artisanal, commande en ligne", en: "Artisan honey shop with online orders" }, href: "https://7or-zahra.vercel.app", img: "/ecrans/7orzahra.webp", w: 1200, h: 608 },
  { name: "Pixeezus", text: { fr: "Galerie d’art numérique en 3D", en: "Digital art gallery in 3D" }, href: "https://www.pixeez.us", img: "/ecrans/pixeezus.webp", w: 1200, h: 580 },
];

export const ui = {
  fr: {
    menu: "Menu", close: "Fermer",
    title: "Amine El Gaouej, développeur full-stack à Lyon",
    desc: "Développeur full-stack et C/C++ à Lyon, formé à 1337 et 42. React, TypeScript, Node.js, Python, Docker. Des applications solides, de la base de données au dernier pixel.",
    skip: "Aller au contenu",
    nav: { projects: "Projets", skills: "Compétences", path: "Parcours", contact: "Contact" },
    cv: "CV",
    other: "English",
    otherShort: "EN",
    job: "Développeur full-stack à Lyon",
    pitch: "J’écris du C++ comme du TypeScript, et je construis des applications de la base de données jusqu’au dernier pixel.",
    quote: "« Un bon logiciel ressemble à une belle étoffe : solide, régulier, et on n’en voit jamais les nœuds. »",
    seeProjects: "Voir les projets",
    getCv: "Télécharger le CV",
    write: "Écrire un e-mail",
    portraitAlt: "Portrait de Amine El Gaouej, brodé en fils de soie",
    portraitTouch: "Mon portrait, brodé en soie.", portraitNote: "Mon portrait, brodé en soie. Attrapez-le à la souris.",
    cardsTitle: "Six cartes, six étoffes",
    cardsNote: "Lyon programmait déjà ses métiers à tisser avec des cartes perforées en 1804. Sur celles-ci, les trous codent le nom du projet en ASCII.",
    base: "Les fondations",
    baseLine: "Avant les frameworks, il y a eu le C.",
    baseText: "Cinq projets du cursus 42, tous publics sur GitHub.",
    study: "Lire l’étude de cas",
    role: "Rôle", when: "Période", tech: "Technologies", links: "Liens",
    skillsTitle: "Ce que je peux prendre en charge",
    draftTitle: "La mise en carte",
    draftNote: "C’est le dessin quadrillé qu’on prépare avant de tisser. Ici, chaque carré plein relie une compétence à un projet où je l’ai utilisée.",
    draftSkill: "Compétence", used: "utilisé", unused: "non utilisé",
    pathTitle: "Parcours",
    whoTitle: "Qui est Amine El Gaouej ?",
    who: "Amine El Gaouej est développeur full-stack à Lyon. Après le tronc commun 42 à 1337, au Maroc, Amine poursuit sa spécialisation à 42 Lyon et réalise des sites et des applications en freelance depuis mars 2023. Parmi ses projets : Palier, un assistant de maintenance industrielle, et CASAPUS, l’application des services du campus de l’UM6P, développée pendant un stage.",
    whoName: "El Gaouej s’écrit aussi Elgaouej, comme dans l’adresse de ce site.",
    langs: "Langues", langsText: "Arabe (langue maternelle), français et anglais",
    clientsTitle: "Pour des clients",
    visit: "Ouvrir le site",
    offline: "Site actuellement hors ligne",
    contactTitle: "Parlons de votre équipe",
    contactText: "Si votre équipe construit quelque chose d’ambitieux, j’aimerais en entendre parler. Basé à Lyon, sur site ou en hybride.",
    copy: "Copier l’adresse", copied: "Adresse copiée",
    weaveLabel: "Tissez le nom de votre entreprise",
    weaveHint: "Il apparaît dans l’étoffe pendant que vous écrivez.",
    weavePlaceholder: "Votre entreprise",
    hello: "Bonjour", helloText: "Cette page a été tissée pour vous.",
    pause: "Figer le tissu", play: "Animer le tissu",
    back: "Tous les projets", next: "Projet suivant",
    nf: "Cette page a perdu le fil.", nfBack: "Revenir à l’accueil",
    mailSubject: "Votre profil de développeur",
    shot: "Voir en grand",
  },
  en: {
    menu: "Menu", close: "Close",
    title: "Amine El Gaouej, full-stack developer in Lyon",
    desc: "Full-stack and C/C++ developer in Lyon, France, trained at 1337 and 42. React, TypeScript, Node.js, Python, Docker. Solid apps, from the database to the last pixel.",
    skip: "Skip to content",
    nav: { projects: "Projects", skills: "Skills", path: "Background", contact: "Contact" },
    cv: "CV",
    other: "Français",
    otherShort: "FR",
    job: "Full-stack developer in Lyon",
    pitch: "I write C++ as readily as TypeScript, and I build apps from the database to the last pixel.",
    quote: "“Good software is like fine fabric: strong, even, and you never see the knots.”",
    seeProjects: "See the projects",
    getCv: "Download my CV",
    write: "Send an email",
    portraitAlt: "Portrait of Amine El Gaouej, embroidered in silk threads",
    portraitTouch: "My portrait, embroidered in silk.", portraitNote: "My portrait, embroidered in silk. Grab it with your mouse.",
    cardsTitle: "Six cards, six fabrics",
    cardsNote: "Lyon was already programming its looms with punched cards in 1804. On these, the holes spell the project’s name in ASCII.",
    base: "The foundations",
    baseLine: "Before the frameworks, there was C.",
    baseText: "Five projects from the 42 curriculum, all public on GitHub.",
    study: "Read the case study",
    role: "Role", when: "When", tech: "Technologies", links: "Links",
    skillsTitle: "What I can take on",
    draftTitle: "The weaving draft",
    draftNote: "It is the squared drawing made before weaving. Here, each filled square links a skill to a project where I used it.",
    draftSkill: "Skill", used: "used", unused: "not used",
    pathTitle: "Background",
    whoTitle: "Who is Amine El Gaouej?",
    who: "Amine El Gaouej is a full-stack developer in Lyon, France. After the 42 core curriculum at 1337 in Morocco, Amine is now specialising at 42 Lyon and has built websites and apps as a freelancer since March 2023. Projects include Palier, an industrial maintenance assistant, and CASAPUS, the campus services app at UM6P, built during an internship.",
    whoName: "El Gaouej is also spelled Elgaouej, as in this site’s address.",
    langs: "Languages", langsText: "Arabic (native), French and English",
    clientsTitle: "For clients",
    visit: "Open the site",
    offline: "Site currently offline",
    contactTitle: "Let’s talk about your team",
    contactText: "If your team is building something ambitious, I’d like to hear about it. Based in Lyon, on site or hybrid.",
    copy: "Copy the address", copied: "Address copied",
    weaveLabel: "Weave your company’s name",
    weaveHint: "It appears in the fabric as you type.",
    weavePlaceholder: "Your company",
    hello: "Hello", helloText: "This page was woven for you.",
    pause: "Freeze the fabric", play: "Move the fabric",
    back: "All projects", next: "Next project",
    nf: "This page lost its thread.", nfBack: "Back to the home page",
    mailSubject: "Your developer profile",
    shot: "View full size",
  },
} as const;
