import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    questionType: 'general',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <main className="pt-16">
      <section className="bg-neutral-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-display-sm md:text-display-lg text-neutral-950 mb-6">
              Get in Touch
            </h1>
            <p className="text-body-lg text-neutral-600 leading-relaxed mb-10">
              Have questions about creating your wedding home fund? We're here to help you turn your special day into a home-buying celebration.
            </p>
            <div className="bg-neutral-100 border border-neutral-200 rounded-card p-6 inline-block">
              <p className="text-neutral-950 font-medium text-body-md">
                💡 Check our <a href="#" className="underline hover:text-blue-900">FAQ section</a> first - you might find your answer there!
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-display-sm text-neutral-950 mb-8">
                Send us a Message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-body-sm font-medium text-neutral-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-950 focus:border-neutral-950 text-body-md"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-950 focus:border-neutral-950 text-body-md"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-950 focus:border-neutral-950 text-body-md"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="questionType" className="block text-sm font-medium text-gray-700 mb-2">
                      Question Type
                    </label>
                    <select
                      id="questionType"
                      name="questionType"
                      value={formData.questionType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-neutral-950 focus:border-neutral-950 text-body-md"
                    >
                      <option value="general">General Questions</option>
                      <option value="wedding">Wedding Registry</option>
                      <option value="campaign">Campaign Setup</option>
                      <option value="technical">Technical Issues</option>
                      <option value="loan">Loan Officer Support</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="Tell us how we can help you with your wedding home fund..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="btn-primary w-full min-h-[52px] text-body-lg font-semibold"
                >
                  Send Message
                </button>
              </form>
            </div>

            <div>
              <h2 className="text-display-sm text-neutral-950 mb-8">
                Other Ways to Reach Us
              </h2>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-neutral-950" />
                  </div>
                  <div>
                    <h3 className="text-body-lg font-semibold text-neutral-950 mb-2">Phone Support</h3>
                    <p className="text-body-md text-neutral-600 mb-2">
                      Speak directly with our wedding home fund specialists
                    </p>
                    <p className="text-neutral-950 font-semibold text-body-lg">1-800-555-HOME</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-neutral-950" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Support</h3>
                    <p className="text-gray-600 mb-2">
                      Get detailed answers to your questions via email
                    </p>
                    <p className="text-neutral-950 font-semibold text-body-md">hello@homefundit.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Business Hours</h3>
                    <div className="text-gray-600 space-y-1">
                      <p>Monday - Friday: 8:00 AM - 8:00 PM EST</p>
                      <p>Saturday: 9:00 AM - 5:00 PM EST</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Corporate Office</h3>
                    <div className="text-gray-600">
                      <p>CMG Financial Services</p>
                      <p>123 Wedding Way, Suite 100</p>
                      <p>San Ramon, CA 94583</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response Time Promise */}
              <div className="mt-12 bg-neutral-100 rounded-card p-6">
                <h3 className="text-body-lg font-semibold text-neutral-950 mb-2">
                  Our Response Time Promise
                </h3>
                <p className="text-body-md text-neutral-600">
                  We respond to all inquiries within 24 hours during business days. 
                  For urgent wedding-related questions, call us directly for immediate assistance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-body-sm text-neutral-500">
            <p className="mb-2">
              CMG Financial Services, Inc. NMLS ID: 1820 | Equal Housing Opportunity
            </p>
            <p>
              Licensed to do business in all 50 states. Visit NMLS Consumer Access for licensing information.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;