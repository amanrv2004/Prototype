import React from 'react';
import CategoryLayout from './CategoryLayout';

export default function FitnessPage() {
  const products = [
    {
      id: 'ft-p1',
      name: 'Motorized Treadmill 2.5 HP Peak',
      originalPrice: '₹1,999',
      rentPrice: '₹1,199',
      rating: '4.8',
      reviews: '640',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=400&q=80',
      badge: 'Price Drop',
      equipmentType: 'Cardio',
      brand: 'Powermax'
    },
    {
      id: 'ft-p2',
      name: 'Magnetic Exercise Spin Bike',
      originalPrice: '₹899',
      rentPrice: '₹599',
      rating: '4.6',
      reviews: '310',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80',
      badge: 'Popular',
      equipmentType: 'Cardio',
      brand: 'Fitkit'
    },
    {
      id: 'ft-p3',
      name: 'Adjustable Dumbbells Weight Set (20kg)',
      originalPrice: '₹400',
      rentPrice: '₹249',
      rating: '4.5',
      reviews: '720',
      image: 'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&w=400&q=80',
      badge: 'Home Gym',
      equipmentType: 'Strength',
      brand: 'Stallion'
    }
  ];

  const handleAddToCart = (product) => {
    alert(`Added "${product.name}" to cart!\nRental price: ${product.rentPrice}/mo`);
  };

  const subCategories = ['All', 'Treadmills', 'Exercise Bikes', 'Weights'];
  const filters = [
    { id: 'equipmentType', title: 'Equipment Type', options: ['Cardio', 'Strength'] },
    { id: 'brand', title: 'Brand', options: ['Powermax', 'Fitkit', 'Stallion'] }
  ];

  return (
    <CategoryLayout
      activeTab="fitness"
      pageTitle="Fitness & Home Gym Rentals"
      products={products}
      onAddToCart={handleAddToCart}
      subCategories={subCategories}
      filterConfigs={filters}
    />
  );
}
