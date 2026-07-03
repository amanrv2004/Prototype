import React from 'react';
import CategoryLayout from './CategoryLayout';

export default function AppliancesPage() {
  const products = [
    {
      id: 'app-p1',
      name: 'LG Smart Double Door Refrigerator (240L)',
      originalPrice: '₹1,999',
      rentPrice: '₹1,299',
      rating: '4.8',
      reviews: '1.5k',
      image: 'https://images.unsplash.com/photo-1571175432247-fe063c76a4bb?auto=format&fit=crop&w=400&q=80',
      badge: '5-Star Rated',
      brand: 'LG',
      capacity: '240L'
    },
    {
      id: 'app-p2',
      name: 'Fully Automatic Washing Machine (7kg)',
      originalPrice: '₹1,299',
      rentPrice: '₹899',
      rating: '4.6',
      reviews: '850',
      image: 'https://images.unsplash.com/photo-1582730147233-ac81111d0448?auto=format&fit=crop&w=400&q=80',
      badge: 'Bestseller',
      brand: 'Whirlpool',
      capacity: '7kg'
    },
    {
      id: 'app-p3',
      name: 'Samsung Microwave Oven (28L)',
      originalPrice: '₹699',
      rentPrice: '₹499',
      rating: '4.5',
      reviews: '640',
      image: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=400&q=80',
      badge: 'Price Drop',
      brand: 'Samsung',
      capacity: '28L'
    }
  ];

  const handleAddToCart = (product) => {
    alert(`Added "${product.name}" to cart!\nRental price: ${product.rentPrice}/mo`);
  };

  const subCategories = ['All', 'Refrigerators', 'Washing Machines', 'Microwaves', 'Air Conditioners'];
  const filters = [
    { id: 'brand', title: 'Brand', options: ['LG', 'Samsung', 'Whirlpool'] },
    { id: 'capacity', title: 'Capacity', options: ['240L', '7kg', '28L'] }
  ];

  return (
    <CategoryLayout
      activeTab="appliances"
      pageTitle="Home Appliances Catalog"
      products={products}
      onAddToCart={handleAddToCart}
      subCategories={subCategories}
      filterConfigs={filters}
    />
  );
}
