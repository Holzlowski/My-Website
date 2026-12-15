// Texte der professionellen Variante (DE/EN). Nur belegbare Angaben, keine erfundenen Kunden oder Kennzahlen.
const proCopy = {
  de: {
    nav: { services: 'Leistungen', work: 'Arbeiten', reader: 'Leseseiten', contact: 'Kontakt', personal: 'Persönliche Seite' },
    hero: {
      kicker: 'Freiberuflicher Entwickler · Stendal & Berlin',
      title: ['Software, die man', 'gerne benutzt.'],
      lead: 'Ich entwickle Webanwendungen, interaktive Prototypen und Spiele, mit dem Blick eines gelernten Mediengestalters für Oberflächen, die sich selbst erklären.',
      primary: 'Projekt besprechen',
      secondary: 'Arbeiten ansehen',
      facts: [
        ['M.Sc.', 'Medieninformatik'],
        ['Fraunhofer', 'Projekterfahrung'],
        ['Mediengestalter', 'Ausbildung'],
      ],
    },
    stackTitle: 'Werkzeuge, mit denen ich arbeite',
    services: {
      title: 'Wobei ich helfe',
      items: [
        { n: '01', title: 'Webanwendungen', text: 'Frontends mit Angular oder React und TypeScript, angebunden an Backend und Datenbank. Neue Features in bestehenden Projekten oder ein sauberer Start.' },
        { n: '02', title: 'Prototypen & Dashboards', text: 'Ideen schnell klickbar machen, in Figma oder direkt im Code. Daten so aufbereiten, dass man auf einen Blick versteht, was los ist.' },
        { n: '03', title: 'Games & Interaktives', text: 'Gameplay-Prototypen und interaktive Erlebnisse in Unity und C#, von der Mechanik bis zum Dialogsystem.' },
        { n: '04', title: 'KI-Integration', text: 'Machine-Learning-Modelle mit PyTorch und KI-gestützte Features dort einsetzen, wo sie wirklich Arbeit abnehmen.' },
      ],
    },
    work: {
      title: 'Ausgewählte Arbeiten',
      all: 'Alle Projekte',
      items: [
        { tag: 'Teamprojekt · Fraunhofer FOKUS', title: 'SPELL Dashboard', text: 'Widget-basiertes Dashboard zur Visualisierung von Sensordaten und zur Koordination freiwilliger Ersthelfer. Ich habe an der Oberfläche mitgearbeitet; die Bilder zeigen frühe Mockups.', to: '/Programming' },
        { tag: 'Eigenes Projekt · Angular', title: 'Password Manager', text: 'Verschlüsselte Passwortverwaltung mit Angular-Frontend und Firebase.', to: '/Programming' },
        { tag: 'Eigenes Spiel · Unity', title: 'Arkmon', text: 'Monster-RPG mit taktischen Kämpfen auf einem Raster, verzweigten Dialogen und Attacken, die das Spielfeld verändern. In Entwicklung.', to: '/Game-Development' },
        { tag: 'Webseite · Familienbetrieb', title: 'Druckmanufaktur Stendal', text: 'Neuer Webauftritt für die Druckerei meines Vaters: Produkte, Veredelungen und ein klarer Weg zur Anfrage. Ruhig, warm und mobil gut lesbar.', to: '/Programming' },
        { tag: 'Buchgestaltung · Auftrag', title: 'Mit Volldampf durch die Ligen', text: 'Satz und Gestaltung einer Fußball-Chronik mit rund 260 Seiten: Zeitungsausschnitte, Fotos, Statistiken und Karten, druckfertig aufbereitet.', to: '/DigitalArt' },
        { tag: 'Schreiben · Roman in Arbeit', title: 'Detektiv Gute Fee', text: 'Ein Märchen-Noir: Die gute Fee ermittelt dort, wo die Geschichten nicht gut ausgehen. Mein eigenes Schreibprojekt. Cover: KI-generiert.', to: '/Pen-and-Paper' },
      ],
    },
    nda: {
      kicker: 'Unter NDA',
      title: 'Weitere Kundenprojekte',
      lead: 'Einige meiner Arbeiten laufen unter Verschwiegenheitsvereinbarung. Deshalb hier nur das Grobe, ohne Kunden, Screenshots oder Interna.',
      items: [
        { tag: 'Augenoptik', title: 'Konfigurator & eigenes KI-Modell', text: 'Webbasierter Konfigurator für Brillengläser und ein selbst entwickeltes, selbst trainiertes KI-Modell, das die Glaszentrierung automatisiert.', stack: ['TypeScript', 'Web-Frontend', 'Computer Vision', 'PyTorch'] },
        { tag: 'Druck & Produktion', title: 'Automatisierung der Druckvorstufe', text: 'Automatisierte Produktionsabläufe für einen Druckdienstleister: Aufträge laufen ohne Handarbeit von der Annahme bis zur Maschine, inklusive Monitoring.', stack: ['Enfocus Switch', 'Node.js', 'REST-APIs', 'Monitoring'] },
      ],
    },
    reader: {
      kicker: 'Case Study',
      title: 'Interaktive Leseseiten für Pen-&-Paper-Kampagnen',
      lead: 'Als Spielleiter wollte ich, dass meine Gruppe zwischen den Sitzungen in der Geschichte bleibt. Statt verstreuter Notizen bekommt jede Kampagne eine eigene Leseseite: ein lebendes Buch, das mit jeder Sitzung wächst.',
      problemTitle: 'Das Problem',
      problem: 'Handlung, Figuren und Beziehungen verteilen sich über Chats, PDFs und Zettel. Wer eine Sitzung verpasst, verliert den Faden.',
      solutionTitle: 'Die Lösung',
      solution: 'Eine Webseite pro Kampagne, die ich mit einem eigenen Workflow nach jeder Sitzung fortschreibe und an alle Mitspielenden teile.',
      features: [
        ['Ungelesen-Markierung', 'Neue Szenen sind markiert, bis man sie gelesen hat.'],
        ['Charakterbögen', 'Werte und Hintergrund jeder Spielfigur auf einen Blick.'],
        ['Register', 'Orte, Figuren und Begriffe mit Querverweisen.'],
        ['Beziehungsnetz', 'Wer kennt wen, wer schuldet wem etwas, visuell dargestellt.'],
      ],
      note: 'Ausschnitt aus der Crew-Seite einer One-Piece-Kampagne: Neue Steckbriefe klatschen an die Wand, sobald man hinscrollt. Handlung und Inhalte der laufenden Runden bleiben bei den Spielenden.',
      showcase: { replay: 'Nochmal anschlagen', looks: 'Jede Kampagne bekommt ihren eigenen Look', more: 'Alle Leseseiten ansehen →' },
      demo: {
        title: 'Die Glocke von Nebelfurt',
        chapter: 'Kapitel 3',
        tabs: ['Geschichte', 'Figuren', 'Register', 'Netz'],
        scenes: [
          { t: 'Ankunft im Nebel', unread: false },
          { t: 'Das schweigende Dorf', unread: false },
          { t: 'Eine Glocke ohne Klöppel', unread: true },
          { t: 'Wer läutet um Mitternacht?', unread: true },
        ],
        newLabel: 'neu',
        excerpt: 'Der Turm war älter als das Dorf, das ihn umgab. Und doch hing dort oben eine Glocke, die niemand je hatte läuten hören …',
      },
    },
    process: {
      title: 'So arbeiten wir zusammen',
      steps: [
        ['Kennenlernen', 'Wir klären Ziel, Ausgangslage und was „fertig“ bedeutet.'],
        ['Planen', 'Ein überschaubarer erster Schritt mit klarem Umfang und Zeitbudget.'],
        ['Umsetzen', 'Regelmäßige Zwischenstände, damit du früh siehst, wohin es geht.'],
        ['Übergeben', 'Sauberer Code, kurze Dokumentation und eine ordentliche Übergabe.'],
      ],
    },
    contact: {
      title: 'Lass uns über dein Projekt sprechen.',
      text: 'Schreib mir kurz, worum es geht. Ich melde mich mit ein paar Fragen und einem Vorschlag für den nächsten Schritt.',
      mail: 'E-Mail schreiben',
      linkedin: 'LinkedIn',
    },
    footer: 'Gebaut mit React.',
  },
  en: {
    nav: { services: 'Services', work: 'Work', reader: 'Reader pages', contact: 'Contact', personal: 'Personal site' },
    hero: {
      kicker: 'Freelance developer · Stendal & Berlin',
      title: ['Software people', 'enjoy using.'],
      lead: 'I build web applications, interactive prototypes and games, with a trained media designer’s eye for interfaces that explain themselves.',
      primary: 'Discuss a project',
      secondary: 'See my work',
      facts: [
        ['M.Sc.', 'Media Computing'],
        ['Fraunhofer', 'Project experience'],
        ['Media designer', 'Vocational training'],
      ],
    },
    stackTitle: 'Tools I work with',
    services: {
      title: 'How I can help',
      items: [
        { n: '01', title: 'Web applications', text: 'Angular or React frontends in TypeScript, connected to backend and database. New features for existing products or a clean start.' },
        { n: '02', title: 'Prototypes & dashboards', text: 'Making ideas clickable fast, in Figma or straight in code. Presenting data so you see what’s going on at a glance.' },
        { n: '03', title: 'Games & interactive', text: 'Gameplay prototypes and interactive experiences in Unity and C#, from mechanics to dialogue systems.' },
        { n: '04', title: 'AI integration', text: 'Machine learning models with PyTorch and AI-powered features where they actually save work.' },
      ],
    },
    work: {
      title: 'Selected work',
      all: 'All projects',
      items: [
        { tag: 'Team project · Fraunhofer FOKUS', title: 'SPELL Dashboard', text: 'Widget-based dashboard for visualising sensor data and coordinating volunteer first responders. I contributed to the interface; images show early mockups.', to: '/Programming' },
        { tag: 'Own project · Angular', title: 'Password Manager', text: 'Encrypted password management with an Angular frontend and Firebase.', to: '/Programming' },
        { tag: 'Own game · Unity', title: 'Arkmon', text: 'Monster RPG with tactical grid battles, branching dialogue and attacks that reshape the battlefield. In development.', to: '/Game-Development' },
        { tag: 'Website · Family business', title: 'Druckmanufaktur Stendal', text: 'New website for my father’s print shop: products, finishes and a clear path to a quote. Calm, warm and easy to read on mobile.', to: '/Programming' },
        { tag: 'Book design · Client work', title: 'Full Steam Through the Leagues', text: 'Typesetting and design of a 260-page football chronicle: newspaper clippings, photos, statistics and maps, made print-ready.', to: '/DigitalArt' },
        { tag: 'Writing · Novel in progress', title: 'Detective Good Fairy', text: 'A fairy-tale noir: the good fairy investigates where stories don’t end happily. My own writing project. Cover: AI-generated.', to: '/Pen-and-Paper' },
      ],
    },
    nda: {
      kicker: 'Under NDA',
      title: 'More client work',
      lead: 'Some of my work is covered by non-disclosure agreements. So here is just the outline, without clients, screenshots or internals.',
      items: [
        { tag: 'Eyewear', title: 'Configurator & custom AI model', text: 'Web-based configurator for spectacle lenses and an AI model I built and trained myself to automate lens centring.', stack: ['TypeScript', 'Web frontend', 'Computer vision', 'PyTorch'] },
        { tag: 'Print & production', title: 'Prepress automation', text: 'Automated production workflows for a print service provider: jobs run hands-free from intake to press, monitoring included.', stack: ['Enfocus Switch', 'Node.js', 'REST APIs', 'Monitoring'] },
      ],
    },
    reader: {
      kicker: 'Case study',
      title: 'Interactive reader pages for tabletop campaigns',
      lead: 'As a game master I wanted my group to stay in the story between sessions. Instead of scattered notes, every campaign gets its own reader page: a living book that grows with each session.',
      problemTitle: 'The problem',
      problem: 'Plot, characters and relationships end up spread across chats, PDFs and scraps of paper. Miss a session and you lose the thread.',
      solutionTitle: 'The solution',
      solution: 'One web page per campaign, which I extend after every session with my own workflow and share with all players.',
      features: [
        ['Unread markers', 'New scenes stay highlighted until you’ve read them.'],
        ['Character sheets', 'Stats and backstory of every player character at a glance.'],
        ['Index', 'Places, people and terms with cross-references.'],
        ['Relationship web', 'Who knows whom and who owes whom, shown visually.'],
      ],
      note: 'Taken from the crew page of a One Piece campaign: new wanted posters slap onto the wall as you scroll to them. Plot and contents of the running campaigns stay with the players.',
      showcase: { replay: 'Slap them up again', looks: 'Every campaign gets its own look', more: 'See all reader pages →' },
      demo: {
        title: 'The Bell of Mistford',
        chapter: 'Chapter 3',
        tabs: ['Story', 'Characters', 'Index', 'Web'],
        scenes: [
          { t: 'Arrival in the mist', unread: false },
          { t: 'The silent village', unread: false },
          { t: 'A bell without a clapper', unread: true },
          { t: 'Who rings at midnight?', unread: true },
        ],
        newLabel: 'new',
        excerpt: 'The tower was older than the village around it. And yet up there hung a bell that nobody had ever heard ring …',
      },
    },
    process: {
      title: 'How we work together',
      steps: [
        ['Get to know', 'We clarify the goal, the starting point and what “done” means.'],
        ['Plan', 'A manageable first step with a clear scope and time budget.'],
        ['Build', 'Regular check-ins so you see early where things are heading.'],
        ['Hand over', 'Clean code, short documentation and a proper handover.'],
      ],
    },
    contact: {
      title: 'Let’s talk about your project.',
      text: 'Drop me a short note about what you need. I’ll get back with a few questions and a suggestion for the next step.',
      mail: 'Send an email',
      linkedin: 'LinkedIn',
    },
    footer: 'Built with React.',
  },
};

export default proCopy;
