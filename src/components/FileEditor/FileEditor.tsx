import { observer } from 'mobx-react-lite';
import { PlusIcon, XMarkIcon, DocumentIcon } from '@heroicons/react/24/outline';
import Editor from '@monaco-editor/react';
import { EditorStore, FileAccessor } from './file-editor-model';
import { useMemo } from 'react';


const FileEditor = observer(({ store }: { store: EditorStore | null }) => {
  if (!store) return null;
  const selectedFile = store.selectedFile

  const fileAccessor = useMemo(() => store.fileAccessor(selectedFile), [selectedFile])
  return (
    <div className="mt-4 flex-1">
      <div className="flex h-full bg-white rounded-lg shadow overflow-hidden">
        <FileExplorer
          store={store}
          selectedFileId={selectedFile?.id}
          onFileSelected={(fileId: number) => store.updateSelectedFileId(fileId)}
        />
        <div className="flex-1 border-l border-secondary-200">
          <FileContent 
            fileAccessor={fileAccessor} 
            // file={selectedFile}
            isEditable={store.isEditable}
          />
        </div>
      </div>
    </div>
  )
});
export default FileEditor;

const FILE_TYPES = [
  { value: 'css', label: 'CSS' },
  { value: 'html', label: 'HTML' },
  { value: 'text', label: 'Text' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'kotlin', label: 'Kotlin' },
  { value: 'swift', label: 'Swift' },
];

interface FileExplorerProps {
  store: EditorStore;
  onFileSelected: (fileId: number) => void;
  selectedFileId: number | null | undefined;
}

const FileExplorer = observer(({ store, selectedFileId, onFileSelected }: FileExplorerProps) => {
  const files = store.files
  return (
    <div className="w-64 bg-secondary-50 border-r border-secondary-200 h-full">
      <div className="p-2 flex flex-col gap-2">
        {files.map((file) => (
          <div
            key={file.id}
            className={`flex items-center justify-between p-2 rounded-lg cursor-pointer ${
              selectedFileId === file.id
                ? 'bg-primary-100 text-primary-700'
                : 'hover:bg-secondary-100 text-secondary-700'
            }`}
            onClick={() => onFileSelected(file.id)}
          >
            <div className="flex items-center space-x-2">
              <DocumentIcon className="h-4 w-4" />
              <span className="text-sm">{file.name}</span>
            </div>
            {store.isEditable && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  store.removeFile(file);
                }}
                className="p-1 hover:bg-secondary-200 rounded-full transition-colors"
              >
              <XMarkIcon className="h-4 w-4" />
              </button>
            )}
          </div>
        ))}
      </div>
      {store.isEditable && (
        <div className="p-4 border-t border-secondary-200">
          <button
            onClick={() => store.addFile() }
          className="flex items-center space-x-1 px-3 py-1.5 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors w-full"
        >
          <PlusIcon className="h-4 w-4" />
          <span>Add File</span>
          </button>
        </div>
      )}
    </div>
  );
});

interface FileContentProps {
  fileAccessor: FileAccessor | null;
  isEditable: boolean;
}

const FileContent = observer(({ fileAccessor, isEditable }: FileContentProps) => {
  if (!fileAccessor) {
    return (
      <div className="flex items-center justify-center h-full text-secondary-500">
        Select a file to view its content
      </div>
    );
  }

  const {
    name: fileName, description: fileDescription, type: fileType, data: fileData
  } = {...fileAccessor.file}

  
  const onContentChange = (value: string | undefined) => {
    // Some bug with Monaco editor in readonly mode, so we need to handle it manually
    if (!isEditable) return
    fileAccessor.updateData(value || '')
  }

  const getEditorLanguage = (type: string) => {
    switch (type) {
      case 'javascript':
        return 'javascript';
      case 'typescript':
        return 'typescript';
      case 'html':
        return 'html';
      case 'css':
        return 'css';
      case 'kotlin':
        return 'kotlin';
      case 'swift':
        return 'swift';
      default:
        return 'plaintext';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-secondary-200 space-y-4">
        <div>
          <label className="block text-sm font-medium text-secondary-700 mb-1">Name</label>
          <input
            type="text"
            value={fileName}
            onChange={(e) => fileAccessor.updateName(e.target.value)}
            className="input input-bordered w-full"
            disabled={!isEditable}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-secondary-700 mb-1">Description</label>
          <input
            type="text"
            value={fileDescription}
            onChange={(e) => fileAccessor.updateDescription(e.target.value)}
            className="input input-bordered w-full"
            disabled={!isEditable}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-secondary-700 mb-1">Type</label>
          <select
            value={fileType}
            onChange={(e) => fileAccessor.updateType(e.target.value)}
            className="select select-bordered w-full"
            disabled={!isEditable}
          >
            {FILE_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex-1 min-h-100">
        <Editor
          height="100%"
          language={getEditorLanguage(fileType || '')}
          value={fileData || ''}
          onChange={onContentChange}
          theme="vs-light"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            automaticLayout: true,
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            folding: true,
            bracketPairColorization: { enabled: true },
            renderWhitespace: 'selection',
            tabSize: 2,
            insertSpaces: true,
            renderLineHighlight: 'none',
            readOnly: !isEditable
          }}
        />
      </div>
    </div>
  );
});