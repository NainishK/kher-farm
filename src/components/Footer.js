import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <Image src="/images/logo.jpeg" alt="Kher Farm Logo" width={36} height={36} style={{ borderRadius: '8px' }} />
              <span className={styles.logoText}>Kher Farm</span>
            </div>
            <p className={styles.tagline}>
              From our farm to your table — premium Alphonso mangoes grown with love and care.
            </p>
            <div className={styles.socials}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.43z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
              </a>
            </div>
          </div>

          <div className={styles.linksCol}>
            <h4>Quick Links</h4>
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/about">Our Story</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className={styles.linksCol}>
            <h4>Products</h4>
            <Link href="/products">Alphonso Mangoes</Link>
            <Link href="/products">Mango Pickle</Link>
            <Link href="/products">Aam Papad</Link>
            <Link href="/products">Mango Jam</Link>
          </div>

          <div className={styles.linksCol}>
            <h4>Contact Us</h4>
            <a href="tel:+918530045283">+91 85300 45283</a>
            <a href="mailto:kherfarm@gmail.com">kherfarm@gmail.com</a>
            <p>Neware, Ratnagiri, Maharashtra - 415620</p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 Kher Farm. All rights reserved.</p>
          <p>Made with ❤️ from India</p>
        </div>
      </div>
    </footer>
  );
}
