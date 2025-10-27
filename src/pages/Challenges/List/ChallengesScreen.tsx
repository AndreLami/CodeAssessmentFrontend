import { useEffect, useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import { useInjection } from 'inversify-react';
import { ChallengesStore } from './challenges-store';
import { Button } from '@headlessui/react';
import { useNavigate } from 'react-router';
import { SnackbarService } from '../../../services/snackbar/snackbar-service';
import { ChallengesManager } from '../../../managers/challenges/challenges-manager';
import AppRoutes from '../../../routing/routes';
import { ChallengePreview } from '../../../managers/api/models/challenge';

export const ChallengesScreen = observer(() => {
  const challengesManager = useInjection(ChallengesManager);
  const snackbarService = useInjection(SnackbarService);
  const navigate = useNavigate();
  const store = useMemo(() => new ChallengesStore(challengesManager, snackbarService), []);

  const onCreateChallenge = () => {
    navigate(AppRoutes.CREATE_CHALLENGE);
  }

  useEffect(() => {
    store.loadChallenges();
  }, []);

  const { challenges, isLoading } = store.state;
  const showLoading = isLoading && challenges.length === 0;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-primary-900">Challenges Management</h1>
        <Button className="
          p-2 
          bg-primary-500 text-white hover:bg-primary-600
        " onClick={onCreateChallenge}>Create Challenge</Button>
      </div>
      {showLoading ? (
        <progress className="progress progress-primary w-full"></progress>
      ) : (
        <ChallengesTable store={store} />
      )}
    </div>
  );
});

function ChallengesTable(data: { store: ChallengesStore }) {
  const navigate = useNavigate();
  
  const onUpdagteChallenge = (challenge: ChallengePreview) => {
    navigate(AppRoutes.EDIT_CHALLENGE.replace(':id', challenge.id.toString()));
  }
  
  const store = data.store;
  const { challenges, isLoading, currentPage, totalPages } = store.state;

  return (
    <>
      <div className={`bg-white rounded-lg shadow overflow-hidden ${isLoading ? 'blur-xs' : ''}`}>
        <table className="min-w-full divide-y divide-secondary-200">
          <thead className="bg-secondary-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Id</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Created At</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-secondary-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-secondary-200">
            {challenges.map((challenge) => (
              <tr key={challenge.id} className="hover:bg-secondary-50 hover:cursor-pointer" onClick={() => onUpdagteChallenge(challenge)}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-primary-900">#{challenge.id}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-primary-900">{challenge.name}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-secondary-500">{challenge.description.substring(0, 100)}...</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-500">
                  {new Date(challenge.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(AppRoutes.ASSIGN_CHALLENGE.replace(':id', challenge.id.toString()));
                    }}
                    className="p-2 text-primary-600 hover:text-primary-900"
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
              onClick={() => store.loadChallenges(currentPage - 1)}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-secondary-300 bg-white text-sm font-medium text-secondary-500 hover:bg-secondary-50 disabled:opacity-50"
            >
              Previous
            </button>
            <span className="relative inline-flex items-center px-4 py-2 border border-secondary-300 bg-white text-sm font-medium text-secondary-700">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => store.loadChallenges(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-secondary-300 bg-white text-sm font-medium text-secondary-500 hover:bg-secondary-50 disabled:opacity-50"
            >
              Next
            </button>
          </nav>
        </div>
      )}
    </>
  );
} 