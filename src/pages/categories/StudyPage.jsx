import React from 'react';
import CategoryLayout from './CategoryLayout';

export default function StudyPage() {
  const products = [
    {
      id: 'st-p1',
      name: 'Stuart Study Desk & Drawer',
      originalPrice: '₹300',
      rentPrice: '₹187',
      rating: '4.5',
      reviews: '1.6k',
      image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=400&q=80',
      badge: 'Popular',
      material: 'Engineered Wood',
      color: 'Brown'
    },
    {
      id: 'st-p2',
      name: 'Ergonomic Office Swivel Chair',
      originalPrice: '₹450',
      rentPrice: '₹299',
      rating: '4.8',
      reviews: '2.1k',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80',
      badge: 'Bestseller',
      material: 'Mesh Fabric',
      color: 'Black'
    },
    {
      id: 'st-p3',
      name: 'Minimalist Bookshelf Panel Rack',
      originalPrice: '₹250',
      rentPrice: '₹149',
      rating: '4.4',
      reviews: '410',
      image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=400&q=80',
      badge: 'Compact',
      material: 'Engineered Wood',
      color: 'Grey'
    }
  ];

  const handleAddToCart = (product) => {
    alert(`Added "${product.name}" to cart!\nRental price: ${product.rentPrice}/mo`);
  };

  const subCategories = ['All', 'Desks', 'Chairs', 'Bookshelves'];
  const filters = [
    { id: 'material', title: 'Material', options: ['Engineered Wood', 'Mesh Fabric', 'Metal'] },
    { id: 'color', title: 'Color', options: ['Black', 'Brown', 'Grey'] }
  ];

  return (
    <CategoryLayout
      activeTab="study"
      pageTitle="Study & Office Furniture Shop"
      products={products}
      onAddToCart={handleAddToCart}
      subCategories={subCategories}
      filterConfigs={filters}
    />
  );
}
