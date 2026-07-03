import React from 'react';
import CategoryLayout from './CategoryLayout';

export default function OthersPage() {
  const products = [
    {
      id: 'oth-p1',
      name: 'Foldable Ironing Board with Silicon Pad',
      originalPrice: '₹120',
      rentPrice: '₹79',
      rating: '4.5',
      reviews: '85',
      image: 'https://images.unsplash.com/photo-1582730147233-ac81111d0448?auto=format&fit=crop&w=400&q=80',
      badge: 'Utility',
      utilityType: 'Utility',
      color: 'Blue'
    },
    {
      id: 'oth-p2',
      name: 'Pedestal Tower Cooling Fan',
      originalPrice: '₹250',
      rentPrice: '₹149',
      rating: '4.4',
      reviews: '130',
      image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=400&q=80',
      badge: 'Electronics',
      utilityType: 'Electronics',
      color: 'White'
    },
    {
      id: 'oth-p3',
      name: 'Premium Garment Steamer (Vertical)',
      originalPrice: '₹300',
      rentPrice: '₹199',
      rating: '4.6',
      reviews: '90',
      image: 'https://images.unsplash.com/photo-1582730147233-ac81111d0448?auto=format&fit=crop&w=400&q=80',
      badge: 'Utility',
      utilityType: 'Utility',
      color: 'Grey'
    }
  ];

  const handleAddToCart = (product) => {
    alert(`Added "${product.name}" to cart!\nRental price: ${product.rentPrice}/mo`);
  };

  const subCategories = ['All', 'Utility', 'Electronics'];
  const filters = [
    { id: 'utilityType', title: 'Utility Type', options: ['Utility', 'Electronics'] },
    { id: 'color', title: 'Color', options: ['Grey', 'White', 'Blue'] }
  ];

  return (
    <CategoryLayout
      activeTab="others"
      pageTitle="Other Essential Utility Items"
      products={products}
      onAddToCart={handleAddToCart}
      subCategories={subCategories}
      filterConfigs={filters}
    />
  );
}
