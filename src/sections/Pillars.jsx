import { pillars } from '../data/siteData';

export default function Pillars() {
  return (
    <section id="pillars" className="section pillars-section">
      <div className="container">
        <div className="pillars-shell reveal">
          <div className="pillars-copy">
            <span className="section-kicker">OUR FINANCIAL PLANNING PHILOSOPHY</span>
            <h2>Four pillars. <em>One balanced strategy.</em></h2>
            <p>
              A strong financial roadmap balances Protection, Growth, Income and Liquidity so
              that your strategy can support both today's needs and tomorrow's goals.
            </p>
          </div>
          <div className="pillar-grid">
            {pillars.map(({ title, text, icon: Icon }, index) => (
              <div className="pillar-card" key={title}>
                <span className="pillar-index">0{index + 1}</span>
                <Icon size={28} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
