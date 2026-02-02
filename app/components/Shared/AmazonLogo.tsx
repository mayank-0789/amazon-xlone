
import React from 'react';
import styles from './AmazonLogo.module.css';

const AmazonLogo = () => {
    return (
        <div className={styles.logoWrapper}>
            <span className={styles.logoText}>amazon</span>
            <span className={styles.logoTLD}>.in</span>
            <div className={styles.logoSmile}></div>
        </div>
    );
};

export default AmazonLogo;
