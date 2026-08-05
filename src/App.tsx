/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Categories from './components/Categories';
import Collections from './components/Collections';
import Stores from './components/Stores';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import FitnessSection from './components/FitnessSection';
import GoogleReviews from './components/GoogleReviews';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <main id="inicio">
        <HeroSection />
        <Categories />
        <Collections />
        <FitnessSection />
        <GoogleReviews />
        <Stores />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
