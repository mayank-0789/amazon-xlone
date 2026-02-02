
"use client";

import React, { useState } from 'react';
import styles from './ProductImageGallery.module.css';

const images = [
    "https://images.unsplash.com/photo-1520170350707-b2da59970118?auto=format&fit=crop&q=80&w=1080", // Front
    "https://images.unsplash.com/photo-1624978960894-bed9218acd39?auto=format&fit=crop&q=80&w=1080", // Side/Angled
    "https://images.unsplash.com/photo-1658089710277-df41aa6ec6cd?auto=format&fit=crop&q=80&w=1080", // Lifestyle
    "https://images.unsplash.com/photo-1679533662345-b321cf2d8792?auto=format&fit=crop&q=80&w=1080", // Close up
];

const ProductImageGallery = () => {
    const [selectedImage, setSelectedImage] = useState(images[0]);
    const [selectedIndex, setSelectedIndex] = useState(0);

    return (
        <div className={styles.galleryContainer}>
            <div className={styles.thumbnailsColumn}>
                {images.map((img, idx) => (
                    <div
                        key={idx}
                        className={`${styles.thumbnailWrapper} ${selectedIndex === idx ? styles.selected : ''}`}
                        onMouseEnter={() => {
                            setSelectedImage(img);
                            setSelectedIndex(idx);
                        }}
                    >
                        <img src={img} alt={`View ${idx + 1}`} className={styles.thumbnailImage} />
                    </div>
                ))}
            </div>
            <div className={styles.mainImageContainer}>
                <img src={selectedImage} alt="Main Product" className={styles.mainImage} />
            </div>
        </div>
    );
};

export default ProductImageGallery;
