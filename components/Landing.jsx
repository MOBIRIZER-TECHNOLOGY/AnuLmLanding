import Icon from "./Icon";
import NotifyButton from "./NotifyButton";
import {
  HF_URL, MODEL_VERSION, heroFacts, howSteps, features, audience, privacyPoints,
  stats, stack, useCases, helpWays, SECTIONS,
} from "../lib/content";

const NAV_LABEL = {
  how: "कैसे काम करता है",
  features: "खूबियाँ",
  privacy: "प्राइवेसी",
  model: "AnuLM मॉडल",
  community: "ओपन सोर्स",
};

export default function Landing({ tenant = null }) {
  const t = tenant;
  const sections = t?.sections?.length ? t.sections : SECTIONS;
  const feats = t?.features?.length ? features.filter((f) => t.features.includes(f.id)) : features;
  const style = t ? { ...(t.hero && { "--sun": t.hero, "--sun-ink": "#1b1a17" }), ...(t.accent && { "--red": t.accent }) } : undefined;
  const isBiz = t?.kind === "company";

  const blocks = {
    how: <How key="how" />,
    features: feats.length ? <Features key="features" feats={feats} board={t?.board} /> : null,
    privacy: <Privacy key="privacy" />,
    model: <Model key="model" open={isBiz} />,
    community: <Community key="community" />,
  };

  return (
    <div style={style}>
      <Nav sections={sections} tenant={t} />
      {t?.sample && <p className="sample">उदाहरण पेज, असली संस्था नहीं · Sample tenant page</p>}
      <Hero tenant={t} biz={isBiz} />
      {sections.map((s) => blocks[s])}
      <Contact tenant={t} />
      <Footer />
    </div>
  );
}

function Nav({ sections, tenant }) {
  return (
    <nav className="nav">
      <div className="wrap nav-row">
        <a className="logo" href={tenant ? `/t/${tenant.slug}` : "/"}>
          <span className="mark">अनु</span>
          <span>AnuLM{tenant ? <small> × {tenant.name}</small> : null}</span>
        </a>
        <div className="links scroll">
          {sections.map((s) => <a key={s} href={`#${s}`}>{NAV_LABEL[s]}</a>)}
        </div>
        <a className="btn small" href="#contact">संपर्क</a>
      </div>
    </nav>
  );
}

function Hero({ tenant: t, biz }) {
  return (
    <header className="hero band">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="status"><span className="dot" aria-hidden="true" /> टेस्टिंग चल रही है · जल्द आ रहा है</p>
          {t ? (
            <>
              <p className="kicker">AnuLM × {t.nameHi} · {t.name}</p>
              <h1>{t.headlineHi}</h1>
              <p className="en-lead">{t.headline}</p>
            </>
          ) : (
            <>
              <h1>अपनी किताब,<br />अपनी टीचर।</h1>
              <p className="hi-lead">
                AnuLM स्टडी ऐप मुफ़्त है और फ़ोन के अंदर ही चलता है। बच्चा अपनी किताब जोड़ता है,
                और <b>अनु</b> उसी से पढ़ाती है, सवाल पूछती है, अटकने पर हिंट देती है।
              </p>
              <p className="en-lead">A free, offline study app for children. Add your own book, and अनु teaches from it.</p>
            </>
          )}
          <ul className="facts">{heroFacts.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="ctas">
            {biz ? (
              <a className="btn primary" href="#model">डेवलपर के लिए</a>
            ) : (
              <a className="btn primary" href="#how">देखिए कैसे काम करता है</a>
            )}
            <a className="btn ghost" href={HF_URL}>मॉडल, Hugging Face पर</a>
          </div>
          <p className="soon">अभी डाउनलोड के लिए नहीं। Android फ़ोन और टैबलेट पर टेस्टिंग चल रही है, iPhone बाद में।</p>
        </div>
        <Phone biz={biz} />
      </div>
    </header>
  );
}

function Phone({ biz }) {
  return (
    <figure className="phone-wrap">
      <div className="phone">
        <div className="screen">
          <div className="bar">
            <b><span className="mini">अनु</span> {biz ? "AnuLM" : "अनु टीचर"}</b>
            <span className="off"><Icon name="offline" size={14} /> Offline</span>
          </div>
          {biz ? <BizScreen /> : <StudyScreen />}
        </div>
      </div>
      <figcaption>उदाहरण स्क्रीन · Illustration</figcaption>
    </figure>
  );
}

function StudyScreen() {
  return (
    <>
      <p className="book-chip"><Icon name="book" size={15} /> मेरी किताब: विज्ञान · पेज 42</p>
      <div className="chat">
        <p className="msg me">पौधे खाना कैसे बनाते हैं?</p>
        <p className="msg anu">
          तुम्हारी किताब में लिखा है: पौधे धूप, पानी और कार्बन डाइऑक्साइड से भोजन बनाते हैं।
          <span className="cite">पेज 42</span>
        </p>
        <p className="msg anu ask">अब तुम बताओ: पौधे को भोजन बनाने के लिए कौन-कौन सी चीज़ें चाहिए?</p>
        <p className="msg me">धूप और पानी</p>
        <p className="msg anu hint"><b>हिंट</b> करीब हो! एक चीज़ हवा से आती है। पेज 42 की दूसरी लाइन देखो।</p>
      </div>
      <div className="dock">
        <span className="pill"><Icon name="spark" size={15} /> क्विज़ 2/5</span>
        <span className="micbtn" aria-hidden="true"><Icon name="mic" size={20} /></span>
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
      <p className="say">इसी फ़ोन पर जाँचा गया। कुछ भी बाहर नहीं भेजा गया।</p>
    </>
  );
}

function Head({ hi, en, children }) {
  return (
    <div className="head">
      <h2>{hi}</h2>
      <p className="en-sub">{en}</p>
      {children && <p className="hi-sub">{children}</p>}
    </div>
  );
}

function How() {
  return (
    <section id="how" className="band how">
      <div className="wrap">
        <Head hi="तीन कदम, बस" en="How it works" />
        <ol className="steps">
          {howSteps.map((s, i) => (
            <li key={s.en} className="step">
              <span className="num" aria-hidden="true">{i + 1}</span>
              <span className="ic"><Icon name={s.icon} /></span>
              <h3>{s.hi}</h3>
              <p className="en">{s.en}</p>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <blockquote className="promise">
          <p>अनु जवाब रटवाती नहीं। पहले हिंट, फिर एक और हिंट, ताकि बच्चा खुद सोचकर पहुँचे।</p>
          <cite>Hints first, never just the answer.</cite>
        </blockquote>
      </div>
    </section>
  );
}

function Features({ feats, board }) {
  const tags = board ? [board, ...audience.filter((a) => !/CBSE|बोर्ड/.test(a))] : audience;
  return (
    <section id="features" className="band features">
      <div className="wrap">
        <Head hi="पढ़ाई के लिए जो चाहिए, एक ही ऐप में" en="Everything a child needs to study, in one app" />
        <ul className="tags">{tags.map((b) => <li key={b}>{b}</li>)}</ul>
        <div className={`feats n${feats.length}`}>
          {feats.map((f) => (
            <article key={f.id} className={f.main ? "feat main" : "feat"}>
              <span className="ic"><Icon name={f.icon} /></span>
              <h3>{f.hi}</h3>
              <p className="en">{f.en}</p>
              <p>{f.text}</p>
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
        <Head hi="बच्चे का डेटा, बच्चे के फ़ोन में" en="No account, no cloud. Nothing a child writes, says or scans leaves the phone." />
        <div className="cards">
          {privacyPoints.map((p) => (
            <div key={p.en} className="card">
              <span className="ic"><Icon name={p.icon} /></span>
              <h3>{p.hi}</h3>
              <p className="en">{p.en}</p>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Model({ open }) {
  return (
    <section id="model" className="band model">
      <div className="wrap">
        <Head hi="अनु के पीछे AnuLM, हमारा अपना छोटा मॉडल" en="Our own small language model, built to run on the phone">
          लगभग 400M पैरामीटर का मॉडल, जो फ़ोन के CPU पर चलता है और हिंदी, अंग्रेज़ी और Hinglish समझता है।
        </Head>
        <div className="stats">
          {stats.map((s) => (
            <div key={s.big} className="stat">
              <b>{s.big}</b>
              <span>{s.hi}</span>
              <small>{s.en}</small>
            </div>
          ))}
        </div>
        <p className="note">नंबर v16 के हैं, Android फ़ोन (OPPO) पर जाँचे गए। Measured on v16.</p>
        <ul className="chips">{stack.map((s) => <li key={s}>{s}</li>)}</ul>

        <details className="dev" open={open}>
          <summary>
            <span className="ic"><Icon name="code" /></span>
            <span><b>डेवलपर के लिए: AnuLM SDK</b><small>For developers</small></span>
          </summary>
          <div className="dev-body">
            <p>AnuLM को अपने Android ऐप में लगाइए: आपके यूज़र को हिंदी में मदद उन्हीं के फ़ोन पर, बिना इंटरनेट और बिना per-token खर्च।</p>
            <ul className="cases">
              {useCases.map((u) => (
                <li key={u.en}><Icon name={u.icon} size={20} /><span>{u.hi}<small>{u.en}</small></span></li>
              ))}
            </ul>
            <a className="btn ghost" href="#contact">पायलट के बारे में बात करें</a>
          </div>
        </details>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section id="community" className="band community">
      <div className="wrap">
        <Head hi="ओपन सोर्स। मिलकर बनाएँ।" en="Built in the open">
          फ़ोन पर चलने वाले AnuLM मॉडल Hugging Face पर सबके लिए खुले हैं। कोड और ट्रेनिंग के तरीके भी खुली रिलीज़ के लिए तैयार हो रहे हैं।
        </Head>
        <div className="help">
          {helpWays.map((h) => (
            <div key={h.en} className="way">
              <Icon name="check" size={18} />
              <div><b>{h.hi}</b><span>{h.text}</span></div>
            </div>
          ))}
        </div>
        <div className="ctas">
          <a className="btn primary" href="#contact">जुड़िए</a>
          <a className="btn ghost" href={HF_URL}>Model card</a>
          <NotifyButton version={MODEL_VERSION} />
        </div>
        <p className="note">लाइसेंस और कम्युनिटी चैनल यहीं बताए जाएँगे। डेटा खुले लाइसेंस वाला ही लिया जाएगा।</p>
      </div>
    </section>
  );
}

function Contact({ tenant }) {
  return (
    <section id="contact" className="band contact">
      <div className="wrap contact-row">
        <div>
          <h2>{tenant ? `${tenant.nameHi} से सवाल?` : "बात करें"}</h2>
          <p className="hi-sub">स्कूल, संस्था, शिक्षक, डेवलपर। Schools, NGOs, teachers and developers.</p>
        </div>
        <details className="contact-box">
          <summary className="btn primary">संपर्क</summary>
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
        <span>भारत में बना, हिंदी में पढ़ने वाले बच्चों के लिए</span>
        <span className="foot-links">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href={HF_URL}>Hugging Face</a>
        </span>
      </div>
    </footer>
  );
}
