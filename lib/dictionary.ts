export type Locale = "cs" | "en"

const cs = {
  meta: {
    title: "Project Two — weby pro živnostníky, firmy a osobní značky",
    description:
      "Weby, e-shopy, redesigny a webové aplikace. Navrhneme, postavíme a spustíme váš web do 2–3 týdnů. Ceny od 10 000 Kč.",
  },
  nav: {
    items: [
      { label: "Naše práce", href: "#prace" },
      { label: "Služby", href: "#sluzby" },
      { label: "Proces", href: "#proces" },
      { label: "Ceník", href: "#cenik" },
      { label: "Časté dotazy", href: "#faq" },
    ],
    cta: "Poslat zadání",
    menu: "Otevřít menu",
    prev: "Předchozí",
    next: "Další",
    skip: "Přeskočit na obsah",
  },
  hero: {
    title: "Weby a e-shopy pro živnostníky, firmy a osobní značky.",
    sub: "Navrhneme je, postavíme a spustíme na vaší doméně, většinou do 2–3 týdnů. Celou dobu si píšete přímo s lidmi, kteří na webu pracují.",
    primary: "Poslat zadání",
    secondary: "Prohlédnout projekty",
    facts: ["Weby od 10 000 Kč", "Online za 2–3 týdny", "Nabídka zdarma"],
    proof: "Weby od nás už mají Matěj Kolb, Finelia, ALDA a Boží kytky.",
    previews: "Weby našich klientů",
  },
  services: {
    title: "Co pro vás uděláme",
    sub: "Weby, e-shopy, redesigny i webové aplikace. Navrhneme je, postavíme, spustíme a postaráme se o ně, takže nemusíte zvlášť shánět grafika, programátora a správce.",
    design: {
      title: "Design podle vaší značky",
      text: "Vycházíme z toho, kdo jste a co mají lidé na webu udělat. Ne z toho, co zrovna letí.",
    },
    dev: {
      title: "E-shopy a webové aplikace",
      text: "E-shop, rezervace, poptávkový formulář nebo vlastní aplikace. A napojení na nástroje, které už používáte.",
    },
    speed: {
      title: "Rychlé načítání",
      text: "Pomalý web lidi odežene dřív, než si ho přečtou. Ten váš se načte rychle i na slabém signálu.",
    },
    responsive: {
      title: "Nejdřív telefon",
      text: "Většina lidí přijde z mobilu, proto web ladíme nejdřív pro telefon. Na počítači pak funguje stejně dobře.",
    },
    seo: {
      title: "Vyhledávání a měření",
      text: "Nastavíme základy, aby vás našel Google, a měření, abyste věděli, odkud lidé přicházejí.",
    },
    care: {
      title: "Správa a hosting",
      text: "Hosting, zálohy a aktualizace máme na starosti my. Potřebujete něco změnit? Napište nám a uděláme to.",
    },
  },
  work: {
    title: "Naše práce",
    sub: "Weby, které jsme navrhli a spustili. Každý si můžete otevřít a projít naživo.",
    items: [
      {
        name: "Matěj Kolb",
        type: "Web · Osobní značka",
        image: "/work/matejkolb.jpg",
        url: "https://www.matejkolb.cz/",
      },
      {
        name: "ALDA — Aleš Javorský",
        type: "Web · Portfolio videostřihače",
        image: "/work/aldastrih.jpg",
        url: "https://aldastrih.cz/",
      },
      {
        name: "Karel Drexler",
        type: "Web · Portfolio grafika a tvůrce",
        tag: "Náš vlastní projekt",
        image: "/work/drexler.jpg",
        url: "https://www.drexler.digital/",
      },
      {
        name: "Boží kytky",
        type: "Web · Floristika Martiny Drexlerové",
        tag: "Projekt z blízkého okolí",
        image: "/work/bozikytky.jpg",
        url: "https://www.bozikytky.cz/",
      },
      {
        name: "Finelia",
        type: "Web · Daňové a účetní poradenství",
        image: "/work/finelia.jpg",
        url: "https://finelia.cz/",
      },
    ],
  },
  reviews: {
    title: "Co říkají klienti",
    items: [
      {
        quote: "S Karlem jsem spolupracoval na tvorbě webu pro svou osobní značku a s výsledkem jsem moc spokojený. Chtěl jsem na jednom místě představit sebe, své projekty i osobní zájmy a výsledný web to dobře vystihuje. Oceňuji, že se Karel při přípravě zajímal o mou představu a o to, co chci na stránkách prezentovat. Mám radost z webu, který mě vystihuje a zároveň působí profesionálně. Děkuji za spolupráci a Karla rád doporučuji dál! 👍",
        name: "Matěj Kolb",
        role: "Digitální marketing · matejkolb.cz",
        photo: "/reviews/matej-kolb.jpg",
      },
      {
        quote: "To je naprostý masterpiece Karle 🤩",
        name: "Aleš Javorský",
        role: "Video editor · aldastrih.cz",
        photo: "/reviews/ales-javorsky.jpg",
      },
      {
        quote: "Vypadá to super. Za mě perfektní 😍",
        name: "Martina Drexlerová",
        role: "Floristka · bozikytky.cz",
        tag: "Projekt z blízkého okolí",
        photo: "/reviews/martina-drexlerova-2.jpg",
      },
      {
        quote: "Spolupráce byla kvalitní a bezproblémová. Webové stránky vyhovují naší představě a povedly se vytvořit ve velmi krátké době. Děkujeme.",
        name: "Finelia",
        role: "Daňové a účetní poradenství · finelia.cz",
        photo: "/reviews/finelia.jpg",
      },
    ],
  },
  process: {
    title: "Jak to probíhá",
    sub: "Od první zprávy po spuštění na vaší doméně.",
    steps: [
      {
        title: "Poptávka",
        text: "Napíšete nám, co potřebujete. Na podrobnosti se doptáme e-mailem, a když je to rychlejší, zavoláme.",
      },
      {
        title: "Návrh a cena",
        text: "Pošleme vám strukturu webu, vizuální směr a přesnou cenu.",
      },
      {
        title: "Stavba",
        text: "Během stavby vám průběžně posíláme ukázky. Co se vám nelíbí, předěláme.",
      },
      {
        title: "Spuštění",
        text: "Web spustíme na vaší doméně a ukážeme vám, jak si ho upravovat. I potom jsme vám k dispozici e-mailem.",
      },
    ],
  },
  pricing: {
    title: "Balíčky",
    sub: "Orientační ceny, ať víte, do čeho jdete. Přesnou částku pošleme v nabídce.",
    from: "od",
    tabs: { web: "Web", care: "Péče" },
    popular: "Doporučujeme",
    web: [
      {
        name: "Start",
        description: "Pro živnostníky a nové značky. Jedna stránka, všechno podstatné.",
        price: "10 000 Kč",
        features: ["Jednostránkový web", "Design podle vaší značky", "Vyladěno pro mobil", "Kontaktní formulář", "Základní SEO", "Spuštění na vaší doméně"],
        cta: "Chci Start",
      },
      {
        name: "Business",
        description: "Pro firmy, které potřebují víc stránek a obsah si chtějí měnit samy.",
        price: "20 000 Kč",
        features: [
          "Web s více podstránkami",
          "Návrh designu ke schválení",
          "Snadná správa obsahu",
          "Animace a interakce",
          "Vícejazyčnost na přání",
        ],
        cta: "Chci Business",
        highlighted: true,
      },
      {
        name: "Premium",
        description: "Když má web prodávat, rezervovat nebo přijímat platby.",
        price: "50 000 Kč",
        features: [
          "Rezervace, e-shop nebo klientská sekce",
          "Online platby",
          "Napojení na vaše nástroje",
          "Rozsah podle zadání",
          "Přednostní odpovědi",
        ],
        cta: "Domluvit se",
      },
    ],
    care: [
      {
        name: "Basic",
        description: "Web běží a vy to neřešíte.",
        features: ["Hosting a SSL certifikát", "Pravidelné zálohy", "Bezpečnostní aktualizace", "Hlídání dostupnosti"],
        cta: "Vybrat Basic",
      },
      {
        name: "Standard",
        description: "Každý měsíc drobné úpravy obsahu.",
        features: ["Vše z Basic", "Drobné úpravy obsahu každý měsíc", "Kontrola rychlosti", "Podpora e-mailem"],
        cta: "Vybrat Standard",
        highlighted: true,
      },
      {
        name: "Plus",
        description: "Nové stránky a sekce, když je potřebujete.",
        features: ["Vše ze Standard", "Nové sekce a podstránky", "Průběžné SEO", "Přednostní řešení požadavků"],
        cta: "Vybrat Plus",
      },
    ],
  },
  faq: {
    title: "Časté dotazy",
    items: [
      {
        q: "Jak dlouho to trvá?",
        a: "Většinou 2–3 týdny od zadání po spuštění. E-shop nebo rezervace trvají déle. Termín najdete v nabídce.",
      },
      {
        q: "Kolik web stojí?",
        a: "Jednostránkový web od 10 000 Kč. Víc stránek od 20 000 Kč. Rezervace nebo platby od 50 000 Kč. Přesnou cenu pošleme v nabídce.",
      },
      {
        q: "Budu si moct web sám upravovat?",
        a: "Ano. Texty, fotky i nové stránky. Při předání vám všechno ukážeme.",
      },
      {
        q: "Používáte šablony?",
        a: "Někdy. Když je to pro vás rychlejší a levnější, vyjdeme z hotového základu a předěláme ho. Jindy začneme od nuly. Vždycky vám řekneme, co z toho platí.",
      },
      {
        q: "Co od vás budeme potřebovat?",
        a: "Logo, fotky a texty, pokud je máte, a přístup k doméně. Co chybí, probereme v nabídce.",
      },
      {
        q: "Co se děje po spuštění?",
        a: "Web vám předáme a ukážeme, jak si ho upravovat. Hosting, zálohy a další úpravy můžeme převzít v některém z balíčků péče.",
      },
      {
        q: "Co když už web mám?",
        a: "Pošlete nám odkaz. Řekneme vám, co opravit a co předělat. Někdy stačí web zrychlit a přepsat hlavní stránku.",
      },
    ],
  },
  contact: {
    title: "Chystáte nový web?",
    titleAccent: "Napište nám.",
    sub: "Pár vět o projektu stačí. Odpovíme e-mailem a pošleme další kroky.",
    emailNote: "Píšeme e-mailem. Odpověď si přečtete, kdy se vám to hodí.",
    name: "Jméno",
    email: "E-mail",
    company: "Firma (nepovinné)",
    type: "O co máte zájem?",
    types: ["Nový web", "Redesign", "E-shop", "Web aplikace", "Péče o web"],
    budget: "Orientační rozpočet",
    budgets: ["10–20 tis.", "20–50 tis.", "50–80 tis.", "80 tis. +"],
    message: "Co potřebujete?",
    send: "Odeslat poptávku",
    sentTitle: "Máme to.",
    sentText: "Ozveme se vám e-mailem. Chcete něco doplnit? Napište na",
    sending: "Odesílám…",
    error: "Zprávu se nepodařilo odeslat. Zkuste to prosím znovu, nebo nám napište přímo na",
    again: "Poslat další",
    direct: "Nebo nám napište přímo",
    subject: "Poptávka z webu",
    privacyNote: "Údaje z formuláře použijeme k vyřízení vaší poptávky a navazující komunikaci. Podrobnosti najdete v",
    privacyLink: "Zásadách ochrany osobních údajů",
  },
  footer: {
    tagline: "Weby pro živnostníky, firmy a osobní značky. Navrhneme, postavíme, spustíme.",
    navTitle: "Navigace",
    contactTitle: "Kontakt",
    legalTitle: "Právní informace",
    privacy: "Ochrana osobních údajů",
    cookies: "Informace o cookies",
    backTop: "Nahoru",
  },
}

export type Dictionary = typeof cs

const en: Dictionary = {
  meta: {
    title: "Project Two — websites for freelancers, businesses and personal brands",
    description:
      "Websites, e-shops, redesigns and web apps. We design, build and launch your website in 2–3 weeks. Prices from $500.",
  },
  nav: {
    items: [
      { label: "Work", href: "#prace" },
      { label: "Services", href: "#sluzby" },
      { label: "Process", href: "#proces" },
      { label: "Pricing", href: "#cenik" },
      { label: "Questions", href: "#faq" },
    ],
    cta: "Send your brief",
    menu: "Open menu",
    prev: "Previous",
    next: "Next",
    skip: "Skip to content",
  },
  hero: {
    title: "Websites and e-shops for freelancers, businesses and personal brands.",
    sub: "We design them, build them and launch them on your domain, usually within 2–3 weeks. The whole time you talk directly to the people working on your site.",
    primary: "Send your brief",
    secondary: "See our projects",
    facts: ["Websites from $500", "Live in 2–3 weeks", "Free quote"],
    proof: "Matěj Kolb, Finelia, ALDA and Boží kytky already have a website from us.",
    previews: "Our clients' websites",
  },
  services: {
    title: "What we'll do for you",
    sub: "Websites, e-shops, redesigns and web apps. We design, build, launch and look after them, so you don't have to find a designer, a developer and an admin separately.",
    design: {
      title: "Design that fits your brand",
      text: "We start from who you are and what people should do on your site. Not from what's trending.",
    },
    dev: {
      title: "E-shops and web apps",
      text: "An e-shop, bookings, an enquiry form or a custom app. Plus connections to the tools you already use.",
    },
    speed: {
      title: "Fast loading",
      text: "A slow site loses people before they read a word. Yours loads fast even on a weak signal.",
    },
    responsive: {
      title: "Phone first",
      text: "Most people come from their phone, so we tune the site for phones first. It works just as well on desktop.",
    },
    seo: {
      title: "Search and analytics",
      text: "We set up the basics so Google finds you, and analytics so you know where people come from.",
    },
    care: {
      title: "Management and hosting",
      text: "We take care of hosting, backups and updates. Need a change? Write to us and we'll do it.",
    },
  },
  work: {
    title: "Our work",
    sub: "Websites we designed and launched. Open any of them and browse it live.",
    items: [
      {
        name: "Matěj Kolb",
        type: "Web · Personal brand",
        image: "/work/matejkolb.jpg",
        url: "https://www.matejkolb.cz/",
      },
      {
        name: "ALDA — Aleš Javorský",
        type: "Web · Video editor portfolio",
        image: "/work/aldastrih.jpg",
        url: "https://aldastrih.cz/",
      },
      {
        name: "Karel Drexler",
        type: "Web · Designer & creator portfolio",
        tag: "Our own project",
        image: "/work/drexler.jpg",
        url: "https://www.drexler.digital/",
      },
      {
        name: "Boží kytky",
        type: "Web · Martina Drexlerová florist",
        tag: "A project for someone close to us",
        image: "/work/bozikytky.jpg",
        url: "https://www.bozikytky.cz/",
      },
      {
        name: "Finelia",
        type: "Web · Tax & accounting advisory",
        image: "/work/finelia.jpg",
        url: "https://finelia.cz/",
      },
    ],
  },
  reviews: {
    title: "What clients say",
    items: [
      {
        quote: "I worked with Karel on a website for my personal brand and I'm very happy with the result. I wanted to present myself, my projects and my personal interests in one place, and the website captures that well. I appreciate that Karel took an interest in my vision and in what I wanted to show on the site. I'm glad to have a website that represents me and looks professional at the same time. Thanks for the collaboration, and I'm happy to recommend Karel! 👍",
        name: "Matěj Kolb",
        role: "Digital marketing · matejkolb.cz",
        photo: "/reviews/matej-kolb.jpg",
      },
      {
        quote: "This is an absolute masterpiece, Karel 🤩",
        name: "Aleš Javorský",
        role: "Video editor · aldastrih.cz",
        photo: "/reviews/ales-javorsky.jpg",
      },
      {
        quote: "Looks great. Perfect as far as I'm concerned 😍",
        name: "Martina Drexlerová",
        role: "Florist · bozikytky.cz",
        tag: "A project for someone close to us",
        photo: "/reviews/martina-drexlerova-2.jpg",
      },
      {
        quote: "The collaboration was high-quality and hassle-free. The website matches what we had in mind and was built in a very short time. Thank you.",
        name: "Finelia",
        role: "Tax & accounting advisory · finelia.cz",
        photo: "/reviews/finelia.jpg",
      },
    ],
  },
  process: {
    title: "How it works",
    sub: "From the first message to launch on your domain.",
    steps: [
      {
        title: "Inquiry",
        text: "You tell us what you need. We ask about the details by e-mail, and if a call is faster, we call.",
      },
      {
        title: "Proposal & price",
        text: "We send the site structure, visual direction and exact price.",
      },
      {
        title: "Building",
        text: "We build the site and send you previews. Anything you don't like, we redo.",
      },
      {
        title: "Launch",
        text: "We launch the site on your domain and show you how to edit it. After that, we're still available by e-mail.",
      },
    ],
  },
  pricing: {
    title: "Packages",
    sub: "Indicative prices, so you know what you're getting into. The exact amount comes with the quote.",
    from: "from",
    tabs: { web: "Website", care: "Care" },
    popular: "Recommended",
    web: [
      {
        name: "Start",
        description: "For freelancers and new brands. One page, everything that matters.",
        price: "$500",
        features: ["One-page website", "Design that fits your brand", "Tuned for mobile", "Contact form", "Basic SEO", "Launch on your domain"],
        cta: "Choose Start",
      },
      {
        name: "Business",
        description: "For businesses that need more pages and want to edit content themselves.",
        price: "$1,000",
        features: [
          "Multi-page website",
          "Design proposal for approval",
          "Easy content editing",
          "Animations & interactions",
          "Multi-language on request",
        ],
        cta: "Choose Business",
        highlighted: true,
      },
      {
        name: "Premium",
        description: "When the site has to sell, take bookings or accept payments.",
        price: "$2,500",
        features: [
          "Bookings, a shop or a client area",
          "Online payments",
          "Connections to your tools",
          "Scope based on your brief",
          "Faster replies",
        ],
        cta: "Let's talk",
      },
    ],
    care: [
      {
        name: "Basic",
        description: "Your site runs. You don't think about it.",
        features: ["Hosting & SSL certificate", "Regular backups", "Security updates", "Uptime monitoring"],
        cta: "Choose Basic",
      },
      {
        name: "Standard",
        description: "Small content changes every month.",
        features: ["Everything in Basic", "Small content changes every month", "Speed checks", "E-mail support"],
        cta: "Choose Standard",
        highlighted: true,
      },
      {
        name: "Plus",
        description: "New pages and sections when you need them.",
        features: ["Everything in Standard", "New sections and pages", "Ongoing SEO", "Priority handling"],
        cta: "Choose Plus",
      },
    ],
  },
  faq: {
    title: "Questions",
    items: [
      {
        q: "How long does it take?",
        a: "Usually 2–3 weeks from brief to launch. A shop or bookings take longer. The date is in the quote.",
      },
      {
        q: "How much does a website cost?",
        a: "One-page site from $500. More pages from $1,000. Bookings or payments from $2,500. The exact price comes with the quote.",
      },
      {
        q: "Will I be able to edit the website myself?",
        a: "Yes. Copy, photos and new pages. We'll show you everything at handover.",
      },
      {
        q: "Do you use templates?",
        a: "Sometimes. When it's faster and cheaper for you, we start from a ready base and rework it. Other times we start from scratch. We always tell you which it is.",
      },
      {
        q: "What will you need from me?",
        a: "Your logo, photos and copy if you have them, and access to your domain. Anything missing we'll cover in the quote.",
      },
      {
        q: "What happens after launch?",
        a: "We hand the site over and show you how to edit it. Hosting, backups and further changes can be covered by one of our care plans.",
      },
      {
        q: "What if I already have a website?",
        a: "Send us the link. We'll tell you what to fix and what to rebuild. Sometimes a faster site and a rewritten homepage are enough.",
      },
    ],
  },
  contact: {
    title: "Planning a new website?",
    titleAccent: "Drop us a line.",
    sub: "A few sentences about your project are enough. We'll reply by e-mail with next steps.",
    emailNote: "We work by e-mail. Read our reply whenever it suits you.",
    name: "Name",
    email: "E-mail",
    company: "Company (optional)",
    type: "What are you interested in?",
    types: ["New website", "Redesign", "E-shop", "Web app", "Website care"],
    budget: "Estimated budget",
    budgets: ["$500–1,000", "$1,000–2,500", "$2,500–4,000", "$4,000 +"],
    message: "What do you need?",
    send: "Send enquiry",
    sentTitle: "Got it.",
    sentText: "We'll reply by e-mail. Want to add something? Write to",
    sending: "Sending…",
    error: "The message couldn't be sent. Please try again or write to us directly at",
    again: "Send another",
    direct: "Or e-mail us directly",
    subject: "Website enquiry",
    privacyNote: "We use the details from this form to handle your enquiry and follow-up communication. Details are in our",
    privacyLink: "Privacy policy",
  },
  footer: {
    tagline: "Websites for freelancers, businesses and personal brands. We design, build and launch.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    legalTitle: "Legal",
    privacy: "Privacy policy",
    cookies: "Cookie information",
    backTop: "Back to top",
  },
}

export const dictionaries: Record<Locale, Dictionary> = { cs, en }
