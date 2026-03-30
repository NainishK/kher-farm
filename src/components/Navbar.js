'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import CartDrawer from './CartDrawer';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, setIsOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          <Link href="/" className={styles.logo}>
            <Image src="/images/logo.jpeg" alt="Kher Farm Logo" width={40} height={40} className={styles.logoImg} />
            <span className={styles.logoText}>Kher Farm</span>
          </Link>

          <div className={`${styles.navLinks} ${mobileOpen ? styles.open : ''}`}>
            <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link href="/products" onClick={() => setMobileOpen(false)}>Products</Link>
            <Link href="/about" onClick={() => setMobileOpen(false)}>About</Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
          </div>

          <div className={styles.actions}>
            <button
              className={styles.cartBtn}
              onClick={() => setIsOpen(true)}
              aria-label="Open cart"
              id="cart-button"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              {totalItems > 0 && <span className={styles.cartBadge}>{totalItems}</span>}
            </button>

            <button
              className={styles.hamburger}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              id="menu-toggle"
            >
              <span className={`${styles.bar} ${mobileOpen ? styles.barOpen : ''}`} />
              <span className={`${styles.bar} ${mobileOpen ? styles.barOpen : ''}`} />
              <span className={`${styles.bar} ${mobileOpen ? styles.barOpen : ''}`} />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className={styles.mobileOverlay} onClick={() => setMobileOpen(false)} />
        )}
      </nav>
      <CartDrawer />
    </>
  );
}
