export default function Home() {
  return (
    <main className="stage">
      <header className="masthead"><span className="brand"><span aria-hidden="true">K</span> kickcrick</span><span className="edition">AUCTION SERIES / 2027</span></header>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><i /> THE CRICKET AUCTION EXPERIENCE</p>
          <h1 id="hero-title">kickcrick<span>.</span></h1>
          <p className="subtitle">IPL AUCTION <strong>2027</strong></p>
          <p className="intro">Big names. Bold bids. The season starts at the auction table.</p>
          <details>
            <summary>ENTER AUCTION <span aria-hidden="true">↗</span></summary>
            <p className="notice">Live bidding is not available yet.</p>
          </details>
        </div>
        <div className="stadium" aria-hidden="true">
          <span className="field-label">FIG. 01 / THE PITCH</span>
          <div className="oval"><div className="pitch"><i /><i /></div></div>
          <span className="field-index">KC / 27</span>
        </div>
      </section>
      <footer><span>KICKCRICK © 2027</span><span>BUILT FOR THE LOVE OF CRICKET</span></footer>
    </main>
  );
}
