import React, { useState } from 'react';
import { Calendar, MapPin, User, Truck, FileText, Phone, Mail, Clock, AlertCircle, Save, Send } from 'lucide-react';

const CreateDispatchPage: React.FC = () => {
  const [formData, setFormData] = useState({
    tripNumber: 'TRIP-' + Date.now().toString().slice(-6),
    logNumber: '',
    tripDate: new Date().toISOString().split('T')[0],
    purpose: '',
    vehicleId: '',
    responderId: '',
    destination: '',
    logType: 'Call',
    informantName: '',
    informantAddress: '',
    contactNumber: '',
    incidentType: '',
    priority: 'Medium',
    estimatedDuration: '',
    notes: ''
  });

  // Mock data - will be replaced with API calls
  const vehicles = [
    { id: 'V001', name: 'Ambulance 101', type: 'Medical', status: 'Available', plateNumber: 'NAV-1234' },
    { id: 'V002', name: 'Fire Truck 205', type: 'Fire Fighting', status: 'Available', plateNumber: 'NAV-5678' },
    { id: 'V003', name: 'Patrol Car 103', type: 'Police', status: 'Available', plateNumber: 'NAV-9012' },
    { id: 'V004', name: 'Ambulance 208', type: 'Medical', status: 'Available', plateNumber: 'NAV-3456' },
    { id: 'V005', name: 'Rescue Vehicle 105', type: 'Rescue', status: 'Available', plateNumber: 'NAV-7890' },
  ];

  const responders = [
    { id: 'R001', name: 'John Smith', role: 'Paramedic', status: 'Available', licenseNumber: 'PM-123456' },
    { id: 'R002', name: 'Maria Garcia', role: 'Firefighter', status: 'Available', licenseNumber: 'FF-789012' },
    { id: 'R003', name: 'Robert Chen', role: 'Police Officer', status: 'Available', licenseNumber: 'PO-345678' },
    { id: 'R004', name: 'Sarah Johnson', role: 'Paramedic', status: 'Available', licenseNumber: 'PM-901234' },
    { id: 'R005', name: 'Michael Brown', role: 'Rescue Specialist', status: 'Available', licenseNumber: 'RS-567890' },
  ];

  const incidentTypes = [
    'Medical Emergency',
    'Fire',
    'Rescue Operation',
    'Public Safety',
    'Traffic Accident',
    'Natural Disaster',
    'Search and Rescue',
    'Other'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    console.log('Dispatch Created (Mock):', formData);
    // TODO: API call to create dispatch
    alert('Dispatch created successfully! (Mock)');
  };

  const selectedVehicle = vehicles.find(v => v.id === formData.vehicleId);
  const selectedResponder = responders.find(r => r.id === formData.responderId);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create New Dispatch</h1>
          <p className="text-gray-600 mt-1">Record incident and assign emergency response units</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => window.history.back()}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Send size={18} />
            Create & Dispatch
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Basic Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="text-blue-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">Basic Information</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trip Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="tripNumber"
                value={formData.tripNumber}
                readOnly
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
              />
              <p className="text-xs text-gray-500 mt-1">Auto-generated</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Log Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="logNumber"
                value={formData.logNumber}
                onChange={handleInputChange}
                placeholder="Enter log number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trip Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                name="tripDate"
                value={formData.tripDate}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Incident Details */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="text-orange-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">Incident Details</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Incident Type <span className="text-red-500">*</span>
              </label>
              <select
                name="incidentType"
                value={formData.incidentType}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select incident type</option>
                {incidentTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority Level <span className="text-red-500">*</span>
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Purpose of Dispatch <span className="text-red-500">*</span>
              </label>
              <textarea
                name="purpose"
                value={formData.purpose}
                onChange={handleInputChange}
                placeholder="Describe the purpose and nature of dispatch..."
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Destination <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleInputChange}
                placeholder="Enter destination address"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estimated Duration
              </label>
              <input
                type="text"
                name="estimatedDuration"
                value={formData.estimatedDuration}
                onChange={handleInputChange}
                placeholder="e.g., 30 minutes"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Assign Units (DFD Process 3.0) */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-2 mb-4">
            <Truck className="text-green-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">Assign Units (Process 3.0)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Vehicle Assignment */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dispatch Vehicle <span className="text-red-500">*</span>
              </label>
              <select
                name="vehicleId"
                value={formData.vehicleId}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select vehicle</option>
                {vehicles.filter(v => v.status === 'Available').map(vehicle => (
                  <option key={vehicle.id} value={vehicle.id}>
                    {vehicle.name} - {vehicle.plateNumber} ({vehicle.type})
                  </option>
                ))}
              </select>
              {selectedVehicle && (
                <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm font-medium text-green-900">Selected Vehicle:</p>
                  <p className="text-sm text-green-700">{selectedVehicle.name}</p>
                  <p className="text-xs text-green-600">
                    {selectedVehicle.type} • {selectedVehicle.plateNumber} • {selectedVehicle.status}
                  </p>
                </div>
              )}
            </div>

            {/* Responder Assignment */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assigned Responder <span className="text-red-500">*</span>
              </label>
              <select
                name="responderId"
                value={formData.responderId}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select responder</option>
                {responders.filter(r => r.status === 'Available').map(responder => (
                  <option key={responder.id} value={responder.id}>
                    {responder.name} - {responder.role} ({responder.licenseNumber})
                  </option>
                ))}
              </select>
              {selectedResponder && (
                <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm font-medium text-blue-900">Selected Responder:</p>
                  <p className="text-sm text-blue-700">{selectedResponder.name}</p>
                  <p className="text-xs text-blue-600">
                    {selectedResponder.role} • {selectedResponder.licenseNumber} • {selectedResponder.status}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Informant Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-2 mb-4">
            <User className="text-purple-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">Informant Information</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Log Type <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-4">
                {['Call', 'Walk-In', 'Chat', 'Text'].map(type => (
                  <label key={type} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="logType"
                      value={type}
                      checked={formData.logType === type}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    <span className="text-sm">{type}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Informant Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="informantName"
                value={formData.informantName}
                onChange={handleInputChange}
                placeholder="Full name of informant"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Informant Address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="informantAddress"
                value={formData.informantAddress}
                onChange={handleInputChange}
                placeholder="Complete address"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleInputChange}
                placeholder="+63 XXX XXX XXXX"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Additional Notes */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="text-gray-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">Additional Notes</h2>
          </div>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            placeholder="Any additional information or special instructions..."
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={() => window.history.back()}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={() => console.log('Saved as draft')}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2"
          >
            <Save size={18} />
            Save as Draft
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Send size={18} />
            Create & Dispatch
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateDispatchPage;