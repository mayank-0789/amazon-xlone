
import React from 'react';
import styles from './NotificationStripe.module.css';

const NotificationStripe = () => {
    return (
        <div className={styles.notificationContainer}>
            <span className={styles.alertText}>
                We&apos;re showing you items that ship to <strong>India</strong>. To see items that ship to a different country, change your delivery address.
            </span>
            <div className={styles.buttonGroup}>
                <button className={styles.changeAddressButton}>Change Address</button>
                <button className={styles.dismissButton}>Dismiss</button>
            </div>
        </div>
    );
};

export default NotificationStripe;
