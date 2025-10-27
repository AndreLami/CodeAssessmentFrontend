import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router';
import { observer } from 'mobx-react-lite';
import { useInjection } from 'inversify-react';
import { AssignmentsManager } from '../../../managers/assignments/assignments-manager';
import { SnackbarService } from '../../../services/snackbar/snackbar-service';
import { ReviewAssignmentDetailsStore } from './review-assignment-details-store';
import FileEditor from '../../../components/FileEditor/FileEditor';
import { AssignmentDetails, AttemptInfo, AttemptTabs, EvaluationInfo } from '../../../components/Assignment/AssignmentDetailsComponent';
import { ChallengeAttemptStatus } from '../../../managers/api/models/assignment';
import { AttemptAccessor } from '../../../components/Assignment/attempt-store-utils';

export const ReviewAssignmentDetailsScreen = observer(() => {
  const { id } = useParams();
  const assignmentsManager = useInjection(AssignmentsManager);
  const snackbarService = useInjection(SnackbarService);
  
  const store = useMemo(() => new ReviewAssignmentDetailsStore(assignmentsManager, snackbarService), []);

  useEffect(() => {
    if (id) {
      store.loadAssignmentDetails(parseInt(id));
    }
  }, [id]);

  const { assignment, isLoading } = store.state;

  if (isLoading) {
    return (
      <div className="p-6">
        <progress className="progress progress-primary w-full"></progress>
      </div>
    );
  }

  if (!assignment)
    return (
      <div className="p-6">
        <div className="alert alert-error">
          <span>Assignment not found</span>
        </div>
      </div>
    )

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-primary-900 mb-6">Review: {assignment.challenge.name}</h1>
      <div className="space-y-6">
        <AssignmentDetails assignment={assignment} />
        <AttemptsContent store={store} />
      </div>
    </div>
  );
});

const AttemptsContent = observer(({ store }: { store: ReviewAssignmentDetailsStore }) => {
  const { assignment, selectedAttempt } = store.state;
  if (!assignment) return null;

  const attemptAccessor = useMemo(() => store.attemptAccessor(selectedAttempt), [selectedAttempt]);

  return (
    <div className="flex flex-col min-h-0 flex-1">
      <div className="flex justify-between items-center mb-4">
        <AttemptTabs store={
          {
            attempts: assignment.attempts,
            selectedAttempt: selectedAttempt,
            canCreateNewAttempt: false,
            createNewAttempt: () => {},
            updateCurrentAttempt: (attempt) => store.updateCurrentAttempt(attempt)
          }
        } />
      </div>
      <div className="flex flex-col min-h-0 flex-1">
        <AttemptHeader store={store} />
        <div className="min-h-0 flex-1">
          <AttemptEditor attemptAccessor={attemptAccessor} />
        </div>
      </div>
    </div>
  );
});

const AttemptHeader = observer(({ store }: { store: ReviewAssignmentDetailsStore }) => {
  const { selectedAttempt } = store.state;
  
  return (
    <div className="flex flex-col gap-4 mb-4">
      <div className="flex justify-between items-center">
        <AttemptInfo attempt={selectedAttempt} />
      </div>
      {selectedAttempt?.status === ChallengeAttemptStatus.Accepted && selectedAttempt.evaluation && (
        <EvaluationInfo evaluation={selectedAttempt.evaluation} />
      )}
    </div>
  );
});


const AttemptEditor = observer(({ attemptAccessor }: { attemptAccessor: AttemptAccessor | null }) => {
  if (!attemptAccessor) return null;
  return (
    <FileEditor store={attemptAccessor} />
  )
}); 