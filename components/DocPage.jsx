export default function DocPage({ title, children }) {
  return (
    <>
      <nav className="nav"><div className="wrap nav-row">
        <a className="logo" href="/"><span className="mark">अनु</span><span>AnuLM</span></a>
        <a className="btn small" href="/">Home</a>
      </div></nav>
      <main className="band"><article className="doc">
        <h1>{title}</h1>
        <p className="draft">Draft for review, not legal advice. मसौदा, अभी जाँच बाकी है।</p>
        {children}
      </article></main>
    </>
  );
}
