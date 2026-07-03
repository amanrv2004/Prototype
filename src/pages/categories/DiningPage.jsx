import React from 'react';
import CategoryLayout from './CategoryLayout';

export default function DiningPage() {
  const products = [
    {
      id: 'dn-p1',
      name: '4-Seater Solid Wood Dining Table Set',
      originalPrice: '₹1,299',
      rentPrice: '₹899',
      rating: '4.7',
      reviews: '810',
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=400&q=80',
      badge: 'Classic',
      size: '4 Seater',
      material: 'Solid Wood',
      color: 'Brown'
    },
    {
      id: 'dn-p2',
      name: 'Premium 6-Seater Glass Dining Table',
      originalPrice: '₹1,999',
      rentPrice: '₹1,499',
      rating: '4.8',
      reviews: '420',
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=400&q=80',
      badge: 'Luxury',
      size: '6 Seater',
      material: 'Glass',
      color: 'Black'
    },
    {
      id: 'dn-p3',
      name: 'Bar Stool Metal Set of 2',
      originalPrice: '₹450',
      rentPrice: '₹299',
      rating: '4.4',
      reviews: '130',
      image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=400&q=80',
      badge: 'Steal Deals',
      size: '2 Seater',
      material: 'Metal',
      color: 'Grey'
    }
  ];

  const handleAddToCart = (product) => {
    alert(`Added "${product.name}" to cart!\nRental price: ${product.rentPrice}/mo`);
  };

  const subCategories = ['All', 'Dining Sets', 'Dining Tables', 'Dining Chairs', 'Bar Stools'];
  const filters = [
    { id: 'size', title: 'Seating Capacity', options: ['2 Seater', '4 Seater', '6 Seater'] },
    { id: 'material', title: 'Primary Material', options: ['Solid Wood', 'Glass', 'Metal'] },
    { id: 'color', title: 'Color', options: ['Brown', 'Black', 'Grey'] }
  ];

  return (
    <CategoryLayout
      activeTab="dining"
      pageTitle="Dining Tables & Chairs"
      products={products}
      onAddToCart={handleAddToCart}
      subCategories={subCategories}
      filterConfigs={filters}
    />
  );
}
