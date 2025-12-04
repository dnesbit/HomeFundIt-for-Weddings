import React from 'react';
import { Heart, ShoppingBag, Gift, ArrowRight } from 'lucide-react';

const ValuePropositions: React.FC = () => {
  return (
    <>
      {/* Section 1: Wedding Home Fund - Image Right */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center px-4 py-2 rounded-button bg-primary-50 text-primary-600 text-sm font-semibold mb-6">
                <Heart className="h-4 w-4 mr-2" />
                Wedding Registry
              </div>
              <h2 className="text-5xl lg:text-6xl font-bold text-neutral-950 mb-6 leading-tight">
                Your guests give.
                <span className="block text-primary-500">You get a home.</span>
              </h2>
              <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
                Create a beautiful campaign page where wedding guests contribute to your down payment instead of traditional gifts. Share your love story and watch your dream come true.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <span className="ml-3 text-lg text-neutral-600">Beautiful, personalized campaign pages</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <span className="ml-3 text-lg text-neutral-600">Zero fees for your generous guests</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <span className="ml-3 text-lg text-neutral-600">Up to $5,000 per guest contribution</span>
                </li>
              </ul>
              <button className="btn-primary group min-h-[56px] px-10 text-lg font-semibold hover:scale-105 transition-transform">
                Create Your Fund
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-large">
                  <img
                    src="https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
                    alt="Couple looking at their new home"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-500 rounded-3xl -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Shop to Save - Image Left with Color Block */}
      <section className="py-24 bg-accent-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-large">
                  <img
                    src="https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
                    alt="Happy couple shopping online"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute top-8 right-8 bg-white rounded-2xl p-6 shadow-medium">
                  <div className="text-4xl font-bold text-accent-500 mb-1">7.5%</div>
                  <div className="text-sm text-neutral-600">Cash back</div>
                </div>
              </div>
            </div>
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-button bg-accent-100 text-accent-600 text-sm font-semibold mb-6">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Shop to Save
              </div>
              <h2 className="text-5xl lg:text-6xl font-bold text-neutral-950 mb-6 leading-tight">
                Shop smart.
                <span className="block text-accent-500">Save faster.</span>
              </h2>
              <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
                Earn money toward your home when you shop at over 1,000 participating retailers. Every purchase automatically adds to your down payment fund.
              </p>
              <div className="bg-white rounded-2xl p-6 mb-8">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-3xl font-bold text-neutral-950 mb-1">1,000+</div>
                    <div className="text-sm text-neutral-600">Partner retailers</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-neutral-950 mb-1">1-50%</div>
                    <div className="text-sm text-neutral-600">Cash back range</div>
                  </div>
                </div>
              </div>
              <button className="btn-primary group min-h-[56px] px-10 text-lg font-semibold hover:scale-105 transition-transform">
                Browse Retailers
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Wedding Grant - Centered with Bold Visual */}
      <section className="py-32 bg-neutral-950 overflow-hidden relative">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="max-w-6xl mx-auto px-6 sm:px-12 text-center relative z-10">
          <div className="inline-flex items-center px-4 py-2 rounded-button bg-white/10 text-white text-sm font-semibold mb-8">
            <Gift className="h-4 w-4 mr-2" />
            Special Grant Program
          </div>
          <h2 className="text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight">
            Get $2 for every $1
            <span className="block text-primary-500">your guests contribute</span>
          </h2>
          <p className="text-2xl text-neutral-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            First-time buyers receive up to $2,000 in matching funds. Turn your wedding celebration into a powerful home-buying opportunity.
          </p>

          {/* Visual Grant Calculator */}
          <div className="bg-white rounded-3xl p-8 md:p-12 max-w-4xl mx-auto mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="text-center">
                <div className="text-5xl font-bold text-neutral-950 mb-2">$1,000</div>
                <div className="text-neutral-600">Guest gifts</div>
              </div>
              <div className="text-center">
                <div className="text-6xl mb-4">+</div>
                <div className="text-5xl font-bold text-primary-500 mb-2">$2,000</div>
                <div className="text-neutral-600">Our match</div>
              </div>
              <div className="text-center">
                <div className="text-6xl mb-4">=</div>
                <div className="text-5xl font-bold text-neutral-950 mb-2">$3,000</div>
                <div className="text-neutral-600">Total raised</div>
              </div>
            </div>
          </div>

          <button className="btn-primary bg-white text-neutral-950 hover:bg-neutral-100 group min-h-[56px] px-12 text-lg font-semibold hover:scale-105 transition-transform">
            Learn About the Grant
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </>
  );
};

export default ValuePropositions;
