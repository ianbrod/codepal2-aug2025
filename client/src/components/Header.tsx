import { Settings } from 'lucide-react';
import { useVllama } from '../context/VllamaContext';
import { useState } from 'preact/hooks';

interface HeaderProps {
  onSettingsToggle: () => void;
}

export function Header({ onSettingsToggle }: HeaderProps) {
  const { state } = useVllama();

  const getStatusDisplay = () => {
    switch (state.agentStatus) {
      case 'idle': return { text: 'Ready', color: 'bg-vscode-green', pulse: false };
      case 'connecting': return { text: 'Connecting...', color: 'bg-vscode-blue', pulse: true };
      case 'thinking_triage': return { text: 'Thinking...', color: 'bg-vscode-blue', pulse: true };
      case 'escalating': return { text: 'Escalating...', color: 'bg-vscode-yellow', pulse: true };
      case 'thinking_primary': return { text: 'Analyzing...', color: 'bg-vscode-blue', pulse: true };
      case 'indexing': return { text: 'Indexing...', color: 'bg-vscode-blue', pulse: true };
      case 'diff_pending': return { text: 'Diff Ready', color: 'bg-vscode-yellow', pulse: false };
      case 'error': return { text: 'Error', color: 'bg-vscode-red', pulse: false };
      case 'restarting': return { text: 'Restarting...', color: 'bg-vscode-blue', pulse: true };
      default: return { text: 'Unknown', color: 'bg-vscode-text-secondary', pulse: false };
    }
  };

  const status = getStatusDisplay();

  return (
    <header className="flex items-center justify-between px-4 py-2 bg-vscode-panel border-b border-vscode-border shrink-0">
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-vscode-green rounded-full"></div>
          <span className="text-sm font-medium">vllama</span>
        </div>
        
        <div 
          className="flex items-center space-x-2 px-3 py-1 bg-vscode-surface rounded-full text-xs" 
          role="status" 
          aria-live="polite"
        >
          <div className={`w-1.5 h-1.5 ${status.color} rounded-full ${status.pulse ? 'animate-pulse' : ''}`}></div>
          <span data-testid="agent-status">{status.text}</span>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        {state.agentStatus === 'indexing' && (
          <div className="flex items-center space-x-2">
            <div className="w-32 h-1 bg-vscode-input rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-vscode-blue transition-all duration-300"></div>
            </div>
            <button 
              className="text-vscode-text-secondary hover:text-vscode-text p-1"
              data-testid="button-cancel-indexing"
            >
              <i data-lucide="x" className="w-3 h-3"></i>
            </button>
          </div>
        )}
        
        <button 
          className="p-1.5 text-vscode-text-secondary hover:text-vscode-text hover:bg-vscode-hover rounded transition-colors" 
          onClick={onSettingsToggle}
          data-testid="button-settings"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
