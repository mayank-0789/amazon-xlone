
"use client";

import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { useCart } from '../context/CartContext';
import styles from './page.module.css';

const CartPage = () => {
    const { cart, subtotal } = useCart();

    return (
        <div style={{ backgroundColor: '#eaeded', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />

            <main className={styles.cartPageContainer}>

                {/* Left: Cart Items Item */}
                <div className={styles.cartListSection}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>
                        <h1 className={styles.cartTitle}>Shopping Cart</h1>
                        <span className={styles.cartHeader}>Price</span>
                    </div>

                    {cart.length === 0 ? (
                        <div style={{ padding: '40px', fontSize: '18px' }}>
                            Your Amazon Cart is empty.
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id} className={styles.cartItem}>
                                <img src={item.image} alt={item.title} className={styles.itemImage} />
                                <div className={styles.itemDetails}>
                                    <div className={styles.itemTitle}>{item.title}</div>
                                    <div className={styles.itemStock}>{item.inStock ? 'In stock' : 'Out of stock'}</div>
                                    <div style={{ fontSize: '12px', color: '#565959' }}>Eligible for FREE Shipping</div>

                                    <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px', gap: '10px' }}>
                                        <span style={{ fontSize: '13px' }}>Qty: {item.quantity}</span>
                                        {/* Could add dropdown here later */}
                                        <span style={{ color: '#007185', fontSize: '12px', cursor: 'pointer', borderLeft: '1px solid #ddd', paddingLeft: '10px' }}>Delete</span>
                                    </div>
                                </div>
                                <div className={styles.itemPrice}>
                                    ₹{item.price.toLocaleString()}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Right: Subtotal / Checkout */}
                {cart.length > 0 && (
                    <div className={styles.sidebar}>
                        <div className={styles.subtotal}>
                            Subtotal ({cart.reduce((a, c) => a + c.quantity, 0)} items): <b>₹{subtotal.toLocaleString()}</b>
                        </div>
                        <button className={styles.checkoutButton}>Proceed to Buy</button>
                    </div>
                )}

            </main>

            <Footer />
        </div>
    );
};

export default CartPage;
