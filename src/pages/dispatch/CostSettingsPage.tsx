import React from 'react';
import { DollarSign, Save, RefreshCw } from 'lucide-react';

const CostSettingsPage: React.FC = () => {
  const fuelRates = [
    { id: 1, fuelType: 'Diesel', currentRate: '₱65.50', unit: 'per liter' },
    { id: 2, fuelType: 'Gasoline', currentRate: '₱72.80', unit: 'per liter' },
    { id: 3, fuelType: 'Premium Gasoline', currentRate: '₱85.20', unit: 'per liter' },
  ];

  const vehicleRates = [
    {
      id: 1,
      vehicleType: 'Ambulance',
      baseRate: '₱350.00',
      perKmRate: '₱25.00',
      perHourRate: '₱180.00',
    },
    {
      id: 2,
      vehicleType: 'Fire Truck',
      baseRate: '₱500.00',
      perKmRate: '₱35.00',
      perHourRate: '₱250.00',
    },
    {
      id: 3,
      vehicleType: 'Patrol Car',
      baseRate: '₱250.00',
      perKmRate: '₱20.00',
      perHourRate: '₱150.00',
    },
    {
      id: 4,
      vehicleType: 'Rescue Vehicle',
      baseRate: '₱400.00',
      perKmRate: '₱30.00',
      perHourRate: '₱200.00',
    },
  ];

  const additionalCosts = [
    { id: 1, costItem: 'Toll Fees', amount: '₱150.00', type: 'Variable' },
    { id: 2, costItem: 'Parking Fees', amount: '₱50.00', type: 'Variable' },
    { id: 3, costItem: 'Emergency Supplies', amount: '₱200.00', type: 'Fixed' },
    { id: 4, costItem: 'Communication Charges', amount: '₱75.00', type: 'Fixed' },
    { id: 5, costItem: 'Documentation Fees', amount: '₱100.00', type: 'Fixed' },
  ];

  const responderRates = [
    {
      id: 1,
      role: 'Paramedic',
      hourlyRate: '₱250.00',
      overtimeRate: '₱375.00',
      emergencyRate: '₱500.00',
    },
    {
      id: 2,
      role: 'Firefighter',
      hourlyRate: '₱280.00',
      overtimeRate: '₱420.00',
      emergencyRate: '₱550.00',
    },
    {
      id: 3,
      role: 'Police Officer',
      hourlyRate: '₱300.00',
      overtimeRate: '₱450.00',
      emergencyRate: '₱600.00',
    },
    {
      id: 4,
      role: 'Rescue Specialist',
      hourlyRate: '₱320.00',
      overtimeRate: '₱480.00',
      emergencyRate: '₱650.00',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Cost Settings</h1>
          <p className="text-gray-600 mt-1">Manage pricing and cost configurations</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center gap-2">
            <RefreshCw size={18} />
            Reset to Default
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Save size={18} />
            Save All Changes
          </button>
        </div>
      </div>

      {/* Fuel Rates */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Fuel Rates</h2>
              <p className="text-sm text-gray-600 mt-1">Current fuel prices per liter</p>
            </div>
            <DollarSign className="text-green-600" size={24} />
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fuelRates.map((fuel) => (
              <div key={fuel.id} className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  {fuel.fuelType}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    defaultValue={fuel.currentRate}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <span className="flex items-center px-3 text-sm text-gray-600 bg-gray-100 rounded-lg">
                    {fuel.unit}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm">
              Update Fuel Rates
            </button>
          </div>
        </div>
      </div>

      {/* Vehicle Rates */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Vehicle Dispatch Rates</h2>
              <p className="text-sm text-gray-600 mt-1">
                Base rates and per-kilometer charges for different vehicle types
              </p>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vehicle Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Base Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Per Kilometer Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Per Hour Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {vehicleRates.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {vehicle.vehicleType}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="text"
                      defaultValue={vehicle.baseRate}
                      className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="text"
                      defaultValue={vehicle.perKmRate}
                      className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="text"
                      defaultValue={vehicle.perHourRate}
                      className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-blue-600 hover:text-blue-900">Update</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Responder Rates */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Responder Rates</h2>
              <p className="text-sm text-gray-600 mt-1">
                Hourly rates for different responder roles
              </p>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hourly Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Overtime Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Emergency Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {responderRates.map((responder) => (
                <tr key={responder.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {responder.role}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="text"
                      defaultValue={responder.hourlyRate}
                      className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="text"
                      defaultValue={responder.overtimeRate}
                      className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="text"
                      defaultValue={responder.emergencyRate}
                      className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-blue-600 hover:text-blue-900">Update</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Additional Costs */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Additional Costs</h2>
              <p className="text-sm text-gray-600 mt-1">
                Miscellaneous costs and fees
              </p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
              Add New Cost Item
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cost Item
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {additionalCosts.map((cost) => (
                <tr key={cost.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {cost.costItem}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="text"
                      defaultValue={cost.amount}
                      className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        cost.type === 'Fixed'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-purple-100 text-purple-800'
                      }`}
                    >
                      {cost.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                    <button className="text-red-600 hover:text-red-900">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cost Calculation Formula */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Cost Calculation Formula</h2>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="font-medium text-blue-900">Total Cost =</span>
              <div className="flex-1 space-y-2 text-blue-900">
                <div>Vehicle Base Rate</div>
                <div>+ (Distance × Per Km Rate)</div>
                <div>+ (Duration × Per Hour Rate)</div>
                <div>+ (Fuel Used × Fuel Rate)</div>
                <div>+ (Responder Hours × Hourly Rate)</div>
                <div>+ Additional Costs</div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-900">
            <strong>Note:</strong> The cost calculation is applied automatically when a dispatch
            record is completed. You can modify individual rates to adjust the overall costing.
          </p>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end gap-3">
        <button className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
          Cancel Changes
        </button>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <Save size={18} />
          Save All Changes
        </button>
      </div>
    </div>
  );
};

export default CostSettingsPage;