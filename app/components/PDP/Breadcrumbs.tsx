
import React from 'react';
import styles from './Breadcrumbs.module.css';

const Breadcrumbs = () => {
    // Hardcoded for the sample product as per spec
    return (
        <div className={styles.breadcrumbsContainer}>
            <a href="#" className={styles.crumbLink}>Electronics</a>
            <span className={styles.separator}>›</span>
            <a href="#" className={styles.crumbLink}>Computers & Accessories</a>
            <span className={styles.separator}>›</span>
            <a href="#" className={styles.crumbLink}>Accessories & Peripherals</a>
            <span className={styles.separator}>›</span>
            <a href="#" className={styles.crumbLink}>Audio & Video Accessories</a>
            <span className={styles.separator}>›</span>
            <a href="#" className={styles.crumbLink}>Webcams & VoIP Equipment</a>
            <span className={styles.separator}>›</span>
            <span style={{ fontWeight: 700, color: '#C7511F' }}>Webcams</span>
        </div>
    );
};

export default Breadcrumbs;
