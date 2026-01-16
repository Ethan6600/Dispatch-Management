import React from 'react';
import { Users, Plus, Edit, Trash2, Award, Phone, Mail } from 'lucide-react';

const ManageDriversPage: React.FC = () => {
  const responders = [
    {
      id: 'R001',
      name: 'John Smith',
      role: 'Paramedic',
      licenseNumber: 'PM-123456',
      contactNumber: '+63 912 345 6789',
      email: 'john.smith@navotas.gov.ph',
      status: 'Available',
      rating: 4.8,
      totalTrips: 245,
      experience: '8 years',
      certifications: ['BLS', 'ACLS', 'PHTLS'],
      dateHired: '2016-03-15',
      lastActive: '2024-12-19 08:30 AM',
    },
    {
      id: 'R002',
      name: 'Maria Garcia',
      role: 'Firefighter',
      licenseNumber: 'FF-789012',
      contactNumber: '+63 923 456 7890',
      email: 'maria.garcia@navotas.gov.ph',
      status: 'On Duty',
      rating: 4.9,
      totalTrips: 312,
      experience: '10 years',
      certifications: ['Fire Safety', 'Hazmat', 'Rescue Operations'],
      dateHired: '2014-05-20',
      lastActive: '2024-12-19 07:15 AM',
    },
    {
      id: 'R003',
      name: 'Robert Chen',
      role: 'Police Officer',
      licenseNumber: 'PO-345678',
      contactNumber: '+63 934 567 8901',
      email: 'robert.chen@navotas.gov.ph',
      status: 'Available',
      rating: 4.7,
      totalTrips: 189,
      experience: '6 years',
      certifications: ['Law Enforcement', 'Traffic Management', 'Crisis Response'],
      dateHired: '2018-08-10',
      lastActive: '2024-12-19 09:00 AM',
    },
    {
      id: 'R004',
      name: 'Sarah Johnson',
      role: 'Paramedic',
      licenseNumber: 'PM-901234',
      contactNumber: '+63 945 678 9012',
      email: 'sarah.johnson@navotas.gov.ph',
      status: 'Available',
      rating: 4.6,
      totalTrips: 156,
      experience: '5 years',
      certifications: ['BLS', 'ACLS', 'Pediatric Care'],
      dateHired: '2019-11-05',
      lastActive: '2024-12-19 10:00 AM',
    },
    {
      id: 'R005',
      name: 'Michael Brown',
      role: 'Rescue Specialist',
      licenseNumber: 'RS-567890',
      contactNumber: '+63 956 789 0123',
      email: 'michael.brown@navotas.gov.ph',
      status: 'On Duty',
      rating: 4.9,
      totalTrips: 278,
      experience: '9 years',
      certifications: ['Water Rescue', 'Rope Rescue', 'Swift Water'],
      dateHired: '2015-07-12',
      lastActive: '2024-12-19 06:45 AM',
    },
    {
      id: 'R006',
      name: 'Emily Davis',
      role: 'Paramedic',
      licenseNumber: 'PM-234567',
      contactNumber: '+63 967 890 1234',
      email: 'emily.davis@navotas.gov.ph',
      status: 'Available',
      rating: 4.8,
      totalTrips: 203,
      experience: '7 years',
      certifications: ['BLS', 'ACLS', 'Emergency Medicine'],
      dateHired: '2017-02-28',
      lastActive: '2024-12-19 08:20 AM',
    },
    {
      id: 'R007',
      name: 'David Wilson',
      role: 'Firefighter',
      licenseNumber: 'FF-678901',
      contactNumber: '+63 978 901 2345',
      email: 'david.wilson@navotas.gov.ph',
      status: 'Off Duty',
      rating: 4.7,
      totalTrips: 267,
      experience: '11 years',
      certifications: ['Fire Safety', 'Building Rescue', 'Fire Investigation'],
      dateHired: '2013-09-15',
      lastActive: '2024-12-18 06:00 PM',
    },
    {
      id: 'R008',
      name: 'Lisa Anderson',
      role: 'Police Officer',
      licenseNumber: 'PO-890123',
      contactNumber: '+63 989 012 3456',
      email: 'lisa.anderson@navotas.gov.ph',
      status: 'Available',
      rating: 4.5,
      totalTrips: 142,
      experience: '4 years',
      certifications: ['Law Enforcement', 'Community Policing', 'Investigation'],
      dateHired: '2020-06-18',
      lastActive: '2024-12-19 11:00 AM',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800';
      case 'On Duty':
        return 'bg-blue-100 text-blue-800';
      case 'Off Duty':
        return 'bg-gray-100 text-gray-800';
      case 'On Leave':
        return 'bg-yellow-100 text-yellow-800';
      case 'Unavailable':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Responders</h1>
          <p className="text-gray-600 mt-1">Manage your emergency response team</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Plus size={18} />
          Add New Responder
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">Total Responders</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">48</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">Available</p>
          <p className="text-3xl font-bold text-green-600 mt-2">28</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">On Duty</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">15</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">Off Duty</p>
          <p className="text-3xl font-bold text-gray-600 mt-2">5</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Responder
            </label>
            <input
              type="text"
              placeholder="Enter name or license..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Role
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>All Roles</option>
              <option>Paramedic</option>
              <option>Firefighter</option>
              <option>Police Officer</option>
              <option>Rescue Specialist</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>All Statuses</option>
              <option>Available</option>
              <option>On Duty</option>
              <option>Off Duty</option>
              <option>On Leave</option>
              <option>Unavailable</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Experience
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>All Experience Levels</option>
              <option>1-3 years</option>
              <option>4-6 years</option>
              <option>7-10 years</option>
              <option>10+ years</option>
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-4">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Apply Filters
          </button>
          <button className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            Clear Filters
          </button>
        </div>
      </div>

      {/* Responders Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Response Team</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Responder
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  License Number
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Experience
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Trips
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Active
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {responders.map((responder) => (
                <tr key={responder.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center">
                        <Users className="text-indigo-600" size={20} />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{responder.name}</div>
                        <div className="text-sm text-gray-500">{responder.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {responder.role}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {responder.licenseNumber}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1">
                        <Phone size={14} className="text-gray-400" />
                        <span className="text-xs">{responder.contactNumber}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Mail size={14} className="text-gray-400" />
                        <span className="text-xs">{responder.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {responder.experience}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {responder.totalTrips}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center gap-1">
                      <Award size={16} className="text-yellow-500" />
                      <span className="font-medium">{responder.rating}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                        responder.status
                      )}`}
                    >
                      {responder.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {responder.lastActive}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      <button className="text-blue-600 hover:text-blue-900" title="View Details">
                        View
                      </button>
                      <button className="text-green-600 hover:text-green-900" title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="text-red-600 hover:text-red-900" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-gray-700">
            Showing <span className="font-medium">1</span> to <span className="font-medium">8</span> of{' '}
            <span className="font-medium">48</span> results
          </p>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Previous
            </button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              2
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              3
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Top Performers */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Top Performers This Month</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {responders
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 3)
            .map((responder, index) => (
              <div
                key={responder.id}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="text-2xl font-bold text-blue-600">#{index + 1}</div>
                  <div>
                    <p className="font-medium text-gray-900">{responder.name}</p>
                    <p className="text-sm text-gray-600">{responder.role}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Award size={14} className="text-yellow-500" />
                      <span className="text-sm font-medium">{responder.rating}</span>
                      <span className="text-sm text-gray-500">
                        • {responder.totalTrips} trips
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ManageDriversPage;