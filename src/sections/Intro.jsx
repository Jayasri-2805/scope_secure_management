import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { services } from '../data/siteData';

export default function Intro() {
  const planningAreas = services.slice(0, 6);
  return (
    <section id="intro" className="section intro-section">
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-kicker">FINANCIAL PLANNING THAT STARTS WITH YOU</span>
          <h2>Bring every important part of your financial life <em>together.</em></h2>
          <p>
            Your financial life is connected. Investments, protection, retirement planning,
            children's future and today's decisions all influence tomorrow.
          </p>
        </div>
        <div className="intro-layout">
          <div className="intro-story reveal">
            <p>
              We begin by understanding where you are today, what you have already built and
              what you want your financial future to look like.
            </p>
            <p>
              From there, we bring the important pieces together into a structured roadmap that
              is aligned with your real-life goals.
            </p>
            <div className="quote-card">
              <div className="quote-mark">“</div>
              <div>
                <strong>Your financial life is connected.</strong>
                <p>Your investments, protection, retirement planning and today's decisions all influence tomorrow.</p>
              </div>
            </div>
            <button className="text-link" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore our planning areas <ArrowUpRight size={17} />
            </button>
          </div>
          <div className="area-grid reveal delay-1">
            {planningAreas.map(({ title, text }) => (
              <article className="mini-card" key={title}>
                <CheckCircle2 size={18} />
                <div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
