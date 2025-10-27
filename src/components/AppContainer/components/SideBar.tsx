import React, { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { navigationItems } from '../../../routing/navigation';
import { useActiveAccount } from '../../../managers/auth/utils/auth-utils';
import { AccountRole } from '../../../managers/api/models/account';

const SideBar: React.FC = () => {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(true);
  const activeAccount = useActiveAccount();

  const isActive = (path: string) => location.pathname === path;

  const isAdmin = activeAccount?.role === AccountRole.Admin
  const availableItems = navigationItems.filter(item => 
    !item.isAdminOnly || isAdmin
  );

  return (
    <nav className={`
      h-screen bg-white border-r border-secondary-200 transition-all duration-300 
      ${isExpanded ? 'w-64' : 'w-16'}
    `}>
      <div className="h-full flex flex-col">
        {/* Logo and Toggle */}
        <div className="p-4 flex items-center justify-between border-b border-secondary-200">
          {isExpanded && (
            <Link to="/" className="text-2xl font-bold text-primary-600">
              Pimp Me
            </Link>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 rounded-lg hover:bg-secondary-50"
          >
            {isExpanded ? (
              <ChevronLeftIcon className="w-5 h-5 text-secondary-500" />
            ) : (
              <ChevronRightIcon className="w-5 h-5 text-secondary-500" />
            )}
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto py-4">
          {availableItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  flex items-center px-4 py-2 my-1
                  ${isActive(item.path) ? 'bg-primary-50 text-primary-600' : 'text-secondary-600 hover:bg-secondary-50'}
                  ${isExpanded ? 'justify-start' : 'justify-center'}
                `}
              >
                <Icon className="w-5 h-5" />
                {isExpanded && <span className="ml-3">{item.label}</span>}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default SideBar; 