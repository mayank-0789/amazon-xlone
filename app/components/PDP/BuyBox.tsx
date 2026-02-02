"use client";

import React from 'react';
import styles from './BuyBox.module.css';
import { useCart } from '../../context/CartContext';

const BuyBox = () => {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart({
            id: '1',
            title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
            price: 29990,
            image: "https://images.unsplash.com/photo-1520170350707-b2da59970118?auto=format&fit=crop&q=80&w=1080",
            inStock: true,
            quantity: 1
        });
    };

    // Mock data
    return (
        <div className={styles.buyBoxContainer}>
            <div className={styles.price}>
                <sup style={{ fontSize: '13px', verticalAlign: 'top' }}>₹</sup>
                29,990.00
            </div>

            <div className={styles.deliveryInfo}>
                <a href="#" style={{ color: '#007185', textDecoration: 'none' }}>FREE delivery</a>
                <br />
                <span className={styles.date}>Monday, 12 February</span>
            </div>

            <div className={styles.deliveryInfo}>
                Or fastest delivery
                <br />
                <span className={styles.date}>Tomorrow, 3 February</span>.
                Order within 6 hrs 27 mins
            </div>

            <div className={styles.stockStatus}>In stock</div>

            <div className={styles.merchantInfo}>
                <div className={styles.merchantRow}>
                    <span>Ships from</span>
                    <span>Amazon</span>
                </div>
                <div className={styles.merchantRow}>
                    <span>Sold by</span>
                    <span style={{ color: '#007185' }}>Appario Retail Private Ltd</span>
                </div>
            </div>

            <button className={`${styles.button} ${styles.addToCart}`} onClick={handleAddToCart}>Add to Cart</button>
            <button className={`${styles.button} ${styles.buyNow}`}>Buy Now</button>

            <div className={styles.secureTransaction}>
                <span style={{ marginRight: '5px' }}>🔒</span> Secure transaction
            </div>

            <div className={styles.giftOption}>
                <input type="checkbox" style={{ marginRight: '5px' }} />
                Add gift options
            </div>

            <div style={{ marginTop: '15px', borderTop: '1px solid #ddd', paddingTop: '10px' }}>
                <button style={{ width: '100%', padding: '5px', background: '#eee', border: '1px solid #d5d9d9', borderRadius: '4px', cursor: 'pointer' }}>Add to Wish List</button>
            </div>

        </div>
    );
};

export default BuyBox;
