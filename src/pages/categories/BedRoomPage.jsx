import React from 'react';
import CategoryLayout from './CategoryLayout';

export default function BedRoomPage() {
  const products = [
    {
      id: 'bd-p1',
      name: 'Miller Engineered Wood Non Storage Queen Bed',
      originalPrice: '₹1,436',
      rentPrice: '₹1,249',
      rating: '4.9',
      reviews: '339',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80',
      badge: 'Bestseller',
      detailHash: '/shop-bedroom',
      size: 'Queen',
      material: 'Engineered Wood',
      color: 'Brown',
      wardrobeSize: '2 Door Wardrobe',
      thickness: '6 Inch'
    },
    {
      id: 'bd-p2',
      name: 'Poise Wooden Queen Bed',
      originalPrice: '₹555',
      rentPrice: '₹332',
      rating: '4.5',
      reviews: '1.6k',
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=400&q=80',
      badge: 'Steal Deals',
      size: 'Queen',
      material: 'Solid Wood',
      color: 'Brown',
      wardrobeSize: '2 Door Wardrobe',
      thickness: '6 Inch'
    },
    {
      id: 'bd-p3',
      name: 'Taurus Engineered Wood King size bed with storage',
      originalPrice: '₹900',
      rentPrice: '₹425',
      rating: '4.7',
      reviews: '3.6k',
      image: 'https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=400&q=80',
      badge: 'Popular',
      size: 'King',
      material: 'Engineered Wood',
      color: 'Grey',
      wardrobeSize: '3 Door Wardrobe',
      thickness: '8 Inch'
    },
    {
      id: 'bd-p4',
      name: 'Poise Queen Bed with Shelf',
      originalPrice: '₹1,250',
      rentPrice: '₹555',
      rating: '4.5',
      reviews: '1.6k',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=400&q=80',
      badge: 'Limited Stock',
      size: 'Queen',
      material: 'Solid Wood',
      color: 'Brown',
      wardrobeSize: '2 Door Wardrobe',
      thickness: '6 Inch'
    },
    {
      id: 'bd-p5',
      name: 'Aurora Low Height Single Bed',
      originalPrice: '₹900',
      rentPrice: '₹635',
      rating: '4.5',
      reviews: '1.6k',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80',
      badge: 'Price Drop',
      size: 'Single',
      material: 'Solid Wood',
      color: 'Grey',
      wardrobeSize: '1 Door Wardrobe',
      thickness: '5 Inch'
    }
  ];

  const handleAddToCart = (product) => {
    alert(`Added "${product.name}" to cart!\nRental price: ${product.rentPrice}/mo`);
  };

  const subCategories = ['All', 'Beds', 'Mattresses', 'Wardrobe & Organizer', 'Dressers', 'Drawers', 'Bedside Tables'];
  const filters = [
    { id: 'size', title: 'Size', options: ['Single', 'Double', 'Queen', 'King'] },
    { id: 'material', title: 'Primary Material', options: ['Solid Wood', 'Engineered Wood', 'Metal', 'Upholstered'] },
    { id: 'wardrobe', title: 'Wardrobe Size', options: ['1 Door', '2 Door', '3 Door'] },
    { id: 'mattress', title: 'Mattress Thickness', options: ['5 Inch', '6 Inch', '8 Inch'] }
  ];

  return (
    <CategoryLayout
      activeTab="bedroom"
      pageTitle="Bedroom Furniture Shop"
      products={products}
      onAddToCart={handleAddToCart}
      subCategories={subCategories}
      filterConfigs={filters}
    />
  );
}
