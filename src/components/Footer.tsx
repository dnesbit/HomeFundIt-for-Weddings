import React from 'react';
import { Heart, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 text-neutral-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Heart className="h-7 w-7 text-primary-500 fill-current" />
              <span className="text-heading-sm">
                <span className="text-primary-500">Home</span>
                <span className="text-accent-500">Fund</span>
                <span className="text-white">It</span>
              </span>
            </div>
            <p className="text-body-sm text-neutral-400 leading-relaxed pr-4">
              The first online platform for couples to crowdfund their dream home as part of their wedding registry.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold text-body-md mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-body-sm text-neutral-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="text-body-sm text-neutral-400 hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#" className="text-body-sm text-neutral-400 hover:text-white transition-colors">Wedding Grant</a></li>
              <li><a href="#" className="text-body-sm text-neutral-400 hover:text-white transition-colors">Success Stories</a></li>
              <li><a href="#" className="text-body-sm text-neutral-400 hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-body-md mb-4">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-body-sm text-neutral-400 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="text-body-sm text-neutral-400 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-body-sm text-neutral-400 hover:text-white transition-colors">Web Accessibility</a></li>
              <li><a href="#" className="text-body-sm text-neutral-400 hover:text-white transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="text-body-sm text-neutral-400 hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-body-md mb-4">Get In Touch</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary-500" />
                <span className="text-body-sm text-neutral-400">1-800-555-HOME</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-primary-500" />
                <span className="text-body-sm text-neutral-400">hello@homefundit.com</span>
              </div>
            </div>

            <div className="flex space-x-4">
              <a href="#" className="text-body-sm text-neutral-400 hover:text-white transition-colors">Facebook</a>
              <a href="#" className="text-body-sm text-neutral-400 hover:text-white transition-colors">Instagram</a>
              <a href="#" className="text-body-sm text-neutral-400 hover:text-white transition-colors">Twitter</a>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-12 pt-8">
          <div className="text-center text-neutral-500">
            <p className="text-body-sm mb-2">
              © 2025 HomeFundIt. All rights reserved. Licensed by CMG Financial Services.
            </p>
            <p className="text-body-sm">
              NMLS ID: 1820 | Equal Housing Opportunity | CMG Financial Services, Inc. (NMLS ID: 1820)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;