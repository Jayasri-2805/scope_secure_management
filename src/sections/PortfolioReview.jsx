import { ArrowUpRight, Check } from 'lucide-react';

const reviewAreas = [
  'Investments', 'Insurance', 'Savings', 'Financial Goals',
  'Risk Exposure', 'Liquidity', 'Tax Efficiency', 'Long-Term Alignment'
];

export default function PortfolioReview() {
  return (
    <section id="portfolio-review" className="section portfolio-section">
      <div className="container">
        <div className="portfolio-panel reveal">
          <div className="portfolio-copy">
            <span className="section-kicker">FINANCIAL PORTFOLIO REVIEW</span>
            <h2>Is your financial portfolio working towards your <em>goals?</em></h2>
            <p>
              A financial portfolio review helps you understand whether your existing investments,
              insurance and savings are aligned with your current responsibilities and future goals.
            </p>
            <p>
              We identify potential gaps, overlaps, risks and opportunities before building the next step of your roadmap.
            </p>
            <button className="gold-button" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Request Your Portfolio Review <ArrowUpRight size={18} />
            </button>
          </div>
          <div className="review-board">
            <div className="board-header"><span>WE REVIEW</span><strong>8 key areas</strong></div>
            <div className="review-list">
              {reviewAreas.map((item, index) => (
                <div className="review-item" key={item}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <Check size={16} />
                  <strong>{item}</strong>
                </div>
              ))}
            </div>
            <div className="board-footer"><span>Portfolio clarity</span><b>→ Roadmap</b></div>
          </div>
        </div>
      </div>
    </section>
  );
}
