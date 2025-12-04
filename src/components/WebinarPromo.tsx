import React from 'react';
import { Play, Clock, Users } from 'lucide-react';

const WebinarPromo: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="card p-12 md:p-16">
            <div className="w-20 h-20 bg-neutral-950 rounded-xl flex items-center justify-center mx-auto mb-8">
              <Play className="h-10 w-10 text-white fill-current" />
            </div>

            <h2 className="text-display-sm md:text-display-md text-neutral-950 mb-6">
              Free Wedding Home Fund Webinar
            </h2>

            <p className="text-body-lg text-neutral-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              Learn how to turn your wedding registry into a home-buying powerhouse.
              Watch our on-demand webinar and discover the secrets to successful home fund campaigns.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 mb-10">
              <div className="flex items-center space-x-2 text-neutral-600">
                <Clock className="h-5 w-5 text-neutral-950" />
                <span className="text-body-md">45 minutes</span>
              </div>
              <div className="flex items-center space-x-2 text-neutral-600">
                <Users className="h-5 w-5 text-neutral-950" />
                <span className="text-body-md">10,000+ couples watched</span>
              </div>
            </div>

            <button className="btn-primary min-h-[52px] px-8 text-body-lg font-semibold mx-auto">
              <Play className="mr-2 h-5 w-5" />
              Watch Free Webinar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebinarPromo;