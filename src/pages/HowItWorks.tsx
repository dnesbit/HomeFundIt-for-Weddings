import React from 'react';
import { Heart, Users, ShoppingBag, Gift, ArrowRight, CheckCircle } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: 1,
      title: 'Create Your Wedding Home Fund',
      description: 'Set up your beautiful campaign page with your love story, engagement photos, and home-buying goals. Choose your funding milestones and share your dreams with guests.',
      icon: Heart,
      color: 'emerald'
    },
    {
      number: 2,
      title: 'Connect with Our Loan Officer',
      description: 'Get matched with a dedicated loan officer who specializes in gift funds and first-time buyer programs. They\'ll guide you through the entire home-buying process.',
      icon: Users,
      color: 'blue'
    },
    {
      number: 3,
      title: 'Share with Your Wedding Guests',
      description: 'Add your Home Fund link to wedding invitations, registries, and websites. Guests can contribute up to $5,000 each without any fees or complicated paperwork.',
      icon: Gift,
      color: 'emerald'
    }
  ];

  const benefits = [
    'No fees for donors or recipients',
    'Up to $5,000 per guest contribution',
    '$2,000 matching grant for first-time buyers',
    'Integration with existing wedding registries',
    'Professional loan officer support',
    'Secure fund management until closing'
  ];

  return (
    <main className="pt-16">
      <section className="bg-neutral-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-display-sm md:text-display-lg text-neutral-950 mb-6">
              The First Wedding Registry Platform for
              <span className="text-primary-500"> Home Funding</span>
            </h1>
            <p className="text-body-lg text-neutral-600 leading-relaxed mb-10">
              Created by mortgage professionals, HomeFundIt transforms your wedding celebration into a home-buying opportunity. 
              Let your guests contribute to your future instead of giving traditional gifts you'll never use.
            </p>
            <button className="btn-primary min-h-[52px] px-8 text-body-lg font-semibold">
              Start Your Home Fund Today
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-display-sm md:text-display-md text-neutral-950 mb-6">
              How It Works
            </h2>
            <p className="text-body-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Three simple steps to turn your wedding into a home-buying celebration
            </p>
          </div>

          <div className="space-y-16">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 1;
              
              return (
                <div key={step.number} className={`flex flex-col ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}>
                  {/* Content */}
                  <div className="flex-1 space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white bg-neutral-950">
                        {step.number}
                      </div>
                      <h3 className="text-heading-lg md:text-heading-xl text-neutral-950">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-body-lg text-neutral-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 rounded-card bg-neutral-100 flex items-center justify-center">
                      <Icon className="h-16 w-16 text-neutral-950" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-display-sm md:text-display-md text-neutral-950 mb-8">
                Why Choose HomeFundIt for Your Wedding Registry?
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-neutral-950 flex-shrink-0" />
                    <span className="text-body-lg text-neutral-600">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="card p-12">
              <div className="text-center">
                <div className="w-20 h-20 bg-neutral-950 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <ShoppingBag className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-heading-lg text-neutral-950 mb-4">
                  Shop to Save Program
                </h3>
                <p className="text-body-md text-neutral-600 mb-6">
                  Earn money toward your home by shopping at over 1,000 participating retailers. 
                  Get 1-50% back on purchases (average 7.5%) automatically added to your home fund.
                </p>
                <button className="btn-primary">
                  Browse Retailers
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-display-sm md:text-display-md text-white mb-6">
            Ready to Start Your Home Fund?
          </h2>
          <p className="text-body-lg text-neutral-300 mb-10 max-w-2xl mx-auto">
            Join thousands of couples who have successfully funded their dream homes through their wedding celebrations.
          </p>
          <button className="btn-primary bg-white text-neutral-950 hover:bg-neutral-100 min-h-[52px] px-8 text-body-lg font-semibold inline-flex items-center">
            Get Started Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </section>
    </main>
  );
};

export default HowItWorks;