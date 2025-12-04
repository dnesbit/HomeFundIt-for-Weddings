import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';

const FAQ: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('general');
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { key: 'general', name: 'General Questions' },
    { key: 'wedding', name: 'Wedding Registry' },
    { key: 'campaign', name: 'Campaign Management' },
    { key: 'financial', name: 'Money & Taxes' }
  ];

  const faqData = {
    general: [
      {
        id: 'gen-1',
        question: 'How is HomeFundIt different from other crowdfunding platforms?',
        answer: 'HomeFundIt is exclusively designed for home down-payment funding and wedding registries. Unlike generic crowdfunding sites, we integrate directly with wedding registries and work with mortgage lenders. We also allow non-relatives like friends, co-workers, and wedding guests to contribute via debit/credit cards without tedious offline paperwork.'
      },
      {
        id: 'gen-2',
        question: 'Can anyone use HomeFundIt?',
        answer: 'HomeFundIt is available to any U.S. resident buying a primary residence. Our platform works with any loan program funded by CMG Financial or our joint-venture partners. You don\'t need to be married - engaged couples, single buyers, and anyone planning to purchase a home can create a campaign.'
      },
      {
        id: 'gen-3',
        question: 'Is there a limit to how much I can raise?',
        answer: 'There is no limit to how much your campaign can raise, and there\'s no deadline to complete it. However, individual contributors are limited to $5,000 per person to stay within gift tax exclusion limits.'
      }
    ],
    wedding: [
      {
        id: 'wed-1',
        question: 'How do I add my Home Fund to my wedding registry?',
        answer: 'You can easily link your HomeFundIt campaign to existing wedding registry sites like Zola, The Knot, or any other platform. Simply add the link to your registry description or as a separate item. Many couples joke that their guests prefer helping them get a house rather than buying them a fancy toaster!'
      },
      {
        id: 'wed-2',
        question: 'Can wedding guests contribute without creating accounts?',
        answer: 'Yes! Wedding guests can contribute directly using their debit or credit cards without creating accounts or dealing with complicated paperwork. The process is as simple as buying a wedding gift online.'
      },
      {
        id: 'wed-3',
        question: 'How much can each wedding guest contribute?',
        answer: 'Each guest can contribute up to $5,000 without any fees or tax implications. This limit helps stay within annual gift tax exclusions while allowing meaningful contributions toward your home purchase.'
      }
    ],
    campaign: [
      {
        id: 'camp-1',
        question: 'What makes a successful campaign?',
        answer: 'Successful campaigns have three key elements: a great photo (preferably of you as a couple), a personal story explaining your home-buying dreams, and active sharing with your network. The more personal and authentic your story, the more likely people are to contribute.'
      },
      {
        id: 'camp-2',
        question: 'How do I manage the funds that are raised?',
        answer: 'Funds are securely held in our payment processor account until your home purchase is complete. You\'ll work with your loan officer to coordinate the fund transfer at closing. We provide guidance on timing and documentation needed for your mortgage application.'
      },
      {
        id: 'camp-3',
        question: 'Can I track who contributed to my campaign?',
        answer: 'Yes! You\'ll have access to a complete list of contributors and their contribution amounts. This makes it easy to send personalized thank-you notes and track your progress toward your home-buying goal.'
      }
    ],
    financial: [
      {
        id: 'fin-1',
        question: 'Are there any fees for donors or recipients?',
        answer: 'No! There are no fees for donors when they contribute, and no fees for you as the recipient. HomeFundIt covers all processing costs to make home funding accessible to everyone.'
      },
      {
        id: 'fin-2',
        question: 'What about taxes on gift donations?',
        answer: 'Gift donations are generally not taxable to donors or recipients under current gift tax exclusions. Individual contributors can give up to $5,000 without tax implications. However, we recommend consulting with a tax professional for your specific situation.'
      },
      {
        id: 'fin-3',
        question: 'How does the $2,000 wedding grant work?',
        answer: 'First-time buyers receive $2 for every $1 contributed by wedding guests, up to $2,000 total. You can also earn bonus money through our Shop to Save program and by sharing your campaign on social media ($10 per share). This matching program is funded by CMG Financial and our partners.'
      }
    ]
  };

  const toggleItem = (itemId: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(itemId)) {
      newOpenItems.delete(itemId);
    } else {
      newOpenItems.add(itemId);
    }
    setOpenItems(newOpenItems);
  };

  const filteredFAQs = searchTerm 
    ? Object.entries(faqData).flatMap(([category, items]) => 
        items.filter(item => 
          item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.answer.toLowerCase().includes(searchTerm.toLowerCase())
        ).map(item => ({ ...item, category }))
      )
    : faqData[activeCategory as keyof typeof faqData] || [];

  return (
    <main className="pt-16">
      <section className="bg-neutral-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-display-sm md:text-display-lg text-neutral-950 mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-body-lg text-neutral-600 leading-relaxed mb-10">
              Get answers to the most common questions about using HomeFundIt for your wedding home fund campaign.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
              <input
                type="text"
                placeholder="Search FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-button focus:ring-2 focus:ring-neutral-950 focus:border-neutral-950 text-body-md"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Category Navigation */}
            {!searchTerm && (
              <div className="lg:w-1/4">
                <div className="sticky top-24">
                  <h3 className="text-body-lg font-semibold text-neutral-950 mb-4">Categories</h3>
                  <nav className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.key}
                        onClick={() => setActiveCategory(category.key)}
                        className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors text-body-md ${
                          activeCategory === category.key
                            ? 'bg-neutral-100 text-neutral-950 border-l-4 border-neutral-950'
                            : 'text-neutral-600 hover:bg-neutral-50'
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </nav>
                </div>
              </div>
            )}

            {/* FAQ Content */}
            <div className={searchTerm ? 'w-full' : 'lg:w-3/4'}>
              <div className="space-y-4">
                {searchTerm && filteredFAQs.length > 0 && (
                  <p className="text-neutral-600 text-body-md mb-6">
                    Found {filteredFAQs.length} result{filteredFAQs.length !== 1 ? 's' : ''} for "{searchTerm}"
                  </p>
                )}
                
                {filteredFAQs.map((item) => (
                  <div
                    key={item.id}
                    className="card"
                  >
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-neutral-50 transition-colors rounded-card"
                    >
                      <h3 className="text-body-lg font-semibold text-neutral-950 pr-4">
                        {item.question}
                      </h3>
                      {openItems.has(item.id) ? (
                        <ChevronUp className="h-5 w-5 text-neutral-500 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-neutral-500 flex-shrink-0" />
                      )}
                    </button>
                    
                    {openItems.has(item.id) && (
                      <div className="px-6 pb-4">
                        <div className="border-t border-neutral-100 pt-4">
                          <p className="text-body-md text-neutral-600 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                
                {filteredFAQs.length === 0 && searchTerm && (
                  <div className="text-center py-12">
                    <p className="text-neutral-500 text-body-lg">
                      No FAQs found for "{searchTerm}". Try a different search term.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-display-sm text-neutral-950 mb-6">
            Still Have Questions?
          </h2>
          <p className="text-body-lg text-neutral-600 mb-10 max-w-2xl mx-auto">
            Our wedding home fund specialists are here to help you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary min-h-[52px] px-8 text-body-lg font-semibold">
              Contact Support
            </button>
            <button className="btn-secondary min-h-[52px] px-8 text-body-lg font-semibold">
              Schedule a Call
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FAQ;