// Copy for the menu pages, in the same order as `nav` in i18n.js: sectors, how we work, pricing, about.
// Block keys: h (heading), p (paragraph), cols ([heading, text] side by side), items ([title, text] cards), plans (pricing offers; points are [group title, [perks]]), people (founders).
export const pages = {
  en: [
    {
      lead: 'Most of our work is with entertainment venues: clubs, bars and restaurants, theatres, live events and hospitality. We also take on projects from other businesses, when the problem is one we can solve well.',
      blocks: [
        {h: 'Where we work most', p: 'We know how a venue runs on a busy night: the door, the bar, the tables, the staff and the numbers at closing time. That is where our products come from.', items: [
          ['Clubs and nightlife', 'Guest lists, table bookings, door control and data on who comes back.'],
          ['Bars and restaurants', 'Digital menus, orders from the table, bookings and the reports that come out of them.'],
          ['Theatres', 'Seating, tickets and pages that stay with the audience before and after the show.'],
          ['Live events', 'Accreditation, entry flow, staff on site and numbers in real time.'],
          ['Hospitality and leisure', 'Bookings, guest services and the tools staff use every day.'],
          ['Event organisers', 'One place for planning, tickets, partners and results.'],
        ]},
        {h: 'Other businesses, too', p: 'Entertainment is where we started, not a fence. If your business has a process that still runs on paper, on spreadsheets or on five apps that don\'t talk to each other, we want to hear about it.', items: [
          ['Retail and services', 'Bookings, loyalty programmes and internal tools.'],
          ['Associations and clubs', 'Members, events and payments in one place.'],
          ['New ventures', 'A first product, built to be shown, tested and used.'],
        ]},
        {h: 'How we decide', p: 'We say yes when we can build something useful and look after it over time. If a project is not a fit, we tell you on the first call and, where we can, point you to someone better suited.'},
      ],
    },
    {
      lead: 'We build custom products, then we keep them running. Every project is designed around your business, and after launch we stay to update, maintain and improve it.',
      blocks: [
        {h: 'Custom, from the first line', p: 'We don\'t resell templates or force your work into someone else\'s software. We start from how you operate and build what fits it.', items: [
          ['Discovery', 'We meet you and the people who will use the product. We map the process and find where time and money get lost.'],
          ['Proposal', 'A written plan with scope, timeline and cost. You know what you get before anything starts.'],
          ['Design and build', 'Short cycles and frequent check-ins. You test real screens, not slides.'],
          ['Launch', 'We put it live, train your team and stay close during the first weeks.'],
        ]},
        {h: 'After launch: updates and maintenance', p: 'A product is never finished on launch day. We keep it secure, fast and in step with your business.', items: [
          ['Maintenance', 'Monitoring, backups, security updates and fixes, so everything keeps working.'],
          ['Updates', 'New features and changes as your needs grow, planned together.'],
          ['Support', 'A direct line to the people who built it. No ticket queues, no call centres.'],
        ]},
        {h: 'What you can expect from us', items: [
          ['Founders involved', 'The founders follow your project, from the first call to the latest update.'],
          ['Clear costs', 'Every piece of work is estimated before it starts.'],
          ['Your data stays yours', 'Products are built so the data belongs to your business.'],
        ]},
        {h: 'Security Audits', logos: [['Cloudflare', '/cloudflare.svg'], ['Aikido', '/aikido-mark.png']]},
      ],
    },
    {
      lead: 'Every project is different, so we price it on request. If you first need to understand what to build, ELX Consulting gives you a clear answer at a fixed price.',
      blocks: [
        {plans: [
          {name: 'Custom project', price: 'Price on request', cta: 'Request a quote', points: [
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
          {name: 'ELX Consulting', price: '$340', badge: 'Amortized if it becomes a project', featured: true, href: '/consulting', cta: 'Book a consultation', points: [
            ['The session', [
              'Private session about your business and goals',
              'A review of the tools and processes you use today',
              'Honest advice on what you need, and what you don\'t',
            ]],
            ['Deliverables', [
              'Written summary with next steps and indicative costs',
              'A map of where time and money get lost',
              'Clear priorities: what to build first, and what can wait',
              'An honest opinion, even if we are not the right fit',
            ]],
          ]},
        ]},
        {h: 'How we price a project', items: [
          ['Scope', 'What the product has to do, and for whom.'],
          ['Integrations', 'The tools and systems it has to work with.'],
          ['Timing', 'How soon you need it live.'],
          ['Care after launch', 'Whether maintenance and updates are included.'],
        ]},
        {h: 'No surprises', p: 'The price we agree is the price you pay. If the scope changes along the way, we estimate the change before doing the work.'},
      ],
    },
    {
      lead: 'ELX Entertainment builds digital products for entertainment venues and the businesses around them. Two founders started it, and the same two founders take part in and oversee every project.',
      blocks: [
        {cols: [['Mission', 'Give venues, and the people who run them, tools that truly help: products that are needed, that hold up in day-to-day operations and that work together.'], ['Vision', 'An entertainment industry where bookings, entry, orders, staff and numbers share one data layer, so the people in charge spend their time on guests, not on software.']]},
        {h: 'What we believe', items: [
          ['Useful and impressive', 'We build what solves a real problem, and we make it look good.'],
          ['Built to last', 'We stay after launch, because a product has to keep working.'],
          ['Straight talk', 'Clear costs, honest advice and a no when something isn\'t worth building.'],
        ]},
        {h: 'Two founders, one vision', p: 'You work directly with the people who created the vision.', people: true},
      ],
    },
  ],
  it: [
    {
      lead: "Lavoriamo soprattutto con i locali dell'intrattenimento: club, bar e ristoranti, teatri, eventi dal vivo e ospitalità. Accettiamo anche progetti di altre attività, quando il problema è uno che sappiamo risolvere bene.",
      blocks: [
        {h: 'Dove lavoriamo di più', p: 'Sappiamo come funziona un locale in una sera piena: la porta, il bar, i tavoli, lo staff e i numeri a fine serata. È da lì che nascono i nostri prodotti.', items: [
          ['Club e vita notturna', 'Liste, prenotazione tavoli, controllo ingressi e dati su chi torna.'],
          ['Bar e ristoranti', 'Menu digitali, ordini dal tavolo, prenotazioni e i report che ne derivano.'],
          ['Teatri', 'Posti, biglietti e pagine che accompagnano il pubblico prima e dopo lo spettacolo.'],
          ['Eventi dal vivo', 'Accrediti, flusso agli ingressi, staff sul posto e numeri in tempo reale.'],
          ['Ospitalità e tempo libero', 'Prenotazioni, servizi agli ospiti e gli strumenti che lo staff usa ogni giorno.'],
          ['Organizzatori di eventi', 'Un unico posto per pianificazione, biglietti, partner e risultati.'],
        ]},
        {h: 'Anche altre attività', p: "L'intrattenimento è da dove siamo partiti, non un recinto. Se la tua attività ha un processo che vive ancora su carta, su fogli di calcolo o su cinque app che non si parlano, vogliamo sentirlo.", items: [
          ['Negozi e servizi', 'Prenotazioni, programmi fedeltà e strumenti interni.'],
          ['Associazioni e circoli', 'Soci, eventi e pagamenti in un unico posto.'],
          ['Nuove imprese', 'Un primo prodotto, fatto per essere mostrato, provato e usato.'],
        ]},
        {h: 'Come decidiamo', p: 'Diciamo di sì quando possiamo costruire qualcosa di utile e seguirlo nel tempo. Se un progetto non fa per noi, te lo diciamo alla prima chiamata e, dove possiamo, ti indichiamo qualcuno più adatto.'},
      ],
    },
    {
      lead: "Costruiamo prodotti su misura e poi li teniamo in funzione. Ogni progetto nasce intorno alla tua attività e, dopo il lancio, restiamo per aggiornarlo, mantenerlo e migliorarlo.",
      blocks: [
        {h: 'Su misura, dalla prima riga', p: 'Non rivendiamo modelli e non adattiamo il tuo lavoro al software di qualcun altro. Partiamo da come operi e costruiamo ciò che ti serve.', items: [
          ['Analisi', 'Incontriamo te e chi userà il prodotto. Mappiamo il processo e troviamo dove si perdono tempo e soldi.'],
          ['Proposta', 'Un piano scritto con perimetro, tempi e costi. Sai cosa ottieni prima di iniziare.'],
          ['Progettazione e sviluppo', 'Cicli brevi e confronti frequenti. Provi schermate vere, non presentazioni.'],
          ['Lancio', 'Mettiamo tutto online, formiamo il tuo team e restiamo vicini nelle prime settimane.'],
        ]},
        {h: 'Dopo il lancio: aggiornamenti e manutenzione', p: 'Un prodotto non è mai finito il giorno del lancio. Lo teniamo sicuro, veloce e al passo con la tua attività.', items: [
          ['Manutenzione', 'Monitoraggio, backup, aggiornamenti di sicurezza e correzioni, perché tutto continui a funzionare.'],
          ['Aggiornamenti', 'Nuove funzioni e modifiche man mano che le esigenze crescono, pianificate insieme.'],
          ['Assistenza', 'Un contatto diretto con chi lo ha costruito. Niente ticket in coda, niente call center.'],
        ]},
        {h: 'Cosa puoi aspettarti da noi', items: [
          ['Fondatori coinvolti', 'I fondatori seguono il tuo progetto, dalla prima chiamata all\'ultimo aggiornamento.'],
          ['Costi chiari', 'Ogni lavoro viene stimato prima di iniziare.'],
          ['I dati restano tuoi', 'I prodotti sono costruiti perché i dati appartengano alla tua attività.'],
        ]},
        {h: 'Audit di sicurezza', logos: [['Cloudflare', '/cloudflare.svg'], ['Aikido', '/aikido-mark.png']]},
      ],
    },
    {
      lead: 'Ogni progetto è diverso, per questo il prezzo si valuta su richiesta. Se prima ti serve capire cosa costruire, ELX Consulting ti dà una risposta chiara a prezzo fisso.',
      blocks: [
        {plans: [
          {name: 'Progetto su misura', price: 'Prezzo su richiesta', cta: 'Richiedi un preventivo', points: [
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
          {name: 'ELX Consulting', price: '€290', badge: 'Ammortizzato se diventa un progetto', featured: true, href: '/consulting', cta: 'Prenota una consulenza', points: [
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
          ]},
        ]},
        {h: 'Come valutiamo un progetto', items: [
          ['Perimetro', 'Cosa deve fare il prodotto, e per chi.'],
          ['Integrazioni', 'Gli strumenti e i sistemi con cui deve lavorare.'],
          ['Tempi', 'Quando ti serve online.'],
          ['Cura dopo il lancio', 'Se manutenzione e aggiornamenti sono inclusi.'],
        ]},
        {h: 'Niente sorprese', p: 'Il prezzo concordato è il prezzo che paghi. Se il perimetro cambia strada facendo, stimiamo la modifica prima di fare il lavoro.'},
      ],
    },
    {
      lead: "ELX Entertainment costruisce prodotti digitali per i locali dell'intrattenimento e le attività che ci girano intorno. L'hanno fondata due persone, e le stesse due persone partecipano a ogni progetto e lo supervisionano.",
      blocks: [
        {cols: [['Missione', 'Dare ai locali, e a chi li gestisce, strumenti che aiutano davvero: prodotti che servono, che reggono nelle operazioni quotidiane e che lavorano insieme.'], ['Visione', "Un settore dell'intrattenimento in cui prenotazioni, ingressi, ordini, staff e numeri condividono un unico livello di dati, così chi gestisce dedica il tempo agli ospiti e non al software."]]},
        {h: 'In cosa crediamo', items: [
          ['Utile e d\'impatto', 'Costruiamo ciò che risolve un problema reale, e lo rendiamo bello.'],
          ['Fatto per durare', 'Restiamo dopo il lancio, perché un prodotto deve continuare a funzionare.'],
          ['Parlare chiaro', 'Costi chiari, consigli onesti e un no quando qualcosa non vale la pena.'],
        ]},
        {h: 'Due fondatori, una visione', p: 'Lavori direttamente con chi ha creato la visione.', people: true},
      ],
    },
  ],
};
