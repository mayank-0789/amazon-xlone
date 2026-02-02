"use client";

import React from 'react';
import styles from './Footer.module.css';

import AmazonLogo from '../Shared/AmazonLogo';

const Footer = () => {


    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className={styles.footerContainer}>
            <div className={styles.backToTop} onClick={scrollToTop}>
                Back to top
            </div>

            <div className={styles.footerContent}>
                <div className={styles.column}>
                    <div className={styles.columnHeading}>Get to Know Us</div>
                    <span className={styles.link}>About Amazon</span>
                    <span className={styles.link}>Careers</span>
                    <span className={styles.link}>Press Releases</span>
                    <span className={styles.link}>Amazon Science</span>
                </div>

                <div className={styles.column}>
                    <div className={styles.columnHeading}>Connect with Us</div>
                    <span className={styles.link}>Facebook</span>
                    <span className={styles.link}>Twitter</span>
                    <span className={styles.link}>Instagram</span>
                </div>

                <div className={styles.column}>
                    <div className={styles.columnHeading}>Make Money with Us</div>
                    <span className={styles.link}>Sell on Amazon</span>
                    <span className={styles.link}>Sell under Amazon Accelerator</span>
                    <span className={styles.link}>Protect and Build Your Brand</span>
                    <span className={styles.link}>Amazon Global Selling</span>
                    <span className={styles.link}>Supply to Amazon</span>
                    <span className={styles.link}>Become an Affiliate</span>
                    <span className={styles.link}>Fulfilment by Amazon</span>
                    <span className={styles.link}>Advertise Your Products</span>
                    <span className={styles.link}>Amazon Pay on Merchants</span>
                </div>

                <div className={styles.column}>
                    <div className={styles.columnHeading}>Let Us Help You</div>
                    <span className={styles.link}>Your Account</span>
                    <span className={styles.link}>Returns Centre</span>
                    <span className={styles.link}>100% Purchase Protection</span>
                    <span className={styles.link}>Amazon App Download</span>
                    <span className={styles.link}>Help</span>
                </div>
            </div>

            <div className={styles.settingsBar}>
                <div style={{ marginRight: '40px' }}>
                    <AmazonLogo />
                </div>
                <button className={styles.settingsButton}>
                    <span style={{ marginRight: '6px' }}>🌐</span> English
                </button>
                <button className={styles.settingsButton}>
                    🇮🇳 India
                </button>
            </div>

            <div className={styles.bottomSection}>
                <div className={styles.serviceGrid}>
                    <div className={styles.serviceItem}>
                        <span className={styles.serviceTitle}>AbeBooks</span>
                        <span className={styles.serviceDesc}>Books, art & collectibles</span>
                    </div>
                    <div className={styles.serviceItem}>
                        <span className={styles.serviceTitle}>Amazon Web Services</span>
                        <span className={styles.serviceDesc}>Scalable Cloud Computing Services</span>
                    </div>
                    <div className={styles.serviceItem}>
                        <span className={styles.serviceTitle}>Audible</span>
                        <span className={styles.serviceDesc}>Download Audio Books</span>
                    </div>
                    <div className={styles.serviceItem}>
                        <span className={styles.serviceTitle}>IMDb</span>
                        <span className={styles.serviceDesc}>Movies, TV & Celebrities</span>
                    </div>
                    <div className={styles.serviceItem}>
                        <span className={styles.serviceTitle}>Shopbop</span>
                        <span className={styles.serviceDesc}>Designer Fashion Brands</span>
                    </div>
                    <div className={styles.serviceItem}>
                        <span className={styles.serviceTitle}>Amazon Business</span>
                        <span className={styles.serviceDesc}>Everything For Your Business</span>
                    </div>
                    <div className={styles.serviceItem}>
                        <span className={styles.serviceTitle}>Prime Now</span>
                        <span className={styles.serviceDesc}>2-Hour Delivery on Everyday Items</span>
                    </div>
                    <div className={styles.serviceItem}>
                        <span className={styles.serviceTitle}>Amazon Prime Music</span>
                        <span className={styles.serviceDesc}>100 million songs, ad-free & podcasts</span>
                    </div>
                </div>

                <div className={styles.copyrightLine}>
                    <div className={styles.legalLinks}>
                        <span className={styles.legalLink}>Conditions of Use & Sale</span>
                        <span className={styles.legalLink}>Privacy Notice</span>
                        <span className={styles.legalLink}>Interest-Based Ads</span>
                    </div>
                    <span>© 1996-{new Date().getFullYear()}, Amazon.com, Inc. or its affiliates</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
