// src/pages/DashboardPage.tsx
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { AlertCircle, Truck, Users, FileText, TrendingUp } from 'lucide-react';
import { mockVehicles, mockResponders, mockDispatchRecords, mockIncidents } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  
  const availableVehicles = mockVehicles.filter(v => v.status === 'Available').length;
  const availableResponders = mockResponders.filter(r => r.status === 'Available').length;
  const activeDispatches = mockDispatchRecords.filter(d => d.status === 'In Progress').length;
  const pendingIncidents = mockIncidents.filter(i => i.status === 'Reported').length;

  const stats = [
    {
      title: 'Available Vehicles',
      value: availableVehicles,
      total: mockVehicles.length,
      icon: <Truck className="text-blue-600" size={24} />,
      color: 'bg-blue-50'
    },
    {
      title: 'Available Responders',
      value: availableResponders,
      total: mockResponders.length,
      icon: <Users className="text-green-600" size={24} />,
      color: 'bg-green-50'
    },
    {
      title: 'Active Dispatches',
      value: activeDispatches,
      total: mockDispatchRecords.length,
      icon: <TrendingUp className="text-orange-600" size={24} />,
      color: 'bg-orange-50'
    },
    {
      title: 'Pending Incidents',
      value: pendingIncidents,
      total: mockIncidents.length,
      icon: <AlertCircle className="text-red-600" size={24} />,
      color: 'bg-red-50'
    }
  ];

  const handleNewDispatch = () => {
    navigate('/dispatch/create');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome to CDRRMO Dispatch System</p>
        </div>
        <Button variant="primary" onClick={handleNewDispatch}>
          <FileText size={18} className="mr-2" />
          New Dispatch
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} padding="md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {stat.value}
                  <span className="text-lg text-gray-500 font-normal">/{stat.total}</span>
                </p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Dispatches */}
        <Card>
          <CardHeader>
            <CardTitle>Active Dispatches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockDispatchRecords
                .filter(d => d.status === 'In Progress')
                .map(dispatch => (
                  <div key={dispatch.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-gray-900">{dispatch.tripNumber}</p>
                        <p className="text-sm text-gray-600">{dispatch.purpose}</p>
                        <p className="text-xs text-gray-500 mt-1">{dispatch.destination}</p>
                      </div>
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full font-medium">
                        {dispatch.status}
                      </span>
                    </div>
                  </div>
                ))}
              {activeDispatches === 0 && (
                <p className="text-center text-gray-500 py-4">No active dispatches</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Incidents */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Incidents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockIncidents.slice(0, 3).map(incident => (
                <div key={incident.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{incident.type}</p>
                      <p className="text-sm text-gray-600">{incident.location}</p>
                      <p className="text-xs text-gray-500 mt-1">{incident.logNumber}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                      incident.severity === 'Critical' ? 'bg-red-100 text-red-800' :
                      incident.severity === 'High' ? 'bg-orange-100 text-orange-800' :
                      incident.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {incident.severity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};