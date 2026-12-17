import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Skills', to: '/my_skill' },
  { label: 'Projects', to: '/my_project' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navClass = ({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`;
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link to="/" className="brand-mark" onClick={() => setMenuOpen(false)}>
          <span className="brand-dot">D</span><span>Deepesh <strong>Kumar Ahirwar</strong></span>
        </Link>
        <div className="desktop-links">
          {links.map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'} className={navClass}>{link.label}</NavLink>)}
          <NavLink to="/my_contact" className="nav-cta">Let’s Talk <span aria-hidden="true">↗</span></NavLink>
        </div>
        <button className="mobile-menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>
      {menuOpen && <div className="mobile-links">
        {[...links, { label: 'Contact', to: '/my_contact' }].map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'} className={navClass} onClick={() => setMenuOpen(false)}>{link.label}</NavLink>)}
      </div>}
    </header>
  );
};

export default Navbar;
