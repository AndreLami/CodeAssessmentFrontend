import { action, makeAutoObservable } from "mobx";
import { ChallengeAttempt } from "../../managers/api/models/assignment";
import { EditorFile, EditorStore, FileAccessor } from "../FileEditor/file-editor-model";
import type { ChallengeFile } from "../../managers/api/models/challenge";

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
    readonly attempt: ChallengeAttempt,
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

  updateName(name: string) {
    this.updateFile({ ...this.file, name })
  }

  updateDescription(description: string) {
    this.updateFile({ ...this.file, description })
  }

  updateData(data: string) {
    this.updateFile({ ...this.file, data })
  }

  updateType(type: string) {
    this.updateFile({ ...this.file, type })
  }

  private updateFile = action((file: ChallengeFile) => {
    this.attempt.files = this.attempt.files.map(f => f.id === file.id ? file : f);
    this.file = this.attempt.files.find(f => f.id === this.file.id) || this.file;
  })
}


export class AttemptAccessor implements EditorStore {
  private selectedFileId: number | null = null

  constructor(
    readonly attempt: ChallengeAttempt,
    readonly isEditable: boolean = false
  ) {
    this.selectedFileId = this.attempt.files[0]?.id || null
    makeAutoObservable(this)
  }

  get selectedFile(): EditorFile | null {
    return this.attempt.files.find(f => f.id === this.selectedFileId) || null
  }

  updateSelectedFileId = action((fileId: number) => {
    this.selectedFileId = fileId
  })

  get files() {
    return this.attempt?.files || [];
  }

 
  addFile = action(() => {
    const newFile = createFile();
    this.attempt.files.push(newFile);
  })

  
  removeFile = action((file: ChallengeFile) => {
    this.attempt.files = this.attempt.files.filter(f => f.id !== file.id)
  })

  fileAccessor(file: EditorFile | null): FileAccessor | null {
    if (!file) return null;

    return new ChallengeFileAccessor(this.attempt, file);
  }

}