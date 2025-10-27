import React from 'react';
import AppRoutes from '../../../routing/routes';
import { Link } from 'react-router';

const TopBar: React.FC = () => {
  return (
    <nav className="bg-white border-b border-secondary-200">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* Left side content can go here */}
          </div>
          <div className="flex items-center">
            <Link
              to={AppRoutes.LOGIN}
              className="inline-flex items-center px-4 py-2 rounded-lg !text-white bg-primary-500 hover:bg-primary-600 transition-colors"
            >
              Sign Out
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default TopBar; 