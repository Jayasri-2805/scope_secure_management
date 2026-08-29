import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Approach from './sections/Approach';
import WhySecureScope from './sections/WhySecureScope';
import WhoWeServe from './sections/WhoWeServe';
import PortfolioReview from './sections/PortfolioReview';
import Resources from './sections/Resources';
import About from './sections/About';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import ConsultationPopup from './components/ConsultationPopup';
import { ArrowUp, CheckCircle2, ShieldCheck, Target, TrendingUp, WalletCards } from 'lucide-react';
import { services, process, differentiators, audiences, resources } from './data/siteData';

const pageData = {
  '/about': { title: 'About Secure Scope', eyebrow: 'ABOUT US', intro: 'A structured approach to financial planning built around your goals, responsibilities and long-term priorities.' },
  '/services': { title: 'Our Services', eyebrow: 'FINANCIAL SOLUTIONS', intro: 'A comprehensive range of planning solutions designed to bring protection, growth, income and liquidity together.' },
  '/approach': { title: 'Our Approach', eyebrow: 'OUR PROCESS', intro: 'A clear, disciplined process that starts with understanding your current position and evolves with your financial life.' },
  '/why-secure-scope': { title: 'Why Secure Scope', eyebrow: 'OUR DIFFERENCE', intro: 'Financial planning should be clear, connected and focused on the outcomes that matter to you.' },
  '/who-we-serve': { title: 'Who We Serve', eyebrow: 'CLIENTS WE SUPPORT', intro: 'Financial planning for individuals, families, professionals, business owners and organisations.' },
  '/resources': { title: 'Resources', eyebrow: 'KNOWLEDGE CENTRE', intro: 'Practical financial planning topics to help you make more informed long-term decisions.' },
  '/contact': { title: 'Contact Us', eyebrow: 'GET IN TOUCH', intro: 'Start a conversation about your financial goals and the planning support you may need.' },
  '/portfolio-review': { title: 'Financial Portfolio Review', eyebrow: 'PORTFOLIO REVIEW', intro: 'Step back, review what you already have and understand whether your financial arrangements continue to support your goals.' }
};

function PageHero({ eyebrow, title, intro }) {
  return <section className="section page-hero" id="top"><div className="container reveal"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p className="lead">{intro}</p></div></section>;
}

function ContentPage({ type }) {
  const data = pageData[type];
  if (type === '/about') return <><PageHero {...data}/><About/><section className="section"><div className="container grid-2"><div className="reveal"><span className="eyebrow">OUR PHILOSOPHY</span><h2>Plan with clarity. Build with purpose.</h2></div><div className="reveal"><p>Good financial planning connects today's decisions with tomorrow's priorities. We focus on understanding the complete picture before recommending a direction.</p><p>Our approach is designed to help clients organise financial priorities, manage uncertainty and work toward meaningful life goals through a structured roadmap.</p></div></div></section></>;
  if (type === '/services') return <><PageHero {...data}/><Services/><section className="section"><div className="container"><div className="section-heading reveal"><span className="eyebrow">HOW WE HELP</span><h2>Connected planning across every stage of life.</h2></div><div className="feature-grid">{services.map((s) => <article className="info-card reveal" key={s.number}><span className="card-number">{s.number}</span><s.icon size={25}/><h3>{s.title}</h3><p>{s.text}</p></article>)}</div></div></section></>;
  if (type === '/approach') return <><PageHero {...data}/><Approach/><section className="section"><div className="container"><div className="section-heading reveal"><span className="eyebrow">WHAT TO EXPECT</span><h2>A process designed to keep your plan practical.</h2></div><div className="timeline-grid">{process.map(([n,t,d]) => <article className="info-card reveal" key={n}><span className="card-number">{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section></>;
  if (type === '/why-secure-scope') return <><PageHero {...data}/><WhySecureScope/><section className="section"><div className="container feature-grid">{differentiators.map(([t,d]) => <article className="info-card reveal" key={t}><ShieldCheck size={25}/><h3>{t}</h3><p>{d}</p></article>)}</div></section></>;
  if (type === '/who-we-serve') return <><PageHero {...data}/><WhoWeServe/><section className="section"><div className="container"><div className="section-heading reveal"><span className="eyebrow">PLANNING PRIORITIES</span><h2>Different lives. Different priorities. One structured approach.</h2></div><div className="feature-grid">{audiences.map(([t,d,Icon]) => <article className="info-card reveal" key={t}><Icon size={25}/><h3>{t}</h3><p>{d}</p><ul><li>Goal-based planning</li><li>Protection and risk awareness</li><li>Long-term financial organisation</li></ul></article>)}</div></div></section></>;
  if (type === '/resources') return <><PageHero {...data}/><Resources/><section className="section"><div className="container"><div className="section-heading reveal"><span className="eyebrow">EXPLORE</span><h2>Financial planning topics worth understanding.</h2></div><div className="feature-grid">{resources.map((r,i) => <article className="info-card reveal" key={r}><span className="card-number">{String(i+1).padStart(2,'0')}</span><h3>{r}</h3><p>Explore practical considerations, planning principles and useful questions to discuss when making long-term financial decisions.</p></article>)}</div></div></section></>;
  if (type === '/contact') return <><PageHero {...data}/><Contact/><section className="section"><div className="container grid-2"><div className="reveal"><span className="eyebrow">START HERE</span><h2>Bring your questions. We will start with your goals.</h2></div><div className="reveal"><p>Whether you are reviewing an existing portfolio, planning for retirement, protecting your family or organising your long-term financial priorities, a conversation can help you understand the next step.</p></div></div></section></>;
  return <><PageHero {...data}/><PortfolioReview/><section className="section"><div className="container feature-grid"><article className="info-card reveal"><Target size={25}/><h3>Goals</h3><p>Understand whether your current arrangements are aligned with your important financial goals.</p></article><article className="info-card reveal"><TrendingUp size={25}/><h3>Growth</h3><p>Review how your investments are positioned for long-term wealth creation.</p></article><article className="info-card reveal"><ShieldCheck size={25}/><h3>Protection</h3><p>Consider whether your protection arrangements adequately address key financial risks.</p></article><article className="info-card reveal"><WalletCards size={25}/><h3>Liquidity</h3><p>Assess whether you have appropriate access to funds for near-term needs and uncertainty.</p></article></div></section></>;
}

export default function App() {
  useEffect(() => {
    document.documentElement.dataset.theme = 'light';
    const observer = new IntersectionObserver((entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); observer.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => { const move = e => { document.documentElement.style.setProperty('--mx', `${e.clientX}px`); document.documentElement.style.setProperty('--my', `${e.clientY}px`); }; window.addEventListener('pointermove', move); return () => window.removeEventListener('pointermove', move); }, []);

  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const isHome = path === '/';
  return <div className="app-shell"><div className="cursor-glow" aria-hidden="true"/><Header/><main>{isHome ? <><Hero/><About/><Services/><Approach/><WhySecureScope/><WhoWeServe/><PortfolioReview/><Resources/><Contact/></> : <ContentPage type={pageData[path] ? path : '/about'}/>}</main><Footer/><ConsultationPopup/><a className="back-to-top" href="#top" aria-label="Back to top"><ArrowUp size={18}/></a></div>;
}
