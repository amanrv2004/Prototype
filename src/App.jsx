import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/Home/HomePage';
import ColivingPage from './pages/Coliving/ColivingPage';
import FlatmatePage from './pages/Flatmate/FlatmatePage';
import FurniturePage from './pages/Furniture/FurniturePage';
import RentalPage from './pages/Rental/RentalPage';
import CombosPage from './pages/Combos/CombosPage';
import PackagesPage from './pages/Packages/PackagesPage';
import ProductSelectionPage from './pages/ProductSelection/ProductSelectionPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import ContactPage from './pages/Contact/ContactPage';
import PropertyDetailPage from './pages/PropertyDetail/PropertyDetailPage';
import CategoryShopPage from './pages/CategoryShop/CategoryShopPage';
import LoginPage from './pages/Auth/LoginPage';
import SignupPage from './pages/Auth/SignupPage';

import BedRoomPage from './pages/categories/BedRoomPage';
import LivingRoomPage from './pages/categories/LivingRoomPage';
import BhkComboPage from './pages/categories/BhkComboPage';
import StealDetailPage from './pages/categories/StealDetailPage';
import AppliancesPage from './pages/categories/AppliancesPage';
import StoragePage from './pages/categories/StoragePage';
import KidsPage from './pages/categories/KidsPage';
import StudyPage from './pages/categories/StudyPage';
import DiningPage from './pages/categories/DiningPage';
import FitnessPage from './pages/categories/FitnessPage';
import WorkFromHomePage from './pages/categories/WorkFromHomePage';
import OthersPage from './pages/categories/OthersPage';
import PackageProductSelectionPage from './pages/categories/PackageProductSelectionPage';
import BedroomShopPage from './pages/categories/BedroomShopPage';
import LivingRoomShopPage from './pages/categories/LivingRoomShopPage';

import Footer from './components/Footer';
import './App.css';

function App() {
  const location = useLocation();
  
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const showNavbar = !['/login', '/signup', '/dashboard'].includes(location.pathname);
  const showFooter = location.pathname === '/';

  return (
    <div className="app-wrapper">
      {showNavbar && <Navbar />}
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/coliving" element={<ColivingPage />} />
        <Route path="/flatmates" element={<FlatmatePage />} />
        <Route path="/furniture" element={<FurniturePage />} />
        <Route path="/rentals" element={<RentalPage />} />
        <Route path="/combos" element={<CombosPage />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/selection" element={<ProductSelectionPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/property" element={<PropertyDetailPage />} />
        <Route path="/shop" element={<CategoryShopPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/category-bedroom" element={<BedRoomPage />} />
        <Route path="/category-livingroom" element={<LivingRoomPage />} />
        <Route path="/category-dining" element={<DiningPage />} />
        <Route path="/category-appliances" element={<AppliancesPage />} />
        <Route path="/category-kids" element={<KidsPage />} />
        <Route path="/category-study" element={<StudyPage />} />
        <Route path="/category-storage" element={<StoragePage />} />
        <Route path="/category-fitness" element={<FitnessPage />} />
        <Route path="/category-wfh" element={<WorkFromHomePage />} />
        <Route path="/category-stealdeal" element={<StealDetailPage />} />
        <Route path="/category-bhkcombo" element={<BhkComboPage />} />
        <Route path="/category-others" element={<OthersPage />} />
        <Route path="/category-selection" element={<PackageProductSelectionPage />} />
        <Route path="/shop-bedroom" element={<BedroomShopPage />} />
        <Route path="/shop-livingroom" element={<LivingRoomShopPage />} />
      </Routes>
      
      {showFooter && <Footer />}
    </div>
  );
}

export default App;
