import { AlertTriangle } from 'lucide-react';
import { useVllama } from '../context/VllamaContext';

export function ErrorBanner() {
  const { error, dispatch } = useVllama();

  if (!error) return null;

  const handleRetry = () => {
    dispatch({ type: 'CLEAR_ERROR' });
    // Could trigger a reconnection attempt here
  };

  return (
    <div className="px-4 py-2 bg-vscode-red bg-opacity-20 border-b border-vscode-red text-vscode-red">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4" />
          <span className="text-sm" data-testid="text-error-message">{error}</span>
        </div>
        <button 
          className="px-3 py-1 bg-vscode-red bg-opacity-20 hover:bg-opacity-30 rounded text-xs transition-colors"
          onClick={handleRetry}
          data-testid="button-retry"
        >
          Retry
        </button>
      </div>
    </div>
  );
}
