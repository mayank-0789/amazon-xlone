
import Link from 'next/link';
import React from 'react';
import styles from './BestSellers.module.css';

const products = [
    { title: "Apple iPhone 13 (128GB) - Starlight", price: "₹49,900", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=1080" }, // Phone
    { title: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones", price: "₹29,990", img: "https://images.unsplash.com/photo-1520170350707-b2da59970118?auto=format&fit=crop&q=80&w=1080" },
    { title: "Photography Camera Lens", price: "₹13,990", img: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&q=80&w=1080" },
    { title: "Redmi 12 5G (Moonstone Silver, 6GB RAM, 128GB Storage)", price: "₹13,499", img: "/shopping.webp" },
    { title: "Smart Watch", price: "₹2,999", img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=1080" },
    { title: "iQOO Z7 Pro 5G (Blue Lagoon, 8GB RAM, 256GB Storage)", price: "₹24,999", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=1080" },
    { title: "Apple AirPods Pro (2nd Generation)", price: "₹20,999", img: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&q=80&w=1080" },
    { title: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones", price: "₹29,990", img: "https://images.unsplash.com/photo-1624978960894-bed9218acd39?auto=format&fit=crop&q=80&w=1080" }
];

interface BestSellersProps {
    title?: string;
}

const BestSellers = ({ title = "Best Sellers in Electronics" }: BestSellersProps) => {
    return (
        <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>{title}</div>
            <div className={styles.scrollContainer}>
                {products.map((product, index) => (
                    <Link href={`/product/1`} key={index} className={styles.productCard} style={{ textDecoration: 'none' }}>
                        <img src={product.img} alt={product.title} className={styles.productImage} />
                        <div className={styles.productTitle}>{product.title}</div>
                        <div className={styles.productPrice}>{product.price}</div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default BestSellers;
