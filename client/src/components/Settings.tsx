import { X } from 'lucide-react';
import { useState } from 'react';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Settings({ isOpen, onClose }: SettingsProps) {
  const [systemPrompt, setSystemPrompt] = useState('');
  const [rememberThreshold, setRememberThreshold] = useState('always_ask');

  if (!isOpen) return null;

  const handleSave = () => {
    // TODO: Save settings via IPC
    console.log('Save settings:', { systemPrompt, rememberThreshold });
    onClose();
  };

  const handleKeyDown = (e: any) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onKeyDown={handleKeyDown}
      data-testid="settings-modal"
    >
      <div className="bg-vscode-panel border border-vscode-border rounded-lg w-full max-w-2xl max-h-80vh overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-vscode-border">
          <h2 className="text-lg font-semibold">Settings</h2>
          <button 
            className="p-1 text-vscode-text-secondary hover:text-vscode-text"
            onClick={onClose}
            data-testid="button-close-settings"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        
        <div className="p-4 space-y-6 overflow-y-auto">
          <div>
            <label className="block text-sm font-medium mb-2">System Prompt</label>
            <textarea 
              className="w-full bg-vscode-input border border-vscode-border rounded px-3 py-2 text-sm h-32 resize-none focus:outline-none focus:ring-2 focus:ring-vscode-blue"
              placeholder="Enter custom system prompt..."
              value={systemPrompt}
              onInput={(e) => setSystemPrompt(e.currentTarget.value)}
              data-testid="input-system-prompt"
            />
            <p className="text-xs text-vscode-text-secondary mt-1">
              Customize how vllama behaves and responds
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Remember Threshold</label>
            <select 
              className="w-full bg-vscode-input border border-vscode-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-vscode-blue"
              value={rememberThreshold}
              onChange={(e) => setRememberThreshold(e.currentTarget.value)}
              data-testid="select-remember-threshold"
            >
              <option value="always_ask">Always ask</option>
              <option value="auto_remember">Auto-remember important changes</option>
              <option value="never_remember">Never remember</option>
            </select>
            <p className="text-xs text-vscode-text-secondary mt-1">
              Control when vllama saves context to memory
            </p>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4 border-t border-vscode-border">
            <button 
              className="px-4 py-2 text-vscode-text-secondary hover:text-vscode-text transition-colors"
              onClick={onClose}
              data-testid="button-cancel-settings"
            >
              Cancel
            </button>
            <button 
              className="px-4 py-2 bg-vscode-blue hover:bg-opacity-80 rounded transition-colors"
              onClick={handleSave}
              data-testid="button-save-settings"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
