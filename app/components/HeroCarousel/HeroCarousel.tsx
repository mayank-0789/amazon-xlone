'use client';

import React, { useState, useEffect } from 'react';
import styles from './HeroCarousel.module.css';

const slides = [
    {
        image: 'https://images-eu.ssl-images-amazon.com/images/G/31/prime/ACQ/AAY_T1_Hero_3000x1200_1._CB583344336_.jpg',
        heading: "Valentine's Day deals you'll love",
        bg: '#FBE8D3'
    },
    {
        image: 'https://images-eu.ssl-images-amazon.com/images/G/31/img22/Electronics/BAU/Page/Revamp/Cred_PC_3000x1200._CB645232922_.jpg',
        heading: 'Latest in Tech & Gadgets',
        bg: '#E3E6E6'
    },
    {
        image: 'https://images-eu.ssl-images-amazon.com/images/G/31/img21/Fashion/Event/JanART24/Headers/v1/PC_3000x1200._CB583155742_.jpg',
        heading: 'Elevate your Style',
        bg: '#E3E6E6'
    },
    {
        image: 'https://images-eu.ssl-images-amazon.com/images/G/31/img23/HPC/Coop/Mar24/Home_3000x1200._CB579450308_.jpg',
        heading: 'Fresh looks for your Home',
        bg: '#F3F3F3'
    }
];

const HeroCarousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const handleNext = () => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    const handlePrev = () => {
        setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    useEffect(() => {
        const timer = setInterval(() => {
            handleNext();
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div
            className={styles.carouselContainer}
            style={{
                backgroundImage: `url(${slides[currentSlide].image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundColor: slides[currentSlide].bg
            }}
        >
            <button className={`${styles.arrowButton} ${styles.arrowLeft}`} onClick={handlePrev}>‹</button>

            <div className={styles.heroContent}>
                <h1 className={styles.heroHeading}>{slides[currentSlide].heading}</h1>
            </div>

            <button className={`${styles.arrowButton} ${styles.arrowRight}`} onClick={handleNext}>›</button>

            <div className={styles.gradientOverlay}></div>
        </div>
    );
};

export default HeroCarousel;
