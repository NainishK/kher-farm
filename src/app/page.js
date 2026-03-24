import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import ScrollAnimator from '@/components/ScrollAnimator';
import { products } from '@/data/products';
import styles from './page.module.css';

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <>
      {/* ── Hero Section ── */}
      <section className={styles.hero} id="hero">
        <div className={styles.heroBg}>
          <Image
            src="/images/hero-farm.png"
            alt="Kher Farms mango orchard"
            fill
            priority
            style={{ objectFit: 'cover' }}
          />
          <div className={styles.heroOverlay} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <span className={styles.heroBadge}>🌿 Organic • Family-Owned • Since Generations</span>
          <h1 className={styles.heroTitle}>
            Premium Alphonso<br />
            <span className={styles.highlight}>Mangoes</span> from Our Farm
          </h1>
          <p className={styles.heroSubtitle}>
            Handpicked, naturally ripened, and delivered fresh to your doorstep.
            Experience the authentic taste of farm-fresh Alphonso mangoes.
          </p>
          <div className={styles.heroActions}>
            <Link href="/products" className="btnPrimary">
              Shop Now
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <Link href="/about" className="btnSecondary">
              Our Story
            </Link>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>50+</span>
              <span className={styles.statLabel}>Years of Farming</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>10K+</span>
              <span className={styles.statLabel}>Happy Customers</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>100%</span>
              <span className={styles.statLabel}>Organic</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section className={styles.features} id="features">
        <div className="container">
          <ScrollAnimator>
            <div style={{ textAlign: 'center' }}>
              <span className="sectionLabel">Why Choose Us</span>
              <h2 className="sectionTitle">Farm Fresh, Always</h2>
              <p className="sectionSubtitle">
                We take pride in growing the finest mangoes with sustainable practices and delivering them with love.
              </p>
            </div>
          </ScrollAnimator>

          <div className={`${styles.featureGrid} stagger-children`}>
            {[
              { icon: '🥭', title: 'Premium Alphonso', desc: 'Hand-selected Alphonso mangoes from our heritage orchards in Maharashtra.' },
              { icon: '🌱', title: '100% Organic', desc: 'No chemicals, no pesticides. Grown naturally using traditional farming methods.' },
              { icon: '🚚', title: 'Farm to Door', desc: 'Picked fresh and delivered within 24 hours to preserve taste and freshness.' },
              { icon: '👨‍🌾', title: 'Family Heritage', desc: 'Three generations of mango farming expertise ensuring the finest quality.' },
            ].map((f, i) => (
              <ScrollAnimator key={i}>
                <div className={styles.featureCard}>
                  <div className={styles.featureIcon}>{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </ScrollAnimator>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className={styles.productsSection} id="products">
        <div className="container">
          <ScrollAnimator>
            <div style={{ textAlign: 'center' }}>
              <span className="sectionLabel">Our Products</span>
              <h2 className="sectionTitle">Featured Mango Boxes</h2>
              <p className="sectionSubtitle">
                Choose from our curated selection of premium mango boxes, perfect for every occasion.
              </p>
            </div>
          </ScrollAnimator>

          <div className={styles.productGrid}>
            {featuredProducts.map((product) => (
              <ScrollAnimator key={product.id}>
                <ProductCard product={product} />
              </ScrollAnimator>
            ))}
          </div>

          <ScrollAnimator>
            <div style={{ textAlign: 'center', marginTop: '48px' }}>
              <Link href="/products" className="btnSecondary">
                View All Products
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
            </div>
          </ScrollAnimator>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className={styles.testimonials} id="testimonials">
        <div className="container">
          <ScrollAnimator>
            <div style={{ textAlign: 'center' }}>
              <span className="sectionLabel">Testimonials</span>
              <h2 className="sectionTitle">What Our Customers Say</h2>
            </div>
          </ScrollAnimator>

          <div className={styles.testimonialGrid}>
            {[
              { name: 'Priya Sharma', location: 'Mumbai', text: 'The best Alphonso mangoes I have ever tasted! The freshness is unmatched. Ordering every season now.', rating: 5 },
              { name: 'Rajesh Patel', location: 'Ahmedabad', text: 'Perfect gift for my family abroad. The packaging was premium and mangoes arrived in perfect condition.', rating: 5 },
              { name: 'Anita Desai', location: 'Pune', text: 'The mango pickle is authentic and reminds me of my grandmother\'s recipe. Absolutely delicious!', rating: 5 },
            ].map((t, i) => (
              <ScrollAnimator key={i}>
                <div className={styles.testimonialCard}>
                  <div className={styles.stars}>{'⭐'.repeat(t.rating)}</div>
                  <p className={styles.testimonialText}>&ldquo;{t.text}&rdquo;</p>
                  <div className={styles.testimonialAuthor}>
                    <div className={styles.authorAvatar}>{t.name[0]}</div>
                    <div>
                      <h4>{t.name}</h4>
                      <p>{t.location}</p>
                    </div>
                  </div>
                </div>
              </ScrollAnimator>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className={styles.ctaBanner}>
        <div className="container">
          <ScrollAnimator>
            <div className={styles.ctaContent}>
              <h2>Ready to taste the finest mangoes?</h2>
              <p>Order now and get fresh Alphonso mangoes delivered to your doorstep.</p>
              <div className={styles.ctaActions}>
                <Link href="/products" className="btnGold">
                  Order Now 🥭
                </Link>
                <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="btnSecondary" style={{ borderColor: 'white', color: 'white' }}>
                  Chat with Us
                </a>
              </div>
            </div>
          </ScrollAnimator>
        </div>
      </section>
    </>
  );
}
