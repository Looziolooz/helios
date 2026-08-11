/**
 * Dizionario italiano — sorgente di verità.
 * `en.ts` è tipizzato su questo: se qui aggiungi una chiave, il build fallisce
 * finché non esiste anche in inglese. È voluto — evita mezze traduzioni.
 */
export const it = {
  meta: {
    home: {
      title: "Helios — Fotovoltaico con accumulo, bolletta a zero",
      description:
        "Impianti fotovoltaici con accumulo dimensionati sui consumi reali. Calcola il risparmio, scopri come funziona la detrazione del 50% e richiedi un sopralluogo gratuito.",
    },
    comeFunziona: {
      title: "Come funziona",
      description:
        "Dal sopralluogo all'allaccio: le quattro fasi di un impianto fotovoltaico, quanto durano davvero e chi segue le pratiche.",
    },
    impianti: {
      title: "Impianti e taglie",
      description:
        "Tre configurazioni tipo di impianto fotovoltaico con accumulo: taglia, produzione stimata, costo lordo, detrazione e costo netto reale.",
    },
    preventivo: {
      title: "Preventivo gratuito",
      description:
        "Sopralluogo e preventivo gratuiti e senza impegno. Rispondiamo entro due giorni lavorativi con una prima valutazione di fattibilità.",
    },
  },

  nav: {
    comeFunziona: "Come funziona",
    impianti: "Impianti",
    calcola: "Calcola il risparmio",
    domande: "Domande",
    cta: "Preventivo gratuito",
    openMenu: "Apri menu",
    closeMenu: "Chiudi menu",
    themeAria: "Cambia tema chiaro/scuro",
    themeLight: "Passa al tema chiaro",
    themeDark: "Passa al tema scuro",
  },

  hero: {
    eyebrow: "Fotovoltaico chiavi in mano",
    titleLine1: "Bolletta a zero,",
    titleDay: "giorno",
    titleAnd: "e",
    titleNight: "notte",
    lead: "Impianto fotovoltaico con accumulo, progettato sui tuoi consumi reali. Produci di giorno, usi la tua energia di notte — e la detrazione fiscale del 50% ti restituisce metà della spesa.",
    stats: [
      { v: "~4 anni", k: "Rientro medio" },
      { v: "50%", k: "Detrazione IRPEF" },
      { v: "25 anni", k: "Garanzia moduli" },
    ],
    day: "Giorno",
    night: "Notte",
    dayNightAria: "Giorno o notte",
    calcola: "Calcola il risparmio",
  },

  manifesto: {
    claim:
      "Un impianto fotovoltaico non è un acquisto ecologico. È un investimento che smette di costare e comincia a rendere, di solito fra il terzo e il quinto anno.",
    stats: [
      { value: 1850, suffix: " €", label: "Risparmio medio annuo su un 6 kWp con accumulo" },
      { value: 72, suffix: "%", label: "Energia auto-consumata con la batteria, contro il 32% senza" },
      { value: 2, suffix: " mesi", label: "Dalla prima telefonata all'allaccio, pratiche comprese" },
    ],
  },

  calc: {
    eyebrow: "Calcolatore",
    title: "Quanto risparmi, sul serio",
    lead: "Muovi la spesa annua e guarda cosa cambia. I parametri sono dichiarati sotto: nessun numero uscito dal nulla.",
    spesaLabel: "Quanto spendi di luce in un anno",
    spesaHint:
      "Somma le bollette degli ultimi 12 mesi. Se non le hai sottomano, una famiglia di quattro persone sta tipicamente fra 1.200 e 1.800 €.",
    zonaLabel: "Dove si trova casa",
    zone: { nord: "Nord", centro: "Centro", sud: "Sud e isole" },
    espLabel: "Esposizione del tetto",
    esposizioni: {
      ottimale: "Sud, senza ombre",
      buona: "Sud-est / sud-ovest",
      parziale: "Est-ovest o ombre",
    },
    accumuloLabel: "Batteria di accumulo",
    nessuna: "Nessuna",
    accumuloHint:
      "Senza accumulo usi direttamente circa il 32% di quello che produci. Con l'accumulo sali intorno al 72%: è lì che sta la differenza fra un impianto che si ripaga e uno che si ripaga in fretta.",
    risparmioStimato: "Risparmio stimato",
    perAnno: "/ anno",
    rientroIn: "Rientro in",
    anni: "anni",
    co2: "kg CO₂ evitati/anno",
    rows: {
      impianto: "Impianto consigliato",
      produzione: "Produzione annua stimata",
      copertura: "Copertura dei tuoi consumi",
      costo: "Costo impianto",
      detrazione: "Detrazione 50% in 10 anni",
      netto: "Costo netto reale",
      guadagno: "Guadagno netto in 25 anni",
    },
    ctaPreventivo: "Voglio il preventivo esatto",
    ctaComeFunziona: "Come funziona",
    disclaimer:
      "Stima indicativa calcolata su producibilità PVGIS prudenziali, prezzo energia 0,25 €/kWh e ritiro dedicato 0,10 €/kWh. Il preventivo reale parte da un sopralluogo: tetto, quadro elettrico e consumi orari cambiano il risultato.",
  },

  steps: {
    eyebrow: "Il percorso",
    title: "Quattro passi, due mesi",
    aside: "Dalla prima telefonata all'allaccio passano in media",
    asideStrong: "due mesi",
    asideEnd: ". Le pratiche le seguiamo noi.",
    items: [
      {
        titolo: "Sopralluogo e lettura dei consumi",
        durata: "Giorno 1",
        testo:
          "Veniamo a vedere il tetto e leggiamo le tue bollette orarie. Serve a capire non quanto consumi, ma quando: è la curva oraria a decidere se ti serve l'accumulo e di che taglia.",
      },
      {
        titolo: "Progetto e pratiche",
        durata: "2–4 settimane",
        testo:
          "Dimensioniamo l'impianto, prepariamo il progetto elettrico e apriamo noi le pratiche: connessione al distributore, comunicazione al GSE, e la documentazione che ti serve per la detrazione.",
      },
      {
        titolo: "Installazione",
        durata: "1–3 giorni",
        testo:
          "Montaggio moduli, inverter, accumulo e sistema di monitoraggio. Su una villetta si chiude in due giorni. Il quadro elettrico viene messo a norma se serve, senza sorprese in fattura.",
      },
      {
        titolo: "Allaccio e monitoraggio",
        durata: "4–8 settimane",
        testo:
          "Il distributore attiva lo scambio, tu vedi produzione e consumi in tempo reale dall'app. Da quel momento la bolletta cambia forma: paghi solo quello che non hai prodotto.",
      },
    ],
  },

  garanzie: {
    eyebrow: "Cosa comprendi davvero",
    title: "Quello che di solito è «a parte»",
    items: [
      {
        titolo: "25 anni sui moduli",
        testo:
          "Garanzia di prodotto e garanzia di resa lineare: dopo 25 anni i pannelli devono ancora produrre almeno l'85% del nominale.",
      },
      {
        titolo: "Pratiche incluse",
        testo:
          "Connessione al distributore, comunicazione GSE e documentazione per la detrazione: le apriamo e le seguiamo noi, non tu.",
      },
      {
        titolo: "Dimensionato sui consumi orari",
        testo:
          "Non guardiamo quanto consumi ma quando. È la curva oraria a dire se ti serve l'accumulo e di che taglia.",
      },
      {
        titolo: "Un solo interlocutore",
        testo:
          "Progetto, installazione, allaccio e assistenza sono nostri. Nessun rimpallo fra installatore, elettricista e distributore.",
      },
    ],
  },

  incentivi: {
    eyebrow: "Detrazione fiscale",
    title: "Il 50% torna indietro. Ma solo se paghi IRPEF.",
    p1: "La detrazione vale il 50% della spesa, divisa in dieci quote annuali uguali. Su un impianto da 13.800 € significa 6.900 € recuperati, 690 € l'anno per dieci anni.",
    p2a: "C'è però un punto che quasi nessuno dice prima della firma: ",
    p2strong: "la detrazione si scala dall'IRPEF che effettivamente paghi",
    p2b: ". Se l'imposta annua è inferiore alla quota, la parte eccedente si perde e non è recuperabile l'anno dopo. Per questo in fase di preventivo ti chiediamo un'idea del reddito imponibile: serve a dimensionare la spesa su quello che puoi davvero recuperare.",
    cta: "Verifica il tuo caso",
  },

  faq: {
    eyebrow: "Domande",
    title: "Le obiezioni vere",
    items: [
      {
        q: "Quanto costa davvero un impianto?",
        a: "Un 6 kWp su villetta sta intorno ai 13.800 €, che diventano circa 6.900 € netti dopo la detrazione del 50%. Con 5 kWh di accumulo si aggiungono circa 3.900 € lordi. Il prezzo al kWp scende man mano che l'impianto cresce: sotto i 3 kWp si paga di più, perché i costi fissi di installazione e pratiche restano gli stessi.",
      },
      {
        q: "Come funziona esattamente la detrazione del 50%?",
        a: "È una detrazione IRPEF sul 50% della spesa, ripartita in dieci quote annuali uguali. Su 13.800 € recuperi 6.900 €, cioè 690 € l'anno per dieci anni. Attenzione al punto che salta sempre fuori dopo: la detrazione si scala dall'IRPEF che effettivamente paghi. Se la tua imposta annua è inferiore alla quota, la parte eccedente si perde — per questo in fase di preventivo chiediamo un'idea del tuo reddito imponibile.",
      },
      {
        q: "Mi serve davvero la batteria?",
        a: "Dipende da quando consumi, non da quanto. Senza accumulo auto-consumi circa il 32% di quello che produci; il resto lo immetti in rete e te lo pagano circa 0,10 €/kWh, mentre ricomprarlo la sera te ne costa 0,25. Con l'accumulo l'auto-consumo sale intorno al 72%. Se in casa non c'è nessuno dalle 9 alle 18, la batteria è quasi sempre ciò che separa un rientro a 7 anni da uno a 4.",
      },
      {
        q: "Se manca la corrente, l'impianto continua a funzionare?",
        a: "Solo se è predisposto per farlo. Un fotovoltaico standard si stacca automaticamente quando la rete cade — è una norma di sicurezza, serve a proteggere chi lavora sulle linee. Per avere corrente durante un blackout serve un inverter ibrido con funzione EPS e un accumulo: lo prevediamo su richiesta, e va deciso prima perché cambia l'inverter.",
      },
      {
        q: "Il mio tetto regge? E se ha bisogno di lavori?",
        a: "Un impianto pesa circa 12–15 kg/m²: la quasi totalità dei tetti in buono stato lo sopporta senza interventi. La verifica strutturale fa parte del sopralluogo. Se il manto è a fine vita, lo diciamo prima: rifare il tetto dopo aver montato i pannelli costa il doppio, perché va smontato e rimontato tutto.",
      },
      {
        q: "Quanto durano i pannelli e quanto perdono negli anni?",
        a: "I moduli hanno garanzia di prodotto 25 anni e garanzia di resa lineare: dopo 25 anni devono produrre almeno l'85% del nominale. Il decadimento reale è intorno allo 0,5% l'anno. L'inverter è il componente che invecchia prima: mettine in conto la sostituzione fra il decimo e il quindicesimo anno, circa 1.200–1.800 €. Nelle nostre stime a 25 anni quel costo è già considerato.",
      },
      {
        q: "E se vendo casa?",
        a: "L'impianto è a tutti gli effetti parte dell'immobile e ne aumenta il valore, oltre a migliorare la classe energetica in APE. Le quote di detrazione non ancora godute passano all'acquirente, salvo accordo diverso scritto nel rogito. Non è un costo che perdi: è un asset che resta attaccato alla casa.",
      },
      {
        q: "Che manutenzione richiede?",
        a: "Poca e prevedibile: un controllo annuo di stringhe, inverter e connessioni, e una pulizia dei moduli quando serve — in genere ogni due o tre anni, meno se piove regolarmente. Il monitoraggio segnala da solo i cali di rendimento anomali, quindi un guasto si vede prima che tu te ne accorga in bolletta.",
      },
    ],
  },

  team: {
    title: "Chi lavora al tuo impianto",
    since: "Impianti installati dal 2019",
    link: "Parla con noi",
    membri: [
      {
        nome: "Marco Ferretti",
        ruolo: "Progettista",
        bio: "Marco legge le tue bollette orarie prima ancora di salire sul tetto. È lui a decidere la taglia dell'impianto e se l'accumulo ha senso nel tuo caso — o se ti farebbe solo spendere di più.",
      },
      {
        nome: "Giulia Ronchi",
        ruolo: "Pratiche e incentivi",
        bio: "Giulia segue connessione al distributore, comunicazione GSE e la documentazione per la detrazione. È la ragione per cui le pratiche non diventano un problema tuo.",
      },
      {
        nome: "Andrea Sartori",
        ruolo: "Capo installatore",
        bio: "Andrea e la sua squadra chiudono una villetta in due giorni. Moduli, inverter, accumulo e messa a norma del quadro: quello che vedi in preventivo è quello che trovi in fattura.",
      },
      {
        nome: "Elena Vitali",
        ruolo: "Consulente energia",
        bio: "Elena è quella che viene a casa tua. Sale sul tetto, misura, guarda il quadro elettrico — e se i numeri non tornano te lo dice prima del preventivo, non dopo la firma.",
      },
    ],
  },

  ctaFinale: {
    title: "Partiamo dal tuo tetto",
    lead: "Sopralluogo e preventivo sono gratuiti e senza impegno. Se il tuo caso non conviene, te lo diciamo.",
    cta: "Richiedi il sopralluogo",
  },

  comeFunziona: {
    eyebrow: "Il percorso",
    title: "Dal tetto alla bolletta",
    lead: "Due mesi in media, di cui la maggior parte è attesa di pratiche — non lavoro in casa tua. L'installazione vera dura uno o tre giorni.",
    docEyebrow: "Prima di iniziare",
    docTitle: "Cosa ci serve da te",
    docLead:
      "Quattro cose. Se ce le hai pronte al sopralluogo, il preventivo definitivo arriva in tre giorni invece che in due settimane.",
    documenti: [
      ["Bollette degli ultimi 12 mesi", "Servono i consumi orari, non solo il totale: li scarichi dall'area clienti del tuo fornitore."],
      ["Visura o atto di proprietà", "Se sei in affitto serve l'autorizzazione scritta del proprietario."],
      ["Planimetria o indirizzo esatto", "Ci basta per una prima valutazione di falda e ombreggiamenti da satellite."],
      ["Codice POD", "Lo trovi in bolletta, inizia per IT. Serve per la pratica di connessione."],
    ] as [string, string][],
    asideTitle: "Perché i consumi orari contano più del totale",
    asideP1:
      "Due famiglie che spendono 1.400 € l'anno possono avere bisogno di impianti molto diversi. Chi è in casa di giorno auto-consuma molto senza batteria; chi rientra alle 19 produce quando non serve e ricompra quando costa.",
    asideP2:
      "È la differenza fra un rientro in sette anni e uno in quattro, a parità di spesa. Per questo la prima cosa che guardiamo è la curva oraria.",
    asideCta: "Fai una stima ora",
    closing:
      "Se dopo il sopralluogo il tuo caso non conviene, te lo diciamo. Un impianto sbagliato non lo vuole nessuno dei due.",
    closingCta: "Prenota il sopralluogo",
  },

  sopralluogo: {
    eyebrow: "Il sopralluogo",
    title: "Chi viene da te",
    ghost: "Sopralluogo",
    lead: "Niente call center, niente venditori: al sopralluogo viene una delle quattro persone che seguiranno davvero il tuo impianto. Ognuna guarda una cosa diversa.",
    focus: [
      "Guarda falda, ombreggiamenti e la taglia che i tuoi consumi giustificano davvero.",
      "Verifica POD, pratiche di connessione e i requisiti per la detrazione.",
      "Studia il percorso dei cavi, i punti di fissaggio e lo stato del quadro elettrico.",
      "Legge le bollette orarie e ti dice subito se i numeri tornano — o no.",
    ],
    prev: "Persona precedente",
    next: "Persona successiva",
  },

  impianti: {
    eyebrow: "Configurazioni",
    title: "Tre taglie, una logica",
    lead: "Non vendiamo pacchetti: dimensioniamo sull'impianto che ti serve. Queste tre configurazioni sono i casi che ricorrono di più, calcolate in zona centro con esposizione ottimale.",
    evidenza: "Il caso più frequente",
    rows: {
      produzione: "Produzione annua",
      accumulo: "Accumulo",
      lordo: "Costo lordo",
      detrazione: "Detrazione 50%",
      netto: "Costo netto",
      risparmio: "Risparmio annuo",
      rientro: "Rientro",
    },
    cta: "Chiedi questo preventivo",
    taglie: [
      {
        nome: "Appartamento",
        per: "1–2 persone, consumi diurni bassi",
        incluso: [
          "Moduli monocristallini half-cut",
          "Inverter di stringa",
          "Monitoraggio da app",
          "Pratiche di connessione e GSE",
        ],
      },
      {
        nome: "Villetta",
        per: "Famiglia di 3–4, casa vuota di giorno",
        incluso: [
          "Moduli monocristallini half-cut",
          "Inverter ibrido",
          "Accumulo al litio 5 kWh",
          "Monitoraggio da app",
          "Pratiche di connessione e GSE",
          "Messa a norma quadro elettrico",
        ],
      },
      {
        nome: "Casa grande",
        per: "Pompa di calore, auto elettrica o entrambe",
        incluso: [
          "Moduli monocristallini half-cut",
          "Inverter ibrido trifase",
          "Accumulo al litio 10 kWh",
          "Predisposizione wallbox",
          "Monitoraggio da app",
          "Pratiche di connessione e GSE",
          "Messa a norma quadro elettrico",
        ],
      },
    ],
    disclaimer:
      "Valori calcolati in zona centro (1.300 kWh/kWp) con esposizione ottimale, prezzo energia 0,25 €/kWh e ritiro dedicato 0,10 €/kWh. Nella stima a 25 anni è già considerata una sostituzione dell'inverter. Il preventivo reale parte dal sopralluogo.",
  },

  preventivo: {
    eyebrow: "Sopralluogo",
    title: "Partiamo dal tuo tetto",
    lead: "Compila quello che sai. I campi che mancano li ricostruiamo noi al sopralluogo — non serve avere tutto sottomano adesso.",
    promesse: [
      "Sopralluogo e preventivo gratuiti, senza impegno",
      "Rispondiamo entro 2 giorni lavorativi",
      "Se il tuo caso non conviene, te lo diciamo",
      "Nessuna chiamata commerciale ripetuta",
    ],
    form: {
      nome: "Nome e cognome",
      tel: "Telefono",
      email: "Email",
      citta: "Comune dell'immobile",
      spesa: "Spesa luce annua",
      tipo: "Tipo di immobile",
      tipi: {
        villetta: "Villetta / casa indipendente",
        appartamento: "Appartamento",
        capannone: "Capannone o azienda",
        altro: "Altro",
      },
      proprieta: "Sei il proprietario?",
      proprietaOpts: { si: "Sì", no: "No, sono in affitto", comproprieta: "Comproprietà" },
      note: "Qualcosa che dovremmo sapere",
      notePlaceholder:
        "Es. tetto rifatto nel 2022, pompa di calore in arrivo, ombra di un albero a ovest…",
      privacy:
        "Ho letto l'informativa e acconsento al trattamento dei dati per essere ricontattato. I dati non vengono ceduti a terzi.",
      submit: "Richiedi il sopralluogo",
      sending: "Invio…",
      required: "Campi obbligatori. Nessuna chiamata commerciale ripetuta: ti contattiamo una volta per fissare il sopralluogo.",
      okTitle: "Richiesta registrata",
      okText:
        "Ti ricontattiamo entro due giorni lavorativi per fissare il sopralluogo. Se nel frattempo trovi le bollette degli ultimi 12 mesi, tienile da parte: accorciano il preventivo di una settimana.",
    },
  },

  footer: {
    tagline: "Impianti fotovoltaici con accumulo, dal sopralluogo all'allaccio.",
    servizi: "Servizi",
    informazioni: "Informazioni",
    contatti: "Contatti",
    detrazione: "Detrazione 50%",
    disclaimer:
      "Le stime di risparmio sono indicative e non costituiscono offerta contrattuale.",
  },
};

/**
 * Niente `as const`: servirebbe a bloccare i valori, ma qui li rende tipi
 * letterali e l'inglese non potrebbe più assegnare stringhe diverse.
 * Quello che ci interessa è la **forma**, non i valori.
 */
export type Dict = typeof it;
