import React from 'react';
import { Truck, Users, FileText, AlertCircle } from 'lucide-react';

const DispatchMainPage: React.FC = () => {
  const stats = [
    { label: 'Active Dispatches', value: '12', icon: Truck, color: 'bg-blue-500', textColor: 'text-blue-600' },
    { label: 'Available Vehicles', value: '8', icon: Truck, color: 'bg-green-500', textColor: 'text-green-600' },
    { label: 'Active Responders', value: '15', icon: Users, color: 'bg-purple-500', textColor: 'text-purple-600' },
    { label: 'Pending Requests', value: '4', icon: AlertCircle, color: 'bg-yellow-500', textColor: 'text-yellow-600' },
  ];

  const recentDispatches = [
    {
      id: 'DSP-2024-001',
      tripNumber: 'TRIP-001',
      vehicle: 'Ambulance 101',
      responder: 'John Smith',
      location: 'Barangay Hall, Navotas',
      destination: 'Navotas City Hospital',
      incidentType: 'Medical Emergency',
      priority: 'Critical',
      status: 'In Transit',
      departureTime: '08:30 AM',
      eta: '08:45 AM',
    },
    {
      id: 'DSP-2024-002',
      tripNumber: 'TRIP-002',
      vehicle: 'Fire Truck 205',
      responder: 'Maria Garcia',
      location: 'Market Area, Tangos',
      destination: 'Fire Scene',
      incidentType: 'Fire',
      priority: 'Critical',
      status: 'Responded',
      departureTime: '07:15 AM',
      eta: '07:30 AM',
    },
    {
      id: 'DSP-2024-003',
      tripNumber: 'TRIP-003',
      vehicle: 'Patrol Car 103',
      responder: 'Robert Chen',
      location: 'Fishport Complex',
      destination: 'Police Station',
      incidentType: 'Public Safety',
      priority: 'High',
      status: 'In Transit',
      departureTime: '09:00 AM',
      eta: '09:20 AM',
    },
    {
      id: 'DSP-2024-004',
      tripNumber: 'TRIP-004',
      vehicle: 'Ambulance 208',
      responder: 'Sarah Johnson',
      location: 'San Roque, Navotas',
      destination: 'Tondo Medical Center',
      incidentType: 'Medical Emergency',
      priority: 'High',
      status: 'Pending',
      departureTime: '10:00 AM',
      eta: '10:25 AM',
    },
    {
      id: 'DSP-2024-005',
      tripNumber: 'TRIP-005',
      vehicle: 'Rescue Vehicle 105',
      responder: 'Michael Brown',
      location: 'Navotas River',
      destination: 'Emergency Scene',
      incidentType: 'Rescue Operation',
      priority: 'Critical',
      status: 'In Transit',
      departureTime: '06:45 AM',
      eta: '07:00 AM',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Transit':
        return 'bg-blue-100 text-blue-800';
      case 'Responded':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'bg-red-100 text-red-800';
      case 'High':
        return 'bg-orange-100 text-orange-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dispatch Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of dispatch operations</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          Create New Dispatch
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`p-3 ${stat.color.replace('500', '50')} rounded-lg`}>
                <stat.icon className={stat.textColor} size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Create Dispatch
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            View Dispatch Logs
          </button>
          <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
            Manage Vehicles
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            Manage Responders
          </button>
          <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
            Cost Settings
          </button>
        </div>
      </div>

      {/* Recent Dispatches */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-900">Recent Dispatches</h2>
            <button className="text-blue-600 hover:text-blue-700 font-medium">
              View All
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trip Number
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vehicle
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Responder
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Incident Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Departure Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentDispatches.map((dispatch) => (
                <tr key={dispatch.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {dispatch.tripNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {dispatch.vehicle}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {dispatch.responder}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {dispatch.incidentType}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <div className="flex flex-col">
                      <span className="font-medium">{dispatch.location}</span>
                      <span className="text-gray-500">→ {dispatch.destination}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex flex-col">
                      <span>{dispatch.departureTime}</span>
                      <span className="text-gray-500 text-xs">ETA: {dispatch.eta}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getPriorityColor(
                        dispatch.priority
                      )}`}
                    >
                      {dispatch.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                        dispatch.status
                      )}`}
                    >
                      {dispatch.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <button className="text-blue-600 hover:text-blue-900 mr-3">View</button>
                    <button className="text-green-600 hover:text-green-900 mr-3">Edit</button>
                    <button className="text-red-600 hover:text-red-900">Cancel</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default DispatchMainPage;