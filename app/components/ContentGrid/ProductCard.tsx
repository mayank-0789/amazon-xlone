
import React from 'react';
import Link from 'next/link';
import styles from './ProductCard.module.css';

interface GridItem {
    image: string;
    label: string;
}

interface ProductCardProps {
    title: string;
    type?: 'single' | 'grid';
    image?: string;
    items?: GridItem[];
    linkText?: string;
    link?: string;
    isSignIn?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
    title,
    type = 'single',
    image,
    items,
    linkText,
    link = '#',
    isSignIn
}) => {
    if (isSignIn) {
        return (
            <div className={styles.signInCard}>
                <h2 className={styles.title}>{title}</h2>
                <button className={styles.signInButton}>Sign in securely</button>
            </div>
        );
    }

    return (
        <div className={styles.card}>
            <h2 className={styles.title}>{title}</h2>

            {type === 'grid' && items ? (
                <div className={styles.gridWrapper}>
                    {items.map((item, idx) => (
                        <Link href="/product/1" key={idx} className={styles.gridItem}>
                            <img src={item.image} alt={item.label} className={styles.gridImage} />
                            <span className={styles.gridLabel}>{item.label}</span>
                        </Link>
                    ))}
                </div>
            ) : (
                <Link href={link} className={styles.singleImageWrapper}>
                    <img src={image} alt={title} className={styles.singleImage} />
                </Link>
            )}

            {linkText && (
                <Link href={link} className={styles.linkText}>
                    {linkText}
                </Link>
            )}
        </div>
    );
};

export default ProductCard;
