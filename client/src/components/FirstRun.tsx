import { BrainCircuit } from 'lucide-react';
import { useVllama } from '../context/VllamaContext';

export function FirstRun() {
  const { sendMessage } = useVllama();

  const handleStartIndexing = () => {
    sendMessage({ type: 'start_indexing' });
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center">
      <div className="max-w-md">
        <div className="w-16 h-16 bg-vscode-blue bg-opacity-20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
          <BrainCircuit className="w-8 h-8 text-vscode-blue" />
        </div>
        <h1 className="text-xl font-semibold mb-3">Welcome to vllama</h1>
        <p className="text-vscode-text-secondary mb-6 leading-relaxed">
          Your local AI coding assistant. To get started, I need to index your workspace to understand your codebase structure and context.
        </p>
        <button 
          className="px-6 py-2.5 bg-vscode-blue hover:bg-opacity-80 rounded font-medium transition-colors"
          onClick={handleStartIndexing}
          data-testid="button-start-indexing"
        >
          Index Workspace
        </button>
        <p className="text-xs text-vscode-text-secondary mt-3">
          This respects your .gitignore and stores data locally
        </p>
      </div>
    </div>
  );
}
