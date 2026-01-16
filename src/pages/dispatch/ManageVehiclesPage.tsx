import React from 'react';
import { Truck, Plus, Edit, Trash2, Wrench } from 'lucide-react';

const ManageVehiclesPage: React.FC = () => {
  const vehicles = [
    {
      id: 'V001',
      name: 'Ambulance 101',
      type: 'Medical',
      plateNumber: 'NAV-1234',
      capacity: '4 patients',
      fuelType: 'Diesel',
      year: 2022,
      status: 'Available',
      mileage: '45,230 km',
      lastMaintenance: '2024-11-15',
      nextMaintenance: '2025-01-15',
      condition: 'Excellent',
    },
    {
      id: 'V002',
      name: 'Fire Truck 205',
      type: 'Fire Fighting',
      plateNumber: 'NAV-5678',
      capacity: '5000 L water',
      fuelType: 'Diesel',
      year: 2023,
      status: 'In Use',
      mileage: '28,450 km',
      lastMaintenance: '2024-12-01',
      nextMaintenance: '2025-02-01',
      condition: 'Good',
    },
    {
      id: 'V003',
      name: 'Patrol Car 103',
      type: 'Police',
      plateNumber: 'NAV-9012',
      capacity: '5 persons',
      fuelType: 'Gasoline',
      year: 2021,
      status: 'Available',
      mileage: '67,820 km',
      lastMaintenance: '2024-10-20',
      nextMaintenance: '2024-12-20',
      condition: 'Good',
    },
    {
      id: 'V004',
      name: 'Ambulance 208',
      type: 'Medical',
      plateNumber: 'NAV-3456',
      capacity: '4 patients',
      fuelType: 'Diesel',
      year: 2023,
      status: 'Available',
      mileage: '15,200 km',
      lastMaintenance: '2024-11-28',
      nextMaintenance: '2025-01-28',
      condition: 'Excellent',
    },
    {
      id: 'V005',
      name: 'Rescue Vehicle 105',
      type: 'Rescue',
      plateNumber: 'NAV-7890',
      capacity: '8 persons',
      fuelType: 'Diesel',
      year: 2022,
      status: 'In Use',
      mileage: '52,450 km',
      lastMaintenance: '2024-11-10',
      nextMaintenance: '2025-01-10',
      condition: 'Good',
    },
    {
      id: 'V006',
      name: 'Ambulance 207',
      type: 'Medical',
      plateNumber: 'NAV-2345',
      capacity: '4 patients',
      fuelType: 'Diesel',
      year: 2023,
      status: 'Available',
      mileage: '22,150 km',
      lastMaintenance: '2024-12-05',
      nextMaintenance: '2025-02-05',
      condition: 'Excellent',
    },
    {
      id: 'V007',
      name: 'Fire Truck 102',
      type: 'Fire Fighting',
      plateNumber: 'NAV-6789',
      capacity: '4500 L water',
      fuelType: 'Diesel',
      year: 2020,
      status: 'Maintenance',
      mileage: '82,350 km',
      lastMaintenance: '2024-12-15',
      nextMaintenance: '2024-12-25',
      condition: 'Fair',
    },
    {
      id: 'V008',
      name: 'Patrol Car 106',
      type: 'Police',
      plateNumber: 'NAV-0123',
      capacity: '5 persons',
      fuelType: 'Gasoline',
      year: 2022,
      status: 'Available',
      mileage: '38,920 km',
      lastMaintenance: '2024-11-22',
      nextMaintenance: '2025-01-22',
      condition: 'Good',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800';
      case 'In Use':
        return 'bg-blue-100 text-blue-800';
      case 'Maintenance':
        return 'bg-yellow-100 text-yellow-800';
      case 'Out of Service':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'Excellent':
        return 'bg-green-100 text-green-800';
      case 'Good':
        return 'bg-blue-100 text-blue-800';
      case 'Fair':
        return 'bg-yellow-100 text-yellow-800';
      case 'Poor':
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
          <h1 className="text-3xl font-bold text-gray-900">Manage Vehicles</h1>
          <p className="text-gray-600 mt-1">Manage your fleet of emergency vehicles</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Plus size={18} />
          Add New Vehicle
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">Total Vehicles</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">32</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">Available</p>
          <p className="text-3xl font-bold text-green-600 mt-2">18</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">In Use</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">12</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-medium">Maintenance</p>
          <p className="text-3xl font-bold text-yellow-600 mt-2">2</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Vehicle
            </label>
            <input
              type="text"
              placeholder="Enter vehicle name or plate..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Vehicle Type
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>All Types</option>
              <option>Medical</option>
              <option>Fire Fighting</option>
              <option>Police</option>
              <option>Rescue</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>All Statuses</option>
              <option>Available</option>
              <option>In Use</option>
              <option>Maintenance</option>
              <option>Out of Service</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Condition
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>All Conditions</option>
              <option>Excellent</option>
              <option>Good</option>
              <option>Fair</option>
              <option>Poor</option>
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

      {/* Vehicles Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Vehicle Fleet</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vehicle Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Plate Number
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Capacity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fuel Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Year
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mileage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Maintenance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Next Maintenance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Condition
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
              {vehicles.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Truck className="text-blue-600" size={20} />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{vehicle.name}</div>
                        <div className="text-sm text-gray-500">{vehicle.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {vehicle.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {vehicle.plateNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {vehicle.capacity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {vehicle.fuelType}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {vehicle.year}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {vehicle.mileage}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {vehicle.lastMaintenance}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {vehicle.nextMaintenance}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getConditionColor(
                        vehicle.condition
                      )}`}
                    >
                      {vehicle.condition}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                        vehicle.status
                      )}`}
                    >
                      {vehicle.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      <button className="text-blue-600 hover:text-blue-900" title="View Details">
                        View
                      </button>
                      <button className="text-green-600 hover:text-green-900" title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="text-purple-600 hover:text-purple-900" title="Maintenance">
                        <Wrench size={16} />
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
            <span className="font-medium">32</span> results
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

      {/* Maintenance Schedule */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Maintenance</h2>
        <div className="space-y-3">
          {vehicles
            .filter((v) => new Date(v.nextMaintenance) <= new Date('2025-01-31'))
            .map((vehicle) => (
              <div
                key={vehicle.id}
                className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <Wrench className="text-yellow-600" size={20} />
                  <div>
                    <p className="font-medium text-gray-900">{vehicle.name}</p>
                    <p className="text-sm text-gray-600">
                      Next maintenance: {vehicle.nextMaintenance}
                    </p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 text-sm">
                  Schedule Service
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ManageVehiclesPage;