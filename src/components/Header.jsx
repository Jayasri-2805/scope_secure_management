import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/secure-scope-logo.jpeg';

const navItems = [
  ['/', 'Home'], ['/about', 'About Us'], ['/services', 'Our Services'], ['/approach', 'Our Approach'],
  ['/why-secure-scope', 'Why Secure Scope'], ['/who-we-serve', 'Who We Serve'], ['/resources', 'Resources'], ['/contact', 'Contact Us']
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const goTo = (url) => { setOpen(false); window.location.href = url; };
  return <header className="site-header"><div className="container header-inner">
    <button className="brand" onClick={() => goTo('/')} aria-label="Secure Scope home"><img src={logo} alt="Secure Scope Wealth Management logo"/><span><strong>SECURE SCOPE</strong><small>WEALTH MANAGEMENT</small></span></button>
    <nav className={`main-nav ${open ? 'open' : ''}`} aria-label="Primary navigation">{navItems.map(([url,label]) => <button key={url} className={path === url || (url !== '/' && path.startsWith(url)) ? 'active' : ''} onClick={() => goTo(url)}>{label}</button>)}</nav>
    <div className="header-actions"><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X/> : <Menu/>}</button></div>
  </div></header>;
}
