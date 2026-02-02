"use client";

import React from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';
import AmazonLogo from '../Shared/AmazonLogo';

import { useCart } from '../../context/CartContext';

const Navbar = () => {
    const { cartCount } = useCart();

    return (
        <header className={styles.navbarContainer}>
            {/* Top Navigation */}
            <div className={styles.topNav}>

                {/* Logo */}
                <Link href="/" className={styles.logoSection}>
                    <AmazonLogo />
                </Link>

                {/* Location Indicator */}
                <div className={styles.locationIndicator}>
                    <div className={styles.locationIcon}>
                        <svg width="15" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                    </div>
                    <div className={styles.locationText}>
                        <span className={styles.deliverTo}>Deliver to</span>
                        <span className={styles.locationCountry}>India</span>
                    </div>
                </div>

                {/* Search Bar */}
                <div className={styles.searchBarSection}>
                    <div className={styles.searchDropdown}>
                        All <span style={{ fontSize: '8px', marginLeft: '4px' }}>▼</span>
                    </div>
                    <input type="text" className={styles.searchInput} placeholder="Search Amazon.in" />
                    <button className={styles.searchButton}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#000' }}>
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                    </button>
                </div>

                {/* Right Nav Elements */}
                <div className={styles.rightNav}>

                    {/* Language */}
                    <div className={`${styles.navItem} ${styles.languageSelector}`}>
                        <span className={styles.flagIcon}>🇮🇳</span>
                        <span>EN</span>
                        <span style={{ fontSize: '8px', marginLeft: '4px', color: '#CCC' }}>▼</span>
                    </div>

                    {/* Account & Lists */}
                    <div className={styles.navItem}>
                        <span className={styles.navLine1}>Hello, sign in</span>
                        <span className={styles.navLine2}>Account & Lists</span>
                    </div>

                    {/* Returns & Orders */}
                    <div className={styles.navItem}>
                        <span className={styles.navLine1}>Returns</span>
                        <span className={styles.navLine2}>& Orders</span>
                    </div>

                    {/* Cart */}
                    <Link href="/cart" className={`${styles.navItem} ${styles.cartContainer}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <div className={styles.cartIconContainer}>
                            <span className={styles.cartCount}>{cartCount}</span>
                            {/* Improved Cart Icon (Wireframe style) */}
                            <svg width="38" height="26" viewBox="0 0 38 26" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M11 7h24l-3 13h-19l-4-18h-6" strokeLinecap="round" strokeLinejoin="round" stroke="#fff" fill="none" />
                                <circle cx="13" cy="23" r="2" fill="#fff" stroke="none" />
                                <circle cx="31" cy="23" r="2" fill="#fff" stroke="none" />
                            </svg>
                        </div>
                        <span className={styles.cartText}>Cart</span>
                    </Link>

                </div>
            </div>

            {/* Secondary Navigation */}
            <div className={styles.secondaryNav}>
                <div className={styles.secondaryNavItem}>
                    <span style={{ marginRight: '5px' }}>☰</span> All
                </div>
                <div className={styles.secondaryNavItem}>Today&apos;s Deals</div>
                <div className={styles.secondaryNavItem}>Customer Service</div>
                <div className={styles.secondaryNavItem}>Registry</div>
                <div className={styles.secondaryNavItem}>Gift Cards</div>
                <div className={styles.secondaryNavItem}>Sell</div>
            </div>
        </header>
    );
};

export default Navbar;
