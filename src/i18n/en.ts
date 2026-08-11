import type { Dict } from "./it";

/**
 * English dictionary.
 *
 * Typed against the Italian one: a missing or misspelled key fails the build.
 *
 * Note on figures — the Italian 50% IRPEF deduction is a domestic tax rule.
 * The English version keeps the same numbers because it targets the same
 * Italian market (foreign owners of Italian property, English-speaking
 * residents), it is not a different market with different incentives.
 */
export const en: Dict = {
  meta: {
    home: {
      title: "Helios — Solar with storage, zero electricity bills",
      description:
        "Solar systems with battery storage, sized on your real consumption. Calculate your savings, understand the Italian 50% tax deduction, and book a free site survey.",
    },
    comeFunziona: {
      title: "How it works",
      description:
        "From site survey to grid connection: the four stages of a solar installation, how long each really takes, and who handles the paperwork.",
    },
    impianti: {
      title: "Systems and sizes",
      description:
        "Three typical solar-plus-storage configurations: size, estimated output, gross cost, tax deduction and real net cost.",
    },
    preventivo: {
      title: "Free quote",
      description:
        "Free site survey and quote, no obligation. We reply within two working days with an initial feasibility assessment.",
    },
  },

  nav: {
    comeFunziona: "How it works",
    impianti: "Systems",
    calcola: "Calculate savings",
    domande: "FAQ",
    cta: "Free quote",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    themeAria: "Switch light/dark theme",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
  },

  hero: {
    eyebrow: "Turnkey solar",
    titleLine1: "Zero bills,",
    titleDay: "day",
    titleAnd: "and",
    titleNight: "night",
    lead: "A solar system with battery storage, designed around how you actually use electricity. Generate by day, run on your own power at night — and the 50% tax deduction gives you back half the cost.",
    stats: [
      { v: "~4 years", k: "Average payback" },
      { v: "50%", k: "Tax deduction" },
      { v: "25 years", k: "Panel warranty" },
    ],
    day: "Day",
    night: "Night",
    dayNightAria: "Day or night",
    calcola: "Calculate savings",
  },

  manifesto: {
    claim:
      "A solar system is not an eco-friendly purchase. It is an investment that stops costing and starts paying, usually somewhere between year three and year five.",
    stats: [
      { value: 1850, suffix: " €", label: "Average yearly saving on a 6 kWp system with storage" },
      { value: 72, suffix: "%", label: "Energy self-consumed with a battery, against 32% without" },
      { value: 2, suffix: " months", label: "From first call to grid connection, paperwork included" },
    ],
  },

  calc: {
    eyebrow: "Calculator",
    title: "What you actually save",
    lead: "Move your yearly spend and watch what changes. Every parameter is declared below — no numbers pulled out of thin air.",
    spesaLabel: "What you spend on electricity per year",
    spesaHint:
      "Add up the last 12 months of bills. If you don't have them to hand, a household of four typically sits between €1,200 and €1,800.",
    zonaLabel: "Where the property is",
    zone: { nord: "North", centro: "Centre", sud: "South & islands" },
    espLabel: "Roof orientation",
    esposizioni: {
      ottimale: "South, no shade",
      buona: "South-east / south-west",
      parziale: "East-west or shaded",
    },
    accumuloLabel: "Battery storage",
    nessuna: "None",
    accumuloHint:
      "Without storage you use roughly 32% of what you generate. With storage that rises to around 72% — and that is the difference between a system that pays for itself and one that pays for itself quickly.",
    risparmioStimato: "Estimated saving",
    perAnno: "/ year",
    rientroIn: "Payback in",
    anni: "years",
    co2: "kg CO₂ avoided/year",
    rows: {
      impianto: "Recommended system",
      produzione: "Estimated yearly output",
      copertura: "Share of your consumption covered",
      costo: "System cost",
      detrazione: "50% deduction over 10 years",
      netto: "Real net cost",
      guadagno: "Net gain over 25 years",
    },
    ctaPreventivo: "Get an exact quote",
    ctaComeFunziona: "How it works",
    disclaimer:
      "Indicative estimate based on conservative PVGIS yield figures, an electricity price of €0.25/kWh and a feed-in value of €0.10/kWh. A real quote starts with a site survey: roof, consumer unit and hourly consumption all change the result.",
  },

  steps: {
    eyebrow: "The process",
    title: "Four steps, two months",
    aside: "From the first call to grid connection takes on average",
    asideStrong: "two months",
    asideEnd: ". We handle the paperwork.",
    items: [
      {
        titolo: "Site survey and consumption review",
        durata: "Day 1",
        testo:
          "We come and look at the roof and read your hourly billing data. The point is not how much you use, but when: the hourly curve decides whether you need storage, and how much.",
      },
      {
        titolo: "Design and paperwork",
        durata: "2–4 weeks",
        testo:
          "We size the system, prepare the electrical design and file everything ourselves: grid connection with the network operator, notification to the GSE, and the documentation you need for the tax deduction.",
      },
      {
        titolo: "Installation",
        durata: "1–3 days",
        testo:
          "Panels, inverter, storage and monitoring. On a detached house it is done in two days. The consumer unit is brought up to code if needed, with no surprises on the invoice.",
      },
      {
        titolo: "Connection and monitoring",
        durata: "4–8 weeks",
        testo:
          "The network operator activates the exchange and you see generation and consumption live in the app. From that point the bill changes shape: you only pay for what you did not generate.",
      },
    ],
  },

  garanzie: {
    eyebrow: "What is actually included",
    title: "The things usually charged as extras",
    items: [
      {
        titolo: "25 years on the panels",
        testo:
          "Product warranty plus linear performance warranty: after 25 years the panels must still deliver at least 85% of nameplate output.",
      },
      {
        titolo: "Paperwork included",
        testo:
          "Grid connection, GSE notification and the documentation for the tax deduction: we file them and follow them, not you.",
      },
      {
        titolo: "Sized on hourly consumption",
        testo:
          "We don't look at how much you use but when. The hourly curve tells us whether you need storage and how much.",
      },
      {
        titolo: "One point of contact",
        testo:
          "Design, installation, connection and support are all ours. No passing the buck between installer, electrician and network operator.",
      },
    ],
  },

  incentivi: {
    eyebrow: "Tax deduction",
    title: "You get 50% back. But only if you pay Italian income tax.",
    p1: "The deduction is worth 50% of the cost, split into ten equal yearly instalments. On a €13,800 system that means €6,900 recovered, €690 a year for ten years.",
    p2a: "There is one point almost nobody mentions before signing: ",
    p2strong: "the deduction is offset against the income tax you actually pay",
    p2b: ". If your yearly tax bill is lower than the instalment, the excess is lost and cannot be carried to the following year. That is why we ask for a rough idea of your taxable income when quoting: it lets us size the spend against what you can genuinely recover.",
    cta: "Check your situation",
  },

  faq: {
    eyebrow: "Questions",
    title: "The real objections",
    items: [
      {
        q: "What does a system actually cost?",
        a: "A 6 kWp system on a detached house sits around €13,800, which becomes roughly €6,900 net after the 50% deduction. Adding 5 kWh of storage costs around €3,900 gross. The price per kWp falls as the system grows: below 3 kWp you pay more, because the fixed costs of installation and paperwork stay the same.",
      },
      {
        q: "How exactly does the 50% deduction work?",
        a: "It is an income tax deduction on 50% of the cost, split into ten equal yearly instalments. On €13,800 you recover €6,900, that is €690 a year for ten years. Watch out for the point that always surfaces later: the deduction is offset against the income tax you actually pay. If your yearly tax is lower than the instalment, the excess is lost — which is why we ask for a rough idea of your taxable income when quoting.",
      },
      {
        q: "Do I really need a battery?",
        a: "It depends on when you use electricity, not how much. Without storage you self-consume around 32% of what you generate; the rest goes to the grid and earns you about €0.10/kWh, while buying it back in the evening costs you €0.25. With storage, self-consumption rises to around 72%. If nobody is home between 9 and 6, the battery is almost always what separates a seven-year payback from a four-year one.",
      },
      {
        q: "If the power goes out, does the system keep working?",
        a: "Only if it is set up for it. A standard solar system disconnects automatically when the grid drops — that is a safety requirement, it protects people working on the lines. To have power during a blackout you need a hybrid inverter with EPS functionality plus storage: we can include it on request, and it has to be decided up front because it changes the inverter.",
      },
      {
        q: "Will my roof take it? What if it needs work?",
        a: "A system weighs about 12–15 kg/m²: almost any roof in good condition takes it without modification. The structural check is part of the survey. If the covering is near the end of its life, we say so beforehand: redoing the roof after the panels are mounted costs twice as much, because everything has to come off and go back on.",
      },
      {
        q: "How long do panels last and how much do they degrade?",
        a: "Panels carry a 25-year product warranty and a linear performance warranty: after 25 years they must still deliver at least 85% of nameplate. Real-world degradation is around 0.5% a year. The inverter is the component that ages first: budget for a replacement between year ten and year fifteen, roughly €1,200–1,800. Our 25-year figures already account for that cost.",
      },
      {
        q: "What if I sell the house?",
        a: "The system is legally part of the property and increases its value, as well as improving the energy rating on the EPC. Deduction instalments not yet claimed pass to the buyer, unless the deed states otherwise. It is not a sunk cost: it is an asset that stays with the house.",
      },
      {
        q: "What maintenance does it need?",
        a: "Little, and predictable: an annual check of strings, inverter and connections, and a panel clean when needed — generally every two or three years, less where it rains regularly. Monitoring flags abnormal drops in output on its own, so a fault shows up before you notice it on the bill.",
      },
    ],
  },

  team: {
    title: "The people behind your system",
    since: "Installing since 2019",
    link: "Talk to us",
    membri: [
      {
        nome: "Marco Ferretti",
        ruolo: "System designer",
        bio: "Marco reads your hourly billing data before he ever climbs on the roof. He decides the system size and whether storage makes sense in your case — or would just cost you more.",
      },
      {
        nome: "Giulia Ronchi",
        ruolo: "Permits & incentives",
        bio: "Giulia handles the grid connection, the GSE notification and the tax-deduction paperwork. She is the reason the bureaucracy never becomes your problem.",
      },
      {
        nome: "Andrea Sartori",
        ruolo: "Lead installer",
        bio: "Andrea and his crew finish a detached house in two days. Panels, inverter, storage and a code-compliant consumer unit: what you see in the quote is what you find on the invoice.",
      },
      {
        nome: "Elena Vitali",
        ruolo: "Energy consultant",
        bio: "Elena is the one who comes to your home. She climbs the roof, measures, checks the consumer unit — and if the numbers don't add up she tells you before the quote, not after the signature.",
      },
    ],
  },

  ctaFinale: {
    title: "Let's start with your roof",
    lead: "The survey and quote are free and without obligation. If your case doesn't add up, we'll tell you.",
    cta: "Book a survey",
  },

  comeFunziona: {
    eyebrow: "The process",
    title: "From roof to bill",
    lead: "Two months on average, most of which is waiting on paperwork — not work in your house. The installation itself takes one to three days.",
    docEyebrow: "Before we start",
    docTitle: "What we need from you",
    docLead:
      "Four things. If you have them ready at the survey, the final quote arrives in three days instead of two weeks.",
    documenti: [
      ["Last 12 months of bills", "We need hourly consumption, not just the total: download it from your supplier's customer area."],
      ["Proof of ownership", "If you rent, we need written authorisation from the owner."],
      ["Floor plan or exact address", "Enough for a first assessment of roof pitch and shading from satellite imagery."],
      ["POD code", "It's on your bill and starts with IT. Needed for the grid connection application."],
    ] as [string, string][],
    asideTitle: "Why hourly consumption matters more than the total",
    asideP1:
      "Two households both spending €1,400 a year can need very different systems. Someone home during the day self-consumes a lot without a battery; someone who gets in at 7pm generates when it isn't needed and buys back when it's expensive.",
    asideP2:
      "That is the difference between a seven-year payback and a four-year one, for the same spend. Which is why the first thing we look at is the hourly curve.",
    asideCta: "Run an estimate now",
    closing:
      "If the numbers don't work after the survey, we'll tell you. Neither of us wants a badly specified system.",
    closingCta: "Book a survey",
  },

  sopralluogo: {
    eyebrow: "The site survey",
    title: "Who shows up at your door",
    ghost: "Site survey",
    lead: "No call centre, no salespeople: the survey is done by one of the four people who will actually follow your installation. Each of them looks at something different.",
    focus: [
      "Checks roof pitch, shading and the size your consumption actually justifies.",
      "Verifies the POD, the connection paperwork and the deduction requirements.",
      "Plans the cable runs, the mounting points and the state of the consumer unit.",
      "Reads your hourly bills and tells you straight away whether the numbers add up — or not.",
    ],
    prev: "Previous person",
    next: "Next person",
  },

  impianti: {
    eyebrow: "Configurations",
    title: "Three sizes, one logic",
    lead: "We don't sell packages: we size the system you need. These three configurations are the cases that come up most often, calculated for central Italy with optimal orientation.",
    evidenza: "Most common case",
    rows: {
      produzione: "Yearly output",
      accumulo: "Storage",
      lordo: "Gross cost",
      detrazione: "50% deduction",
      netto: "Net cost",
      risparmio: "Yearly saving",
      rientro: "Payback",
    },
    cta: "Request this quote",
    taglie: [
      {
        nome: "Apartment",
        per: "1–2 people, low daytime use",
        incluso: [
          "Half-cut monocrystalline panels",
          "String inverter",
          "App monitoring",
          "Grid connection and GSE paperwork",
        ],
      },
      {
        nome: "Detached house",
        per: "Family of 3–4, house empty during the day",
        incluso: [
          "Half-cut monocrystalline panels",
          "Hybrid inverter",
          "5 kWh lithium storage",
          "App monitoring",
          "Grid connection and GSE paperwork",
          "Consumer unit brought up to code",
        ],
      },
      {
        nome: "Large home",
        per: "Heat pump, electric car, or both",
        incluso: [
          "Half-cut monocrystalline panels",
          "Three-phase hybrid inverter",
          "10 kWh lithium storage",
          "Wallbox pre-wiring",
          "App monitoring",
          "Grid connection and GSE paperwork",
          "Consumer unit brought up to code",
        ],
      },
    ],
    disclaimer:
      "Figures calculated for central Italy (1,300 kWh/kWp) with optimal orientation, an electricity price of €0.25/kWh and a feed-in value of €0.10/kWh. The 25-year estimate already includes one inverter replacement. A real quote starts with the site survey.",
  },

  preventivo: {
    eyebrow: "Site survey",
    title: "Let's start with your roof",
    lead: "Fill in what you know. Anything missing we reconstruct at the survey — you don't need everything to hand right now.",
    promesse: [
      "Free survey and quote, no obligation",
      "We reply within 2 working days",
      "If your case doesn't add up, we'll tell you",
      "No repeated sales calls",
    ],
    form: {
      nome: "Full name",
      tel: "Phone",
      email: "Email",
      citta: "Town where the property is",
      spesa: "Yearly electricity spend",
      tipo: "Property type",
      tipi: {
        villetta: "Detached / semi-detached house",
        appartamento: "Apartment",
        capannone: "Warehouse or business premises",
        altro: "Other",
      },
      proprieta: "Are you the owner?",
      proprietaOpts: { si: "Yes", no: "No, I rent", comproprieta: "Joint ownership" },
      note: "Anything we should know",
      notePlaceholder:
        "e.g. roof redone in 2022, heat pump on the way, shade from a tree to the west…",
      privacy:
        "I have read the privacy notice and consent to my data being processed so you can contact me. Data is never passed to third parties.",
      submit: "Book a survey",
      sending: "Sending…",
      required: "Required fields. No repeated sales calls: we contact you once to arrange the survey.",
      okTitle: "Request received",
      okText:
        "We'll get back to you within two working days to arrange the survey. If you find your last 12 months of bills in the meantime, keep them handy: they cut a week off the quote.",
    },
  },

  footer: {
    tagline: "Solar systems with storage, from site survey to grid connection.",
    servizi: "Services",
    informazioni: "Information",
    contatti: "Contact",
    detrazione: "50% deduction",
    disclaimer:
      "Savings estimates are indicative and do not constitute a contractual offer.",
  },
};
