'use client';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className={styles.card}>
      {product.badge && <span className={styles.badge}>{product.badge}</span>}
      {discount > 0 && <span className={styles.discount}>-{discount}%</span>}

      <div className={styles.imageWrap}>
        <Image
          src={product.image}
          alt={product.name}
          width={300}
          height={250}
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.subtitle}>{product.subtitle}</p>
        <p className={styles.desc}>{product.description}</p>

        <div className={styles.features}>
          {product.features.slice(0, 3).map(f => (
            <span key={f} className={styles.feature}>✓ {f}</span>
          ))}
        </div>

        <div className={styles.priceRow}>
          <div className={styles.prices}>
            <span className={styles.price}>₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice > product.price && (
              <span className={styles.originalPrice}>₹{product.originalPrice.toLocaleString('en-IN')}</span>
            )}
          </div>
          <span className={styles.weight}>{product.weight}</span>
        </div>

        <button
          className={`btnPrimary ${styles.addBtn}`}
          onClick={() => addItem(product)}
          id={`add-to-cart-${product.id}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
          </svg>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
