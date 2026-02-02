
import React from 'react';
import styles from './HeroCarousel.module.css';

const HeroCarousel = () => {
    return (
        <div className={styles.carouselContainer}>
            <button className={`${styles.arrowButton} ${styles.arrowLeft}`}>‹</button>

            <div className={styles.heroContent}>
                <h1 className={styles.heroHeading}>Valentine&apos;s Day deals you&apos;ll love</h1>
                {/* Potentially an image here if requested, but text requested is prominent */}
            </div>

            <button className={`${styles.arrowButton} ${styles.arrowRight}`}>›</button>

            <div className={styles.gradientOverlay}></div>
        </div>
    );
};

export default HeroCarousel;
