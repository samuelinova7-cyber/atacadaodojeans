/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import LookAtemporal from './components/LookAtemporal';
import Categories from './components/Categories';
import Collections from './components/Collections';
import SummerVideoSection from './components/SummerVideoSection';
import LuxuryLineSection from './components/LuxuryLineSection';
import MenSection from './components/MenSection';
import FitnessSection from './components/FitnessSection';
import VlogSection from './components/VlogSection';
import StoreExperienceSection from './components/StoreExperienceSection';
import GoogleReviews from './components/GoogleReviews';
import Stores from './components/Stores';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <main id="inicio">
        <HeroSection />
        <LookAtemporal />
        <Categories />
        <Collections />
        <SummerVideoSection />
        <LuxuryLineSection />
        <MenSection />
        <FitnessSection />
        <VlogSection />
        <StoreExperienceSection />
        <GoogleReviews />
        <Stores />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
