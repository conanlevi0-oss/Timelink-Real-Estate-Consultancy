'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, Mail, Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoText}>TIMELINK</span>
          <span className={styles.logoSubtext}>REAL ESTATE</span>
        </Link>

        {/* Desktop Menu */}
        <div className={styles.desktopMenu}>
          <Link href="#home" className={styles.navLink}>Home</Link>
          <Link href="#services" className={styles.navLink}>Services</Link>
          <Link href="#featured" className={styles.navLink}>Listings</Link>
          <Link href="#about" className={styles.navLink}>About</Link>
          <Link href="#contact" className={styles.navLink}>Contact</Link>
          <a href="tel:0788698424" className="btn-primary">
            Call Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={styles.mobileToggle} 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <Link href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
          <Link href="#featured" onClick={() => setIsMobileMenuOpen(false)}>Listings</Link>
          <Link href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
          <a href="tel:0788698424" className="btn-primary">Call Now</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
