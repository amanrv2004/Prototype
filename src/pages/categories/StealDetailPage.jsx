import React from 'react';
import CategoryLayout from './CategoryLayout';

export default function StealDetailPage() {
  const products = [
    {
      id: 'steal-p1',
      name: 'LG Air Conditioner 1.5 Ton (Inverter)',
      originalPrice: '₹2,555',
      rentPrice: '₹1,332',
      rating: '4.8',
      reviews: '2.4k',
      image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=400&q=80',
      badge: '50% OFF',
      discount: '50% OFF',
      color: 'Grey'
    },
    {
      id: 'steal-p2',
      name: 'Taurus Engineered Wood King Size Bed With Storage',
      originalPrice: '₹900',
      rentPrice: '₹425',
      rating: '4.7',
      reviews: '1.6k',
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=400&q=80',
      badge: 'Bestseller',
      discount: 'Bestseller',
      color: 'Brown'
    },
    {
      id: 'steal-p3',
      name: 'Podcaster\'s Lounge Couch & Accent Chair',
      originalPrice: '₹1,250',
      rentPrice: '₹555',
      rating: '4.6',
      reviews: '750',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80',
      badge: 'Price Drop',
      discount: 'Price Drop',
      color: 'Blue'
    }
  ];

  const handleAddToCart = (product) => {
    alert(`Added "${product.name}" to cart!\nRental price: ${product.rentPrice}/mo`);
  };

  const subCategories = ['All', 'Air Conditioners', 'Beds', 'Chairs'];
  const filters = [
    { id: 'discount', title: 'Discount Level', options: ['50% OFF', 'Bestseller', 'Price Drop'] },
    { id: 'color', title: 'Color', options: ['Grey', 'Brown', 'Blue'] }
  ];

  return (
    <CategoryLayout
      activeTab="stealdeal"
      pageTitle="Steal Deals & Limited Offers"
      products={products}
      onAddToCart={handleAddToCart}
      subCategories={subCategories}
      filterConfigs={filters}
    />
  );
}
