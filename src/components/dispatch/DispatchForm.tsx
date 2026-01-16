import React, { useState } from "react";

export interface DispatchFormData {
  incidentType: string;
  priority: "Low" | "Medium" | "High";
  location: string;
  destination: string;
  purpose: string;
  dispatchDate: string;
  dispatchTime: string;
  vehicleId: string;
  driverId: string;
  responderId: string;
  remarks: string;
}

interface DispatchFormProps {
  onSubmit: (data: DispatchFormData) => void;
}

const DispatchForm: React.FC<DispatchFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<DispatchFormData>({
    incidentType: "",
    priority: "Medium",
    location: "",
    destination: "",
    purpose: "",
    dispatchDate: "",
    dispatchTime: "",
    vehicleId: "",
    driverId: "",
    responderId: "",
    remarks: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Incident Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Incident Type</label>
          <input
            name="incidentType"
            value={formData.incidentType}
            onChange={handleChange}
            className="input"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="input"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Location</label>
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="input"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Destination</label>
          <input
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            className="input"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Purpose</label>
          <input
            name="purpose"
            value={formData.purpose}
            onChange={handleChange}
            className="input"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Dispatch Date</label>
          <input
            type="date"
            name="dispatchDate"
            value={formData.dispatchDate}
            onChange={handleChange}
            className="input"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Dispatch Time</label>
          <input
            type="time"
            name="dispatchTime"
            value={formData.dispatchTime}
            onChange={handleChange}
            className="input"
            required
          />
        </div>
      </div>

      {/* Resource Assignment */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium">Vehicle</label>
          <select
            name="vehicleId"
            value={formData.vehicleId}
            onChange={handleChange}
            className="input"
            required
          >
            <option value="">Select vehicle</option>
            <option value="V001">Ambulance 1</option>
            <option value="V002">Ambulance 2</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Driver</label>
          <select
            name="driverId"
            value={formData.driverId}
            onChange={handleChange}
            className="input"
            required
          >
            <option value="">Select driver</option>
            <option value="D001">Juan Dela Cruz</option>
            <option value="D002">Maria Santos</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Responder</label>
          <select
            name="responderId"
            value={formData.responderId}
            onChange={handleChange}
            className="input"
            required
          >
            <option value="">Select responder</option>
            <option value="R001">Responder A</option>
            <option value="R002">Responder B</option>
          </select>
        </div>
      </div>

      {/* Remarks */}
      <div>
        <label className="block text-sm font-medium">Remarks</label>
        <textarea
          name="remarks"
          value={formData.remarks}
          onChange={handleChange}
          className="input"
          rows={3}
        />
      </div>

      {/* System-Generated Info */}
      <div className="text-sm text-gray-500 italic">
        Trip Number will be generated automatically by the system.
      </div>

      {/* Submit */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-md"
        >
          Create Dispatch
        </button>
      </div>
    </form>
  );
};

export default DispatchForm;
