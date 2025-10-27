import { action, makeAutoObservable, runInAction, toJS } from 'mobx';
import { AssignmentsManager } from '../../../managers/assignments/assignments-manager';
import { SnackbarService } from '../../../services/snackbar/snackbar-service';
import { ChallengeAttemptStatus, type ChallengeAssignment, type ChallengeAttempt } from '../../../managers/api/models/assignment';
import type { ChallengeFile } from '../../../managers/api/models/challenge';
import { wait } from '../../../utils/promise';
import { AttemptAccessor } from '../../../components/Assignment/attempt-store-utils';



export class AssignmentDetailsStore {
  state = {
    assignment: null as ChallengeAssignment | null,
    selectedAttempt: null as ChallengeAttempt | null,
    isLoading: false,
    isSubmitting: false,
  };

  constructor(
    private assignmentsManager: AssignmentsManager,
    private snackbarService: SnackbarService
  ) {
    makeAutoObservable(this);
  }

  attemptAccessor(attempt: ChallengeAttempt | null) {
    if (!attempt) return null;
    const isEditable = attempt.status === ChallengeAttemptStatus.New || attempt.status === ChallengeAttemptStatus.Failed
    return new AttemptAccessor(attempt, isEditable);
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
      runInAction(() => {
        this.state.isLoading = false;
      });
    }
  }

  updateCurrentAttempt = action((attempt: ChallengeAttempt) => {
    this.state.selectedAttempt = attempt;
  })

  async submitAttempt(attemptId: number, files: ChallengeFile[]) {
    this.state.isSubmitting = true;
    try {
      await wait(1000)
      await this.assignmentsManager.submitAttempt(attemptId, files);
      this.snackbarService.success('Attempt submitted successfully');
      await this.loadAssignmentDetails(this.state.assignment?.id || 0);
    } catch (error) {
      this.snackbarService.error('Failed to submit attempt');
      throw error;
    } finally {
      this.state.isSubmitting = false;
    }
  }

  async createNewAttempt() {
    if (!this.state.assignment) return;
    
    try {
      const updatedAssignment = await this.assignmentsManager.createNewAttempt(this.state.assignment.id);
      runInAction(() => {
        this.state.assignment = updatedAssignment;
        this.state.selectedAttempt = updatedAssignment.attempts[updatedAssignment.attempts.length - 1];
      });
      this.snackbarService.success('New attempt created successfully');
    } catch (error) {
      this.snackbarService.error('Failed to create new attempt');
    }
  }

  get canCreateNewAttempt() {
    return this.state.assignment?.attempts.every(a => {
      return a.status === ChallengeAttemptStatus.Accepted || a.status === ChallengeAttemptStatus.Failed
    }) || false;
  }
} 