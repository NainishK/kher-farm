'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import ScrollAnimator from '@/components/ScrollAnimator';
import { products, categories } from '@/data/products';
import styles from './page.module.css';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <div className={styles.page}>
      {/* Page Header */}
      <section className={styles.header}>
        <div className="container">
          <span className="sectionLabel">Our Products</span>
          <h1 className="sectionTitle">Farm Fresh Products</h1>
          <p className="sectionSubtitle" style={{ margin: '0 auto' }}>
            From premium mango boxes to homemade pickles — everything straight from our farm.
          </p>
        </div>
      </section>

      {/* Filter & Products */}
      <section className={styles.catalog}>
        <div className="container">
          <div className={styles.filters}>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`${styles.filterBtn} ${activeCategory === cat.id ? styles.active : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className={styles.grid}>
            {filteredProducts.map(product => (
              <ScrollAnimator key={product.id}>
                <ProductCard product={product} />
              </ScrollAnimator>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className={styles.empty}>
              <p>No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Info Banner */}
      <section className={styles.infoBanner}>
        <div className="container">
          <div className={styles.infoGrid}>
            {[
              { icon: '🚚', title: 'Free Delivery', desc: 'On orders above ₹1,500' },
              { icon: '🔒', title: 'Secure Payment', desc: 'Via Razorpay' },
              { icon: '🥭', title: 'Fresh Guarantee', desc: 'Or your money back' },
              { icon: '💬', title: '24/7 Support', desc: 'Chat on WhatsApp' },
            ].map((info, i) => (
              <div key={i} className={styles.infoCard}>
                <span className={styles.infoIcon}>{info.icon}</span>
                <h4>{info.title}</h4>
                <p>{info.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
