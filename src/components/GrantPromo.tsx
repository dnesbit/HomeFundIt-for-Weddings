import React from 'react';
import { Gift, ArrowRight } from 'lucide-react';

const GrantPromo: React.FC = () => {
  return (
    <section className="bg-neutral-950 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <Gift className="h-6 w-6 text-primary-500" />
            <div>
              <span className="text-body-lg font-semibold text-white">
                $2,000 Wedding Grant for First-Time Buyers!
              </span>
              <span className="block md:inline md:ml-2 text-neutral-400 text-body-sm">
                Get $2 for every $1 your guests contribute
              </span>
            </div>
          </div>

          <div className="flex space-x-3">
            <button className="btn-primary bg-white text-neutral-950 hover:bg-neutral-100">
              Sign Up
            </button>
            <button className="btn-secondary bg-transparent text-white border-neutral-600 hover:bg-white/10 hover:border-neutral-500">
              Learn More
              <ArrowRight className="ml-1 h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrantPromo;