
import React from 'react';
import styles from './ReviewsSection.module.css';

const ReviewsSection = () => {
    return (
        <div className={styles.reviewsContainer}>
            <div className={styles.leftColumn}>
                <h2 className={styles.heading}>Customer Reviews</h2>
                <div className={styles.ratingSummary}>
                    <span className={styles.stars}>★★★★☆</span>
                    <span style={{ fontSize: '18px', fontWeight: 700, marginRight: '5px' }}>4.5 out of 5</span>
                </div>
                <div className={styles.globalRatings}>12,453 global ratings</div>

                <div style={{ marginTop: '20px' }}>
                    {/* 5 star */}
                    <div className={styles.histogramRow}>
                        <span className={styles.starLabel}>5 star</span>
                        <div className={styles.barContainer}>
                            <div className={styles.barFill} style={{ width: '74%' }}></div>
                        </div>
                        <span className={styles.percentage}>74%</span>
                    </div>
                    {/* 4 star */}
                    <div className={styles.histogramRow}>
                        <span className={styles.starLabel}>4 star</span>
                        <div className={styles.barContainer}>
                            <div className={styles.barFill} style={{ width: '14%' }}></div>
                        </div>
                        <span className={styles.percentage}>14%</span>
                    </div>
                    {/* 3 star */}
                    <div className={styles.histogramRow}>
                        <span className={styles.starLabel}>3 star</span>
                        <div className={styles.barContainer}>
                            <div className={styles.barFill} style={{ width: '6%' }}></div>
                        </div>
                        <span className={styles.percentage}>6%</span>
                    </div>
                    {/* 2 star */}
                    <div className={styles.histogramRow}>
                        <span className={styles.starLabel}>2 star</span>
                        <div className={styles.barContainer}>
                            <div className={styles.barFill} style={{ width: '2%' }}></div>
                        </div>
                        <span className={styles.percentage}>2%</span>
                    </div>
                    {/* 1 star */}
                    <div className={styles.histogramRow}>
                        <span className={styles.starLabel}>1 star</span>
                        <div className={styles.barContainer}>
                            <div className={styles.barFill} style={{ width: '4%' }}></div>
                        </div>
                        <span className={styles.percentage}>4%</span>
                    </div>
                </div>
            </div>

            <div className={styles.rightColumn}>
                <h3 style={{ marginBottom: '20px' }}>Top reviews from India</h3>

                <div className={styles.reviewCard}>
                    <div className={styles.reviewerLine}>
                        <img src="https://images-eu.ssl-images-amazon.com/images/S/amazon-avatars-global/default._CR0,0,1024,1024_SX48_.png" className={styles.avatar} alt="User" />
                        <span className={styles.reviewerName}>Amit Kumar</span>
                    </div>
                    <div className={styles.reviewTitleLine}>
                        <span style={{ color: '#FFA41C' }}>★★★★★</span>
                        <span className={styles.reviewTitle}>Excellent Noise Cancellation!</span>
                    </div>
                    <div className={styles.reviewDate}>Reviewed in India on 15 January 2024</div>
                    <div className={styles.verifiedPurchase}>Verified Purchase</div>
                    <div className={styles.reviewBody}>
                        The noise cancellation on these headphones is absolutely top-tier. I can't hear my noisy neighbors at all. The sound quality is also crisp and balanced. Battery life is amazing, lasts me specifically a week with moderate use.
                    </div>
                </div>

                <div className={styles.reviewCard}>
                    <div className={styles.reviewerLine}>
                        <img src="https://images-eu.ssl-images-amazon.com/images/S/amazon-avatars-global/default._CR0,0,1024,1024_SX48_.png" className={styles.avatar} alt="User" />
                        <span className={styles.reviewerName}>Priya Singh</span>
                    </div>
                    <div className={styles.reviewTitleLine}>
                        <span style={{ color: '#FFA41C' }}>★★★★☆</span>
                        <span className={styles.reviewTitle}>Great but expensive</span>
                    </div>
                    <div className={styles.reviewDate}>Reviewed in India on 10 February 2024</div>
                    <div className={styles.verifiedPurchase}>Verified Purchase</div>
                    <div className={styles.reviewBody}>
                        The build quality is premium and lightweight. However, the price is a bit on the higher side. But if you want the best ANC, go for it.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReviewsSection;
