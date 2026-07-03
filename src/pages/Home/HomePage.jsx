import React from 'react';
import Hero from './Hero';
import Services from './Services';
import Categories from './Categories';
import PopularRentals from './PopularRentals';
import OwnerBanner from './OwnerBanner';
import FlatmateSection from './FlatmateSection';
import ColivingSpaces from './ColivingSpaces';
import Stats from './Stats';
import RoomDesigns from './RoomDesigns';
import Testimonials from './Testimonials';
import CtaBanner from './CtaBanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Categories />
      <PopularRentals />
      <OwnerBanner />
      <FlatmateSection />
      <ColivingSpaces />
      <Stats />
      <RoomDesigns />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
