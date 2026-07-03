import React from 'react';
import CategoryLayout from './CategoryLayout';

export default function LivingRoomPage() {
  const products = [
    {
      id: 'lr-p1',
      name: 'Noah Fabric 3 Seater Sofa in Turquoise Color',
      originalPrice: '₹1,436',
      rentPrice: '₹1,249',
      rating: '4.9',
      reviews: '339',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
      badge: 'Bestseller',
      detailHash: '/shop-livingroom',
      size: '3 Seater',
      material: 'Fabric',
      color: 'Turquoise'
    },
    {
      id: 'lr-p2',
      name: 'Linora Velvet L-Shape Sofa in Sapphire Peach Color',
      originalPrice: '₹3,500',
      rentPrice: '₹2,749',
      rating: '4.8',
      reviews: '1.2k',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80',
      badge: 'Luxury',
      size: 'L-Shape',
      material: 'Velvet',
      color: 'Sapphire Peach'
    },
    {
      id: 'lr-p3',
      name: 'Noah Fabric 3 Seater Sofa in Grace Yellow Color',
      originalPrice: '₹899',
      rentPrice: '₹599',
      rating: '4.6',
      reviews: '890',
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=400&q=80',
      badge: 'Bestseller',
      size: '3 Seater',
      material: 'Fabric',
      color: 'Grace Yellow'
    },
    {
      id: 'lr-p4',
      name: 'Rizz Diwan cum Floor Pads in Honey Orange Color',
      originalPrice: '₹1,200',
      rentPrice: '₹949',
      rating: '4.5',
      reviews: '1.6k',
      image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=400&q=80',
      badge: 'Limited Stock',
      size: '2 Seater',
      material: 'Fabric',
      color: 'Orange'
    }
  ];

  const handleAddToCart = (product) => {
    alert(`Added "${product.name}" to cart!\nRental price: ${product.rentPrice}/mo`);
  };

  const subCategories = ['All', 'Sofas', 'L-Shape Sofas', 'Recliners', 'Center Tables', 'TV Units', 'Accent Chairs'];
  const filters = [
    { id: 'size', title: 'Seating Capacity', options: ['1 Seater', '2 Seater', '3 Seater', 'L-Shape'] },
    { id: 'material', title: 'Upholstery Type', options: ['Fabric', 'Velvet', 'Leatherette'] },
    { id: 'color', title: 'Color', options: ['Turquoise', 'Sapphire Peach', 'Grace Yellow', 'Orange'] }
  ];

  return (
    <CategoryLayout
      activeTab="livingroom"
      pageTitle="Living Room Furniture Shop"
      products={products}
      onAddToCart={handleAddToCart}
      subCategories={subCategories}
      filterConfigs={filters}
    />
  );
}
