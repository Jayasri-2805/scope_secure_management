import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

export default function ConsultationPopup() {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return undefined;

    const home = document.getElementById('home');
    if (!home) return undefined;

    const onScroll = () => {
      const rect = home.getBoundingClientRect();
      const homeInView = rect.bottom > 82 && rect.top < window.innerHeight * 0.72;
      const progress = rect.height > 0 ? Math.max(0, -rect.top) / rect.height : 0;

      if (homeInView && progress >= 0.18) {
        setOpen(true);
        window.removeEventListener('scroll', onScroll);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [dismissed]);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setDismissed(true);
  };

  const submit = (event) => {
    event.preventDefault();
    close();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!open) return null;

  return (
    <div className="consultation-modal" role="dialog" aria-modal="true" aria-labelledby="consultation-title">
      <button className="consultation-backdrop" onClick={close} aria-label="Close consultation popup" />
      <div className="consultation-dialog">
        <button className="consultation-close" onClick={close} aria-label="Close consultation popup">
          <X size={18} />
        </button>
        <span className="section-kicker">REQUEST A CONSULTATION</span>
        <h2 id="consultation-title">Let’s build your <em>financial roadmap.</em></h2>
        <p>Tell us where you are today and what you would like to plan for.</p>

        <form className="consultation-form" onSubmit={submit}>
          <div className="consultation-form-grid">
            <label>Name<input type="text" placeholder="Your name" /></label>
            <label>Mobile Number<input type="tel" placeholder="Your mobile number" /></label>
            <label>Email Address<input type="email" placeholder="you@example.com" /></label>
            <label>I’m Interested In
              <select defaultValue="">
                <option value="" disabled>Select an area</option>
                <option>Wealth Creation</option>
                <option>Protection Planning</option>
                <option>Retirement Planning</option>
                <option>Children’s Future</option>
                <option>Portfolio Review</option>
                <option>Tax Planning</option>
                <option>Estate & Legacy Planning</option>
                <option>Business Solutions</option>
                <option>Other</option>
              </select>
            </label>
          </div>
          <label>Message<textarea rows="3" placeholder="Tell us what you would like to plan for..." /></label>
          <button type="submit" className="gold-button consultation-action">
            Request a Consultation <ArrowUpRight size={17} />
          </button>
        </form>
      </div>
    </div>
  );
}
