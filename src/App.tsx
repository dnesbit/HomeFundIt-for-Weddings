import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CampaignSetup from './components/CampaignSetup';
import GuestManagement from './components/GuestManagement';
import Home from './pages/Home';
import HowItWorks from './pages/HowItWorks';
import Grant from './pages/Grant';
import FeaturedCampaigns from './components/FeaturedCampaigns';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [showCampaignSetup, setShowCampaignSetup] = useState(false);
  const [showGuestManagement, setShowGuestManagement] = useState(false);

  const handleGetStarted = () => {
    setShowCampaignSetup(true);
  };

  const handleCampaignComplete = () => {
    setShowCampaignSetup(false);
    setShowGuestManagement(true);
  };

  // Show campaign setup flow
  if (showCampaignSetup) {
    return <CampaignSetup onComplete={handleCampaignComplete} onBackToHome={() => setShowCampaignSetup(false)} />;
  }

  // Show guest management after campaign setup
  if (showGuestManagement) {
    return <GuestManagement />;
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onGetStarted={handleGetStarted} />;
      case 'how-it-works':
        return <HowItWorks />;
      case 'grant':
        return <Grant />;
      case 'campaigns':
        return (
          <main className="pt-16">
            <section className="py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Featured Wedding Home Fund Campaigns
                  </h1>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    Discover how couples are using their wedding celebrations to fund their dream homes
                  </p>
                </div>
              </div>
            </section>
            <FeaturedCampaigns />
          </main>
        );
      case 'faq':
        return <FAQ />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onGetStarted={handleGetStarted} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderCurrentPage()}
      <Footer />
    </div>
  );
}

export default App;