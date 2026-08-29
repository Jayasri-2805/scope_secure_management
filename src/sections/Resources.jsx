import { useState } from 'react';
import { ArrowUpRight, BookOpen, ChevronRight } from 'lucide-react';
import { resources } from '../data/siteData';

const resourceImages = [
  'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1504159506876-f8338247a14a?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85'
];

export default function Resources() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="resources" className="section resources-section">
      <div className="container">
        <div className="section-heading centered reveal">
          <span className="section-kicker">RESOURCES / INSIGHTS</span>
          <h2>Clarity today. Better financial <em>decisions tomorrow.</em></h2>
          <p>Planning topics designed to support purposeful financial decisions.</p>
        </div>
        <div className="resource-layout">
          <article className="featured-resource reveal">
            <div className="resource-image">
              <img key={activeIndex} src={resourceImages[activeIndex]} alt={`${resources[activeIndex]} insight`} loading="lazy" />
              <div className="image-badge"><BookOpen size={15} /> INSIGHT</div>
            </div>
            <div className="featured-resource-copy">
              <span>WEALTH MANAGEMENT</span>
              <h3>Build a financial life that works as one connected roadmap.</h3>
              <p>Explore planning topics designed to support purposeful financial decisions.</p>
              <button className="text-link">Explore insights <ArrowUpRight size={17} /></button>
            </div>
          </article>
          <div className="resource-list reveal delay-1">
            {resources.map((item, index) => (
              <button className="resource-row" key={item} onMouseEnter={() => setActiveIndex(index)} onFocus={() => setActiveIndex(index)} onTouchStart={() => setActiveIndex(index)}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{item}</strong>
                <ChevronRight size={17} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
