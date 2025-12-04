import React, { useState } from 'react';
import { Users, Mail, Heart, Gift, Download, Search, Filter, CheckCircle, Send } from 'lucide-react';

interface Guest {
  id: string;
  name: string;
  email: string;
  phone?: string;
  relationship: string;
  contributed: boolean;
  amount?: number;
  contributionDate?: string;
  thankYouSent: boolean;
}

const GuestManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'guests' | 'thankyou'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState<'all' | 'contributed' | 'pending'>('all');

  const [guests] = useState<Guest[]>([
    {
      id: '1',
      name: 'Jennifer Smith',
      email: 'jennifer@email.com',
      phone: '(555) 123-4567',
      relationship: 'Sister',
      contributed: true,
      amount: 500,
      contributionDate: '2025-01-15',
      thankYouSent: true
    },
    {
      id: '2',
      name: 'Michael Johnson',
      email: 'michael@email.com',
      relationship: 'College Friend',
      contributed: true,
      amount: 250,
      contributionDate: '2025-01-18',
      thankYouSent: false
    },
    {
      id: '3',
      name: 'Sarah Williams',
      email: 'sarah@email.com',
      phone: '(555) 987-6543',
      relationship: 'Coworker',
      contributed: false,
      thankYouSent: false
    },
    {
      id: '4',
      name: 'David Brown',
      email: 'david@email.com',
      relationship: 'Cousin',
      contributed: true,
      amount: 1000,
      contributionDate: '2025-01-12',
      thankYouSent: true
    },
    {
      id: '5',
      name: 'Emily Davis',
      email: 'emily@email.com',
      relationship: 'Best Friend',
      contributed: false,
      thankYouSent: false
    }
  ]);

  const totalContributions = guests.filter(g => g.contributed).reduce((sum, g) => sum + (g.amount || 0), 0);
  const contributedGuests = guests.filter(g => g.contributed).length;
  const pendingThankYous = guests.filter(g => g.contributed && !g.thankYouSent).length;

  const filteredGuests = guests.filter(guest => {
    const matchesSearch = guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guest.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterBy === 'all' || 
                         (filterBy === 'contributed' && guest.contributed) ||
                         (filterBy === 'pending' && !guest.contributed);
    
    return matchesSearch && matchesFilter;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const renderOverview = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Campaign Overview</h2>
        <p className="text-lg text-gray-600">Track your contributions and manage your wedding guests</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 rounded-2xl p-6 text-center">
          <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Gift className="h-6 w-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-emerald-600 mb-1">{formatCurrency(totalContributions)}</div>
          <div className="text-sm text-emerald-700">Total Raised</div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-6 text-center">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Users className="h-6 w-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-blue-600 mb-1">{contributedGuests}</div>
          <div className="text-sm text-blue-700">Contributors</div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 rounded-2xl p-6 text-center">
          <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Heart className="h-6 w-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-emerald-600 mb-1">{guests.length}</div>
          <div className="text-sm text-emerald-700">Total Guests</div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-6 text-center">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Mail className="h-6 w-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-blue-600 mb-1">{pendingThankYous}</div>
          <div className="text-sm text-blue-700">Pending Thank Yous</div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Contributions</h3>
        <div className="space-y-4">
          {guests.filter(g => g.contributed).slice(0, 5).map((guest) => (
            <div key={guest.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Heart className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{guest.name}</div>
                  <div className="text-sm text-gray-600">{guest.relationship}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-emerald-600">{formatCurrency(guest.amount || 0)}</div>
                <div className="text-xs text-gray-500">{guest.contributionDate}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderGuestList = () => (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Guest Management</h2>
          <p className="text-gray-600">Manage your wedding guest list and track contributions</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-emerald-700 transition-colors">
            Import Contacts
          </button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-xl font-medium hover:bg-gray-50 transition-colors">
            Add Guest
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search guests..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value as any)}
            className="pl-10 pr-8 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 appearance-none bg-white"
          >
            <option value="all">All Guests</option>
            <option value="contributed">Contributors</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Guest List */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Guest</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Relationship</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Contribution</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Thank You</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredGuests.map((guest) => (
                <tr key={guest.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div>
                      <div className="font-semibold text-gray-900">{guest.name}</div>
                      <div className="text-sm text-gray-600">{guest.email}</div>
                      {guest.phone && (
                        <div className="text-xs text-gray-500">{guest.phone}</div>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-700">{guest.relationship}</td>
                  <td className="py-4 px-6">
                    {guest.contributed ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Contributed
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    {guest.contributed ? (
                      <div>
                        <div className="font-semibold text-emerald-600">{formatCurrency(guest.amount || 0)}</div>
                        <div className="text-xs text-gray-500">{guest.contributionDate}</div>
                      </div>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    {guest.contributed ? (
                      guest.thankYouSent ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Sent
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
                          Pending
                        </span>
                      )
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex space-x-2">
                      <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                        Edit
                      </button>
                      {guest.contributed && !guest.thankYouSent && (
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                          Thank
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderThankYou = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Thank You Notes</h2>
        <p className="text-lg text-gray-600">Send personalized thank you messages to your contributors</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Thank You Templates */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Thank You Templates</h3>
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-xl p-4 hover:border-emerald-300 cursor-pointer transition-colors">
              <h4 className="font-semibold text-gray-900 mb-2">Heartfelt & Personal</h4>
              <p className="text-sm text-gray-600 mb-3">
                "Dear [Name], We are so grateful for your generous contribution to our home fund. Your support means the world to us as we start this new chapter..."
              </p>
              <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                Use Template
              </button>
            </div>

            <div className="border border-gray-200 rounded-xl p-4 hover:border-emerald-300 cursor-pointer transition-colors">
              <h4 className="font-semibold text-gray-900 mb-2">Warm & Appreciative</h4>
              <p className="text-sm text-gray-600 mb-3">
                "Hi [Name], Thank you so much for your wonderful contribution to our wedding home fund. We can't wait to invite you over to our new home..."
              </p>
              <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                Use Template
              </button>
            </div>

            <div className="border border-gray-200 rounded-xl p-4 hover:border-emerald-300 cursor-pointer transition-colors">
              <h4 className="font-semibold text-gray-900 mb-2">Simple & Sweet</h4>
              <p className="text-sm text-gray-600 mb-3">
                "Thank you, [Name], for your generous gift toward our first home. Your kindness and support mean everything to us..."
              </p>
              <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                Use Template
              </button>
            </div>
          </div>
        </div>

        {/* Pending Thank Yous */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Pending Thank You Notes</h3>
          <div className="space-y-4">
            {guests.filter(g => g.contributed && !g.thankYouSent).map((guest) => (
              <div key={guest.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Heart className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{guest.name}</div>
                    <div className="text-sm text-gray-600">
                      Contributed {formatCurrency(guest.amount || 0)} on {guest.contributionDate}
                    </div>
                  </div>
                </div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center">
                  <Send className="h-4 w-4 mr-2" />
                  Send Thanks
                </button>
              </div>
            ))}
            
            {guests.filter(g => g.contributed && !g.thankYouSent).length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <CheckCircle className="h-12 w-12 mx-auto mb-4 text-emerald-500" />
                <p>All thank you notes have been sent!</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Bulk Thank You Actions</h3>
            <p className="text-gray-600">Send thank you notes to multiple contributors at once</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors">
              Send All Pending
            </button>
            <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors flex items-center">
              <Download className="h-4 w-4 mr-2" />
              Export List
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sarah & Michael's Wedding Home Fund</h1>
          <p className="text-gray-600">Manage your campaign and connect with your generous guests</p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'overview'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('guests')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'guests'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Guest List
              </button>
              <button
                onClick={() => setActiveTab('thankyou')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'thankyou'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Thank You Notes
                {pendingThankYous > 0 && (
                  <span className="ml-2 bg-blue-100 text-blue-600 text-xs font-medium px-2 py-1 rounded-full">
                    {pendingThankYous}
                  </span>
                )}
              </button>
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'guests' && renderGuestList()}
        {activeTab === 'thankyou' && renderThankYou()}
      </div>
    </div>
  );
};

export default GuestManagement;