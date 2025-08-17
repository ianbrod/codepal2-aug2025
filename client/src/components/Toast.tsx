import { CheckCircle, X } from 'lucide-react';
import { useVllama } from '../context/VllamaContext';

export function Toast() {
  const { toast, dismissToast, sendMessage } = useVllama();

  if (!toast) return null;

  const handleAction = (action: { label: string; toolCallId: string; command: string }) => {
    if (action.command === 'undo_write') {
      // Handle undo action
      sendMessage({ type: 'reject_diff', payload: { toolCallId: action.toolCallId } });
    } else if (action.command === 'open_file') {
      // Handle open file action
      console.log('Open file:', action.toolCallId);
    }
    dismissToast();
  };

  return (
    <div className="fixed bottom-4 right-4 z-50" data-testid="toast">
      <div className="bg-vscode-surface border border-vscode-border rounded-lg shadow-lg p-4 min-w-72">
        <div className="flex items-start space-x-3">
          <CheckCircle className="w-5 h-5 text-vscode-green mt-0.5" />
          <div className="flex-1">
            <div className="text-sm font-medium" data-testid="text-toast-message">
              {toast.message}
            </div>
            {toast.actions && toast.actions.length > 0 && (
              <div className="flex items-center space-x-2 mt-2">
                {toast.actions.map((action, index) => (
                  <button 
                    key={index}
                    className="text-xs text-vscode-blue hover:underline"
                    onClick={() => handleAction(action)}
                    data-testid={`button-toast-${action.command}`}
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button 
            className="text-vscode-text-secondary hover:text-vscode-text"
            onClick={dismissToast}
            data-testid="button-close-toast"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
