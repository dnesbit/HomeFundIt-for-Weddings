import React from 'react';

const AsSeenIn: React.FC = () => {
  const mediaLogos = [
    'CNBC',
    'MarketWatch',
    'Realtor Magazine',
    'The Knot',
    'Brides',
    'Wedding Wire'
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-body-md font-medium text-neutral-500 mb-12">
            Featured In
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-12 items-center">
            {mediaLogos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center h-12 text-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer"
              >
                <span className="font-semibold text-body-lg">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AsSeenIn;