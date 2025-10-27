
export interface EditorFile {
  id: number
  name: string
  description: string

  type: string

  data: string

  createdAt: Date
  updatedAt: Date
}

export interface FileAccessor {

  get file(): EditorFile
 
  updateName(name: string): void
  updateDescription(description: string): void
  updateData(data: string): void
  updateType(type: string): void

}

export interface EditorStore {
  get files(): EditorFile[]

  get selectedFile(): EditorFile | null
  updateSelectedFileId(fileId: number): void

  addFile(): void
  removeFile(file: EditorFile): void

  fileAccessor(file: EditorFile | null): FileAccessor | null

  get isEditable(): boolean

}