import React from 'react';
import styles from './ContentGrid.module.css';
import ProductCard from './ProductCard';

const allProducts = [
    {
        title: 'Deals & Promotions',
        type: 'single',
        image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=300&fit=crop',
        linkText: 'Shop all deals',
        link: '/category/deals'
    },
    {
        title: 'Top picks in Fashion',
        type: 'grid',
        items: [
            { image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=200&h=150&fit=crop', label: 'Jeans under $50' },
            { image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=200&h=150&fit=crop', label: 'Tops under $25' },
            { image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200&h=150&fit=crop', label: 'Dresses under $30' },
            { image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=200&h=150&fit=crop', label: 'Shoes under $50' }
        ],
        linkText: 'See more in Fashion',
        link: '/category/fashion'
    },
    {
        title: 'Shop by Category - Electronics',
        type: 'grid',
        items: [
            { image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=150&fit=crop', label: 'Headphones' },
            { image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200&h=150&fit=crop', label: 'Cameras' },
            { image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=150&fit=crop', label: 'Computers' },
            { image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&h=150&fit=crop', label: 'Speakers' }
        ],
        linkText: 'Shop Electronics',
        link: '/category/electronics'
    },
    {
        title: 'Beauty picks',
        type: 'single',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop',
        linkText: 'Explore in Beauty',
        link: '/category/beauty'
    }
] as any[];

const ContentGrid = () => {
    return (
        <section style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative', zIndex: 10, padding: '0 16px', marginTop: '-150px' }}>
            <div className={styles.gridContainer}>
                {allProducts.map((product, index) => (
                    <ProductCard key={index} {...product} />
                ))}
            </div>
        </section>
    );
};

export default ContentGrid;
