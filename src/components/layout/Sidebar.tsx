// src/components/layout/Sidebar.tsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Radio, 
  Truck, 
  Users, 
  FileText, 
  Settings,
  AlertCircle
} from 'lucide-react';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactElement;
}

const navItems: NavItem[] = [
  {
    name: 'Dashboard',
    path: '/dashboard',
    icon: <LayoutDashboard size={20} />
  },
  {
    name: 'Dispatch',
    path: '/dispatch',
    icon: <Radio size={20} />
  },
  {
    name: 'Vehicles',
    path: '/dispatch/vehicles',
    icon: <Truck size={20} />
  },
  {
    name: 'Responders',
    path: '/dispatch/drivers',
    icon: <Users size={20} />
  },
  {
    name: 'Dispatch Logs',
    path: '/dispatch/logs',
    icon: <FileText size={20} />
  },
  {
    name: 'Cost Settings',
    path: '/dispatch/settings',
    icon: <Settings size={20} />
  }
];

export const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4 relative">
      {/* Logo/Brand */}
      <div className="mb-8 px-2">
        <div className="flex items-center gap-2">
          <AlertCircle size={32} className="text-red-500" />
          <div>
            <h1 className="text-lg font-bold">CDRRMO</h1>
            <p className="text-xs text-gray-400">Dispatch System</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                ${isActive 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }
              `}
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-gray-800 rounded-lg p-3">
          <p className="text-xs text-gray-400">System Version</p>
          <p className="text-sm font-medium">v1.0.0</p>
          <p className="text-xs text-gray-500 mt-2">© 2024 CDRRMO</p>
        </div>
      </div>
    </aside>
  );
};