import { action, makeAutoObservable, runInAction } from 'mobx';
import { AssignmentsManager } from '../../../managers/assignments/assignments-manager';
import { SnackbarService } from '../../../services/snackbar/snackbar-service';
import type { ChallengeAttempt } from '../../../managers/api/models/assignment';
import type { ChallengeAssignment } from '../../../managers/api/models/assignment';
import { AttemptAccessor } from '../../../components/Assignment/attempt-store-utils';



export class ReviewAssignmentDetailsStore {
  state = {
    assignment: null as ChallengeAssignment | null,
    selectedAttempt: null as ChallengeAttempt | null,
    isLoading: false,
  };

  constructor(
    private assignmentsManager: AssignmentsManager,
    private snackbarService: SnackbarService
  ) {
    makeAutoObservable(this);
  }

  attemptAccessor(attempt: ChallengeAttempt | null) {
    if (!attempt) return null;
    return new AttemptAccessor(attempt, false);
  }

  async loadAssignmentDetails(id: number) {
    this.state.isLoading = true;

    try {
      const assignment = await this.assignmentsManager.getAssignment(id);
      runInAction(() => {
        this.state.assignment = assignment
        this.state.selectedAttempt = this.state.assignment.attempts[this.state.assignment.attempts.length - 1];
      });
    } catch (error) {
      this.snackbarService.error('Failed to load assignment details');
    } finally {
      this.state.isLoading = false;
    }
  }

  @action
  updateCurrentAttempt(attempt: ChallengeAttempt) {
    this.state.selectedAttempt = attempt;
  }
} 