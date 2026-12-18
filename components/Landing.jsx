import Icon from "./Icon";
import NotifyButton from "./NotifyButton";
import {
  HF_URL, stats, bars, features, steps, stack, useCases, helpWays,
} from "../lib/content";

const VERSION = "v16";
const DEFAULT_SECTIONS = ["numbers", "study", "privacy", "business", "community"];

export default function Landing({ tenant = null }) {
  const t = tenant;
  const sections = t?.sections?.length ? t.sections : DEFAULT_SECTIONS;
  const feats = t?.features?.length ? features.filter((f) => t.features.includes(f.id)) : features;
  const style = t ? { ...(t.hero && { "--sun": t.hero, "--sun-ink": "#1b1a17" }), ...(t.accent && { "--red": t.accent }) } : undefined;
  const isBiz = t?.kind === "company";

  const blocks = {
    numbers: <Numbers key="numbers" />,
    study: feats.length ? <Study key="study" feats={feats} tenant={t} /> : null,
    privacy: <Privacy key="privacy" />,
    business: <Business key="business" />,
    community: <Community key="community" />,
  };

  return (
    <div style={style}>
      <Nav sections={sections} tenant={t} />
      {t?.sample && <p className="sample">Sample tenant page · उदाहरण, असली संस्था नहीं</p>}
      <header className="hero band">
        <div className="wrap hero-grid">
          <div className="hero-text">
            {t ? (
              <>
                <p className="kicker">AnuLM for {t.name} · {t.nameHi}</p>
                <h1>{t.headline}</h1>
                <p className="hi-lead">{t.headlineHi}</p>
              </>
            ) : (
              <>
                <h1>A small AI that lives inside the phone</h1>
                <p className="hi-lead">इंटरनेट नहीं? कोई बात नहीं। AnuLM फ़ोन के अंदर ही चलता है, हिंदी, अंग्रेज़ी और Hinglish में।</p>
              </>
            )}
            <ul className="facts">
              <li>~400M parameter MoE</li>
              <li>508 MB, fully offline on CPU</li>
              <li>Android first</li>
            </ul>
            <div className="ctas">
              {isBiz ? (
                <a className="btn primary" href="#business">See the pilot</a>
              ) : (
                <a className="btn primary" href="#study">See the study app</a>
              )}
              <a className="btn ghost" href={HF_URL}>Model on Hugging Face</a>
            </div>
          </div>
          <Phone biz={isBiz} />
        </div>
      </header>
      {sections.map((s) => blocks[s])}
      <Contact tenant={t} />
      <Footer />
    </div>
  );
}

function Nav({ sections, tenant }) {
  const label = { numbers: "Numbers", study: "पढ़ाई", privacy: "Privacy", business: "Business", community: "Open source" };
  return (
    <nav className="nav">
      <div className="wrap nav-row">
        <a className="logo" href={tenant ? `/t/${tenant.slug}` : "/"}>
          <span className="mark">अनु</span>
          <span>AnuLM{tenant ? <small> × {tenant.name}</small> : null}</span>
        </a>
        <div className="links scroll">
          {sections.map((s) => <a key={s} href={`#${s}`}>{label[s]}</a>)}
        </div>
        <a className="btn small" href="#contact">Contact</a>
      </div>
    </nav>
  );
}

function Phone({ biz }) {
  return (
    <figure className="phone-wrap">
      <div className="phone">
        <div className="screen">
          <div className="bar">
            <b>AnuLM</b>
            <span className="off"><Icon name="offline" size={14} /> Offline</span>
          </div>
          {biz ? <BizScreen /> : <StudyScreen />}
        </div>
      </div>
      <figcaption>Example screen, illustration only</figcaption>
    </figure>
  );
}

function StudyScreen() {
  return (
    <>
      <div className="copy">
        <p className="q">प्र. पौधे अपना भोजन कैसे बनाते हैं?</p>
        <p className="hw">पौधे सूरज की रोशनी, <Tick /></p>
        <p className="hw">पानी और <span className="ring">हवा</span> से</p>
        <p className="hw">भोजन बनाते हैं। <Tick /></p>
      </div>
      <div className="fb">
        <div className="score"><span>4/5</span> जाँच पूरी</div>
        <p>बहुत अच्छा! ‘हवा’ की जगह ‘कार्बन डाइऑक्साइड’ लिखो, तो पूरा सही।</p>
      </div>
      <div className="say">
        <p>Say: <i>The weather is nice today</i></p>
        <div className="words">
          <span>The</span><span className="bad">weather</span><span>is</span><span>nice</span><span>today</span>
        </div>
      </div>
    </>
  );
}

function BizScreen() {
  return (
    <>
      <div className="sms">
        <p className="from">VK-BANKKYC</p>
        <p>Your account will be blocked today. Update KYC now: bit.ly/…</p>
      </div>
      <div className="fb warn">
        <div className="score"><Icon name="shield" size={18} /> सावधान</div>
        <p>यह मैसेज धोखा हो सकता है। बैंक कभी लिंक से KYC नहीं माँगता। लिंक मत खोलिए।</p>
      </div>
      <div className="say"><p>Checked on this phone. Nothing was sent anywhere.</p></div>
    </>
  );
}

function Tick() {
  return <span className="tick"><Icon name="check" size={16} /></span>;
}

function Numbers() {
  return (
    <section id="numbers" className="band numbers">
      <div className="wrap">
        <h2>Measured, not promised</h2>
        <p className="hi-sub">v16 के नंबर, Android फ़ोन (OPPO) पर जाँचे गए।</p>
        <div className="stats">
          {stats.map((s) => (
            <div key={s.big} className="stat">
              <b>{s.big}</b>
              <span>{s.en}</span>
              <small>{s.hi}</small>
            </div>
          ))}
        </div>
        <div className="bars">
          {bars.map((b) => (
            <div key={b.label} className="row">
              <span className="lbl">{b.label}</span>
              <span className="track">
                <span className="fill" style={{ width: `${b.v}%` }} />
                <span className="goal" title="Target 90%" />
              </span>
              <b>{b.v}%</b>
            </div>
          ))}
          <p className="note">Line marks our 90% target. Hinglish tool choice is the weak spot today; v17 is training to lift it.</p>
        </div>
      </div>
    </section>
  );
}

function Study({ feats, tenant }) {
  const board = tenant?.board ? [tenant.board] : ["CBSE", "Bihar Board"];
  return (
    <section id="study" className="band study">
      <div className="wrap">
        <h2>गाँव का बच्चा भी फ्री में पढ़ सके</h2>
        <p className="hi-sub">The AnuLM study app: a teacher on the phone that checks, explains and listens. Free for government-school and poor children, without limits.</p>
        <div className="boards">{board.map((b) => <span key={b}>{b}</span>)}<span>Class 6 से शुरुआत</span></div>
        <div className={`feats n${feats.length}`}>
          {feats.map((f) => (
            <article key={f.id} className={f.main ? "feat main" : "feat"}>
              <span className="ic"><Icon name={f.icon} /></span>
              <h3>{f.en}</h3>
              <p>{f.hi}</p>
              {f.main && <em>Main feature</em>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Privacy() {
  return (
    <section id="privacy" className="band privacy">
      <div className="wrap">
        <h2>Nothing leaves the phone</h2>
        <p className="hi-sub">बच्चा जो लिखता, बोलता या फ़ोटो लेता है, वह फ़ोन से बाहर नहीं जाता। No internet, no cloud, no per-token bill.</p>
        <div className="steps">
          {steps.map((s, i) => (
            <div key={s.en} className="step">
              <span className="ic"><Icon name={s.icon} /></span>
              <b>{s.en}</b>
              <span>{s.hi}</span>
              {i < steps.length - 1 && <span className="arrow" aria-hidden="true">→</span>}
            </div>
          ))}
        </div>
        <ul className="chips">{stack.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
    </section>
  );
}

function Business() {
  return (
    <section id="business" className="band business">
      <div className="wrap biz-grid">
        <div>
          <h2>Hindi help inside your app, offline</h2>
          <p className="hi-sub">AnuLM SDK pilot: your users get Hindi answers on their own phone. No internet needed, no per-token cost, their data stays with them.</p>
          <a className="btn primary" href="#contact">Talk about a pilot</a>
        </div>
        <div className="cases">
          {useCases.map((u) => (
            <article key={u.en} className="case">
              <span className="ic"><Icon name={u.icon} /></span>
              <div><h3>{u.en}</h3><p>{u.hi}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section id="community" className="band community">
      <div className="wrap">
        <h2>Open source. मिलकर बनाएँ।</h2>
        <p className="hi-sub">AnuLM is built in the open. The v11 phone model is already public on Hugging Face; code and training recipes are being prepared for an open release. Join early and help shape a Hindi-first AI that anyone can run.</p>
        <div className="help">
          {helpWays.map((h) => (
            <div key={h.en} className="way"><Icon name="check" size={18} /><div><b>{h.en}</b><span>{h.hi}</span></div></div>
          ))}
        </div>
        <div className="ctas">
          <a className="btn primary" href="#contact">Join the community</a>
          <a className="btn ghost" href={HF_URL}>Model card</a>
          <NotifyButton version={VERSION} />
        </div>
        <p className="note">Licence and community channel will be announced here. Data contributions must be openly licensed.</p>
      </div>
    </section>
  );
}

function Contact({ tenant }) {
  return (
    <section id="contact" className="band contact">
      <div className="wrap contact-row">
        <div>
          <h2>{tenant ? `Questions from ${tenant.name}?` : "Let’s talk"}</h2>
          <p className="hi-sub">Pilots, schools, NGOs, contributors. बात करें।</p>
        </div>
        <details className="contact-box">
          <summary className="btn primary">Contact</summary>
          <p>संपर्क जानकारी जल्द यहाँ होगी। Contact details coming soon.</p>
        </details>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="band footer">
      <div className="wrap foot-row">
        <span className="logo"><span className="mark">अनु</span> AnuLM</span>
        <span>Built in India for Hindi-first users</span>
        <span className="foot-links">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href={HF_URL}>Hugging Face</a>
        </span>
      </div>
    </footer>
  );
}
