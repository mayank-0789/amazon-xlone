
import React from 'react';
import styles from './ProductInfo.module.css';

const ProductInfo = () => {
    // Mock data for the sample product
    return (
        <div className={styles.infoContainer}>
            <h1 className={styles.title}>
                Sony WH-1000XM5 Wireless Noise Cancelling Headphones, 8 Mics, 30 Hours Battery Life, Industry Leading Call Quality, Precise Voice Pickup, Multipoint Connectivity, Alexa Built-in - Black
            </h1>
            <a href="#" className={styles.storeLink}>Visit the Sony Store</a>

            <div className={styles.ratingSection}>
                <span className={styles.stars}>★★★★☆</span>
                <span className={styles.ratingCount}>12,453 ratings</span>
                <span style={{ margin: '0 5px ', color: '#CCC' }}>|</span>
                <span className={styles.storeLink} style={{ marginBottom: 0, display: 'inline' }}>Search this page</span>
            </div>

            <div className={styles.priceSection}>
                <span className={styles.dealBadge}>Limited time deal</span>
                <div className={styles.priceRow}>
                    <span className={styles.discount}>-17%</span>
                    <sup className={styles.symbol}>₹</sup>
                    <span className={styles.price}>29,990</span>
                </div>
                <div style={{ fontSize: '13px', color: '#565959' }}>
                    M.R.P.: <span className={styles.mrp}>₹35,990</span>
                </div>
                <div className={styles.taxText}>Inclusive of all taxes</div>
            </div>

            <div className={styles.offersSection}>
                <div className={styles.offerCard}>
                    <div className={styles.offerTitle}>No Cost EMI</div>
                    <div>Upto ₹1,543.14 EMI interest savings on Amazon Pay ICICI...</div>
                </div>
                {/* Detailed implementations would map offers */}
            </div>

            {/* Specs */}
            <div className={styles.specsTable}>
                <div className={styles.specRow}>
                    <div className={styles.specLabel}>Brand</div>
                    <div className={styles.specValue}>Sony</div>
                </div>
                <div className={styles.specRow}>
                    <div className={styles.specLabel}>Model Name</div>
                    <div className={styles.specValue}>WH1000XM5/B</div>
                </div>
                <div className={styles.specRow}>
                    <div className={styles.specLabel}>Color</div>
                    <div className={styles.specValue}>Black</div>
                </div>
                <div className={styles.specRow}>
                    <div className={styles.specLabel}>Form Factor</div>
                    <div className={styles.specValue}>Over Ear</div>
                </div>
                <div className={styles.specRow}>
                    <div className={styles.specLabel}>Connectivity</div>
                    <div className={styles.specValue}>Wireless</div>
                </div>
            </div>

            <div className={styles.aboutSection}>
                <div className={styles.aboutTitle}>About this item</div>
                <ul>
                    <li className={styles.bulletPoint}>• Industry-leading noise cancellation optimized to you</li>
                    <li className={styles.bulletPoint}>• Magnificent Sound, engineered to perfection</li>
                    <li className={styles.bulletPoint}>• Crystal clear hands-free calling</li>
                    <li className={styles.bulletPoint}>• Up to 30-hour battery life with quick charging</li>
                    <li className={styles.bulletPoint}>• Multipoint connection pairs with two Bluetooth devices</li>
                </ul>
            </div>
        </div>
    );
};

export default ProductInfo;
