// src/data/mockData.ts

import { Vehicle, Responder, DispatchRecord, User, Incident } from '../types';

export const mockVehicles: Vehicle[] = [
  {
    id: 'v1',
    plateNumber: 'ABC 1234',
    type: 'Ambulance',
    status: 'Available',
    model: 'Toyota Hiace 2020',
    capacity: 10
  },
  {
    id: 'v2',
    plateNumber: 'XYZ 5678',
    type: 'Fire Truck',
    status: 'On Dispatch',
    model: 'Isuzu Fire Truck',
    capacity: 8
  },
  {
    id: 'v3',
    plateNumber: 'DEF 9012',
    type: 'Patrol Vehicle',
    status: 'Available',
    model: 'Ford Ranger 2021',
    capacity: 5
  },
  {
    id: 'v4',
    plateNumber: 'GHI 3456',
    type: 'Ambulance',
    status: 'Under Maintenance',
    model: 'Nissan Urvan 2019',
    capacity: 8
  },
  {
    id: 'v5',
    plateNumber: 'JKL 7890',
    type: 'Utility',
    status: 'Available',
    model: 'Mitsubishi L300',
    capacity: 6
  }
];

export const mockResponders: Responder[] = [
  {
    id: 'r1',
    name: 'Juan Dela Cruz',
    licenseNumber: 'N01-12-345678',
    contactNumber: '09171234567',
    status: 'Available',
    position: 'Senior Responder'
  },
  {
    id: 'r2',
    name: 'Maria Santos',
    licenseNumber: 'N02-12-345679',
    contactNumber: '09181234567',
    status: 'On Dispatch',
    assignedVehicle: 'v2',
    position: 'Fire Marshal'
  },
  {
    id: 'r3',
    name: 'Pedro Reyes',
    licenseNumber: 'N03-12-345680',
    contactNumber: '09191234567',
    status: 'Available',
    position: 'EMT'
  },
  {
    id: 'r4',
    name: 'Ana Garcia',
    licenseNumber: 'N04-12-345681',
    contactNumber: '09201234567',
    status: 'Off Duty',
    position: 'Paramedic'
  },
  {
    id: 'r5',
    name: 'Carlos Mendoza',
    licenseNumber: 'N05-12-345682',
    contactNumber: '09211234567',
    status: 'Available',
    position: 'Driver'
  }
];

export const mockIncidents: Incident[] = [
  {
    id: 'i1',
    logNumber: 'LOG-2024-001',
    type: 'Fire',
    location: 'Brgy. Abgao, Maasin City',
    severity: 'High',
    timeReported: new Date('2024-12-10T14:30:00'),
    description: 'Residential fire reported',
    status: 'Resolved'
  },
  {
    id: 'i2',
    logNumber: 'LOG-2024-002',
    type: 'Medical',
    location: 'Brgy. Mantahan, Maasin City',
    severity: 'Critical',
    timeReported: new Date('2024-12-11T08:15:00'),
    description: 'Heart attack patient needs immediate transport',
    status: 'Responded'
  },
  {
    id: 'i3',
    logNumber: 'LOG-2024-003',
    type: 'Vehicular Accident',
    location: 'Maharlika Highway, Maasin City',
    severity: 'Medium',
    timeReported: new Date('2024-12-11T16:45:00'),
    description: 'Two-vehicle collision, minor injuries',
    status: 'Reported'
  }
];

export const mockDispatchRecords: DispatchRecord[] = [
  {
    id: 'd1',
    tripNumber: 'TRP-2024-001',
    logNumber: 'LOG-2024-001',
    tripDate: new Date('2024-12-10'),
    purpose: 'Fire Emergency Response',
    vehicleId: 'v2',
    responderId: 'r2',
    destination: 'Brgy. Abgao, Maasin City',
    logType: 'Call',
    informantName: 'Jose Garcia',
    informantAddress: 'Brgy. Abgao',
    contactNumber: '09201234567',
    status: 'Completed',
    createdAt: new Date('2024-12-10T14:30:00'),
    completedAt: new Date('2024-12-10T18:00:00'),
    remarks: 'Fire successfully extinguished'
  },
  {
    id: 'd2',
    tripNumber: 'TRP-2024-002',
    logNumber: 'LOG-2024-002',
    tripDate: new Date('2024-12-11'),
    purpose: 'Medical Emergency - Heart Attack',
    vehicleId: 'v1',
    responderId: 'r3',
    destination: 'Brgy. Mantahan to Southern Leyte Provincial Hospital',
    logType: 'Call',
    informantName: 'Rita Santos',
    informantAddress: 'Brgy. Mantahan',
    contactNumber: '09301234567',
    status: 'In Progress',
    createdAt: new Date('2024-12-11T08:15:00')
  },
  {
    id: 'd3',
    tripNumber: 'TRP-2024-003',
    logNumber: 'LOG-2024-003',
    tripDate: new Date('2024-12-11'),
    purpose: 'Vehicular Accident Response',
    vehicleId: 'v3',
    responderId: 'r1',
    destination: 'Maharlika Highway, Maasin City',
    logType: 'Walk-In',
    informantName: 'Police Officer Ramos',
    informantAddress: 'Maasin PNP Station',
    contactNumber: '09401234567',
    status: 'Pending',
    createdAt: new Date('2024-12-11T16:45:00')
  }
];

export const mockUsers: User[] = [
  {
    id: 'u1',
    username: 'admin',
    password: 'admin123',
    role: 'Admin',
    name: 'Administrator',
    email: 'admin@cdrrmo.gov.ph',
    contactNumber: '09171234567'
  },
  {
    id: 'u2',
    username: 'dispatcher1',
    password: 'dispatch123',
    role: 'Dispatcher',
    name: 'John Dispatcher',
    email: 'dispatcher@cdrrmo.gov.ph',
    contactNumber: '09181234567'
  },
  {
    id: 'u3',
    username: 'commander1',
    password: 'command123',
    role: 'Incident Commander',
    name: 'Jane Commander',
    email: 'commander@cdrrmo.gov.ph',
    contactNumber: '09191234567'
  }
];

// Helper function to get next trip number
export const getNextTripNumber = (): string => {
  const year = new Date().getFullYear();
  const lastNumber = mockDispatchRecords.length + 1;
  return `TRP-${year}-${String(lastNumber).padStart(3, '0')}`;
};

// Helper function to get next log number
export const getNextLogNumber = (): string => {
  const year = new Date().getFullYear();
  const lastNumber = mockIncidents.length + 1;
  return `LOG-${year}-${String(lastNumber).padStart(3, '0')}`;
};