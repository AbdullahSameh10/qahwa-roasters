type NavItem = { label: string; href: string };
type Cta = { label: string; href: string; variant: "solid" | "ghost" };
type Stat = { value: string; suffix?: string; label: string; dots?: number };
type Step = { index: string; title: string; body: string };
type Origin = { no: string; name: string; region: string; process: string };
type Cafe = { name: string; area: string; note: string; hours: string };

const NAV: NavItem[] = [
  { label: "The roast", href: "#roast" },
  { label: "Origins", href: "#origins" },
  { label: "Caf\u00e9s", href: "#cafes" }
];

const CTAS: Cta[] = [
  { label: "Visit a caf\u00e9 \u2192", href: "#cafes", variant: "solid" },
  { label: "Our roast", href: "#roast", variant: "ghost" }
];

const STATS: Stat[] = [
  { value: "2016", label: "Roastery opened", dots: 3 },
  { value: "3", label: "Caf\u00e9s in Cairo", dots: 3 },
  { value: "12", label: "Origins on rotation", dots: 2 },
  { value: "41", label: "Batches a week", dots: 3 },
  { value: "18", suffix: "kg", label: "Drum capacity", dots: 2 }
];

const STEPS: Step[] = [
  {
    index: "i",
    title: "Sourced by lot",
    body: "We buy single lots, never blends of convenience. Each sack is cupped three times before it earns a place on the board."
  },
  {
    index: "ii",
    title: "Roasted in small drums",
    body: "An 18 kg drum, profiled by hand. First crack logged, development timed, every curve written down and repeated."
  },
  {
    index: "iii",
    title: "Rested, not rushed",
    body: "Filter lots rest five days, espresso seven. Nothing leaves the roastery before the gas has settled."
  },
  {
    index: "iv",
    title: "Poured by people",
    body: "Three caf\u00e9s, one recipe book. Every barista trains on the drum before they touch a portafilter."
  }
];

const ORIGINS: Origin[] = [
  { no: "01", name: "Guji Hambela", region: "Ethiopia \u00b7 washed", process: "Floral" },
  { no: "02", name: "Kirinyaga AA", region: "Kenya \u00b7 washed", process: "Currant" },
  { no: "03", name: "Huila Pink Bourbon", region: "Colombia \u00b7 honey", process: "Stone fruit" },
  { no: "04", name: "Antigua Bourbon", region: "Guatemala \u00b7 washed", process: "Cocoa" },
  { no: "05", name: "Sidamo Natural", region: "Ethiopia \u00b7 natural", process: "Berry" }
];

const CAFES: Cafe[] = [
  { name: "Zamalek", area: "26 Brazil St, first floor", note: "The original room. Slow bar, six seats, the drum is visible from the counter.", hours: "07:00 \u2014 23:00" },
  { name: "Maadi", area: "9 Road 231, ground floor", note: "Roastery and training bar. Cupping table open to guests on Saturdays.", hours: "08:00 \u2014 22:00" },
  { name: "Sheikh Zayed", area: "Downtown Mall, west wing", note: "Our newest counter: filter flights, pastry from the bakery next door.", hours: "09:00 \u2014 24:00" }
];

const WORDS: string[] = [
  "Single origin",
  "Hand profiled",
  "18 kg drum",
  "Cupped in house",
  "Rested five days",
  "Cairo roasted"
];

function Rail(): JSX.Element {
  return (
    <div className="rail">
      <span className="lbl">Qahwa Roasters &middot; Cairo &middot; est. 2016</span>
      <nav className="mid">
        {NAV.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="cta" href="#cafes">
        Find us &rarr;
      </a>
    </div>
  );
}

function Head(): JSX.Element {
  return (
    <div className="nav">
      <div className="brand">
        Qahwa<em>.</em>
        <small>Specialty coffee roasters</small>
      </div>
      <div className="right">
        <span className="lbl">Roasting Tue &amp; Fri</span>
        <span className="lbl">+20 2 2735 4410</span>
      </div>
    </div>
  );
}

function Siphon(): JSX.Element {
  return (
    <svg viewBox="0 0 420 720" role="img" aria-label="Brass and glass siphon brewer">
      <defs>
        <linearGradient id="glassBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.86" />
          <stop offset="0.16" stopColor="#e8f1ee" stopOpacity="0.42" />
          <stop offset="0.5" stopColor="#cfe3dd" stopOpacity="0.18" />
          <stop offset="0.84" stopColor="#e8f1ee" stopOpacity="0.4" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6b4718" />
          <stop offset="0.18" stopColor="#c99a4c" />
          <stop offset="0.4" stopColor="#fbe6b4" />
          <stop offset="0.62" stopColor="#d9a75c" />
          <stop offset="0.84" stopColor="#8a5c22" />
          <stop offset="1" stopColor="#c69a55" />
        </linearGradient>
        <linearGradient id="brassDark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a2610" />
          <stop offset="0.5" stopColor="#7c5522" />
          <stop offset="1" stopColor="#2a1a09" />
        </linearGradient>
        <linearGradient id="coffee" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a3d16" />
          <stop offset="0.5" stopColor="#4d2409" />
          <stop offset="1" stopColor="#2a1205" />
        </linearGradient>
        <radialGradient id="burner" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#ff9b4a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ff8a2a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="contact" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#4a2c14" stopOpacity="0.42" />
          <stop offset="1" stopColor="#4a2c14" stopOpacity="0" />
        </radialGradient>
        <filter id="b6"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="b2"><feGaussianBlur stdDeviation="2" /></filter>
        <clipPath id="bulbClip">
          <path d="M210,352 C152,352 116,404 116,470 C116,540 158,584 210,584 C262,584 304,540 304,470 C304,404 268,352 210,352 Z" />
        </clipPath>
      </defs>

      <ellipse cx="210" cy="646" rx="150" ry="26" fill="url(#contact)" filter="url(#b6)" />
      <ellipse cx="210" cy="556" rx="120" ry="70" fill="url(#burner)" opacity="0.5" filter="url(#b6)" />

      {/* stand */}
      <path d="M96,640 L324,640" stroke="url(#brass)" strokeWidth="7" strokeLinecap="round" />
      <path d="M110,636 C 118,600 128,566 146,540" stroke="url(#brassDark)" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M310,636 C 302,600 292,566 274,540" stroke="url(#brassDark)" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M210,638 L210,592" stroke="url(#brassDark)" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="210" cy="500" rx="108" ry="20" fill="none" stroke="url(#brass)" strokeWidth="6" />

      {/* lower bulb */}
      <path
        d="M210,352 C152,352 116,404 116,470 C116,540 158,584 210,584 C262,584 304,540 304,470 C304,404 268,352 210,352 Z"
        fill="url(#glassBody)"
        stroke="#ffffff"
        strokeOpacity="0.85"
        strokeWidth="1.6"
      />
      <g clipPath="url(#bulbClip)">
        <rect x="110" y="470" width="200" height="120" fill="url(#coffee)" />
        <ellipse cx="210" cy="470" rx="96" ry="12" fill="#8a4a1c" opacity="0.85" />
        <ellipse cx="210" cy="470" rx="96" ry="12" fill="none" stroke="#e2b47a" strokeOpacity="0.55" strokeWidth="1" />
        <ellipse cx="210" cy="560" rx="70" ry="26" fill="#c2701f" opacity="0.30" filter="url(#b6)" />
        <path d="M150,380 C168,420 168,520 152,570" stroke="#ffffff" strokeOpacity="0.34" strokeWidth="10" fill="none" filter="url(#b2)" />
        <path d="M266,384 C280,430 280,520 266,566" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="7" fill="none" filter="url(#b2)" />
      </g>
      <path d="M126,420 C138,392 166,364 200,358" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="2.2" fill="none" filter="url(#b2)" />

      {/* collar */}
      <rect x="180" y="336" width="60" height="18" rx="4" fill="url(#brass)" />
      <rect x="180" y="336" width="60" height="5" rx="2" fill="#fff0c8" opacity="0.6" />

      {/* neck tube */}
      <rect x="196" y="300" width="28" height="42" rx="4" fill="url(#glassBody)" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" />
      <rect x="200" y="304" width="6" height="34" rx="3" fill="#ffffff" opacity="0.55" filter="url(#b2)" />

      {/* upper funnel */}
      <path d="M148,196 L272,196 L232,300 L188,300 Z" fill="url(#glassBody)" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.6" />
      <path d="M154,200 L166,200 L196,296 L188,296 Z" fill="#ffffff" opacity="0.35" filter="url(#b2)" />
      <ellipse cx="210" cy="196" rx="62" ry="10" fill="url(#brass)" />
      <ellipse cx="210" cy="196" rx="52" ry="7" fill="#5a3a12" opacity="0.5" />

      {/* handle */}
      <path d="M272,214 C 322,222 330,286 296,300" stroke="url(#brassDark)" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M272,214 C 318,224 324,282 294,296" stroke="url(#brass)" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* vapor */}
      <path d="M186,170 C176,150 196,140 186,120" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="3" fill="none" filter="url(#b6)" />
      <path d="M214,166 C204,144 226,134 216,112" stroke="#ffffff" strokeOpacity="0.38" strokeWidth="3" fill="none" filter="url(#b6)" />
      <path d="M238,172 C230,154 248,146 240,128" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="2.4" fill="none" filter="url(#b6)" />
    </svg>
  );
}

function Hero(): JSX.Element {
  return (
    <section className="hero">
      <div className="obj">
        <div className="pool" />
        <div className="contour" />
        <div className="cast" />
        <div className="shadow" aria-hidden="true">
          <Siphon />
        </div>
        <Siphon />
        <div className="curve">
          <span>Roast profile 04</span>
          <b>11:20 &middot; city+</b>
          <svg width="148" height="34" viewBox="0 0 148 34" fill="none" aria-hidden="true">
            <path d="M1 30 C 18 30 26 27 40 22 C 54 17 62 10 76 8 C 92 6 104 12 118 9 C 130 7 138 4 147 3"
              stroke="#bf4a25" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="1" y1="30" x2="147" y2="30" stroke="rgba(36,26,18,.18)" strokeWidth="1" />
            <circle cx="118" cy="9" r="2.6" fill="#5c6b3c" />
          </svg>
        </div>
        <div className="tag t1">Borosilicate &middot; 3 cup</div>
        <div className="tag t2">Halogen burner</div>
        <div className="tag t3">8 min draw</div>
      </div>
      <div className="copy">
        <div className="kick">
          <s />
          <span className="lbl">Specialty roastery &middot; Cairo</span>
        </div>
        <h1>
          Slow roast,
          <br />
          <em>long mornings.</em>
          <span className="sm">Twelve origins, one drum, and three rooms in Cairo built for staying a while.</span>
        </h1>
        <p className="lede">
          Qahwa buys single lots, profiles every curve by hand and rests each roast before it is served.{" "}
          <b>Nothing is blended for convenience</b> &mdash; if a lot does not cup clean, it does not get roasted.
        </p>
        <div className="ctas">
          {CTAS.map((cta) => (
            <a key={cta.label} className={`btn ${cta.variant}`} href={cta.href}>
              {cta.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ledger(): JSX.Element {
  return (
    <div className="ledger">
      {STATS.map((stat) => (
        <div className="cell" key={stat.label}>
          <b>
            {stat.value}
            {stat.suffix ? <i>{stat.suffix}</i> : null}
          </b>
          <span>{stat.label}</span>
          {stat.dots ? (
            <div className="dots">
              {Array.from({ length: stat.dots }, (_, i) => (
                <u key={i} />
              ))}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function Marquee({ words }: { words: string[] }): JSX.Element {
  const loop = [...words, ...words, ...words];
  return (
    <div className="marq">
      <div className="track">
        {loop.map((word, index) => (
          <span key={`${word}-${index}`}>{word}</span>
        ))}
      </div>
    </div>
  );
}

function Roast({ steps }: { steps: Step[] }): JSX.Element {
  return (
    <section className="sec" id="roast">
      <div className="sechead">
        <h2>
          From sack to <em>cup</em>
        </h2>
        <div className="no">Four stages, no shortcuts</div>
      </div>
      <div className="steps">
        {steps.map((step) => (
          <div className="step" key={step.index}>
            <div className="n">{step.index}</div>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Origins({ origins }: { origins: Origin[] }): JSX.Element {
  return (
    <section className="sec" id="origins">
      <div className="sechead">
        <h2>
          On the board <em>this month</em>
        </h2>
        <div className="no">Five of twelve lots</div>
      </div>
      <div className="ledger2">
        {origins.map((origin) => (
          <a className="lrow" key={origin.no} href="#cafes">
            <span className="i">{origin.no}</span>
            <span className="nm">{origin.name}</span>
            <span className="rg">{origin.region}</span>
            <span className="pr">{origin.process}</span>
            <span className="ar">&rarr;</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Cafes({ cafes }: { cafes: Cafe[] }): JSX.Element {
  return (
    <section className="sec" id="cafes">
      <div className="sechead">
        <h2>
          Three rooms in <em>Cairo</em>
        </h2>
        <div className="no">Walk in, no booking</div>
      </div>
      <div className="cafes">
        {cafes.map((cafe) => (
          <div className="cafe" key={cafe.name}>
            <h3>{cafe.name}</h3>
            <p>{cafe.area}</p>
            <p style={{ marginTop: 10 }}>{cafe.note}</p>
            <div className="lbl">{cafe.hours}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Close(): JSX.Element {
  return (
    <section className="close">
      <span className="lbl">Roastery &amp; wholesale</span>
      <h2>
        Come for the coffee,
        <br />
        stay for the <em>quiet.</em>
      </h2>
      <a className="mail" href="#cafes">
        hello@qahwa.coffee &nbsp;&rarr;
      </a>
    </section>
  );
}

function Foot(): JSX.Element {
  return (
    <footer className="foot">
      <span>&copy; 2026 Qahwa Roasters</span>
      <span>Cairo &middot; Egypt</span>
      <div className="r">
        <a href="#roast">Roast</a>
        <a href="#origins">Origins</a>
        <a href="#cafes">Caf&eacute;s</a>
      </div>
    </footer>
  );
}

export default function App(): JSX.Element {
  return (
    <div>
      <div className="stage">
        <div className="grain" />
        <div className="edge" />
        <Rail />
        <Head />
        <Hero />
        <div>
          <Ledger />
          <Marquee words={WORDS} />
        </div>
      </div>
      <Roast steps={STEPS} />
      <Origins origins={ORIGINS} />
      <Cafes cafes={CAFES} />
      <Close />
      <Foot />
    </div>
  );
}
