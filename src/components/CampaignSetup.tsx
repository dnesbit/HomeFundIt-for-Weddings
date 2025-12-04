import React, { useState } from 'react';
import { Heart, Upload, Target, Users, Share2, ArrowRight, CheckCircle, Camera, Gift, ArrowLeft } from 'lucide-react';

interface CampaignSetupProps {
  onComplete: () => void;
  onBackToHome: () => void;
}

const CampaignSetup: React.FC<CampaignSetupProps> = ({ onComplete, onBackToHome }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    coupleNames: '',
    weddingDate: '',
    story: '',
    goal: '',
    milestones: [
      { name: 'Down Payment Fund', amount: '', description: 'Help us secure our dream home with this essential down payment contribution' }
    ],
    photos: [] as string[]
  });

  const steps = [
    { number: 1, title: 'Your Love Story', icon: Heart, description: 'Share your journey together' },
    { number: 2, title: 'Set Your Goal', icon: Target, description: 'Define your home funding target' },
    { number: 3, title: 'Create Milestones', icon: Gift, description: 'Break down your funding goals' },
    { number: 4, title: 'Share & Launch', icon: Share2, description: 'Get your campaign live' }
  ];

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const addMilestone = () => {
    setFormData({
      ...formData,
      milestones: [...formData.milestones, { name: '', amount: '', description: '' }]
    });
  };

  const updateMilestone = (index: number, field: string, value: string) => {
    const updatedMilestones = formData.milestones.map((milestone, i) => 
      i === index ? { ...milestone, [field]: value } : milestone
    );
    setFormData({ ...formData, milestones: updatedMilestones });
  };

  const removeMilestone = (index: number) => {
    if (formData.milestones.length > 1) {
      const updatedMilestones = formData.milestones.filter((_, i) => i !== index);
      setFormData({ ...formData, milestones: updatedMilestones });
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-blue-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-emerald-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tell Your Love Story</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">Share your journey and dreams with family and friends who want to help you build your future together</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Couple Names *
                </label>
                <input
                  type="text"
                  value={formData.coupleNames}
                  onChange={(e) => setFormData({ ...formData, coupleNames: e.target.value })}
                  placeholder="Sarah & Michael"
                  className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Wedding Date
                </label>
                <input
                  type="date"
                  value={formData.weddingDate}
                  onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
                  className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Your Love Story & Home Dreams *
              </label>
              <textarea
                rows={6}
                value={formData.story}
                onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                placeholder="Tell your wedding guests about your love story and why you're excited to start your new life together in your first home. Share what makes your relationship special and describe your dream home..."
                className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-lg leading-relaxed"
              />
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-blue-50 border border-emerald-200 rounded-2xl p-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Camera className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-emerald-800 mb-3">📸 Add Your Engagement Photos</h3>
                  <p className="text-emerald-700 mb-4">Beautiful photos make your campaign more personal and engaging. Upload your favorite engagement or couple photos to tell your story visually.</p>
                  <button className="bg-white border border-emerald-300 text-emerald-700 px-6 py-3 rounded-xl font-medium hover:bg-emerald-50 transition-colors">
                    Upload Photos
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <h3 className="font-semibold text-blue-800 mb-3">💡 Tips for a Compelling Story</h3>
              <ul className="text-sm text-blue-700 space-y-2">
                <li>• Share how you met and what makes your relationship special</li>
                <li>• Describe your dream home and the neighborhood you love</li>
                <li>• Explain why homeownership is important to you as a couple</li>
                <li>• Keep it personal and heartfelt - authenticity resonates with guests</li>
                <li>• Mention specific details that make your story unique</li>
              </ul>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-emerald-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Target className="h-10 w-10 text-blue-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Set Your Home Fund Goal</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">How much do you need for your down payment and closing costs? Remember, your wedding guests can contribute up to $5,000 each!</p>
            </div>

            <div className="max-w-md mx-auto">
              <label className="block text-sm font-semibold text-gray-700 mb-3 text-center">
                Total Funding Goal *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-2xl">$</span>
                <input
                  type="number"
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                  placeholder="25000"
                  className="w-full pl-12 pr-4 py-6 text-3xl font-bold border border-gray-300 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-center"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-6 text-center cursor-pointer hover:shadow-lg transition-all duration-300 group">
                <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform">$15,000</div>
                <div className="text-sm font-semibold text-blue-700 mb-1">Starter Home</div>
                <div className="text-xs text-blue-600">3% down on $500k home</div>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 rounded-2xl p-6 text-center cursor-pointer hover:shadow-lg transition-all duration-300 group">
                <div className="text-3xl font-bold text-emerald-600 mb-2 group-hover:scale-110 transition-transform">$25,000</div>
                <div className="text-sm font-semibold text-emerald-700 mb-1">Family Home</div>
                <div className="text-xs text-emerald-600">5% down on $500k home</div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-6 text-center cursor-pointer hover:shadow-lg transition-all duration-300 group">
                <div className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform">$40,000</div>
                <div className="text-sm font-semibold text-blue-700 mb-1">Dream Home</div>
                <div className="text-xs text-blue-600">10% down on $400k home</div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-emerald-50 via-blue-50 to-emerald-50 border border-emerald-200 rounded-2xl p-8">
              <div className="text-center">
                <h3 className="font-bold text-gray-800 mb-4 text-xl">🎁 Wedding Grant Matching Program</h3>
                <p className="text-gray-700 mb-6">
                  As first-time buyers, you'll receive <span className="font-bold text-emerald-600">$2 for every $1</span> your wedding guests contribute, 
                  up to <span className="font-bold text-blue-600">$2,000 additional funding</span> toward your home!
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-emerald-600">$1,000</div>
                    <div className="text-sm text-gray-600">Guest contributions</div>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="text-lg text-gray-500">+</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">$2,000</div>
                    <div className="text-sm text-gray-600">Matching grant</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-blue-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Gift className="h-10 w-10 text-emerald-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Create Funding Milestones</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">Break your goal into meaningful milestones that guests can contribute to. Each milestone becomes a group gift opportunity!</p>
            </div>

            <div className="space-y-6">
              {formData.milestones.map((milestone, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Milestone {index + 1}</h3>
                    {formData.milestones.length > 1 && (
                      <button
                        onClick={() => removeMilestone(index)}
                        className="text-red-500 hover:text-red-700 text-sm font-medium"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Milestone Name *
                      </label>
                      <input
                        type="text"
                        value={milestone.name}
                        onChange={(e) => updateMilestone(index, 'name', e.target.value)}
                        placeholder="Down Payment Fund"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Target Amount *
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                        <input
                          type="number"
                          value={milestone.amount}
                          onChange={(e) => updateMilestone(index, 'amount', e.target.value)}
                          placeholder="10000"
                          className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description for Guests
                    </label>
                    <textarea
                      rows={3}
                      value={milestone.description}
                      onChange={(e) => updateMilestone(index, 'description', e.target.value)}
                      placeholder="Help us secure our dream home with this essential down payment contribution..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={addMilestone}
              className="w-full border-2 border-dashed border-gray-300 rounded-2xl py-6 text-gray-600 hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300 font-medium"
            >
              + Add Another Milestone
            </button>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <h3 className="font-semibold text-blue-800 mb-4">💡 Popular Milestone Ideas</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-blue-700">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Down Payment Fund</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Closing Costs</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Moving Expenses</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Home Inspection</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>First Month's Utilities</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Emergency Home Fund</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-blue-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Share2 className="h-10 w-10 text-blue-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Share Your Wedding Home Fund</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">Your campaign is ready! Get your unique link and start sharing with family and friends</p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 via-blue-50 to-emerald-50 border border-emerald-200 rounded-3xl p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-white fill-current" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">🎉 Your Wedding Home Fund is Live!</h3>
              <p className="text-gray-600 mb-8 text-lg">Share your unique link with wedding guests and watch your home fund grow</p>
              
              <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 shadow-sm">
                <div className="text-sm text-gray-500 mb-2">Your Campaign Link</div>
                <div className="font-mono text-emerald-600 break-all text-lg font-semibold">
                  homefundit.com/wedding/sarah-michael-2025
                </div>
                <button className="mt-4 bg-emerald-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-emerald-700 transition-colors">
                  Copy Link
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <button className="bg-blue-600 text-white px-6 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
                  <Share2 className="mr-2 h-5 w-5" />
                  Share on Social
                </button>
                <button className="bg-emerald-600 text-white px-6 py-4 rounded-xl font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center">
                  <Users className="mr-2 h-5 w-5" />
                  Email Guests
                </button>
                <button className="border border-gray-300 text-gray-700 px-6 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
                  Download QR Code
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                    📧
                  </div>
                  Add to Wedding Invitations
                </h4>
                <p className="text-sm text-gray-600 mb-4">
                  Include your campaign link in wedding invitations, save-the-dates, and wedding websites
                </p>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs text-gray-700 italic leading-relaxed">
                  "Your presence at our wedding is the greatest gift of all. If you'd like to help us start our new life together, we'd be honored if you'd consider contributing to our first home fund at homefundit.com/wedding/sarah-michael-2025"
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                  <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mr-3">
                    🎁
                  </div>
                  Link to Other Registries
                </h4>
                <p className="text-sm text-gray-600 mb-4">
                  Add your home fund to existing registries on Zola, The Knot, and other platforms
                </p>
                <div className="space-y-2">
                  <button className="w-full text-left text-emerald-600 hover:text-emerald-700 font-medium text-sm flex items-center justify-between">
                    <span>Zola Integration Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button className="w-full text-left text-emerald-600 hover:text-emerald-700 font-medium text-sm flex items-center justify-between">
                    <span>The Knot Integration</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl p-8 text-white text-center">
              <h3 className="text-xl font-bold mb-3">🚀 Pro Tips for Success</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div>
                  <div className="font-semibold mb-2">Share Early & Often</div>
                  <div className="opacity-90">Post updates as you reach milestones to keep momentum going</div>
                </div>
                <div>
                  <div className="font-semibold mb-2">Personal Touch</div>
                  <div className="opacity-90">Send personal messages to close family and friends</div>
                </div>
                <div>
                  <div className="font-semibold mb-2">Thank Your Guests</div>
                  <div className="opacity-90">Use our built-in thank-you tools to show appreciation</div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12">
      {/* Back to Home Bar */}
      <div className="bg-white border-b border-gray-200 shadow-sm mb-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBackToHome}
              className="flex items-center space-x-2 text-gray-600 hover:text-emerald-600 transition-colors group"
            >
              <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">Back to Home</span>
            </button>
            <div className="text-sm text-gray-500">
              Create Your Wedding Home Fund
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Steps */}
        <div className="mb-16">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;
              
              return (
                <div key={step.number} className="flex items-center">
                  <div className="text-center">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-semibold mb-3 transition-all duration-300 ${
                      isActive 
                        ? 'bg-gradient-to-br from-emerald-500 to-blue-500 text-white shadow-lg scale-110' 
                        : isCompleted 
                          ? 'bg-gradient-to-br from-emerald-100 to-blue-100 text-emerald-600 shadow-md' 
                          : 'bg-gray-200 text-gray-500'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle className="h-8 w-8" />
                      ) : (
                        <Icon className="h-8 w-8" />
                      )}
                    </div>
                    <div className="hidden md:block">
                      <div className={`text-sm font-semibold mb-1 ${
                        isActive ? 'text-emerald-600' : isCompleted ? 'text-emerald-600' : 'text-gray-500'
                      }`}>
                        Step {step.number}
                      </div>
                      <div className={`text-xs font-medium ${
                        isActive ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {step.title}
                      </div>
                      <div className={`text-xs ${
                        isActive ? 'text-gray-600' : 'text-gray-400'
                      }`}>
                        {step.description}
                      </div>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-20 h-1 mx-6 rounded-full transition-all duration-300 ${
                      isCompleted ? 'bg-gradient-to-r from-emerald-500 to-blue-500' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 mb-8">
          {renderStepContent()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
              currentStep === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:shadow-md'
            }`}
          >
            Previous Step
          </button>
          
          <div className="text-center">
            <div className="text-sm text-gray-500 mb-1">Step {currentStep} of {steps.length}</div>
            <div className="w-32 h-2 bg-gray-200 rounded-full">
              <div 
                className="h-2 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / steps.length) * 100}%` }}
              />
            </div>
          </div>
          
          <button
            onClick={handleNext}
            className="bg-gradient-to-r from-emerald-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-emerald-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center"
          >
            {currentStep === 4 ? 'Launch Campaign' : 'Continue'}
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CampaignSetup;