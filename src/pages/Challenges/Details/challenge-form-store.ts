import { action, makeAutoObservable, toJS } from 'mobx';
import { ChallengesManager } from '../../../managers/challenges/challenges-manager';
import { SnackbarService } from '../../../services/snackbar/snackbar-service';
import { Challenge, createEmptyChallenge } from '../../../managers/api/models/challenge';
import { EditorFile, EditorStore, FileAccessor } from '../../../components/FileEditor/file-editor-model';
import type {ChallengeFile } from '../../../managers/api/models/challenge';
import { EvaluationSkill } from '../../../managers/api/models/evaluation-skill';
import { EvaluationSkillsManager } from '../../../managers/evaluation-skills/evaluation-skills-manager';
import { debounce, wait } from '../../../utils/promise';

function createFile() {
  return { 
    id: Date.now(), 
    name: 'File', 
    description: '', 
    type: 'text', 
    data: '', 
    createdAt: new Date(), 
    updatedAt: new Date() 
  }
}

export class ChallengeFileAccessor implements FileAccessor {
  constructor(
    readonly challenge: Challenge,
    public file: ChallengeFile,
  ) {
    makeAutoObservable(this)
  }

  get name() {
    return this.file.name;
  }

  get description() {
    return this.file.description;
  }

  @action
  updateName(name: string) {
    this.updateFile({ ...this.file, name })
  }

  @action
  updateDescription(description: string) {
    this.updateFile({ ...this.file, description })
  }

  @action
  updateData(data: string) {
    this.updateFile({ ...this.file, data })
  }

  @action
  updateType(type: string) {
    this.updateFile({ ...this.file, type })
  }

  private updateFile(file: ChallengeFile) {
    this.challenge.files = this.challenge.files.map(f => f.id === file.id ? file : f);
    this.file = this.challenge.files.find(f => f.id === this.file.id) || this.file;
  }
}

export class ChallengeEditorStore implements EditorStore {
  private selectedFileId: number | null = null

  constructor(
    readonly challenge: Challenge,
  ) {
    this.selectedFileId = this.challenge.files[0]?.id || null
    makeAutoObservable(this)
  }

  get files() {
    return this.challenge.files || [];
  }

  get selectedFile(): EditorFile | null {
    return this.challenge.files.find(f => f.id === this.selectedFileId) || null
  }

  updateSelectedFileId = action((fileId: number) => {
    this.selectedFileId = fileId
  })

  addFile = action(() => {
    const newFile = createFile();
    this.challenge.files.push(newFile);
  })

  
  removeFile = action((file: ChallengeFile) => {
    this.challenge.files = this.challenge.files.filter(f => f.id !== file.id)
  })

  fileAccessor(file: EditorFile | null): FileAccessor | null {
    if (!file) return null;
    return new ChallengeFileAccessor(this.challenge, file);
  }

  get isEditable(): boolean {
    return true;
  }
}

export interface ChallengeFormState {
  isLoading: boolean;
  challenge: Challenge;
}

export class ChallengeFormStore {
  
  state: ChallengeFormState = {
    isLoading: false,
    challenge: createEmptyChallenge(),
  };

  constructor(
    private readonly challengeId: number | null,
    private readonly challengesManager: ChallengesManager,
    private readonly snackbarService: SnackbarService,
    private readonly skillsManager: EvaluationSkillsManager,
  ) {
    makeAutoObservable(this);
  }

  get editorStore(): ChallengeEditorStore {
    return new ChallengeEditorStore(this.state.challenge);
  }

  async prepareChallenge() {
    const challengeId = this.challengeId;
    if (challengeId === null || challengeId === undefined) {
      return
    }

    try {
      this.startLoading()

      const challenge = await this.challengesManager.getChallenge(challengeId);
      this.updateState(state => {
        this.state.challenge = challenge;
      });
    } catch (error) {
      this.snackbarService.error('Failed to load challenge');
    } finally {
      this.stopLoading()
    }
  }

  addSkill(skill: EvaluationSkill) {
    this.updateState((state) => {
      state.challenge.skills = [...state.challenge.skills, skill];
    })
  };

  removeSkill = (skillName: string) => {
    this.updateState((state) => {
      
      state.challenge.skills = state.challenge.skills.filter(s => s.name !== skillName);
    })
  };

  getSkills = async () => {
    await wait(200)
    return this.skillsManager.getSkills();
  }

  async saveChallenge() {
    if (this.challengeId === null) {
      await this.createChallenge()
    } else {
      await this.updateChallenge()
    }
  } 

  private async createChallenge() {
    try {
      this.startLoading()
      await this.challengesManager.createChallenge(this.state.challenge)
      this.snackbarService.success('Challenge created successfully');
    } catch (error) {
      this.snackbarService.error('Failed to create challenge');
      throw error;
    } finally {
      this.stopLoading()
    }
  }

  private async updateChallenge() {
    try {
      const challengeId = this.challengeId!!;
      this.startLoading()
      console.log('!!!D Challenge skill', toJS(this.state.challenge.skills))
      await this.challengesManager.updateChallenge(challengeId, this.state.challenge);
      this.snackbarService.success('Challenge updated successfully');
    } catch (error) {
      this.snackbarService.error('Failed to update challenge');
      throw error;
    } finally {
      this.stopLoading()
    }
  }

  private updateState = action((stateUpdater: (state: ChallengeFormState) => void) => {
    stateUpdater(this.state);
  })

  private startLoading() {
    this.updateState(state => {
      state.isLoading = true;
    })
  }

  private stopLoading() {
    this.updateState(state => {
      state.isLoading = false;
    })
  }
} 