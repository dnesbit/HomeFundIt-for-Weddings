import React, { useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationItems = [
    { name: 'How it works', key: 'how-it-works' },
    { name: 'Wedding Grant', key: 'grant' },
    { name: 'Campaigns', key: 'campaigns' },
    { name: 'FAQ', key: 'faq' },
    { name: 'Contact', key: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[72px]">
          <div
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <Heart className="h-7 w-7 text-primary-500 fill-current transition-transform group-hover:scale-110" />
            <span className="text-heading-md">
              <span className="text-primary-500">Home</span>
              <span className="text-accent-500">Fund</span>
              <span className="text-neutral-950">It</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <button
                key={item.key}
                onClick={() => onNavigate(item.key)}
                className={`px-4 py-2 text-body-md font-medium rounded-lg transition-all relative ${
                  currentPage === item.key
                    ? 'text-neutral-950'
                    : 'text-neutral-600 hover:text-neutral-950 hover:bg-neutral-50'
                }`}
              >
                {item.name}
                {currentPage === item.key && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-neutral-950 rounded-full"></span>
                )}
              </button>
            ))}
            <button className="btn-primary ml-4">
              Log in
            </button>
          </nav>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-neutral-950 p-2 hover:bg-neutral-50 rounded-lg transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-neutral-200 bg-white py-4">
            <div className="space-y-1">
              {navigationItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    onNavigate(item.key);
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-3 text-body-md font-medium rounded-lg transition-colors ${
                    currentPage === item.key
                      ? 'text-neutral-950 bg-neutral-100'
                      : 'text-neutral-600 hover:text-neutral-950 hover:bg-neutral-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-4">
                <button className="btn-primary w-full">
                  Log in
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;