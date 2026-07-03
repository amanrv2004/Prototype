import React from 'react';
import CategoryLayout from './CategoryLayout';

export default function KidsPage() {
  const products = [
    {
      id: 'kd-p1',
      name: 'Kids Wooden Study Desk & Chair Set',
      originalPrice: '₹350',
      rentPrice: '₹249',
      rating: '4.5',
      reviews: '120',
      image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=400&q=80',
      badge: 'Study',
      ageGroup: 'Kids',
      color: 'Blue'
    },
    {
      id: 'kd-p2',
      name: 'Aurora Single Platform Bed for Kids',
      originalPrice: '₹550',
      rentPrice: '₹399',
      rating: '4.7',
      reviews: '85',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=400&q=80',
      badge: 'Bestseller',
      ageGroup: 'Kids',
      color: 'Pink'
    },
    {
      id: 'kd-p3',
      name: 'Toddler Safety Play & Feeding Chair',
      originalPrice: '₹200',
      rentPrice: '₹120',
      rating: '4.4',
      reviews: '160',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80',
      badge: 'Infants',
      ageGroup: 'Toddlers',
      color: 'Yellow'
    }
  ];

  const handleAddToCart = (product) => {
    alert(`Added "${product.name}" to cart!\nRental price: ${product.rentPrice}/mo`);
  };

  const subCategories = ['All', 'Study', 'Beds', 'Chairs'];
  const filters = [
    { id: 'ageGroup', title: 'Age Group', options: ['Toddlers', 'Kids', 'Infants'] },
    { id: 'color', title: 'Color', options: ['Blue', 'Pink', 'Yellow'] }
  ];

  return (
    <CategoryLayout
      activeTab="kids"
      pageTitle="Baby & Kids Furniture Catalog"
      products={products}
      onAddToCart={handleAddToCart}
      subCategories={subCategories}
      filterConfigs={filters}
    />
  );
}
