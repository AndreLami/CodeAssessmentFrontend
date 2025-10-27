import { makeAutoObservable } from "mobx";
import { AssignmentsManager } from "../../../managers/assignments/assignments-manager";
import { PaginationParams, PageSize } from "../../../managers/api/models/pagination";
import { SnackbarService } from '../../../services/snackbar/snackbar-service';
import { ReviewAssignmentListItem } from "../../../managers/api/models/assignment";

export interface ReviewAssignmentsState {
  assignments: ReviewAssignmentListItem[];
  totalCount: number;
  currentPage: number;
  pageSize: PageSize;
  isLoading: boolean;
  totalPages: number;
}

function createState(): ReviewAssignmentsState {
  return {
    assignments: [],
    totalCount: 0,
    currentPage: 1,
    pageSize: 10,
    isLoading: false,
    totalPages: 0,
  };
}

export class ReviewAssignmentsStore {
  private _state = createState();

  get state() {
    return this._state;
  }

  constructor(
    private readonly assignmentsManager: AssignmentsManager,
    private readonly snackbarService: SnackbarService
  ) {
    makeAutoObservable(this);
  }

  async loadAssignments(page: number = 1) {
    this._state.isLoading = true;

    try {
      const params: PaginationParams = {
        page,
        pageSize: this._state.pageSize,
      };

      const result = await this.assignmentsManager.getReviewAssignments(params);
      this._state.assignments = result.items;
      this._state.totalCount = result.total;
      this._state.currentPage = result.page;
      this._state.totalPages = result.totalPages;
    } catch (error) {
      this.snackbarService.error('Failed to load assignments');
      this.snackbarService.error('Sorry, something went wrong');
    } finally {
      this._state.isLoading = false;
    }
  }

  get totalPages(): number {
    return Math.ceil(this._state.totalCount / this._state.pageSize);
  }
} 