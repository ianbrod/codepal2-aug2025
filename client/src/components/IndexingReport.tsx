import { CheckCircle, X } from 'lucide-react';

interface IndexingReportProps {
  isOpen: boolean;
  onClose: () => void;
  data?: {
    filesProcessed: number;
    codeFiles: number;
    knowledgeEntries: number;
    timeTaken: string;
  };
}

export function IndexingReport({ isOpen, onClose, data }: IndexingReportProps) {
  if (!isOpen) return null;

  const defaultData = {
    filesProcessed: 0,
    codeFiles: 0,
    knowledgeEntries: 0,
    timeTaken: '0s'
  };

  const stats = data || defaultData;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      data-testid="indexing-report-modal"
    >
      <div className="bg-vscode-panel border border-vscode-border rounded-lg w-full max-w-lg">
        <div className="flex items-center justify-between p-4 border-b border-vscode-border">
          <h2 className="text-lg font-semibold">Indexing Complete</h2>
          <button 
            className="p-1 text-vscode-text-secondary hover:text-vscode-text"
            onClick={onClose}
            data-testid="button-close-indexing-report"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        
        <div className="p-4 space-y-4">
          <div className="flex items-center space-x-2 text-vscode-green">
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">Workspace successfully indexed</span>
          </div>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-vscode-text-secondary">Files processed:</span>
              <span data-testid="stat-files-processed">{stats.filesProcessed}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-vscode-text-secondary">Code files:</span>
              <span data-testid="stat-code-files">{stats.codeFiles}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-vscode-text-secondary">Knowledge entries:</span>
              <span data-testid="stat-knowledge-entries">{stats.knowledgeEntries}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-vscode-text-secondary">Time taken:</span>
              <span data-testid="stat-time-taken">{stats.timeTaken}</span>
            </div>
          </div>
          
          <div className="flex justify-end pt-4 border-t border-vscode-border">
            <button 
              className="px-4 py-2 bg-vscode-blue hover:bg-opacity-80 rounded transition-colors"
              onClick={onClose}
              data-testid="button-get-started"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
