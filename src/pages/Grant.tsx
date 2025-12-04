import React from 'react';
import { Gift, DollarSign, GraduationCap, CheckCircle, ArrowRight } from 'lucide-react';

const Grant: React.FC = () => {
  const eligibilityRequirements = [
    'First-time home buyer',
    'Complete free home buyer education program',
    'Use CMG Financial or approved partner for mortgage',
    'Property must be primary residence',
    'Meet income and credit requirements'
  ];

  const bonusOpportunities = [
    {
      title: 'Wedding Guest Contributions',
      description: 'Get $2 for every $1 contributed by wedding guests',
      amount: 'Up to $2,000',
      icon: Gift
    },
    {
      title: 'Shop to Save Bonus',
      description: 'Extra money for shopping at participating retailers',
      amount: '$10-$500',
      icon: DollarSign
    },
    {
      title: 'Social Sharing Bonus',
      description: 'Earn $10 for each friend who shares your campaign',
      amount: '$10 per share',
      icon: Gift
    }
  ];

  return (
    <main className="pt-16">
      <section className="bg-neutral-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="w-24 h-24 bg-neutral-950 rounded-xl flex items-center justify-center mx-auto mb-8">
              <Gift className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-display-sm md:text-display-lg text-neutral-950 mb-6">
              $2,000 Wedding Home Grant
            </h1>
            <p className="text-body-lg text-neutral-600 leading-relaxed mb-10">
              First-time home buyers can receive up to $2,000 in matching funds when wedding guests contribute to their home fund. 
              Turn your wedding celebration into a down payment celebration!
            </p>
            <div className="card p-8 inline-block">
              <div className="text-heading-xl font-bold text-neutral-950 mb-2">
                $2 for every $1
              </div>
              <div className="text-body-md text-neutral-600">
                contributed by wedding guests
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-display-sm md:text-display-md text-neutral-950 mb-6">
              How the Wedding Grant Works
            </h2>
            <p className="text-body-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              CMG Financial and our partners contribute matching funds to help couples achieve their homeownership dreams
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {bonusOpportunities.map((opportunity, index) => {
              const Icon = opportunity.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {opportunity.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {opportunity.description}
                  </p>
                  <div className="text-2xl font-bold text-emerald-600">
                    {opportunity.amount}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Example Calculation */}
          <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Grant Example
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">$1,000</div>
                <div className="text-gray-600">Wedding guest contributions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-gray-500 mb-2">+</div>
                <div className="text-4xl font-bold text-emerald-600 mb-2">$2,000</div>
                <div className="text-gray-600">Matching grant funds</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-gray-500 mb-2">=</div>
                <div className="text-4xl font-bold text-gray-900 mb-2">$3,000</div>
                <div className="text-gray-600">Total toward your home</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility Requirements */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Grant Eligibility
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our wedding home grant is designed to help first-time buyers achieve their homeownership dreams. 
                Here are the requirements to qualify:
              </p>
              <div className="space-y-4">
                {eligibilityRequirements.map((requirement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0" />
                    <span className="text-lg text-gray-700">{requirement}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="text-center mb-6">
                <GraduationCap className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Free Home Buyer Education
                </h3>
                <p className="text-gray-600">
                  Complete our comprehensive home buyer education program to qualify for the grant and gain valuable knowledge for your home buying journey.
                </p>
              </div>
              
              <div className="space-y-3 mb-6 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span>Online self-paced course</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span>Certificate upon completion</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span>Covers budgeting, mortgages, and closing</span>
                </div>
              </div>
              
              <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-full font-medium hover:bg-blue-700 transition-colors">
                Start Free Course
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Claim Your Wedding Grant?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Start your home fund campaign today and let your wedding guests help you build your future together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-emerald-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-50 transition-colors inline-flex items-center justify-center">
              Create Home Fund
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button className="border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Grant;