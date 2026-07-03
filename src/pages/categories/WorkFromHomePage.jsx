import React from 'react';
import CategoryLayout from './CategoryLayout';

export default function WorkFromHomePage() {
  const products = [
    {
      id: 'wfh-p1',
      name: 'Ergonomic Premium Work Desk',
      originalPrice: '₹550',
      rentPrice: '₹349',
      rating: '4.8',
      reviews: '920',
      image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=400&q=80',
      badge: 'WFH Choice',
      material: 'Engineered Wood',
      color: 'Brown'
    },
    {
      id: 'wfh-p2',
      name: 'Ortho Mesh High-Back Office Chair',
      originalPrice: '₹600',
      rentPrice: '₹399',
      rating: '4.7',
      reviews: '1.2k',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80',
      badge: 'Ergonomic',
      material: 'Mesh Fabric',
      color: 'Black'
    },
    {
      id: 'wfh-p3',
      name: 'Dual Monitor Arm Stand',
      originalPrice: '₹150',
      rentPrice: '₹99',
      rating: '4.5',
      reviews: '110',
      image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=400&q=80',
      badge: 'Accessory',
      material: 'Metal',
      color: 'Grey'
    }
  ];

  const handleAddToCart = (product) => {
    alert(`Added "${product.name}" to cart!\nRental price: ${product.rentPrice}/mo`);
  };

  const subCategories = ['All', 'Desks', 'Chairs', 'Accessories'];
  const filters = [
    { id: 'material', title: 'Material', options: ['Engineered Wood', 'Mesh Fabric', 'Metal'] },
    { id: 'color', title: 'Color', options: ['Black', 'Brown', 'Grey'] }
  ];

  return (
    <CategoryLayout
      activeTab="wfh"
      pageTitle="Work From Home Product Catalog"
      products={products}
      onAddToCart={handleAddToCart}
      subCategories={subCategories}
      filterConfigs={filters}
    />
  );
}
