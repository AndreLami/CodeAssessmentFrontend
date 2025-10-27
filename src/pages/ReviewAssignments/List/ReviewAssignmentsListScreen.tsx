import { useEffect, useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import { useInjection } from 'inversify-react';
import { useNavigate } from 'react-router';
import { AssignmentsManager } from '../../../managers/assignments/assignments-manager';
import { SnackbarService } from '../../../services/snackbar/snackbar-service';
import AppRoutes from '../../../routing/routes';
import { ReviewAssignmentListItem } from '../../../managers/api/models/assignment';
import { ReviewAssignmentsStore } from './review-assignments-store';

export const ReviewAssignmentsListScreen = observer(() => {
  const assignmentsManager = useInjection(AssignmentsManager);
  const snackbarService = useInjection(SnackbarService);
  const store = useMemo(() => new ReviewAssignmentsStore(assignmentsManager, snackbarService), []);

  useEffect(() => {
    store.loadAssignments();
  }, []);

  const { assignments, isLoading } = store.state;
  const showLoading = isLoading && assignments.length === 0;

  return ( 
    <div className="p-6">
      <h1 className="text-2xl font-bold text-primary-900 mb-6">Review Assignments</h1>
      {showLoading
        ? <progress className="progress progress-primary w-full"></progress>
        : <ReviewAssignmentsTable store={store} />
      }
    </div>
  );
});

function ReviewAssignmentsTable(data: { store: ReviewAssignmentsStore }) {
  const store = data.store;
  const { assignments, isLoading, currentPage, totalPages } = data.store.state;
  const navigate = useNavigate();

  const onGoToAssignment = (assignmentId: number) => {
    navigate(AppRoutes.REVIEW_ASSIGNMENT_DETAILS.replace(':id', assignmentId.toString()));
  }

  const formatAssignedTo = (assignment: ReviewAssignmentListItem) => {
    const user = assignment.account.user
    return `${user.firstName} ${user.lastName}` ;
  }

  return (<>
    <div className={`bg-white rounded-lg shadow overflow-hidden ${isLoading ? 'blur-xs' : ''}`}>
      <table className="min-w-full divide-y divide-secondary-200">
        <thead className="bg-secondary-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Id</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Description</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Due Date</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Assigned To</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-secondary-200">
          {assignments.map((assignment) => (
            <tr
              key={assignment.id}
              className="cursor-pointer hover:bg-secondary-50"
              onClick={() => {
                onGoToAssignment(assignment.id)
              }}
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-primary-900">#{assignment.id}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-primary-900">{assignment.challenge.name}</div>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm text-secondary-500">{assignment.challenge.description}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-500">
                {new Date(assignment.dueDate).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-500">
                {formatAssignedTo(assignment) || 'Unassigned'}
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
            onClick={() => store.loadAssignments(currentPage - 1)}
            disabled={currentPage === 1}
            className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-secondary-300 bg-white text-sm font-medium text-secondary-500 hover:bg-secondary-50 disabled:opacity-50"
          >
            Previous
          </button>
          <span className="relative inline-flex items-center px-4 py-2 border border-secondary-300 bg-white text-sm font-medium text-secondary-700">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => store.loadAssignments(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-secondary-300 bg-white text-sm font-medium text-secondary-500 hover:bg-secondary-50 disabled:opacity-50"
          >
            Next
          </button>
        </nav>
      </div>
    )}
  </>)
} 