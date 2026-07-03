import React from 'react';
import CategoryLayout from './CategoryLayout';

export default function StoragePage() {
  const products = [
    {
      id: 'st-p1',
      name: '2-Door Engineered Wood Wardrobe',
      originalPrice: '₹450',
      rentPrice: '₹299',
      rating: '4.6',
      reviews: '520',
      image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=400&q=80',
      badge: 'Spacious',
      wardrobeSize: '2 Door Wardrobe',
      material: 'Engineered Wood',
      color: 'Brown'
    },
    {
      id: 'st-p2',
      name: '3-Door Wooden Wardrobe with Mirror',
      originalPrice: '₹750',
      rentPrice: '₹499',
      rating: '4.8',
      reviews: '890',
      image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=400&q=80',
      badge: 'Popular',
      wardrobeSize: '3 Door Wardrobe',
      material: 'Engineered Wood',
      color: 'Grey'
    },
    {
      id: 'st-p3',
      name: 'Solid Wood Book Shelf',
      originalPrice: '₹300',
      rentPrice: '₹199',
      rating: '4.5',
      reviews: '310',
      image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=400&q=80',
      badge: 'Compact',
      wardrobeSize: 'None',
      material: 'Solid Wood',
      color: 'Brown'
    }
  ];

  const handleAddToCart = (product) => {
    alert(`Added "${product.name}" to cart!\nRental price: ${product.rentPrice}/mo`);
  };

  const subCategories = ['All', 'Wardrobes', 'Book Shelves', 'Cabinets'];
  const filters = [
    { id: 'wardrobeSize', title: 'Wardrobe Size', options: ['2 Door Wardrobe', '3 Door Wardrobe'] },
    { id: 'material', title: 'Primary Material', options: ['Engineered Wood', 'Solid Wood'] },
    { id: 'color', title: 'Color', options: ['Brown', 'Grey'] }
  ];

  return (
    <CategoryLayout
      activeTab="storage"
      pageTitle="Storage & Wardrobes Shop"
      products={products}
      onAddToCart={handleAddToCart}
      subCategories={subCategories}
      filterConfigs={filters}
    />
  );
}
