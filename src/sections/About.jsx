import { ArrowUpRight, Compass, Eye } from 'lucide-react';

const missionPoints = [
  'Understanding each client’s unique financial position and aspirations.',
  'Reviewing existing investments before recommending new solutions.',
  'Identifying financial gaps and opportunities.',
  'Balancing Protection, Growth, Income and Liquidity.',
  'Building goal-oriented and long-term wealth strategies.',
  'Reviewing financial plans periodically as life and goals evolve.'
];

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-layout">
          <div className="about-image reveal">
            <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1200&q=85" alt="Professional financial planning environment" loading="lazy" />
            <div className="image-caption">
              <span>SECURE SCOPE</span>
              <strong>Financial Decisions With Purpose</strong>
            </div>
          </div>
          <div className="about-copy">
            <div className="section-heading reveal">
              <span className="section-kicker">ABOUT US</span>
              <h2>Financial decisions <em>with purpose.</em></h2>
              <p>At Secure Scope Wealth Management, we believe financial success is not simply about earning more — it is about making every financial decision with purpose.</p>
            </div>
            <p className="reveal">We help individuals, families and business owners bring their investments, protection, financial goals and future needs together under one clear financial roadmap.</p>
            <p className="reveal">Our approach begins with understanding where you are today. We review your existing financial portfolio, identify potential gaps and opportunities, and develop a structured strategy aligned with your future goals.</p>
            <div className="vision-mission">
              <article className="vision-card reveal"><Eye size={23} /><div><span>OUR VISION</span><p>To empower every family to achieve financial clarity, security and lasting wealth through disciplined and purposeful financial planning.</p></div></article>
              <article className="vision-card reveal"><Compass size={23} /><div><span>OUR MISSION</span><p>To transform financial goals into a clear and actionable financial roadmap.</p></div></article>
            </div>
            <button className="text-link reveal" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Start with a conversation <ArrowUpRight size={17} /></button>
          </div>
        </div>
        <div className="mission-points">
          {missionPoints.map((item, i) => (
            <div className="mission-point reveal" key={item}><span>{String(i + 1).padStart(2, '0')}</span><p>{item}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
