// src/components/layout/Navbar.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, LogOut, User, Shield } from 'lucide-react';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : { username: 'User', role: 'Guest' };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <>
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Page Info */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Welcome back, {user.username}!
            </h2>
            <p className="text-sm text-gray-500">Role: {user.role}</p>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* User Menu */}
            <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-lg">
              <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center">
                <User size={16} />
              </div>
              <div className="text-sm">
                <p className="font-medium text-gray-900">{user.username}</p>
                <p className="text-xs text-gray-500">{user.role}</p>
              </div>
            </div>

            {/* Logout Button */}
            <Button
              variant="danger"
              size="sm"
              onClick={() => setShowLogoutModal(true)}
              className="flex items-center gap-2"
            >
              <LogOut size={16} />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Logout Confirmation Modal */}
      <Modal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        title="Confirm Logout"
        size="sm"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <Shield className="text-yellow-600" size={24} />
            <div>
              <p className="font-medium text-gray-900">Security Notice</p>
              <p className="text-sm text-gray-600">
                You are about to logout from the CDRRMO Dispatch System.
              </p>
            </div>
          </div>
          
          <p className="text-gray-600">
            Are you sure you want to logout? You will need to re-authenticate to access the system again.
          </p>
          
          <div className="flex gap-3 justify-end pt-2">
            <Button
              variant="outline"
              onClick={() => setShowLogoutModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleLogout}
            >
              <LogOut size={16} className="mr-2" />
              Yes, Logout
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};