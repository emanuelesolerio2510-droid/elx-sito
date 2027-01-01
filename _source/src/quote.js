// shorthands for the kinds of question; the price of a number is per step above 1
const num = (short, it, usual, price, ask, askIt) => [short, it, 1, 99, usual, price, ask, askIt];
const yn = (ask, askIt, price, short, it) => [ask, askIt, price, short, it];
const pick = (short, it, ask, askIt, options) => [short, it, options, ask, askIt];
// several answers allowed: the prices add up, plus `extra` for each answer after the first
const many = (short, it, ask, askIt, options, extra = 0) => [short, it, options, ask, askIt, extra];
// ticking one of these clears the others
export const ALONE = ['No login', 'No payments', 'None', 'Nothing yet', 'Not sure'];

// an answer that needs another product also asks, on the same step: do you have it, or do we build it?
// `have` prices connecting it, `build` prices making it; `on` limits which options need it; `own` gives an option its own [have, build]
// each selected option has its own answer, unless `one`: then a single product stands behind them all and `ask` names it
const linked = (q, link) => Object.assign(q, {link: {have: 900, build: 3000, ...link}});
export const LINK = [['We have it', 'Ce l’ho già'], ['Build it for us', 'Da creare']];

const LANGS = num('Languages', 'Lingue', 1, 500, 'How many languages?', 'Quante lingue?');
const DESIGN = yn('Should we create the design?', 'Dobbiamo creare noi il design?', 1500, 'Design', 'Design');
const LOGIN = many('Sign-in', 'Accesso', 'How should people sign in?', 'Come devono accedere gli utenti?', [['No login', 'Nessun accesso', 0], ['Email and password', 'Email e password', 600], ['Google or Apple', 'Google o Apple', 900], ['Company account (Microsoft or Google)', 'Account aziendale (Microsoft o Google)', 1800]]);
const ROLES = num('User types', 'Tipi di utente', 1, 700, 'How many types of user will there be, such as customers, staff and managers?', 'Quanti tipi di utente ci saranno, ad esempio clienti, staff e responsabili?');
const PEOPLE = pick('People', 'Persone', 'How many people will use it?', 'Quante persone la useranno?', [['Up to 100', 'Fino a 100', 0], ['101–1,000', '101–1.000', 600], ['1,001–10,000', '1.001–10.000', 2000], ['More than 10,000', 'Oltre 10.000', 5000], ['Not sure', 'Non so', 600]]);
const PAY = (one, sub) => many('Payments', 'Pagamenti', 'Will people pay in it?', 'Si pagherà al suo interno?', [['No payments', 'Nessun pagamento', 0], ['One-off', 'Singoli', one], ['Subscriptions', 'Abbonamenti', sub]]);
const DATA = pick('Data size', 'Quantità di dati', 'Roughly how many customers, orders or bookings will it store?', 'Quanti clienti, ordini o prenotazioni dovrà conservare, all’incirca?', [['Up to 999', 'Fino a 999', 0], ['1,000–99,999', '1.000–99.999', 800], ['100,000 or more', '100.000 o più', 3000], ['Not sure', 'Non so', 800]]);
const SYSTEMS = linked(many('Connections', 'Collegamenti', 'Which systems should it connect to?', 'Con quali sistemi deve comunicare?', [['None', 'Nessuno', 0], ['Till or booking system', 'Cassa o prenotazioni', 0], ['Accounting or invoicing', 'Contabilità o fatture', 0], ['Calendar or email', 'Calendario o email', 0], ['Other software', 'Altro software', 0], ['Not sure', 'Non so', 0]]), {});
const ADMIN = yn('Will your team need to manage users, content or orders?', 'Il team dovrà gestire utenti, contenuti o ordini?', 1500, 'Admin panel', 'Pannello di gestione');
const MOVE = yn('Do you have existing records to import?', 'Ci sono dati esistenti da importare?', 1200, 'Data import', 'Importazione dati');
const CLEAN = pick('Cleaning', 'Pulizia', 'Does the current data contain duplicates or errors?', 'I dati attuali contengono doppioni o errori?', [['Yes', 'Sì', 900], ['No', 'No', 0], ['Not sure', 'Non so', 500]]);
const OFFLINE = yn('Must it work without internet?', 'Deve funzionare senza internet?', 2500, 'Offline', 'Offline');

// PLACEHOLDER RATES in euro, not approved prices: replace before publishing.
// per page: [base, ...questions]; number = [en, it, min, max, usual, price per step above min, question, domanda], yes/no = [en, it, price, short, breve], choice = [short, breve, [[en, it, price]], question, domanda, extra if several answers]
export const RATES = {
  'mobile-apps': [2500,
    many('Platforms', 'Piattaforme', 'Which platforms should the app support?', 'Quali piattaforme deve supportare l’app?', [['iPhone', 'iPhone', 0], ['Android', 'Android', 0]], 2500),
    PEOPLE,
    LOGIN,
    ROLES,
    many('Features', 'Funzioni', 'What should the app include?', 'Cosa deve includere l’app?', [['None', 'Nessuna', 0], ['Notifications', 'Notifiche', 600], ['Links to other sites or apps', 'Link ad altri siti o app', 100], ['Live chat', 'Chat dal vivo', 2000], ['Live location', 'Posizione in tempo reale', 2500], ['Photos or video', 'Foto o video', 2000], ['AI features', 'Funzioni AI', 4000], ['Use without internet', 'Uso senza internet', 2500]]),
    PAY(1800, 3000),
    SYSTEMS,
    num('Screens', 'Schermate', 10, 350, 'Roughly how many different screens will the app have?', 'Quante schermate diverse avrà l’app, all’incirca?'),
    DATA,
    ADMIN,
    MOVE,
    LANGS,
    DESIGN],
  'web-platforms': [2000,
    many('Kind', 'Tipo', 'What kind of platform do you need?', 'Che tipo di piattaforma serve?', [['Customer portal', 'Area clienti', 0], ['Booking or orders', 'Prenotazioni o ordini', 800], ['Internal dashboard', 'Cruscotto interno', 0], ['Marketplace', 'Marketplace', 5000], ['Something else', 'Altro', 0]]),
    num('Screens', 'Schermate', 10, 300, 'Roughly how many different screens will the platform have?', 'Quante schermate diverse avrà la piattaforma, all’incirca?'),
    PEOPLE,
    LOGIN,
    ROLES,
    many('Features', 'Funzioni', 'Does it need any of these?', 'Serve una di queste funzioni?', [['None', 'Nessuna', 0], ['Live chat or instant updates', 'Chat o aggiornamenti in tempo reale', 2000], ['File uploads', 'Caricamento file', 800], ['AI features', 'Funzioni AI', 4000]]),
    PAY(1500, 2800),
    SYSTEMS,
    ADMIN,
    MOVE,
    LANGS,
    DESIGN],
  'custom-software': [1800,
    many('Scope', 'Ambito', 'What should the software handle?', 'Cosa deve gestire il software?', [['Bookings', 'Prenotazioni', 1500], ['Sales and payments', 'Vendite e pagamenti', 1800], ['Customers', 'Clienti', 1200], ['Staff and shifts', 'Personale e turni', 1500], ['Stock and orders', 'Magazzino e ordini', 2000], ['Something else', 'Altro', 1500]]),
    many('Used on', 'Dove si usa', 'Where will it be used?', 'Dove verrà usato?', [['Computer', 'Computer', 0], ['Phone', 'Telefono', 1200], ['Tablet', 'Tablet', 800]]),
    ROLES,
    SYSTEMS,
    yn('Do you need reports and charts?', 'Servono report e grafici?', 1500, 'Reports and charts', 'Report e grafici'),
    yn('Should it send messages or reminders automatically?', 'Deve inviare messaggi o promemoria in automatico?', 1500, 'Automation', 'Automazioni'),
    OFFLINE,
    MOVE],
  // calibrated on a real sale: one page, a contact request, our design and text, their photos = 600 euro + 70 a month, ELX keeps the code
  websites: [500,
    // the answer also fills in the number of pages, asked next
    Object.assign(pick('Type', 'Tipo', 'What kind of website do you need?', 'Che tipo di sito ti serve?', [['Landing page / Funnel', 'Landing page / Funnel', 0], ['E-commerce', 'E-commerce', 400], ['Complex website', 'Sito complesso', 5700]]), {pages: ['1', '6', '12']}),
    num('Pages', 'Pagine', 6, 50, 'How many pages do you need?', 'Quante pagine servono?'),
    linked(many('Online', 'Online', 'What should visitors be able to do online?', 'Cosa devono poter fare i visitatori online?', [['None', 'Nessuna', 0], ['Send a request', 'Inviare una richiesta', 0], ['Book', 'Prenotare', 200], ['Buy products', 'Acquistare prodotti', 450]]), {have: 270, build: 900, own: {'Send a request': [100, 200]}, on: ['Send a request', 'Book', 'Buy products'], as: {'Send a request': ['Request form', 'Modulo di richiesta'], Book: ['Booking system', 'Sistema di prenotazione'], 'Buy products': ['Online shop', 'Negozio online']}}),
    // only asked when the site sells: an e-commerce type, or "Buy products" ticked
    Object.assign(pick('Shop size', 'Prodotti', 'How many products will you sell online?', 'Quanti prodotti venderai online?', [['None', 'Nessuno', 0], ['Up to 50', 'Fino a 50', 150], ['51–500', '51–500', 450], ['More than 500', 'Oltre 500', 1000], ['Not sure', 'Non so', 150]]), {when: (v) => v[0] === 1 || [v[2] ?? []].flat().includes(3)}),
    many('Photo and video', 'Foto e video', 'Do you need us to produce photos or video?', 'Dobbiamo realizzare noi foto o video?', [['None', 'Nessuno', 0], ['Photos', 'Foto', 200], ['Video', 'Video', 300]]),
    yn('Do you need us to write the text?', 'Scriviamo noi i testi?', 180, 'Writing', 'Testi'),
    Object.assign([...LANGS], {5: 150}),
    Object.assign([...DESIGN], {2: 300})],
  'operations-tools': [1500,
    many('Scope', 'Ambito', 'What should it handle?', 'Cosa deve gestire?', [['Orders and requests', 'Ordini e richieste', 1500], ['Task lists', 'Liste di attività', 900], ['Staff shifts', 'Turni del personale', 1200], ['Stock', 'Magazzino', 1500], ['Something else', 'Altro', 900]]),
    num('Venues', 'Locali', 1, 500, 'How many venues will use it?', 'Quanti locali lo useranno?'),
    many('Used on', 'Dove si usa', 'What will staff use it on?', 'Su cosa lo userà lo staff?', [['Phones', 'Telefoni', 800], ['Tablets', 'Tablet', 500], ['Computers', 'Computer', 0]]),
    SYSTEMS,
    OFFLINE],
  'integrations-and-apis': [400,
    // connecting takes at least two systems
    Object.assign(linked(num('Systems', 'Sistemi', 2, 900, 'How many systems need connecting?', 'Quanti sistemi vanno collegati?'), {as: ['Your systems', 'I tuoi sistemi', 'Missing system', 'Sistema mancante'], have: 0, ask: ['Do you have all of them, or should we build one?', 'Li hai già tutti o ne creiamo uno noi?']}), {floor: 2}),
    many('Information', 'Informazioni', 'What information should they share?', 'Quali informazioni devono condividere?', [['Sales and payments', 'Vendite e pagamenti', 500], ['Bookings', 'Prenotazioni', 400], ['Customers', 'Clienti', 400], ['Stock', 'Magazzino', 500], ['Something else', 'Altro', 400]]),
    pick('Direction', 'Direzione', 'Which way should the data move?', 'In che direzione passano i dati?', [['One way', 'Un senso', 0], ['Both ways', 'Due sensi', 800], ['Not sure', 'Non so', 400]]),
    pick('Timing', 'Tempi', 'How fresh must the data be?', 'Quanto devono essere aggiornati i dati?', [['Once a day', 'Una volta al giorno', 0], ['Every hour', 'Ogni ora', 300], ['Instantly', 'Subito', 1000]]),
    pick('APIs', 'API', 'Can your systems connect to other software (API)?', 'I sistemi in uso possono collegarsi ad altri software (API)?', [['All of them', 'Tutti', 0], ['Some of them', 'Alcuni', 1000], ['None', 'Nessuno', 2500], ['Not sure', 'Non so', 800]]),
    yn('Will other companies need to connect to your system?', 'Altre aziende dovranno collegarsi al tuo sistema?', 2000, 'Your own API', 'API tua')],
  'analytics-and-reporting': [900,
    num('Sources', 'Fonti', 2, 700, 'How many systems or files do the figures come from?', 'Da quanti sistemi o file arrivano i dati?'),
    many('Tracked', 'Monitorati', 'What do you want to track?', 'Cosa vuoi monitorare?', [['Sales', 'Vendite', 400], ['Customers', 'Clienti', 400], ['Busy and quiet times', 'Orari di punta', 400], ['Staff', 'Personale', 400], ['Costs', 'Costi', 400]]),
    yn('Should reports be emailed to you automatically?', 'I report devono arrivare via email in automatico?', 400, 'Scheduled reports', 'Report automatici'),
    pick('Refresh', 'Aggiornamento', 'How often should figures update?', 'Ogni quanto si aggiornano i numeri?', [['Once a day', 'Una volta al giorno', 0], ['Every hour', 'Ogni ora', 500], ['Live', 'In tempo reale', 1500]]),
    yn('Do you want forecasts?', 'Vuoi previsioni?', 2000, 'Forecasts', 'Previsioni')],
  'customer-experience': [900,
    many('Messages', 'Messaggi', 'Which messages should customers receive?', 'Quali messaggi devono ricevere i clienti?', [['None', 'Nessuno', 0], ['Confirmations and reminders', 'Conferme e promemoria', 500], ['Review requests', 'Richieste di recensione', 400], ['Offers and news', 'Offerte e novità', 400]]),
    many('Channels', 'Canali', 'How should messages reach them?', 'Come devono riceverli?', [['None', 'Nessuno', 0], ['Email', 'Email', 300], ['SMS', 'SMS', 500], ['WhatsApp', 'WhatsApp', 800], ['App notifications', 'Notifiche app', 600]]),
    pick('Customers', 'Clienti', 'How many customers do you have?', 'Quanti clienti hai?', [['Up to 500', 'Fino a 500', 0], ['501–5,000', '501–5.000', 400], ['5,001–50,000', '5.001–50.000', 1200], ['More than 50,000', 'Oltre 50.000', 3000], ['Not sure', 'Non so', 400]]),
    pick('Loyalty', 'Fedeltà', 'Do you want a loyalty programme?', 'Vuoi un programma fedeltà?', [['No', 'No', 0], ['Points', 'Punti', 1500], ['Levels and rewards', 'Livelli e premi', 2500]]),
    linked(yn('Should customers book or reserve online?', 'I clienti prenotano online?', 700, 'Bookings', 'Prenotazioni'), {as: ['Booking system', 'Sistema di prenotazione'], ask: ['Do you already have a booking system, or should we build it?', 'Hai già un sistema di prenotazione o lo creiamo noi?']}),
    SYSTEMS],
  automations: [300,
    num('Tasks', 'Attività', 3, 450, 'How many repetitive tasks do you want automated?', 'Quante attività ripetitive vuoi automatizzare?'),
    pick('Steps', 'Passaggi', 'How many steps does a typical task have?', 'Quanti passaggi ha un’attività tipica?', [['Up to 3 steps', 'Fino a 3 passaggi', 0], ['4 to 6 steps', 'Da 4 a 6 passaggi', 500], ['More than 6', 'Più di 6', 1200]]),
    linked(num('Tools', 'Strumenti', 2, 500, 'How many different tools do these tasks use?', 'Quanti strumenti diversi usano queste attività?'), {as: ['Your tools', 'I tuoi strumenti', 'Missing tool', 'Strumento mancante'], have: 0, ask: ['Do you have these tools, or should we build one?', 'Hai già questi strumenti o ne creiamo uno noi?']}),
    yn('Should someone approve steps before they run?', 'Qualcuno deve approvare i passaggi prima che partano?', 600, 'Approval', 'Approvazione'),
    yn('Do you want AI to read or sort messages?', 'Vuoi che l’AI legga o smisti i messaggi?', 1500, 'AI', 'AI')],
  'secure-infrastructure': [700,
    num('Services', 'Servizi', 3, 400, 'How many websites, apps or systems need protecting?', 'Quanti siti, app o sistemi vanno protetti?'),
    many('Hosting', 'Hosting', 'Where do the services run today?', 'Dove girano oggi i servizi?', [['Cloud', 'Cloud', 0], ['Own server', 'Server proprio', 800], ['Not sure', 'Non so', 500]], 400),
    yn('Do you store sensitive data, such as health details or ID documents?', 'Conservi dati sensibili, come dati sanitari o documenti d’identità?', 900, 'Sensitive data', 'Dati sensibili'),
    pick('Backups', 'Backup', 'Do you already have automatic backups?', 'Hai già backup automatici?', [['Yes', 'Sì', 0], ['No', 'No', 600], ['Not sure', 'Non so', 300]]),
    yn('Do you need a security audit first?', 'Serve prima un audit di sicurezza?', 1500, 'Audit', 'Audit'),
    pick('Certification', 'Certificazione', 'Do clients or regulators require a security certification?', 'Clienti o autorità richiedono una certificazione di sicurezza?', [['No', 'No', 0], ['Yes', 'Sì', 2000], ['Not sure', 'Non so', 500]])],
  'design-systems': [800,
    pick('Components', 'Componenti', 'How complete should the set be?', 'Quanto deve essere completo il sistema?', [['Essentials: buttons, forms, cards', 'Essenziale: pulsanti, moduli, schede', 900], ['Full set: also menus, tables, charts', 'Completo: anche menu, tabelle, grafici', 3000], ['Not sure', 'Non so', 1800]]),
    num('Brands', 'Marchi', 1, 900, 'How many brands should it cover?', 'Quanti marchi deve coprire?'),
    yn('Do you need a visual identity created?', 'Serve creare l’identità visiva?', 600, 'Identity', 'Identità'),
    yn('Do you need it in code, ready for developers?', 'Serve anche in codice, pronto per gli sviluppatori?', 2000, 'Code', 'Codice'),
    pick('Restyle', 'Restyling', 'How many existing screens should we restyle?', 'Quante schermate esistenti vanno rinnovate?', [['None', 'Nessuna', 0], ['Up to 10', 'Fino a 10', 900], ['11–30', '11–30', 2200], ['More than 30', 'Oltre 30', 4000], ['Not sure', 'Non so', 900]])],
  'support-and-maintenance': [100,
    pick('Changes', 'Modifiche', 'How often do you expect to need changes?', 'Con quale frequenza prevedi modifiche?', [['Rarely', 'Raramente', 100], ['A few times a month', 'Qualche volta al mese', 350], ['Every week', 'Ogni settimana', 900], ['Not sure', 'Non so', 350]]),
    many('Kind', 'Tipo', 'What should we look after?', 'Cosa dobbiamo seguire?', [['Website', 'Sito', 0], ['App', 'App', 100], ['Software', 'Software', 150]]),
    pick('Built by', 'Realizzato da', 'Did we build it?', 'L’abbiamo realizzato noi?', [['Yes', 'Sì', 0], ['No', 'No', 150], ['Only part of it', 'Solo in parte', 100]]),
    pick('Response', 'Risposta', 'How fast should we reply?', 'Entro quanto dobbiamo rispondere?', [['Two working days', 'Due giorni lavorativi', 0], ['Next working day', 'Il giorno lavorativo dopo', 100], ['Within hours', 'Entro poche ore', 300]]),
    yn('Do you need cover on evenings and weekends?', 'Serve assistenza la sera e nel weekend?', 250, 'Out of hours', 'Fuori orario')],
  databases: [600,
    many('Records', 'Dati', 'What do you need to keep track of?', 'Cosa devi registrare?', [['Customers', 'Clienti', 200], ['Bookings', 'Prenotazioni', 300], ['Orders', 'Ordini', 300], ['Products', 'Prodotti', 200], ['Staff', 'Personale', 200], ['Something else', 'Altro', 200]]),
    many('Today', 'Oggi', 'Where is the data today?', 'Dove si trovano oggi i dati?', [['Nothing yet', 'Ancora nessun dato', 0], ['Spreadsheets', 'Fogli di calcolo', 300], ['Paper', 'Carta', 1200], ['Existing software', 'Software esistente', 600]]),
    DATA,
    ROLES,
    CLEAN,
    yn('Do you need screens to search and edit records?', 'Servono schermate per cercare e modificare?', 1500, 'Screens', 'Schermate'),
    SYSTEMS],
  'data-sharing': [800,
    num('Partners', 'Partner', 2, 200, 'How many partners or teams need access?', 'Quanti partner o team devono accedere?'),
    num('Reports', 'Report', 2, 500, 'How many different reports or lists will you share?', 'Quanti report o elenchi diversi condividerai?'),
    linked(num('Sources', 'Fonti', 1, 600, 'How many systems does the data come from?', 'Da quanti sistemi arrivano i dati?'), {as: ['Your data systems', 'I tuoi sistemi dati', 'Data source system', 'Sistema per i dati'], have: 0, ask: ['Do you have these systems, or should we build one?', 'Hai già questi sistemi o ne creiamo uno noi?']}),
    many('Format', 'Formato', 'How should they receive it?', 'Come devono riceverli?', [['A web page', 'Una pagina web', 800], ['Files', 'File', 0], ['Direct link to their software', 'Collegamento diretto al loro software', 1500]], 200),
    pick('Timing', 'Tempi', 'How often should it update?', 'Ogni quanto si aggiorna?', [['Once a day', 'Una volta al giorno', 0], ['Every hour', 'Ogni ora', 300], ['Instantly', 'Subito', 700]]),
    yn('Should each partner see only their own data?', 'Ogni partner vede solo i propri dati?', 900, 'Separate views', 'Viste separate')],
  'hosting-and-monitoring': [60,
    num('Services', 'Servizi', 3, 25, 'How many websites, apps or systems should we host?', 'Quanti siti, app o sistemi dobbiamo ospitare?'),
    pick('Traffic', 'Traffico', 'How many visitors a month?', 'Quanti visitatori al mese?', [['Up to 1,000', 'Fino a 1.000', 0], ['1,001–10,000', '1.001–10.000', 30], ['10,001–100,000', '10.001–100.000', 120], ['More than 100,000', 'Oltre 100.000', 400], ['Not sure', 'Non so', 30]]),
    pick('Backups', 'Backup', 'How often should data be backed up?', 'Ogni quanto va fatto il backup dei dati?', [['Once a day', 'Una volta al giorno', 0], ['Every hour', 'Ogni ora', 60], ['Not sure', 'Non so', 20]]),
    yn('Should we respond to problems at night and on weekends?', 'Dobbiamo intervenire anche di notte e nel weekend?', 60, 'Night cover', 'Interventi notturni')],
  migrations: [500,
    linked(many('Moving from', 'Da dove', 'What are you moving from?', 'Da cosa ti sposti?', [['Spreadsheets', 'Fogli di calcolo', 0], ['Old software', 'Vecchio software', 900], ['Another service', 'Un altro servizio', 600]]), {as: ['New system', 'Sistema nuovo'], one: true, ask: ['The system you are moving to: do you have it, or should we build it?', 'Il sistema nuovo: ce l’hai già o lo creiamo noi?']}),
    num('Sources', 'Fonti', 2, 700, 'How many separate files or systems hold the data today?', 'In quanti file o sistemi si trovano oggi i dati?'),
    pick('Records', 'Record', 'Roughly how many records need moving?', 'Quanti record vanno trasferiti, all’incirca?', [['Up to 1,000', 'Fino a 1.000', 0], ['1,001–10,000', '1.001–10.000', 300], ['10,001–100,000', '10.001–100.000', 900], ['More than 100,000', 'Oltre 100.000', 2500], ['Not sure', 'Non so', 600]]),
    yn('Do files and images need moving too?', 'Vanno spostati anche file e immagini?', 600, 'Files', 'File'),
    CLEAN,
    yn('Must the old system stay on during the move?', 'Il vecchio sistema deve restare attivo durante il passaggio?', 1200, 'Parallel run', 'Doppio sistema')],
};

// these are paid every month, the rest once
export const MONTHLY = ['support-and-maintenance', 'hosting-and-monitoring'];

export const kind = (q) => (Array.isArray(q[2]) ? 'choice' : typeof q[3] === 'number' ? 'number' : 'yn');

// the selected options that each need a product behind them
export const items = (q, v) => (q.link && kind(q) === 'choice' ? [v ?? []].flat().filter((k) => !ALONE.includes(q[2][k][0]) && (!q.link.on || q.link.on.includes(q[2][k][0]))) : []);

// whether the answer needs another product, and how many
// a question with `when` is skipped, and its old answer ignored, unless the other answers call for it
export const shown = (q, values) => !q.when || q.when(values);

export const needs = (q, v) => {
  if (!q.link || v === undefined) return 0;
  if (kind(q) === 'choice') return q.link.one ? Math.min(items(q, v).length, 1) : items(q, v).length;
  return kind(q) === 'yn' ? +!!v : +(v === 'unsure' || parseInt(v, 10) > 0);
};

function price(q, v) {
  if (kind(q) === 'yn') return v ? q[2] : 0;
  if (kind(q) === 'number') return ((v === 'unsure' ? q[4] : parseInt(v, 10)) - q[2]) * q[5];
  if (q.length !== 6) return q[2][v]?.[2] ?? 0;
  return (v || []).reduce((sum, k) => sum + q[2][k][2], 0) + Math.max(0, (v?.length || 0) - 1) * q[5];
}

// two ways to buy what is built once; the monthly services have nothing to own or license
// PLACEHOLDER terms, not approved: managed = 65% up front, the rest recovered over 24 months, plus running costs
export function models(price) {
  const step = (n, by) => Math.round(n / by) * by;
  const start = step(price * 0.65, price < 1000 ? 10 : 100);
  return {own: {start: price}, managed: {start, fee: step((price - start) / 24 + price * 0.008 + 50, 10)}};
}

// PLACEHOLDER delivery time in weeks, from the whole price (the products to build and connect are already in it).
// One person does about 2000 euro a week; bigger jobs get more people, so time grows slower than price
export const weeks = (price) => {
  const team = Math.max(1, Math.sqrt(price / 10000));
  const from = Math.max(1, Math.round(price / (2000 * team)));
  return [from, from + Math.ceil(from * 0.3)];
};

// single choices that name something we deliver
const PICKS = ['Type', 'Components', 'Loyalty'];

// the products to build and the ones to connect, by name, for the summary
export function products(slug, values, links = [], it = false) {
  const build = [], connect = [], l = it ? 1 : 0;
  RATES[slug].slice(1).forEach((q, i) => {
    if (!shown(q, values)) return;
    // what was chosen and is included: every yes, and the options ticked (linked ones are listed by product below)
    const v = values[i];
    if (!q.link && kind(q) === 'yn' && v && q[3]) build.push(q[3 + l]);
    if (!q.link && kind(q) === 'choice' && (q.length === 6 ? q[0] !== 'Today' : PICKS.includes(q[0]))) {
      const chosen = [v ?? []].flat().map((k) => q[2][k]).filter((o) => !ALONE.includes(o[0]) && o[0] !== 'No').map((o) => o[l]);
      if (chosen.length) build.push(`${q[l]}: ${chosen.join(', ')}`);
    }
    if (!needs(q, values[i])) return;
    const add = (a, name) => (a === 1 ? build : a === 0 ? connect : []).push(name);
    // `as` is [en, it] (+ [en, it] when built), or a map from option to [en, it]; without it the option names itself
    if (q.link.one || kind(q) !== 'choice') add(links[i], q.link.as[(links[i] === 1 && q.link.as.length > 2 ? 2 : 0) + l]);
    else for (const k of items(q, values[i])) add(links[i]?.[k], (q.link.as?.[q[2][k][0]] || q[2][k])[l]);
  });
  return {build: [...new Set(build)], connect: [...new Set(connect)]};
}

// values: one per question (option index, a list of them, true/false, or a number, "99+", "unsure")
// links: one per question, 0 (we have it) or 1 (build it); per option, {option: 0 or 1}, when each selected one has its own
export function estimate(slug, values, links = []) {
  const [base, ...questions] = RATES[slug];
  let build = 0, connect = 0;
  values = questions.map((q, i) => (shown(q, values) ? values[i] : undefined));
  questions.forEach((q, i) => {
    if (!needs(q, values[i])) return;
    const answers = q.link.one || kind(q) !== 'choice' ? [[links[i]]] : items(q, values[i]).map((k) => [links[i]?.[k], q.link.own?.[q[2][k][0]]]);
    for (const [a, [have, make] = [q.link.have, q.link.build]] of answers) {
      if (a === 1) build += make;
      if (a === 0) connect += have;
    }
  });
  const parts = [base, ...questions.map((q, i) => price(q, values[i])), build, connect];
  const total = parts.reduce((a, b) => a + b, 0);
  const round = (n) => Math.round(n / (n < 1000 ? 10 : 100)) * (n < 1000 ? 10 : 100);
  return {parts, low: round(total * 0.85)};
}
