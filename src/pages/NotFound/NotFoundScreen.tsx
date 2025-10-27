import { Link } from 'react-router';
import AppRoutes from '../../routing/routes';
import { HomeIcon } from '@heroicons/react/24/outline';

export const NotFoundScreen = () => {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-primary-500 to-accent-400 p-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-white mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-white mb-8">Page Not Found</h2>
        <p className="text-white mb-8">The page you are looking for doesn't exist or has been moved.</p>
        <Link
          to={AppRoutes.HOME}
          className="inline-flex items-center px-6 py-3 rounded-lg bg-white text-primary-600 hover:bg-primary-50 transition-colors"
        >
          <HomeIcon className="w-5 h-5 mr-2" />
          Go Back Home
        </Link>
      </div>
    </div>
  );
}; 