export const SITE = 'https://abiyeenzo.github.io';
export const EMAIL = 'abiyeenzo@gmail.com';
export const FULL_NAME = 'Enzo Emmanuel Abiye Gebresilassie';

export const PROFILES = [
  ['GitHub', 'https://github.com/abiyeenzo'],
  ['LinkedIn', 'https://www.linkedin.com/in/abiye-enzo'],
  ['Hack The Box', 'https://app.hackthebox.com/profile/abiyeenzo'],
  ['YouTube', 'https://www.youtube.com/@abiye_enzo'],
  ['Instagram', 'https://www.instagram.com/abiye_enzo'],
  ['X', 'https://twitter.com/abiye_enzo'],
  ['Wattpad', 'https://www.wattpad.com/user/abiye_enzo'],
];

const gh = (r) => `https://github.com/abiyeenzo/${r}`;

// Une couche de la pile = une plaque de la scène 3D = une page de projet.
export const LAYERS = [
  {
    slug: 'take-the-flag', type: 'VideoGame', lang: 'Lua', repo: gh('take-the-flag'), date: '2026-10-10',
    url: 'https://www.roblox.com/games/9837048251/Take-The-Flag-If-You-Can',
    fr: {
      layer: "L'interface", name: 'Take The Flag If You Can',
      line: 'Un jeu de capture de drapeau sur Roblox, en équipes, avec des parties de cinq minutes.',
      text: "Trois classes, cinq armes, une boutique et une progression par niveaux. Des bots complètent chaque partie et laissent leur place quand de vrais joueurs arrivent. L'interface s'adapte au téléphone, avec des boutons d'au moins 44 pixels.",
      action: 'Jouer sur Roblox',
      points: [
        ['Parties courtes', "Cinq minutes, première équipe à trois captures. En cas d'égalité, la capture suivante l'emporte."],
        ['Classes', "Striker, Scout et Guardian ont chacun leurs statistiques et leur capacité : surcharge, accélération ou bouclier."],
        ['Bots', "Ils jouent les objectifs, visent avec une imprécision volontaire et ne gagnent ni pièces ni points."],
        ['Accessibilité', "Réduction des flashs, grande interface et lettres à côté des couleurs d'équipe."],
      ],
    },
    en: {
      layer: 'The interface', name: 'Take The Flag If You Can',
      line: 'A team capture the flag game on Roblox, played in five minute matches.',
      text: 'Three classes, five weapons, a shop and level progression. Bots fill every match and leave when real players arrive. The interface adapts to phones, with buttons at least 44 pixels high.',
      action: 'Play on Roblox',
      points: [
        ['Short matches', 'Five minutes, first team to three captures. On a tie, the next capture wins.'],
        ['Classes', 'Striker, Scout and Guardian each have their own stats and ability: overcharge, dash or shield.'],
        ['Bots', 'They play the objectives, aim with deliberate imprecision and earn neither coins nor points.'],
        ['Accessibility', 'Reduced flashes, large interface and letters next to team colours.'],
      ],
    },
  },
  {
    slug: 'totp-companion', type: 'SoftwareApplication', lang: 'C#', os: 'Windows', category: 'SecurityApplication',
    url: 'https://apps.microsoft.com/detail/9NFXJDT6GWN0',
    fr: {
      layer: "L'application", name: 'TOTP Companion',
      line: 'Une application Windows qui génère vos codes de double authentification.',
      text: "Elle produit les mêmes codes à 6 chiffres que Google Authenticator et Microsoft Authenticator, à partir de la norme TOTP (RFC 6238). Elle est publiée sur le Microsoft Store.",
      action: 'Voir sur le Microsoft Store',
      points: [
        ['Norme ouverte', "Le code se calcule à partir d'une clé secrète et de l'heure. Deux applications qui connaissent la même clé affichent le même code."],
        ['Ajout par QR code', "L'application lit le QR code standard affiché par un site quand on active la double authentification."],
        ['Import groupé', "Elle lit aussi l'export « Transférer les comptes » de Google Authenticator, pour reprendre tous ses comptes d'un coup."],
      ],
    },
    en: {
      layer: 'The application', name: 'TOTP Companion',
      line: 'A Windows app that generates your two-factor authentication codes.',
      text: 'It produces the same 6 digit codes as Google Authenticator and Microsoft Authenticator, from the TOTP standard (RFC 6238). It is published on the Microsoft Store.',
      action: 'View on the Microsoft Store',
      points: [
        ['Open standard', 'The code is computed from a secret key and the current time. Two apps that know the same key show the same code.'],
        ['Add by QR code', 'The app reads the standard QR code a website shows when you turn on two-factor authentication.'],
        ['Bulk import', 'It also reads the "Transfer accounts" export from Google Authenticator, so you can bring every account over at once.'],
      ],
    },
  },
  {
    slug: 'sentinel-net', type: 'SoftwareApplication', lang: 'Go', os: 'Windows, macOS, Linux', category: 'SecurityApplication',
    repo: gh('sentinel-net'), url: gh('sentinel-net') + '/releases/latest', version: '2.0.0', date: '2026-12-25', license: 'MIT',
    fr: {
      layer: 'Le réseau', name: 'Sentinel Net',
      line: 'Un scanner réseau défensif en Go, sans aucune dépendance externe.',
      text: "Il trouve les services exposés d'un réseau, repère ceux qui ont des failles connues, dit quoi corriger en premier et prévient quand la situation se dégrade. Tout scan actif exige de confirmer que l'on y est autorisé.",
      action: 'Télécharger la version 2.0.0',
      points: [
        ['Scan TCP', 'Les 65 535 ports, en IPv4 et IPv6, sur des sous-réseaux ou des plages, avec des profils prêts à l’emploi : web, bases de données, infrastructure, conteneurs, objets connectés.'],
        ['CVE hors ligne', "Une base tirée de la NVD et du catalogue CISA KEV est intégrée. Les failles déjà exploitées dans de vraies attaques passent en premier."],
        ['Rapport dirigeant', 'Une page en français, sans jargon : une note, trois priorités et leur correction.'],
        ['Surveillance', "Le contrôle se répète tout seul et alerte par e-mail ou webhook en cas de nouveau port ouvert ou de nouveau problème confirmé."],
        ['Reconnaissance publique', 'DNS, contrôle SPF et DMARC, sous-domaines par les journaux de certificats, RDAP et ASN.'],
        ['Preuve avant/après', "Deux scans comparés montrent point par point ce qui n'est plus détecté. Une machine éteinte n'est jamais comptée comme corrigée."],
        ['Rapports', 'JSON, HTML autonome, SARIF 2.1.0, Markdown, CSV et texte au format Nmap.'],
      ],
    },
    en: {
      layer: 'The network', name: 'Sentinel Net',
      line: 'A defensive network scanner in Go, with no external dependency.',
      text: 'It finds the services a network exposes, spots those with known vulnerabilities, says what to fix first and warns you when things get worse. Every active scan requires you to confirm that you are authorised.',
      action: 'Download version 2.0.0',
      points: [
        ['TCP scanning', 'All 65,535 ports, over IPv4 and IPv6, on subnets or ranges, with ready-made profiles: web, databases, infrastructure, containers, connected devices.'],
        ['Offline CVEs', 'A database built from the NVD and the CISA KEV catalogue is included. Flaws already used in real attacks come first.'],
        ['Executive report', 'One page in French, free of jargon: a grade, three priorities and how to fix them.'],
        ['Monitoring', 'The check repeats on its own and sends an e-mail or webhook alert when a new port opens or a new problem is confirmed.'],
        ['Public reconnaissance', 'DNS, SPF and DMARC checks, subdomains from certificate logs, RDAP and ASN.'],
        ['Before and after', 'Comparing two scans shows, item by item, what is no longer detected. A machine that is switched off never counts as fixed.'],
        ['Reports', 'JSON, standalone HTML, SARIF 2.1.0, Markdown, CSV and Nmap style text.'],
      ],
    },
  },
  {
    slug: 'easy-language', type: 'SoftwareSourceCode', lang: 'C', repo: gh('easy-language'),
    url: SITE + '/easy-language/', windows: 'https://apps.microsoft.com/detail/9PKF92TKK0R7', store: 'https://marketplace.visualstudio.com/items?itemName=abiye-enzo.easy-language-elg', version: '1.2.7', date: '2026-12-30', license: 'MIT',
    fr: {
      layer: 'Le langage', name: 'Easy Language',
      line: 'Un langage de programmation en français, avec son éditeur et son débogueur.',
      text: "L'interpréteur est écrit en C pur, sans dépendance, et s'essaie aussi directement dans le navigateur. Pas d'accolades ni de points-virgules : on écrit « si », « alors », « affiche ».",
      action: 'Découvrir Easy Language 1.2.7',
      points: [
        ['Interpréteur', 'C pur, aucune bibliothèque externe. Devant Python 3.14 sur les 55 petits programmes de mesure.'],
        ['Bibliothèque', 'Classes, dessin, jeux et son, JSON, petite base de données, pages web, et création de programmes autonomes.'],
        ['Éditeur Windows', 'Écrit en Win32, sans bibliothèque : suggestions pendant la frappe, fautes soulignées et corrigées, création de .exe.'],
        ['Débogueur', "Points d'arrêt, avance pas à pas et variables, dans l'éditeur ou en ligne de commande."],
        ['Extension VS Code', 'Publiée sur le magasin de VS Code : couleurs, suggestions, modèles de code et lancement avec F5.'],
        ['Tests', '351 tests automatiques et 18 exemples du guide vérifiés, avec un essai complet sous Windows à chaque version.'],
      ],
      codeTitle: 'Un programme complet',
    },
    en: {
      layer: 'The language', name: 'Easy Language',
      line: 'A programming language in French, with its own editor and debugger.',
      text: 'The interpreter is written in pure C with no dependency, and also runs directly in the browser. No braces or semicolons: you write "si" for if, "alors" for then, "affiche" for print.',
      action: 'Discover Easy Language 1.2.7',
      points: [
        ['Interpreter', 'Pure C, no external library. Ahead of Python 3.14 on all 55 small benchmark programs.'],
        ['Library', 'Classes, drawing, games and sound, JSON, a small database, web pages, and standalone program builds.'],
        ['Windows editor', 'Written in Win32 with no library: suggestions as you type, mistakes underlined and fixed, .exe builds.'],
        ['Debugger', 'Breakpoints, step by step execution and variables, in the editor or on the command line.'],
        ['VS Code extension', 'Published on the VS Code Marketplace: colours, suggestions, snippets and F5 to run.'],
        ['Tests', '351 automated tests and 18 guide examples checked, with a full run on Windows for every release.'],
      ],
      codeTitle: 'A complete program',
    },
    code: `fonction fibonacci(n):
    si n <= 1 alors:
        retourne n
    retourne fibonacci(n - 1) + fibonacci(n - 2)

pour i de 0 jusqua 10 alors:
    affiche "fibonacci de" i "=" fibonacci(i)`,
  },
  {
    slug: 'lilos', type: 'SoftwareSourceCode', lang: 'C', repo: gh('lilos'), url: SITE + '/lilos/',
    version: '0.5.0', date: '2026-12-30', license: 'MIT',
    fr: {
      layer: 'Le noyau', name: 'LilOS',
      line: "Un système d'exploitation écrit de zéro, qui démarre dans votre navigateur.",
      text: "Secteur de démarrage, noyau en C, processus isolés, comptes et fichiers conservés sur disque, client HTTPS et shell en français. Ses 512 premiers octets se terminent par 55 AA, la signature que tout PC cherche au démarrage. C'est le fond de la pile.",
      action: 'Démarrer LilOS',
      points: [
        ['Démarrage', 'Secteur de démarrage BIOS en NASM, chargement du noyau et passage en mode protégé.'],
        ['Mémoire', 'Pagination PAE, code en lecture seule, données non exécutables, SMEP, canaris de pile et page de garde.'],
        ['Processus', "Plusieurs programmes à la fois, chacun dans son propre espace et à une adresse tirée au hasard. Si l'un d'eux touche au noyau, il est arrêté et le système continue."],
        ['Fichiers', 'Dossiers, droits par utilisateur et éditeur de texte. Comptes et fichiers survivent au redémarrage, même après une coupure de courant pendant l’écriture.'],
        ['Réseau', 'Pilote RTL8139, IPv4, UDP, DNS, TCP, HTTP et client TLS 1.3 avec vérification des certificats. Le noyau se met à jour depuis une version signée.'],
        ['Tests', "50 attaques lancées depuis le mode utilisateur et des paquets hostiles envoyés à la machine, à chaque modification du code."],
      ],
      codeTitle: 'Le début et la fin du secteur de démarrage, version 0.5.0',
    },
    en: {
      layer: 'The kernel', name: 'LilOS',
      line: 'An operating system written from scratch that boots in your browser.',
      text: 'Boot sector, C kernel, isolated processes, accounts and files kept on disk, an HTTPS client and a shell in French. Its first 512 bytes end with 55 AA, the signature every PC looks for at startup. This is the bottom of the stack.',
      action: 'Boot LilOS',
      points: [
        ['Boot', 'BIOS boot sector in NASM, kernel loading and switch to protected mode.'],
        ['Memory', 'PAE paging, read-only code, non-executable data, SMEP, stack canaries and a guard page.'],
        ['Processes', 'Several programs at once, each in its own address space at a random address. If one touches the kernel, it is stopped and the system carries on.'],
        ['Files', 'Folders, per-user permissions and a text editor. Accounts and files survive a reboot, even after a power cut during a write.'],
        ['Network', 'RTL8139 driver, IPv4, UDP, DNS, TCP, HTTP and a TLS 1.3 client that checks certificates. The kernel updates itself from a signed release.'],
        ['Tests', '50 attacks launched from user mode and hostile packets sent to the machine, on every code change.'],
      ],
      codeTitle: 'Start and end of the boot sector, version 0.5.0',
    },
    code: `00000000  fa 31 c0 8e d8 8e c0 8e  d0 bc 00 7c fb 88 16 37
00000010  7d b8 03 00 cd 10 be 3a  7d e8 cd 00 b4 41 bb aa
00000020  55 8a 16 37 7d cd 13 0f  82 d7 00 81 fb 55 aa 0f
...
000001f0  00 00 00 00 00 00 00 00  00 00 00 00 00 00 55 aa`,
  },
];

export const MORE = [
  { name: 'DiscBox', lang: 'Python', url: gh('discbox'), fr: "Affiche sous Windows le contenu d'un disque, un lecteur HDMI ou l'écran d'un iPhone.", en: 'Shows a disc, an HDMI player or an iPhone screen on a Windows PC.' },
  { name: 'Sans Trace', lang: 'JavaScript', url: gh('sans-trace'), fr: 'Retire les métadonnées des images et des documents sans les envoyer sur un serveur.', en: 'Strips metadata from images and documents without sending them to a server.' },
  { name: 'ChatSecure AES256', lang: 'JavaScript, Python', url: gh('chat-secure-aes256'), fr: 'Chat chiffré de bout en bout en AES-256-GCM : le serveur ne voit que du texte chiffré.', en: 'End-to-end encrypted chat in AES-256-GCM: the server only sees ciphertext.' },
  { name: 'QR Pointage', lang: 'Python', url: gh('qr_pointage_system'), fr: "Pointage d'entreprise par QR code, avec un export Excel par jour.", en: 'Staff attendance by QR code, with a daily Excel export.' },
  { name: 'Mathor', lang: 'Python', url: gh('Mathor'), fr: 'Interpréteur de calcul qui résout des équations à une inconnue.', en: 'Maths interpreter that solves equations with one unknown.' },
];

// url absente = site actuellement hors ligne. La remettre quand `npm run links` le confirme.
export const CLIENTS = [
  { name: 'Save the World', by: 'TechBros.Space', fr: "Relie des orphelinats vérifiés du Cameroun aux donateurs. Les dons partent directement par Mobile Money, sans commission.", en: 'Connects verified orphanages in Cameroon with donors. Donations go straight through Mobile Money, with no commission.' },
  { name: 'TechBros Event', by: 'TechBros.Space', fr: "Billetterie en ligne : réservation sans compte, paiement Mobile Money et billet à QR code contrôlé à l'entrée.", en: 'Online ticketing: booking without an account, Mobile Money payment and a QR code ticket scanned at the door.' },
  { name: 'La Saladerie De Claudia', by: 'TechBros.Space', fr: 'Site et menu en ligne d’un restaurant de salades à Douala.', en: 'Website and online menu for a salad restaurant in Douala.' },
  { name: 'Kaelix', by: 'TechBros.Space', fr: "Site d'une entreprise de développement logiciel, avec espace d'administration.", en: 'Website for a software development company, with an admin area.' },
  { name: 'Kallos by Aphrodite', by: 'Æ Corporation', fr: 'Boutique de soins de la peau à Douala, avec paiement Orange Money et MTN MoMo.', en: 'Skincare shop in Douala, with Orange Money and MTN MoMo payment.' },
  { name: 'NJANGUI+', by: 'Æ Corporation', fr: 'Plateforme de financement participatif avec paiement Mobile Money.', en: 'Crowdfunding platform with Mobile Money payment.' },
  { name: 'MapleRoute', by: 'Æ Corporation', fr: "Accompagnement à l'immigration au Canada : calcul du score, suivi des étapes, espaces client et agent. En cours.", en: 'Canadian immigration support: score calculator, step tracking, client and agent areas. In progress.' },
];

export const CERTS = [
  { name: 'Ethical Hacker', org: 'Cisco Networking Academy', date: '2026-11', url: 'https://www.credly.com/badges/579df2e7-b6f7-4f7e-905b-321fe96104ee/public_url' },
  { name: 'GitHub Copilot, Proficient', org: 'Microsoft', date: '2026-11' },
  { name: 'Python Developer', org: 'SoloLearn', url: 'https://api2.sololearn.com/v2/certificates/CC-Z2AFUYEZ/image/jpg' },
  { name: 'Python Intermediate', org: 'SoloLearn', url: 'https://api2.sololearn.com/v2/certificates/CC-EERCSI0B/image/jpg' },
  { name: 'Introduction to Python', org: 'SoloLearn', url: 'https://api2.sololearn.com/v2/certificates/CT-VJCGY5YF/image/jpg' },
];

export const SECURITY = [
  { url: gh('Writeup') + '/blob/main/htb/MakeSense.md', name: 'MakeSense', fr: 'Hack The Box, difficulté moyenne. D’une clé AES oubliée dans un thème WordPress jusqu’à l’accès root.', en: 'Hack The Box, medium. From an AES key left in a WordPress theme to root access.' },
  { url: gh('Writeup') + '/blob/main/vulnhub/Jangow-1.0.1.md', name: 'Jangow 1.0.1', fr: 'VulnHub, facile. Injection de commande, puis réutilisation d’un mot de passe.', en: 'VulnHub, easy. Command injection, then password reuse.' },
  { url: gh('CVE-2026-31431'), name: 'CVE-2026-31431', fr: 'Reproduction en laboratoire d’une élévation de privilèges du noyau Linux, découverte par Theori.', en: 'Lab reproduction of a Linux kernel privilege escalation discovered by Theori.' },
  { url: gh('CVE-2025-8671'), name: 'CVE-2025-8671', fr: 'Reproduction en laboratoire d’un déni de service HTTP/2 sur lighttpd.', en: 'Lab reproduction of an HTTP/2 denial of service on lighttpd.' },
];

export const T = {
  fr: {
    locale: 'fr_FR', home: '/', projects: '/projets/', legal: '/mentions-legales/', other: 'English',
    role: 'Développeur logiciel et sécurité', job: ['PDG et fondateur de TechBros.Space', 'Directeur technique'],
    title: 'Abiye Enzo, développeur logiciel et PDG de TechBros',
    metaDesc: "Développeur logiciel, PDG et fondateur de TechBros.Space à Douala. Sites web, applications, audits de sécurité, et un système d'exploitation écrit de zéro.",
    workTitle: 'Projets logiciels open source, Abiye Enzo',
    workDesc: "Les projets d'Abiye Enzo : LilOS, Easy Language, Sentinel Net, TOTP Companion et un jeu Roblox. Ce que fait chacun, comment il est construit, et son code.",
    desc: "Abiye Enzo a écrit un système d'exploitation, un langage de programmation et un scanner réseau. PDG et fondateur de TechBros.Space, agence numérique à Douala, il crée des sites, des applications et des audits de sécurité.",
    skip: 'Aller au contenu', nav: { work: 'Projets', clients: 'Clients', security: 'Sécurité', contact: 'Contact' },
    h1: "Abiye Enzo écrit des logiciels, du secteur de démarrage jusqu'à l'écran.",
    lead: "Un système d'exploitation, un langage, un scanner réseau, une application Windows, un jeu : chaque plaque de ce bloc est une couche où j'ai publié quelque chose.",
    ctaOs: 'Démarrer mon OS dans le navigateur', ctaMail: "M'écrire", layersNav: 'Couches',
    details: 'Lire le détail', source: 'Code source', store: 'Extension VS Code',
    more: 'Autres projets publics', clients: 'Des sites et des services pour de vraies activités',
    clientsLead: "Je suis PDG, fondateur et directeur technique de TechBros.Space, agence numérique à Douala, et fondateur d'Æ Corporation. Le code de ces projets est privé.",
    security: 'La sécurité, côté attaque et côté défense',
    securityLead: "Je m'entraîne sur Hack The Box et je publie mes méthodes pas à pas. Tout se fait en laboratoire ou avec une autorisation écrite.",
    writeups: 'Comptes rendus et recherche', certs: 'Certificats', verify: 'Vérifier',
    faqTitle: 'Questions fréquentes',
    faq: [
      ['Qui est Abiye Enzo ?', "Abiye Enzo (Enzo Emmanuel Abiye Gebresilassie, @abiyeenzo) est un développeur logiciel et sécurité. Il est PDG, fondateur et directeur technique de TechBros.Space, une agence numérique de Douala, au Cameroun, et fondateur d'Æ Corporation."],
      ["Qu'a-t-il créé ?", "LilOS, un système d'exploitation x86 ; Easy Language, un langage de programmation en français ; Sentinel Net, un scanner réseau en Go ; TOTP Companion, une application du Microsoft Store ; et Take The Flag If You Can, un jeu Roblox."],
      ['Quels services propose-t-il ?', "Des sites et boutiques en ligne, des applications sur mesure avec paiement Mobile Money, et des audits de sécurité réalisés avec autorisation écrite."],
      ['Avec quels langages travaille-t-il ?', 'Principalement Python, C, Go, JavaScript, TypeScript et PHP, et ponctuellement C#, Lua et assembleur x86.'],
      ['Travaille-t-il à distance ?', "Oui, en français ou en anglais. Le premier contact se fait par e-mail à abiyeenzo@gmail.com."],
    ],
    contact: 'Un site, une application, un système à faire tester ?',
    contactLead: "Décrivez votre projet en quelques lignes : ce que vous voulez obtenir, pour qui, et pour quand.",
    subject: 'Projet', legalTitle: 'Mentions légales et confidentialité',
    legalDesc: "Éditeur, hébergeur, données personnelles et propriété intellectuelle du site d'Abiye Enzo.",
    back: 'Tous les projets', next: 'Couche suivante', what: 'Ce qu’il fait', facts: { lang: 'Langage', os: 'Systèmes', version: 'Version', date: 'Publiée le', license: 'Licence' },
    nf: "Cette page n'existe pas.", nfText: "L'adresse a peut-être changé avec la nouvelle version du site.", nfCta: "Revenir à l'accueil", sourceSite: 'Code de ce site',
    legalBody: [
      ['Éditeur', `Ce site est édité par Abiye Enzo (Enzo Emmanuel Abiye Gebresilassie), à titre personnel. Contact : ${EMAIL}. Il en est aussi le directeur de la publication.`],
      ['Hébergeur', 'GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis. Site : github.com.'],
      ['Données personnelles', "Le site ne dépose aucun cookie, n'utilise aucun outil de mesure d'audience et ne contient aucun formulaire. Les polices et les scripts sont servis depuis ce site, sans appel à un service tiers."],
      ["Journaux de l'hébergeur", "GitHub enregistre l'adresse IP des visiteurs pour la sécurité de son service, selon sa propre déclaration de confidentialité."],
      ['Si vous écrivez', "Votre adresse et votre message servent uniquement à vous répondre. Vous pouvez demander à les consulter, les corriger ou les supprimer à la même adresse."],
      ['Propriété intellectuelle', "Le code de ce site est publié sous licence MIT. Les textes, le nom, le logo Æ Corporation et les images restent la propriété d'Abiye Enzo. Les marques citées appartiennent à leurs propriétaires."],
      ['Sécurité', `Pour signaler une faille sur ce site, écrivez à ${EMAIL}. Les outils et preuves de concept présentés ne doivent servir que sur des systèmes que vous êtes autorisé à tester.`],
    ],
    updated: 'Dernière mise à jour : 23 décembre 2026.',
  },
  en: {
    locale: 'en_US', home: '/en/', projects: '/en/projects/', legal: '/en/legal/', other: 'Français',
    role: 'Software and security developer', job: ['CEO and founder of TechBros.Space', 'Technical director'],
    title: 'Abiye Enzo, software developer and CEO of TechBros',
    metaDesc: "Software developer, CEO and founder of TechBros.Space in Douala. Websites, applications, security audits, and an operating system written from scratch.",
    workTitle: 'Open source software projects, Abiye Enzo',
    workDesc: "Projects by Abiye Enzo: LilOS, Easy Language, Sentinel Net, TOTP Companion and a Roblox game. What each one does, how it is built, and its code.",
    desc: 'Abiye Enzo wrote an operating system, a programming language and a network scanner. CEO and founder of TechBros.Space, a digital agency in Douala, he builds websites, applications and runs security audits.',
    skip: 'Skip to content', nav: { work: 'Projects', clients: 'Clients', security: 'Security', contact: 'Contact' },
    h1: 'Abiye Enzo writes software, from the boot sector up to the screen.',
    lead: 'An operating system, a language, a network scanner, a Windows app, a game: each plate of this block is a layer where I have shipped something.',
    ctaOs: 'Boot my OS in the browser', ctaMail: 'Email me', layersNav: 'Layers',
    details: 'Read the details', source: 'Source code', store: 'VS Code extension',
    more: 'Other public projects', clients: 'Websites and services for real businesses',
    clientsLead: 'I am CEO, founder and technical director of TechBros.Space, a digital agency in Douala, and founder of Æ Corporation. The code of these projects is private.',
    security: 'Security, from both attack and defence',
    securityLead: 'I train on Hack The Box and publish my methods step by step. Everything happens in a lab or with written authorisation.',
    writeups: 'Write-ups and research', certs: 'Certificates', verify: 'Verify',
    faqTitle: 'Frequently asked questions',
    faq: [
      ['Who is Abiye Enzo?', 'Abiye Enzo (Enzo Emmanuel Abiye Gebresilassie, @abiyeenzo) is a software and security developer. He is CEO, founder and technical director of TechBros.Space, a digital agency in Douala, Cameroon, and founder of Æ Corporation.'],
      ['What has he built?', 'LilOS, an x86 operating system; Easy Language, a programming language in French; Sentinel Net, a network scanner in Go; TOTP Companion, a Microsoft Store app; and Take The Flag If You Can, a Roblox game.'],
      ['What services does he offer?', 'Websites and online shops, custom applications with Mobile Money payment, and security audits carried out with written authorisation.'],
      ['Which languages does he work with?', 'Mainly Python, C, Go, JavaScript, TypeScript and PHP, and occasionally C#, Lua and x86 assembly.'],
      ['Does he work remotely?', 'Yes, in French or English. First contact is by email at abiyeenzo@gmail.com.'],
    ],
    contact: 'A website, an application, a system to test?',
    contactLead: 'Describe your project in a few lines: what you want to achieve, for whom, and by when.',
    subject: 'Project', legalTitle: 'Legal notice and privacy',
    legalDesc: 'Publisher, host, personal data and intellectual property for the website of Abiye Enzo.',
    back: 'All projects', next: 'Next layer', what: 'What it does', facts: { lang: 'Language', os: 'Systems', version: 'Version', date: 'Released', license: 'Licence' },
    nf: 'This page does not exist.', nfText: 'The address may have changed with the new version of the site.', nfCta: 'Back to the home page', sourceSite: 'Code of this site',
    legalBody: [
      ['Publisher', `This site is published by Abiye Enzo (Enzo Emmanuel Abiye Gebresilassie) in a personal capacity. Contact: ${EMAIL}.`],
      ['Host', 'GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States. Website: github.com.'],
      ['Personal data', 'The site sets no cookies, uses no analytics and contains no form. Fonts and scripts are served from this site, with no call to a third party.'],
      ['Host logs', "GitHub records visitors' IP addresses to secure its service, under its own privacy statement."],
      ['If you write', 'Your address and message are only used to reply to you. You can ask to see, correct or delete them at the same address.'],
      ['Intellectual property', 'The code of this site is released under the MIT licence. The texts, the name, the Æ Corporation logo and the images remain the property of Abiye Enzo. Trademarks mentioned belong to their owners.'],
      ['Security', `To report a flaw on this site, write to ${EMAIL}. The tools and proofs of concept shown must only be used on systems you are authorised to test.`],
    ],
    updated: 'Last updated: 23 December 2026.',
  },
};
