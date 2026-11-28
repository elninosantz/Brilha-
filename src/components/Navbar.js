import React, { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar({ showLogo }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        <a href="#hero" className={`navbar__logo ${showLogo ? 'navbar__logo--visible' : ''}`}>
          BRILHAÊ
        </a>
        <button
          className={`navbar__toggle ${menuOpen ? 'navbar__toggle--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <li><a href="#sobre" onClick={handleClick}>Sobre Mim</a></li>
          <li><a href="#como-funciona" onClick={handleClick}>Como Funciona</a></li>
          <li><a href="#valores" onClick={handleClick}>Valores</a></li>
          <li><a href="#contato" onClick={handleClick}>Como Agendar</a></li>
        </ul>
      </div>
    </nav>
  );
}
