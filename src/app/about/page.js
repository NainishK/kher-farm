import Image from 'next/image';
import ScrollAnimator from '@/components/ScrollAnimator';
import styles from './page.module.css';

export const metadata = {
  title: 'About Kher Farm — Our Story | Premium Alphonso Mangoes',
  description: 'Learn about Kher Farm — a family-owned mango farm with 50+ years of heritage. Discover our organic farming practices and commitment to quality.',
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.header}>
        <div className="container">
          <span className="sectionLabel">Our Story</span>
          <h1 className="sectionTitle">A Legacy of Love for Mangoes</h1>
          <p className="sectionSubtitle" style={{ margin: '0 auto' }}>
            Three generations of passion, care, and the finest Alphonso mangoes.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className={styles.story}>
        <div className="container">
          <div className={styles.storyGrid}>
            <ScrollAnimator>
              <div className={styles.storyImage}>
                <Image
                  src="/images/farm-scene.png"
                  alt="Kher Farm mango orchard"
                  width={600}
                  height={450}
                  className={styles.image}
                />
              </div>
            </ScrollAnimator>
            <ScrollAnimator>
              <div className={styles.storyContent}>
                <h2>From Generation to Generation</h2>
                <p>
                  Kher Farm was founded over five decades ago in Neware, Ratnagiri — in the heart
                  of Maharashtra&apos;s Konkan region, renowned for producing the world&apos;s finest Alphonso mangoes.
                </p>
                <p>
                  What started as a small family orchard has grown into a thriving farm that
                  supplies premium mangoes to families across India. But our philosophy remains
                  unchanged: grow with nature, not against it.
                </p>
                <p>
                  Every mango is handpicked at the perfect stage of ripeness, naturally ripened
                  without chemicals, and carefully packed to preserve the authentic taste our
                  customers love.
                </p>
              </div>
            </ScrollAnimator>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.values}>
        <div className="container">
          <ScrollAnimator>
            <div style={{ textAlign: 'center' }}>
              <span className="sectionLabel">Our Values</span>
              <h2 className="sectionTitle">What We Stand For</h2>
            </div>
          </ScrollAnimator>

          <div className={styles.valuesGrid}>
            {[
              { icon: '🌿', title: 'Sustainable Farming', desc: 'We use organic farming methods that protect the soil, water, and biodiversity of our region.' },
              { icon: '❤️', title: 'Quality First', desc: 'Every mango is inspected by hand. We never compromise on quality, even if it means smaller harvests.' },
              { icon: '🤝', title: 'Fair Practices', desc: 'Our farm workers are treated like family, with fair wages and safe working conditions.' },
              { icon: '🌍', title: 'Eco Conscious', desc: 'Minimal packaging, recyclable materials, and carbon-conscious delivery practices.' },
              { icon: '🏡', title: 'Family Heritage', desc: 'Three generations of farming knowledge passed down, combined with modern best practices.' },
              { icon: '📦', title: 'Farm to Table', desc: 'No middlemen. Direct from our trees to your table, ensuring maximum freshness.' },
            ].map((v, i) => (
              <ScrollAnimator key={i}>
                <div className={styles.valueCard}>
                  <span className={styles.valueIcon}>{v.icon}</span>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              </ScrollAnimator>
            ))}
          </div>
        </div>
      </section>

      {/* Farm Stats */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            {[
              { num: '50+', label: 'Years of Farming' },
              { num: '200+', label: 'Mango Trees' },
              { num: '10K+', label: 'Happy Customers' },
              { num: '100%', label: 'Chemical Free' },
            ].map((s, i) => (
              <ScrollAnimator key={i}>
                <div className={styles.statCard}>
                  <span className={styles.statNum}>{s.num}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              </ScrollAnimator>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
