// Copy for the menu pages, in the same order as `nav` in i18n.js: sectors, how we work, pricing, about.
// Block keys: h (heading), p (paragraph), cols ([heading, text] side by side), items ([title, text] cards), plans (pricing offers; points are [group title, [perks]]), people (founders).
export const pages = {
  en: [
    {
      lead: 'Most of our work is with entertainment venues: clubs, bars and restaurants, theatres, live events and hospitality. We also take on projects from other businesses, when the problem is one we can solve well.',
      blocks: [
        {h: 'Where we work most', drop: true, items: [
          ['Clubs and nightlife', 'Guest lists, table bookings, door control and data on who comes back.', 'From the first guest list to the last entry, the whole night runs from one place. You see who booked, who arrived and who came back.', [['Guest lists', 'Each promoter and host works on their own list, and the door sees every name as it is added.'], ['Table bookings', 'Guests pick a table, and the floor knows what is reserved, for whom and at what time.'], ['Door control', 'Check people in from a phone and watch how full the room is while the night is on.'], ['Returning guests', 'See who comes back, how often and for which nights.'], ['Event pages', 'A page for each night, with the line-up, the times and a way to book.']]],
          ['Bars and restaurants', 'Digital menus, orders from the table, bookings and the reports that come out of them.', 'The menu, the orders and the bookings stay in step, so the room and the bar work from the same information and closing time comes with the numbers ready.', [['Digital menus', 'Change a price or mark a dish as finished once, and every guest sees it straight away.'], ['Orders', 'Guests order from their phone, and the order reaches the bar or the kitchen directly.'], ['Reports', 'What sold, when and at which tables, ready to read at the end of the day.'], ['Bookings', 'Tables booked online, with the number of guests and the time in one calendar.'], ['Staff screens', 'Each order shows its table and status to whoever has to prepare or serve it.']]],
          ['Theatres', 'Seating, tickets and pages that stay with the audience before and after the show.', 'It all works together, from the moment someone finds the performance to the days after the curtain falls.', [['Seating', 'A plan of the room where visitors choose their own seat.'], ['Tickets', 'Sold online or at the desk, and checked at the entrance from a phone.'], ['Show pages', 'Cast, running time and news for the audience before and after the performance.'], ['Programme', 'The whole season in one place, updated by your team.'], ['Audience messages', 'Tell ticket holders about times, changes and the next show.']]],
          ['Live events', 'Accreditation, entry flow, staff on site and numbers in real time.', 'Everyone on site has what they need, and you follow the event as it happens instead of counting afterwards.', [['Accreditation', 'Press, crew and guests apply online and receive the right pass.'], ['Entry flow', 'See how fast each entrance is moving and send staff where the queue is.'], ['Live numbers', 'Arrivals and sales on one screen, updated while the doors are open.'], ['Staff on site', 'Assign roles and areas, and reach the right people quickly.'], ['Tickets', 'Sell before the day and scan at the gate.']]],
          ['Hospitality and leisure', 'Bookings, guest services and the tools staff use every day.', 'Guests book and ask for what they need in a few taps, and staff find every request in the same tool they use all day.', [['Bookings', 'Rooms, courts, sessions or tables, with one calendar for the whole team.'], ['Guest services', 'Requests arrive with the room or the name attached, and nothing gets lost.'], ['Staff tools', 'Shifts, tasks and notes where the team already looks.'], ['Guest messages', 'Confirmations and reminders sent before the visit.'], ['Daily overview', 'Today\'s arrivals, bookings and open requests on one screen.']]],
          ['Event organisers', 'One place for planning, tickets, partners and results.', 'One place holds the plan, the tickets, the partners and the results, so each event starts from what you learned at the last one.', [['Planning', 'Timelines, tasks and owners for every step up to the day.'], ['Partners', 'Sponsors and suppliers with their agreements, contacts and deliveries.'], ['Results', 'Attendance, sales and feedback gathered for the next edition.'], ['Tickets', 'Set up ticket types and follow sales as they come in.'], ['Team access', 'Each person sees the parts of the event they work on.']]],
        ]},
        {h: 'Other businesses, too', p: 'Entertainment is where we started, not a fence. If your business has a process that still runs on paper, on spreadsheets or on five apps that don\'t talk to each other, we want to hear about it.', items: [
          ['Retail and services', 'Bookings, loyalty programmes and internal tools. Customers book and collect rewards from their phone, while your team sees orders, visits and daily numbers in one view.', 'Bring customers back'],
          ['Associations and clubs', 'Members, events and payments in one place. Sign-ups, renewals and event places are handled online, so your list is always up to date and every payment is easy to follow.', 'One place for members'],
          ['New ventures', 'A first product, built to be shown, tested and used. We shape the idea with you, build the core of it first and improve it with what real users tell you.', 'From idea to first users'],
        ]},
        {h: 'How we decide', links: [['Our values', '/about/#values'], ['How we price', '/pricing/#project']], p: 'We say yes when we can build something useful and look after it over time. If a project is not a fit, we tell you on the first call and, where we can, point you to someone better suited.'},
      ],
    },
    {
      lead: '',
      blocks: [
        {h: 'Custom,\nfrom the first line', soon: 'MCP coming soon', flow: true, terminal: ["$ elx init your-business", "Project created", "$ elx new --custom \"your business\"", "✓ Workflows mapped to how you operate", "✓ Screens designed for your brand", "$ elx build", "✓ build succeeded", "$ elx test", "✓ all tests passed", "$ elx deploy", "✓ deployed: your product is live"], p: 'Starting from how you operate, we build custom products, then we keep them running. Every project is designed around your business, and after launch we stay to update, maintain and improve it.', items: [
          ['Discovery', 'We meet you and the people who will use the product. We map the process and find where time and money get lost.', 'We learn how you work'],
          ['Proposal', 'A written plan with scope, timeline and cost. You know what you get before anything starts.', 'Everything in writing'],
          ['Design and build', 'Short cycles and frequent check-ins. You test real screens, not slides.', 'Test real screens'],
          ['Launch', 'We put it live, train your team and stay close during the first weeks.', 'Go live together'],
        ]},
        {h: 'After launch services:', arc: 'Launch', p: 'A product is never finished on launch day. We keep it secure, fast and in step with your business.', items: [
          ['Monitoring', 'We watch uptime, errors and speed, and step in before you notice a problem.'],
          ['Maintenance', 'Backups, security updates and fixes, so everything keeps working.'],
          ['Updating...', 'New features and changes as your needs grow, planned together.'],
          ['Support', 'A direct line to the people who built it. No ticket queues, no call centres.'],
        ]},
        {h: 'What you can expect from us', art: true, inputs: ['Your needs', 'Scope', 'Timeline'], bill: [['Cost defined', 'Before we start'], ['Work delivered', 'As agreed'], ['Invoice', 'Sent later']], items: [
          ['Founders involved', 'The founders follow your project until launch. They learn how your business works before anything is built, and review progress with you at each check-in. You confront with the people who build your product, so decisions are quick and nothing gets lost on the way.'],
          ['Clear costs', 'Every piece of work is estimated before it starts. You get the scope, timeline and cost in writing, and any change is estimated before we make it.'],
          ['Your data stays yours', 'Products are built so the data belongs to your business. Your customers, bookings and sales stay under your control, today and as you grow.'],
        ]},
        {h: 'Security Audits', logos: [['Cloudflare', '/cloudflare.svg'], ['Aikido', '/aikido-mark.png']]},
      ],
    },
    {
      lead: '',
      blocks: [
        {demo: {h: "Free demo", note: "No credit card required", listH: "Included features", points: ["A real product we have built", "Explore it at your own pace", "Online access, with support"], price: "$0", p: "Get access to something we have built.", cta: "Get a free demo", href: "/free-demo/"},
         plans: [
          {name: 'Custom project', desc: 'A product designed and built around how your business works, from the first idea to launch.', price: 'Price\non request', cta: 'Request a quote', points: [
            ['Before we start', [
              'Free first call',
              'Written proposal with scope, timeline and cost',
            ]],
            ['While we build', [
              'The product, built for your business',
              'Design shaped around your brand and your venue',
              'Short build cycles with frequent check-ins',
              'The founders involved until launch',
            ]],
            ['After launch', [
              'Training for your team at launch',
              'Maintenance and updates after launch',
              'Your data stays yours',
            ]],
          ]},
          {name: 'ELX Consulting', price: '$310', desc: 'A private session that gives you a clear answer on what to build, at a fixed price.', badge: 'Amortized if it becomes a project', featured: true, href: '/consulting/', cta: 'Book a consultation', points: [
            ['The session', [
              'Private session about your business and goals',
              'A review of the tools and processes you use today',
              'Honest advice on what you need, and what you don\'t',
            ]],
            ['Deliverables', [
              'Written summary with next steps and indicative costs',
              'A map of where time and money get\u00a0lost',
              'Clear priorities: what to build first, and what can wait',
              'An honest opinion, even if we are not the right fit',
            ]],
            ['Future prospect', [
              'A clear project overview that you decide whether to start building',
              'Scope, price and timeline in writing before work starts',
              'The fee is amortized into the project cost',
            ]],
          ]},
          {name: 'Private management', desc: 'We take over your existing product and keep it running, secure and improving.', price: 'Price\non request', cta: 'Request a quote', points: [
            ['Taking over', [
              'Free first call',
              'A review of the product you already have',
              'Written proposal with scope, timeline and cost',
            ]],
            ['Every day', [
              'Ongoing maintenance and support',
              'Monitoring of uptime, errors and speed',
              'Backups, security updates and fixes',
              'A direct support line',
            ]],
            ['Over time', [
              'New features as your business grows',
              'Your data stays yours',
            ]],
          ]},
        ]},
        {h: 'How we price a project', id: 'project', chips: [['Bookings', 'Check-in', 'Sales', 'Reports', 'Loyalty', 'Tickets', 'Tables', 'Menus', 'Orders', 'Payments', 'Shifts', 'Guest list', 'Events', 'Memberships', 'Gift cards', 'Stock', 'Reminders', 'Reviews', 'Waitlist', 'Invoices', 'Deposits', 'Access', 'Newsletter', 'Dashboard', 'Lockers', 'Seating', 'Vouchers', 'Analytics'], ['Bookings', 'Payments', 'Entry', 'Orders', 'Product', 'Connections'], ['Sec', 'Min', 'Hour', 'Day', 'Week', 'Month', 'Year'], ['Monitoring', 'Updates', 'Backups', 'Support']], items: [
          ['Scope', 'What the product has to do, and for whom. We start from the way your venue works today: who books, who checks in, who sells and who reads the numbers. Together we set what belongs in the first release and what can come later.'],
          ['Integrations', 'The tools and systems it has to work with. Bookings, payments, entry, orders and the software your team already uses each have their own connections. We list them at the start, so your data moves between them on its own.'],
          ['Timing', 'How soon you need it live. An opening night, a new season or a date already announced shapes the way we plan the work. We agree the milestones with you and show you progress in short cycles, so you know where the project stands.'],
          ['Care after launch', 'Whether maintenance and updates are included. After the launch we can keep watching over the product, fix what needs fixing, apply security updates and add features as your business grows. You choose how much support you want.'],
        ]},
        {h: 'No surprises', p: 'The price we agree is the price you pay. If the scope changes along the way, we estimate the change before doing the work.'},
      ],
    },
    {
      lead: 'ELX Entertainment builds digital products for entertainment venues and the businesses around them. Two founders started it, and the same two founders oversee every project.',
      blocks: [
        {id: 'values', cols: [['Mission', 'Give venues, and the people who run them, tools that truly help: products that are needed, that hold up in day-to-day operations and that work together.'], ['Vision', 'An entertainment industry where bookings, entry, orders, staff and numbers share one data layer, so the people in charge spend their time on guests, not on software.']]},
        {h: 'What we believe', cards: true, items: [
          ['Useful and impressive', 'We build what solves a real problem, and we make it look good. Every screen is designed around the people who use it, so the product is clear from the first day.', 'Value'],
          ['Built to last', 'We stay after launch, because a product has to keep working. We handle support and updates, and add features as your business grows.', 'Commitment'],
          ['Straight talk', 'Clear costs, honest advice and a no when something isn\'t worth building. You know what we will build, how long it takes and what it costs before we start.', 'Honesty'],
          ['Designed together', 'We work in short stages and show you every step. You try the product while it takes shape, and we adjust it together.', 'Collaboration'],
          ['Connected by design', 'Bookings, entry, orders, staff and numbers share one data layer, so your tools work together and you see the whole picture.', 'Integration'],
          ['Founder led', 'The two founders oversee every project. You talk directly with the people who make the decisions and follow the work. You can contact them and discuss your project at every stage.', 'Accountability'],
        ]},
        {h: 'Two founders, our leadership', p: 'You work directly with the people who created the vision.', people: true},
        {h: 'Work with us', p: 'Developers, designers and partners who care\nabout the entertainment world: write to us and tell us what you do.', mail: 'Get in touch'},
      ],
    },
  ],
  it: [
    {
      lead: "Lavoriamo soprattutto con i locali dell'intrattenimento: club, bar e ristoranti, teatri, eventi dal vivo e ospitalità. Accettiamo anche progetti di altre attività, quando il problema è uno che sappiamo risolvere bene.",
      blocks: [
        {h: 'Dove lavoriamo di più', drop: true, items: [
          ['Club e vita notturna', 'Liste, prenotazione tavoli, controllo ingressi e dati su chi torna.', 'Dalla prima lista all\'ultimo ingresso, tutta la serata si gestisce da un unico posto. Vedi chi ha prenotato, chi è arrivato e chi è tornato.', [['Liste', 'Ogni PR e host lavora sulla propria lista, e la porta vede ogni nome appena viene aggiunto.'], ['Tavoli', 'Gli ospiti scelgono il tavolo, e la sala sa cosa è prenotato, per chi e a che ora.'], ['Ingressi', 'Registri gli ingressi dal telefono e vedi quanto è pieno il locale durante la serata.'], ['Clienti abituali', 'Vedi chi torna, quanto spesso e in quali serate.'], ['Pagine evento', 'Una pagina per ogni serata, con line-up, orari e prenotazione.']]],
          ['Bar e ristoranti', 'Menu digitali, ordini dal tavolo, prenotazioni e i report che ne derivano.', 'Menu, ordini e prenotazioni restano allineati: sala e bar lavorano sulle stesse informazioni e a fine serata i numeri sono pronti.', [['Menu digitali', 'Cambi un prezzo o segni un piatto finito una volta sola, e tutti lo vedono subito.'], ['Ordini', 'Gli ospiti ordinano dal telefono, e l\'ordine arriva direttamente al bar o in cucina.'], ['Report', 'Cosa hai venduto, quando e a quali tavoli, da leggere a fine giornata.'], ['Prenotazioni', 'Tavoli prenotati online, con ospiti e orario in un unico calendario.'], ['Schermi staff', 'Ogni ordine mostra tavolo e stato a chi deve prepararlo o servirlo.']]],
          ['Teatri', 'Posti, biglietti e pagine che accompagnano il pubblico prima e dopo lo spettacolo.', 'Tutto lavora insieme, da quando il pubblico trova lo spettacolo ai giorni dopo il sipario.', [['Posti', 'Una pianta della sala in cui ognuno sceglie il proprio posto.'], ['Biglietti', 'Venduti online o in biglietteria, e controllati all\'ingresso con un telefono.'], ['Pagine', 'Cast, durata e notizie per il pubblico prima e dopo lo spettacolo.'], ['Programma', 'Tutta la stagione in un unico posto, aggiornata dal tuo team.'], ['Messaggi al pubblico', 'Avvisi chi ha il biglietto su orari, modifiche e prossimo spettacolo.']]],
          ['Eventi dal vivo', 'Accrediti, flusso agli ingressi, staff sul posto e numeri in tempo reale.', 'Chi è sul posto ha quello che serve, e tu segui l\'evento mentre succede invece di fare i conti dopo.', [['Accrediti', 'Stampa, troupe e ospiti fanno richiesta online e ricevono il pass giusto.'], ['Flusso ingressi', 'Vedi quanto scorre ogni ingresso e mandi lo staff dove c\'è la coda.'], ['Numeri dal vivo', 'Arrivi e vendite su un solo schermo, aggiornati a porte aperte.'], ['Staff sul posto', 'Assegni ruoli e aree, e raggiungi subito le persone giuste.'], ['Biglietti', 'Vendi prima del giorno e controlli al cancello.']]],
          ['Ospitalità e tempo libero', 'Prenotazioni, servizi agli ospiti e gli strumenti che lo staff usa ogni giorno.', 'Gli ospiti prenotano e chiedono ciò che serve in pochi tocchi, e lo staff trova ogni richiesta nello strumento che usa tutto il giorno.', [['Prenotazioni', 'Camere, campi, sessioni o tavoli, con un unico calendario per tutto il team.'], ['Servizi ospiti', 'Le richieste arrivano con camera o nome, e niente si perde.'], ['Staff', 'Turni, compiti e note dove il team guarda già.'], ['Messaggi agli ospiti', 'Conferme e promemoria inviati prima della visita.'], ['Giornata', 'Arrivi, prenotazioni e richieste aperte di oggi su un solo schermo.']]],
          ['Organizzatori di eventi', 'Un unico posto per pianificazione, biglietti, partner e risultati.', 'Un unico posto raccoglie il piano, i biglietti, i partner e i risultati, così ogni evento parte da ciò che hai imparato nel precedente.', [['Pianificazione', 'Tempi, compiti e responsabili per ogni passo fino al giorno.'], ['Partner', 'Sponsor e fornitori con accordi, contatti e consegne.'], ['Risultati', 'Presenze, vendite e riscontri raccolti per la prossima edizione.'], ['Biglietti', 'Crei i tipi di biglietto e segui le vendite man mano.'], ['Accessi del team', 'Ognuno vede le parti dell\'evento su cui lavora.']]],
        ]},
        {h: 'Anche altre attività', p: "L'intrattenimento è da dove siamo partiti, non un recinto. Se la tua attività ha un processo che vive ancora su carta, su fogli di calcolo o su cinque app che non si parlano, vogliamo sentirlo.", items: [
          ['Negozi e servizi', 'Prenotazioni, programmi fedeltà e strumenti interni. I clienti prenotano e raccolgono premi dal telefono, mentre il tuo team vede ordini, visite e numeri del giorno in un’unica vista.', 'Far tornare i clienti'],
          ['Associazioni e circoli', 'Soci, eventi e pagamenti in un unico posto. Iscrizioni, rinnovi e posti agli eventi si gestiscono online, così l’elenco è sempre aggiornato e ogni pagamento è facile da seguire.', 'Un posto per i soci'],
          ['Nuove imprese', 'Un primo prodotto, fatto per essere mostrato, provato e usato. Diamo forma all’idea con te, costruiamo prima il cuore del prodotto e lo miglioriamo con quello che dicono gli utenti veri.', 'Dall’idea ai primi utenti'],
        ]},
        {h: 'Come decidiamo', links: [['I nostri valori', '/about/#values'], ['Come valutiamo', '/pricing/#project']], p: 'Diciamo di sì quando possiamo costruire qualcosa di utile e seguirlo nel tempo. Se un progetto non fa per noi, te lo diciamo alla prima chiamata e, dove possiamo, ti indichiamo qualcuno più adatto.'},
      ],
    },
    {
      lead: '',
      blocks: [
        {h: 'Su misura,\ndalla prima riga', soon: 'MCP in arrivo', flow: true, terminal: ["$ elx init la-tua-attivita", "Progetto creato", "$ elx new --custom \"la tua attività\"", "✓ Flussi modellati su come lavori", "✓ Schermate disegnate sul tuo brand", "$ elx build", "✓ build riuscita", "$ elx test", "✓ tutti i test superati", "$ elx deploy", "✓ pubblicato: il tuo prodotto è online"], p: 'Partendo da come operi, costruiamo prodotti su misura e poi li teniamo in funzione. Ogni progetto nasce intorno alla tua attività e, dopo il lancio, restiamo per aggiornarlo, mantenerlo e migliorarlo.', items: [
          ['Analisi', 'Incontriamo te e chi userà il prodotto. Mappiamo il processo e troviamo dove si perdono tempo e soldi.', 'Capiamo come lavori'],
          ['Proposta', 'Un piano scritto con perimetro, tempi e costi. Sai cosa ottieni prima di iniziare.', 'Tutto per iscritto'],
          ['Progettazione e sviluppo', 'Cicli brevi e confronti frequenti. Provi schermate vere, non presentazioni.', 'Provi schermate vere'],
          ['Lancio', 'Mettiamo tutto online, formiamo il tuo team e restiamo vicini nelle prime settimane.', 'Online insieme'],
        ]},
        {h: 'Servizi dopo il lancio:', arc: 'Lancio', p: 'Un prodotto non è mai finito il giorno del lancio. Lo teniamo sicuro, veloce e al passo con la tua attività.', items: [
          ['Monitoraggio', 'Controlliamo disponibilità, errori e velocità, e interveniamo prima che tu te ne accorga.'],
          ['Manutenzione', 'Backup, aggiornamenti di sicurezza e correzioni, perché tutto continui a funzionare.'],
          ['Aggiornamento...', 'Nuove funzioni e modifiche man mano che le esigenze crescono, pianificate insieme.'],
          ['Assistenza', 'Un contatto diretto con chi lo ha costruito. Niente ticket in coda, niente call center.'],
        ]},
        {h: 'Cosa puoi aspettarti da noi', art: true, inputs: ['Esigenze', 'Ambito', 'Tempi'], bill: [['Costo definito', 'Prima di iniziare'], ['Lavoro consegnato', 'Come concordato'], ['Fattura', 'Emessa dopo']], items: [
          ['Fondatori coinvolti', 'I fondatori seguono il tuo progetto fino al lancio. Imparano come lavora la tua attività prima di costruire qualsiasi cosa e rivedono con te i progressi a ogni incontro. Ti confronti con chi costruisce il tuo prodotto, così le decisioni sono rapide e nulla si perde per strada.'],
          ['Costi chiari', 'Ogni lavoro viene stimato prima di iniziare. Ricevi per iscritto ambito, tempi e costo, e ogni modifica viene stimata prima di essere realizzata.'],
          ['I dati restano tuoi', 'I prodotti sono costruiti perché i dati appartengano alla tua attività. Clienti, prenotazioni e vendite restano sotto il tuo controllo, oggi e mentre cresci.'],
        ]},
        {h: 'Audit di sicurezza', logos: [['Cloudflare', '/cloudflare.svg'], ['Aikido', '/aikido-mark.png']]},
      ],
    },
    {
      lead: '',
      blocks: [
        {demo: {h: "Demo gratuita", note: "Senza carta di credito", listH: "Funzionalità incluse", points: ["Un vero prodotto fatto da noi", "Esploralo con i tuoi tempi", "Accesso online, con supporto"], price: "€0", p: "Accedi a un nostro prodotto.", cta: "Ottieni la demo", href: "/it/free-demo/"},
         plans: [
          {name: 'Progetto su misura', desc: 'Un prodotto progettato e costruito intorno a come lavora la tua attività, dalla prima idea al lancio.', price: 'Prezzo\nsu richiesta', cta: 'Richiedi un preventivo', points: [
            ['Prima di iniziare', [
              'Prima chiamata gratuita',
              'Proposta scritta con perimetro, tempi e costi',
            ]],
            ['Durante lo sviluppo', [
              'Il prodotto, costruito per la tua attività',
              'Design costruito sul tuo brand e sul tuo locale',
              'Cicli di sviluppo brevi con confronti frequenti',
              'I fondatori coinvolti fino al lancio',
            ]],
            ['Dopo il lancio', [
              'Formazione del tuo team al lancio',
              'Manutenzione e aggiornamenti dopo il lancio',
              'I tuoi dati restano tuoi',
            ]],
          ]},
          {name: 'ELX Consulting', price: '€290', desc: 'Una sessione privata che ti dà una risposta chiara su cosa costruire, a prezzo fisso.', badge: 'Ammortizzato se diventa un progetto', featured: true, href: '/consulting/', cta: 'Prenota una consulenza', points: [
            ['La sessione', [
              'Sessione privata sulla tua attività e sui tuoi obiettivi',
              'Un\'analisi degli strumenti e dei processi che usi oggi',
              'Consigli onesti su cosa ti serve, e cosa no',
            ]],
            ['Cosa ricevi', [
              'Riepilogo scritto con prossimi passi e costi indicativi',
              'Una mappa di dove si perdono tempo e soldi',
              'Priorità chiare: cosa costruire prima e cosa può aspettare',
              'Un parere onesto, anche se non siamo la scelta giusta',
            ]],
            ['Prospettiva futura', [
              'Una panoramica chiara del progetto: decidi tu se iniziare a realizzarlo',
              'Ambito, prezzo e tempi per iscritto prima di iniziare',
              'Il costo della consulenza è ammortizzato nel costo del progetto',
            ]],
          ]},
          {name: 'Gestione privata', desc: 'Prendiamo in carico il tuo prodotto esistente e lo teniamo attivo, sicuro e in miglioramento.', price: 'Prezzo\nsu richiesta', cta: 'Richiedi un preventivo', points: [
            ['Presa in carico', [
              'Prima chiamata gratuita',
              'Analisi del prodotto che hai già',
              'Proposta scritta con perimetro, tempi e costi',
            ]],
            ['Ogni giorno', [
              'Manutenzione e assistenza continue',
              'Controllo di disponibilità, errori e velocità',
              'Backup, aggiornamenti di sicurezza e correzioni',
              'Una linea di assistenza diretta',
            ]],
            ['Nel tempo', [
              'Nuove funzioni man mano che la tua attività cresce',
              'I tuoi dati restano tuoi',
            ]],
          ]},
        ]},
        {h: 'Come valutiamo un progetto', id: 'project', chips: [['Prenotazioni', 'Check-in', 'Vendite', 'Report', 'Fedeltà', 'Biglietti', 'Tavoli', 'Menu', 'Ordini', 'Pagamenti', 'Turni', 'Lista ospiti', 'Eventi', 'Abbonamenti', 'Buoni regalo', 'Magazzino', 'Promemoria', 'Recensioni', 'Lista d’attesa', 'Fatture', 'Caparre', 'Accessi', 'Newsletter', 'Cruscotto', 'Armadietti', 'Posti', 'Voucher', 'Analisi'], ['Prenotazioni', 'Pagamenti', 'Ingressi', 'Ordini', 'Prodotto', 'Collegamenti'], ['Sec', 'Min', 'Ora', 'Giorno', 'Settimana', 'Mese', 'Anno'], ['Controllo', 'Aggiornamenti', 'Backup', 'Assistenza']], items: [
          ['Perimetro', 'Cosa deve fare il prodotto, e per chi. Partiamo da come lavora oggi il tuo locale: chi prenota, chi fa il check-in, chi vende e chi legge i numeri. Insieme stabiliamo cosa entra nella prima versione e cosa può arrivare dopo.'],
          ['Integrazioni', 'Gli strumenti e i sistemi con cui deve funzionare. Prenotazioni, pagamenti, ingressi, ordini e i software che il tuo team usa già hanno ognuno i propri collegamenti. Li elenchiamo all’inizio, così i dati passano da uno all’altro da soli.'],
          ['Tempi', 'Entro quando ti serve online. Una serata di apertura, una nuova stagione o una data già annunciata decidono come pianifichiamo il lavoro. Concordiamo con te le tappe e ti mostriamo i progressi in cicli brevi, così sai a che punto siamo.'],
          ['Cura dopo il lancio', 'Se manutenzione e aggiornamenti sono inclusi. Dopo il lancio possiamo continuare a seguire il prodotto, correggere ciò che serve, applicare gli aggiornamenti di sicurezza e aggiungere funzioni mentre la tua attività cresce. Scegli tu quanta assistenza avere.'],
        ]},
        {h: 'Niente sorprese', p: 'Il prezzo concordato è il prezzo che paghi. Se il perimetro cambia strada facendo, stimiamo la modifica prima di fare il lavoro.'},
      ],
    },
    {
      lead: "ELX Entertainment costruisce prodotti digitali per il mondo dell'intrattenimento e le attività che ci girano intorno. L'hanno fondata due persone, e le stesse due persone supervisionano ogni progetto.",
      blocks: [
        {id: 'values', cols: [['Missione', 'Dare ai locali, e a chi li gestisce, strumenti che aiutano davvero: prodotti che servono, che reggono nelle operazioni quotidiane e che lavorano insieme.'], ['Visione', "Un settore dell'intrattenimento in cui prenotazioni, ingressi, ordini, staff e numeri condividono un unico livello di dati, così chi gestisce dedica il tempo agli ospiti e non al software."]]},
        {h: 'In cosa crediamo', cards: true, items: [
          ['Utile e d\'impatto', 'Costruiamo ciò che risolve un problema reale, e lo rendiamo bello. Ogni schermata è pensata per chi la usa, così il prodotto è chiaro dal primo giorno.', 'Valore'],
          ['Fatto per durare', 'Restiamo dopo il lancio, perché un prodotto deve continuare a funzionare. Ci occupiamo di assistenza e aggiornamenti, e aggiungiamo funzioni quando l\'attività cresce.', 'Impegno'],
          ['Parlare chiaro', 'Costi chiari, consigli onesti e un no quando qualcosa non vale la pena. Sai cosa costruiamo, in quanto tempo e a quale costo prima di iniziare.', 'Onestà'],
          ['Progettato insieme', 'Lavoriamo per tappe brevi e ti mostriamo ogni passo. Provi il prodotto mentre prende forma e lo sistemiamo insieme.', 'Collaborazione'],
          ['Connesso per scelta', 'Prenotazioni, ingressi, ordini, personale e numeri condividono un unico livello di dati, così i tuoi strumenti lavorano insieme e vedi il quadro completo.', 'Integrazione'],
          ['Guidato dai fondatori', 'I due fondatori supervisionano ogni progetto. Parli direttamente con chi prende le decisioni e segue il lavoro. Puoi contattarli e discutere del tuo progetto in ogni fase.', 'Responsabilità'],
        ]},
        {h: 'Due fondatori, la nostra guida', p: 'Lavori direttamente con chi ha creato la visione.', people: true},
        {h: 'Lavora con noi', p: 'Sviluppatori, designer e partner che hanno a cuore\nil mondo dell\'intrattenimento: scrivici e raccontaci cosa fai.', mail: 'Scrivici'},
      ],
    },
  ],
};
