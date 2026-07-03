import React from 'react';
import CategoryLayout from './CategoryLayout';

export default function BhkComboPage() {
  const products = [
    {
      id: 'combo-p1',
      name: 'Zetro 1 BHK Prime Combo',
      originalPrice: '₹3,860',
      rentPrice: '₹2,969',
      rating: '4.8',
      reviews: '210',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80',
      badge: '1 BHK',
      size: '1 BHK',
      color: 'Brown'
    },
    {
      id: 'combo-p2',
      name: 'Collection 2 BHK Premium Pack',
      originalPrice: '₹3,717',
      rentPrice: '₹2,859',
      rating: '4.7',
      reviews: '190',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=400&q=80',
      badge: '2 BHK',
      size: '2 BHK',
      color: 'Grey'
    },
    {
      id: 'combo-p3',
      name: 'Essential Comfort Combo Study & Bed',
      originalPrice: '₹2,499',
      rentPrice: '₹1,919',
      rating: '4.5',
      reviews: '340',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=400&q=80',
      badge: 'Combo',
      size: 'Combo',
      color: 'Blue'
    }
  ];

  const handleAddToCart = (product) => {
    alert(`Added "${product.name}" to cart!\nRental price: ${product.rentPrice}/mo`);
  };

  const subCategories = ['All', '1 BHK', '2 BHK', 'Combo'];
  const filters = [
    { id: 'size', title: 'BHK Size', options: ['1 BHK', '2 BHK', 'Combo'] },
    { id: 'color', title: 'Color', options: ['Brown', 'Grey', 'Blue'] }
  ];

  return (
    <CategoryLayout
      activeTab="bhkcombo"
      pageTitle="BHK Home Furniture Combos"
      products={products}
      onAddToCart={handleAddToCart}
      subCategories={subCategories}
      filterConfigs={filters}
    />
  );
}
