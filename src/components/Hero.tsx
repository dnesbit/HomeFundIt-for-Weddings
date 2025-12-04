import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <section className="relative overflow-hidden bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[90vh]">
          {/* Left side - Content */}
          <div className="relative z-10 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-20 lg:py-32">
            <div className="max-w-xl">
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-neutral-950 mb-8 leading-[0.95] tracking-tight">
                Your dream
                <span className="block text-primary-500">home starts</span>
                <span className="block">here</span>
              </h1>

              <p className="text-xl sm:text-2xl text-neutral-600 mb-12 leading-relaxed">
                Turn your wedding registry into a down payment fund. Let loved ones invest in your future, not another toaster.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <button
                  onClick={onGetStarted}
                  className="btn-primary group min-h-[56px] px-10 text-lg font-semibold hover:scale-105 transition-transform"
                >
                  Start Your Fund
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button className="btn-secondary min-h-[56px] px-10 text-lg font-semibold hover:scale-105 transition-transform">
                  Watch Demo
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-neutral-200">
                <div>
                  <div className="text-3xl font-bold text-neutral-950 mb-1">$0</div>
                  <div className="text-sm text-neutral-600">Fees for guests</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-neutral-950 mb-1">$5K</div>
                  <div className="text-sm text-neutral-600">Per guest max</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-neutral-950 mb-1">$2K</div>
                  <div className="text-sm text-neutral-600">Match grant</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative lg:absolute lg:right-0 lg:top-0 lg:h-full lg:w-1/2">
            <div className="relative h-full min-h-[400px] lg:min-h-full">
              <img
                src="https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1400&fit=crop"
                alt="Happy couple celebrating"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Accent overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-primary-500/20 to-transparent"></div>

              {/* Floating stats card */}
              <div className="absolute bottom-8 left-8 right-8 lg:left-auto lg:right-8 lg:w-72 bg-white rounded-2xl p-6 shadow-large">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm text-neutral-600 mb-1">Sarah & Michael</div>
                    <div className="text-2xl font-bold text-neutral-950">$18,750</div>
                  </div>
                  <div className="text-sm text-neutral-600">raised</div>
                </div>
                <div className="w-full bg-neutral-200 rounded-full h-2">
                  <div className="bg-primary-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
                <div className="text-xs text-neutral-600 mt-2">75% of $25,000 goal</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
