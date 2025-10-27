import { action, makeAutoObservable } from 'mobx';
import { User } from '../../../managers/api/models/user';
import type { PageSize, PaginatedResult } from '../../../managers/api/models/pagination';
import { UserManager } from '../../../managers/user/user-manager';
import { SnackbarService } from '../../../services/snackbar/snackbar-service';
import { ChallengesManager } from '../../../managers/challenges/challenges-manager';
import type { Challenge } from '../../../managers/api/models/challenge';
import { debounce, wait } from '../../../utils/promise';
import { AssignmentsManager } from '../../../managers/assignments/assignments-manager';

export interface AssignChallengeState {
  challenge: Challenge | null;
  users: User[];
  totalCount: number;
  currentPage: number;
  pageSize: PageSize;
  loadingRequests: number;
  totalPages: number;
  searchQuery: string;
}

export class AssignChallengeStore {
  state: AssignChallengeState = {
    challenge: null,
    users: [],
    totalCount: 0,
    currentPage: 1,
    pageSize: 10,
    loadingRequests: 0,
    totalPages: 0,
    searchQuery: ''
  };

  private debouncedSearch: () => void;

  constructor(
    private readonly challengeId: number,
    private readonly userManager: UserManager,
    private readonly challengesManager: ChallengesManager,
    private readonly assignmentsManager: AssignmentsManager,
    private readonly snackbarService: SnackbarService
  ) {
    makeAutoObservable(this);
    this.debouncedSearch = debounce(() => this.reloadUsers(), 300);
  }

  setSearchQuery = (query: string) => {
    this.state.searchQuery = query;
    this.state.currentPage = 1;
    this.debouncedSearch();
  };

  setPage = (page: number) => {
    this.state.currentPage = page;
    this.reloadUsers();
  };

  async prepareData() {
    try {
      const [challenge, users] = await Promise.all([
        this.loadChallenge(),
        this.loadUsers()
      ]);

      this.onChallengeReady(challenge);
      this.onUsersReady(users);
    } catch (error) {
      this.snackbarService.error('Failed to load users and challenge');
    }
  }

  async assignChallenge(accountId: number, motivation: string) {
    try {
      this.requestLoading()
      await this.assignmentsManager.assignChallenge(this.challengeId, accountId, motivation);
    } catch (error) {
      this.snackbarService.error('Failed to assign challenge');
    } finally {
      this.stopLoading();
    }
  }

  get isLoading() {
    return this.state.loadingRequests > 0;
  }

  private requestLoading() {
    this.state.loadingRequests++;
  }

  private stopLoading() {
    this.state.loadingRequests = Math.max(this.state.loadingRequests - 1, 0);
  }

  @action
  private onChallengeReady(challenge: Challenge) {
    this.state.challenge = challenge;
  }

  @action
  private onUsersReady(usersResult: PaginatedResult<User>) {
    this.state.users = usersResult.items;
    this.state.totalCount = usersResult.total;
    this.state.currentPage = usersResult.page;
    this.state.totalPages = usersResult.totalPages;
  }

  private async loadChallenge() {
    try {
      this.requestLoading()
      const challenge = await this.challengesManager.getChallenge(this.challengeId);
      return challenge;
    } catch (error) {
      throw error
    } finally {
      this.stopLoading();
    }
  }

  private async reloadUsers() {
    try {
      const users = await this.loadUsers();
      this.onUsersReady(users);
    } catch (error) {
      this.snackbarService.error('Failed to load users');
    }
  }

  private async loadUsers() {
    await wait(1000);
    try {
      this.requestLoading()
      const users = await this.userManager.getUsers({
        page: this.state.currentPage,
        pageSize: this.state.pageSize,
        name: this.state.searchQuery
      });
      return users
    } catch (error) {
      throw error;
    } finally {
      this.stopLoading();
    }
  }
} 

