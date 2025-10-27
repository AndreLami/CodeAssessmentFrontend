import { makeAutoObservable } from "mobx";
import { ChallengePreview } from "../../../managers/api/models/challenge";
import { PageSize, PaginationParams } from "../../../managers/api/models/pagination";
import { SnackbarService } from "../../../services/snackbar/snackbar-service";
import { ChallengesManager } from "../../../managers/challenges/challenges-manager";

export interface ChallengesState {
  challenges: ChallengePreview[];
  totalCount: number;
  currentPage: number;
  pageSize: PageSize;
  isLoading: boolean;
  totalPages: number;
}

export class ChallengesStore {
  state: ChallengesState = {
    challenges: [],
    totalCount: 0,
    currentPage: 1,
    pageSize: 10,
    isLoading: false,
    totalPages: 0
  };

  constructor(
    private readonly challengesManager: ChallengesManager,
    private readonly snackbarService: SnackbarService
  ) {
    makeAutoObservable(this);
  }

  async loadChallenges(page: number = 1) {
    this.state.isLoading = true;
    try {
      const params: PaginationParams = {
        page,
        pageSize: this.state.pageSize
      };

      const result = await this.challengesManager.getChallenges(params);
      
      this.state.challenges = result.items;
      this.state.totalCount = result.total;
      this.state.currentPage = result.page;
      this.state.totalPages = result.totalPages;
    } catch (error) {
      this.snackbarService.error('Failed to load challenges');
    } finally {
      this.state.isLoading = false;
    }
  }
} 