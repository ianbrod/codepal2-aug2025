import { Send } from 'lucide-react';
import { useState, useRef } from 'preact/hooks';
import { useVllama } from '../context/VllamaContext';

export function Composer() {
  const { state, sendMessage } = useVllama();
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isDisabled = state.agentStatus === 'indexing' || state.agentStatus === 'error';

  const handleSubmit = () => {
    if (!input.trim() || isDisabled) return;

    sendMessage({ 
      type: 'user_prompt', 
      payload: { text: input.trim() } 
    });
    setInput('');
  };

  const handleKeyDown = (e: any) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const tokenCount = input.length; // Simple approximation
  const maxTokens = 4096;

  // Auto-resize textarea
  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  };

  return (
    <div className="border-t border-vscode-border bg-vscode-panel p-4 shrink-0">
      <div className="relative">
        <textarea 
          ref={textareaRef}
          className="w-full bg-vscode-input border border-vscode-border rounded-lg px-4 py-3 pr-12 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-vscode-blue focus:border-transparent transition-colors disabled:opacity-50" 
          placeholder={isDisabled ? "Agent is busy..." : "Ask vllama anything about your code..."}
          rows={3}
          value={input}
          onInput={(e) => {
            setInput(e.currentTarget.value);
            adjustTextareaHeight();
          }}
          onKeyDown={handleKeyDown}
          disabled={isDisabled}
          data-testid="input-message"
        />
        <button 
          className="absolute bottom-3 right-3 p-1.5 text-vscode-text-secondary hover:text-vscode-blue transition-colors disabled:opacity-50"
          onClick={handleSubmit}
          disabled={!input.trim() || isDisabled}
          data-testid="button-send"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
      
      <div className="flex items-center justify-between mt-2 text-xs text-vscode-text-secondary">
        <div className="flex items-center space-x-4">
          <span>Press Enter to send, Shift+Enter for new line</span>
          <span className="px-2 py-0.5 bg-vscode-surface rounded">Ctrl+/</span>
        </div>
        <div 
          className={tokenCount > maxTokens * 0.8 ? 'text-vscode-yellow' : ''}
          data-testid="text-token-count"
        >
          {tokenCount}/{maxTokens} tokens
        </div>
      </div>
    </div>
  );
}
