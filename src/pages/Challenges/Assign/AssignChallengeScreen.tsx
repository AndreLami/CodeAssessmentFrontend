import { useEffect, useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import { useParams } from 'react-router';
import { useNavigate } from 'react-router';
import { Button } from '@headlessui/react';
import { useInjection } from 'inversify-react';
import { AssignChallengeStore } from './assign-challenge-store';
import { UserManager } from '../../../managers/user/user-manager';
import { SnackbarService } from '../../../services/snackbar/snackbar-service';
import AppRoutes from '../../../routing/routes';
import { ChallengesManager } from '../../../managers/challenges/challenges-manager';
import { AssignmentsManager } from '../../../managers/assignments/assignments-manager';

export const AssignChallengeScreen = observer(() => {
  const { id } = useParams<{ id: string }>();
  const challengeId = id ? parseInt(id) : null;
  const navigate = useNavigate();

  if (!challengeId) {
    navigate(AppRoutes.NOT_FOUND);
    return null;
  }

  const store = useStore(challengeId);

  useEffect(() => {
    store.prepareData();
  }, []);

  const onBack = () => {
    navigate(-1);
  };

  const onSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    store.setSearchQuery(e.target.value);
  };

  const onAssign = (accountId: number) => {
    store.assignChallenge(accountId, 'No motivation');
  }

  const { users, currentPage, totalPages, searchQuery } = store.state;
  const isLoading = store.isLoading;
  const showLoading = isLoading && users.length === 0;
  const showNoResults = !isLoading && users.length === 0;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-primary-900">Assign Challenge #{challengeId}</h1>
        <Button 
          className="p-2 bg-secondary-100 text-secondary-700 hover:bg-secondary-200"
          onClick={onBack}
        >
          Back
        </Button>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search users..."
            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            onChange={onSearch}
            disabled={isLoading}
          />
        </div>

        {showLoading ? (
          <progress className="progress progress-primary w-full"></progress>
        ) : showNoResults ? (
          <div className="text-center py-8">
            <div className="text-secondary-500"> 
              {  searchQuery.length > 0 ? `No users found matching "${searchQuery}"` : 'No users found' }
            </div>
          </div>
        ) : (
          <>
            <div className={`bg-white rounded-lg shadow overflow-hidden ${isLoading ? 'blur-xs' : ''}`}>
              <table className="min-w-full divide-y divide-secondary-200">
                <thead className="bg-secondary-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Id</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Account ID</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-secondary-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-secondary-200">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-secondary-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-primary-900">#{user.id}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-primary-900">{user.firstName} {user.lastName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-secondary-500">{user.accountId}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Button
                          className="p-2 text-primary-600 hover:text-primary-900"
                          onClick={() => onAssign(user.accountId)}
                        >
                          Assign
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="mt-4 flex justify-center">
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button
                    onClick={() => store.setPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-secondary-300 bg-white text-sm font-medium text-secondary-500 hover:bg-secondary-50 disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <span className="relative inline-flex items-center px-4 py-2 border border-secondary-300 bg-white text-sm font-medium text-secondary-700">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => store.setPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-secondary-300 bg-white text-sm font-medium text-secondary-500 hover:bg-secondary-50 disabled:opacity-50"
                  >
                    Next
                  </button>
                </nav>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
});

function useStore(challengeId: number) {
  const userManager = useInjection(UserManager);
  const challengesManager = useInjection(ChallengesManager);
  const assignmentsManager = useInjection(AssignmentsManager);
  const snackbarService = useInjection(SnackbarService);
  const store = useMemo(() => new AssignChallengeStore(
    challengeId, userManager, challengesManager, assignmentsManager, snackbarService
  ), [challengeId]);
  
  return store
}