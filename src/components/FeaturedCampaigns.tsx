import React, { useState } from 'react';
import { Share2, ShoppingBag, Heart, Users } from 'lucide-react';

const FeaturedCampaigns: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'campaigns' | 'testimonials'>('campaigns');

  const campaigns = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
      title: 'Sarah & Michael\'s Dream Home',
      couple: 'Sarah & Michael',
      story: 'We\'re getting married next spring and dreaming of buying our first home together.',
      raised: 12750,
      goal: 25000,
      contributors: 43,
      shares: 127
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
      title: 'Emma & David\'s New Beginning',
      couple: 'Emma & David',
      story: 'After years of saving, we\'re so close to our down payment goal!',
      raised: 18900,
      goal: 30000,
      contributors: 67,
      shares: 89
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/1024967/pexels-photo-1024967.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
      title: 'Jessica & Ryan\'s Family Home',
      couple: 'Jessica & Ryan',
      story: 'We can\'t wait to start our family in a home of our own.',
      raised: 8500,
      goal: 20000,
      contributors: 28,
      shares: 156
    }
  ];

  const testimonials = [
    {
      id: 1,
      title: 'How We Bought Our Dream Home',
      couple: 'Maria & James',
      videoId: 'dQw4w9WgXcQ'
    },
    {
      id: 2,
      title: 'Wedding Guests Helped Us Buy Our Home',
      couple: 'Ashley & Tom',
      videoId: 'dQw4w9WgXcQ'
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getProgressPercentage = (raised: number, goal: number) => {
    return Math.min((raised / goal) * 100, 100);
  };

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-6xl font-bold text-neutral-950 mb-6 leading-tight">
            Real couples,
            <span className="block text-primary-500">real success stories</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            See how couples are turning their wedding celebrations into home-buying success stories
          </p>
        </div>

        <div className="flex justify-center mb-16">
          <div className="bg-neutral-100 rounded-button p-1.5">
            <button
              onClick={() => setActiveTab('campaigns')}
              className={`px-8 py-3.5 rounded-button font-semibold transition-all text-base ${
                activeTab === 'campaigns'
                  ? 'bg-neutral-950 text-white shadow-medium'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              Active Campaigns
            </button>
            <button
              onClick={() => setActiveTab('testimonials')}
              className={`px-8 py-3.5 rounded-button font-semibold transition-all text-base ${
                activeTab === 'testimonials'
                  ? 'bg-neutral-950 text-white shadow-medium'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              Success Stories
            </button>
          </div>
        </div>

        {activeTab === 'campaigns' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {campaigns.map((campaign, index) => (
              <div
                key={campaign.id}
                className="group cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Large image card */}
                <div className="relative overflow-hidden rounded-3xl mb-6">
                  <div className="aspect-[3/4]">
                    <img
                      src={campaign.image}
                      alt={campaign.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent"></div>

                    {/* Floating stats */}
                    <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-medium">
                      <div className="flex items-center space-x-2">
                        <Users className="h-5 w-5 text-neutral-950" />
                        <span className="font-bold text-neutral-950">{campaign.contributors}</span>
                      </div>
                      <div className="text-xs text-neutral-600 mt-1">supporters</div>
                    </div>

                    {/* Content overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {campaign.couple}
                      </h3>
                      <p className="text-white/90 text-sm mb-4">
                        {campaign.story}
                      </p>

                      {/* Progress bar */}
                      <div className="bg-white/20 backdrop-blur-sm rounded-full h-2 mb-2">
                        <div
                          className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${getProgressPercentage(campaign.raised, campaign.goal)}%` }}
                        ></div>
                      </div>

                      <div className="flex justify-between items-center text-white">
                        <span className="font-bold text-lg">{formatCurrency(campaign.raised)}</span>
                        <span className="text-sm text-white/80">of {formatCurrency(campaign.goal)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-3">
                  <button className="btn-primary flex-1 hover:scale-105 transition-transform">
                    <Heart className="h-4 w-4 mr-2" />
                    Support
                  </button>
                  <button className="btn-secondary px-4 hover:scale-105 transition-transform">
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'testimonials' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-3xl bg-neutral-100 aspect-video mb-6 hover:shadow-large transition-shadow">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-neutral-950 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                        <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </div>
                      <h4 className="text-xl font-bold text-neutral-950 mb-2">{testimonial.title}</h4>
                      <p className="text-neutral-600">{testimonial.couple}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedCampaigns;
