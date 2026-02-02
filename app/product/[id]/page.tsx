
import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import Breadcrumbs from '../../components/PDP/Breadcrumbs';
import ProductImageGallery from '../../components/PDP/ProductImageGallery';
import ProductInfo from '../../components/PDP/ProductInfo';
import BuyBox from '../../components/PDP/BuyBox';
import ReviewsSection from '../../components/PDP/ReviewsSection';

export default function ProductPage({ params }: { params: { id: string } }) {
    return (
        <div style={{ backgroundColor: '#FFF' }}>
            <Navbar />
            <Breadcrumbs />

            <div style={{ maxWidth: '1500px', margin: '0 auto', padding: '10px 20px', display: 'flex', flexDirection: 'column' }}>

                {/* Top Product Section */}
                <div style={{ display: 'flex', paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>
                    <div style={{ width: '40%' }}>
                        <ProductImageGallery />
                    </div>
                    <div style={{ width: '40%' }}>
                        <ProductInfo />
                    </div>
                    <div style={{ width: '20%', paddingLeft: '20px' }}>
                        <BuyBox />
                    </div>
                </div>

                {/* Reviews & Bottom Content */}
                <div style={{ padding: '20px' }}>
                    <ReviewsSection />
                </div>

            </div>

            <Footer />
        </div>
    );
}
