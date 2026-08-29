import { ArrowDown, ArrowUpRight, ShieldCheck, Sparkles, Target } from 'lucide-react';
import logo from '../assets/secure-scope-logo.jpeg';

export default function Hero() {
  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero-section">
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />
      <div className="hero-grid" />
      <div className="container hero-layout">
        <div className="hero-copy reveal">
          <div className="eyebrow"><Sparkles size={15} /> PURPOSEFUL FINANCIAL PLANNING</div>
          <h1>One Financial Life.<br /><span>One Clear Roadmap.</span></h1>
          <p className="hero-lead">Make every financial decision with purpose.</p>
          <p className="hero-description">
            We help individuals, families and business owners bring investments, protection,
            financial goals and future needs together under one clear financial roadmap.
          </p>
          <div className="hero-buttons">
            <button className="gold-button" onClick={() => jump('contact')}>
              Book a Financial Consultation <ArrowUpRight size={18} />
            </button>
            <button className="outline-button" onClick={() => jump('portfolio-review')}>
              Review My Financial Portfolio <ArrowUpRight size={18} />
            </button>
          </div>
          <div className="hero-trust-row">
            <span><ShieldCheck size={17} /> Structured</span>
            <span><Target size={17} /> Goal-oriented</span>
            <span><Sparkles size={17} /> Long-term</span>
          </div>
        </div>
        <div className="hero-visual reveal delay-2">
          <div className="hero-card-stack">
            <div className="hero-card-back" />
            <div className="hero-card">
              <div className="hero-card-top">
                <span>SECURE SCOPE</span>
                <img src={logo} alt="Secure Scope logo" />
              </div>
              <div className="hero-chart">
                <span className="chart-label">Financial Roadmap</span>
                <svg viewBox="0 0 500 230" role="img" aria-label="Abstract financial growth chart">
                  <defs>
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(212,165,66,.45)" />
                      <stop offset="100%" stopColor="rgba(212,165,66,0)" />
                    </linearGradient>
                  </defs>
                  <path d="M0 200 C65 175 75 185 120 150 S185 165 225 112 S295 125 340 80 S415 90 500 20 L500 230 L0 230Z" fill="url(#chartFill)" />
                  <path d="M0 200 C65 175 75 185 120 150 S185 165 225 112 S295 125 340 80 S415 90 500 20" fill="none" stroke="#d8a842" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </div>
              <div className="hero-metrics">
                <div><small>PLAN</small><strong>Purpose</strong></div>
                <div><small>FOCUS</small><strong>Clarity</strong></div>
                <div><small>VISION</small><strong>Future</strong></div>
              </div>
            </div>
          </div>
          <div className="floating-stat stat-a">
            <span>01</span><div><b>Understand</b><small>Start with you</small></div>
          </div>
          <div className="floating-stat stat-b">
            <span>06</span><div><b>Review</b><small>Evolve with life</small></div>
          </div>
        </div>
      </div>
      <button className="scroll-cue" onClick={() => jump('about')} aria-label="Scroll to About Us">
        <span>Explore the roadmap</span><ArrowDown size={17} />
      </button>
    </section>
  );
}
