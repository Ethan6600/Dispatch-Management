// src/types/index.ts

export interface Vehicle {
  id: string;
  plateNumber: string;
  type: 'Ambulance' | 'Fire Truck' | 'Patrol Vehicle' | 'Utility';
  status: 'Available' | 'On Dispatch' | 'Under Maintenance';
  model?: string;
  capacity?: number;
}

export interface Responder {
  id: string;
  name: string;
  licenseNumber: string;
  contactNumber: string;
  status: 'Available' | 'On Dispatch' | 'Off Duty';
  assignedVehicle?: string;
  position?: string;
}

export interface Incident {
  id: string;
  logNumber: string;
  type: 'Fire' | 'Flood' | 'Medical' | 'Vehicular Accident' | 'Earthquake' | 'Landslide' | 'Other';
  location: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  timeReported: Date;
  description: string;
  status: 'Reported' | 'Responded' | 'Resolved';
}

export interface DispatchRecord {
  id: string;
  tripNumber: string;
  logNumber: string;
  tripDate: Date;
  purpose: string;
  vehicleId: string;
  responderId: string;
  destination: string;
  logType: 'Call' | 'Walk-In' | 'Chat' | 'Text';
  informantName: string;
  informantAddress: string;
  contactNumber: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  createdAt: Date;
  completedAt?: Date;
  remarks?: string;
}

export interface User {
  id: string;
  username: string;
  password?: string;
  role: 'Admin' | 'Dispatcher' | 'Incident Commander';
  name: string;
  email?: string;
  contactNumber?: string;
}

export interface CostSetting {
  id: string;
  ratePerKm: number;
  fixedFuelCost: number;
  vehicleSpecificCosts?: {
    vehicleId: string;
    rate: number;
  }[];
}

export interface TripTicket {
  tripNumber: string;
  date: Date;
  driver: Responder;
  vehicle: Vehicle;
  purpose: string;
  destination: string;
  informantName: string;
  approvedBy: string;
  remarks?: string;
}