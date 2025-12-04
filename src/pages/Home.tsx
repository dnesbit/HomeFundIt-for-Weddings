import React from 'react';
import Hero from '../components/Hero';
import GrantPromo from '../components/GrantPromo';
import ValuePropositions from '../components/ValuePropositions';
import AsSeenIn from '../components/AsSeenIn';
import WebinarPromo from '../components/WebinarPromo';
import FeaturedCampaigns from '../components/FeaturedCampaigns';

interface HomeProps {
  onGetStarted: () => void;
}

const Home: React.FC<HomeProps> = ({ onGetStarted }) => {
  return (
    <main>
      <Hero onGetStarted={onGetStarted} />
      <GrantPromo />
      <ValuePropositions />
      <AsSeenIn />
      <FeaturedCampaigns />
      <WebinarPromo />
    </main>
  );
};

export default Home;