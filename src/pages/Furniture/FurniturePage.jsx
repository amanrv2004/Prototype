import React from 'react';
import FurnitureHero from './FurnitureHero';
import ShopByWhoYouAre from './ShopByWhoYouAre';
import TrendingOffers from './TrendingOffers';
import TopPicks from './TopPicks';
import StealDeals from './StealDeals';
import RoomDesigns from '../Home/RoomDesigns'; // Reuse room ideas
import Testimonials from '../Home/Testimonials'; // Reuse testimonials

export default function FurniturePage() {
  return (
    <div className="furniture-page-wrapper">
      <FurnitureHero />
      <ShopByWhoYouAre />
      <TrendingOffers />
      <TopPicks />
      <StealDeals />
      <RoomDesigns />
      <Testimonials />
    </div>
  );
}
