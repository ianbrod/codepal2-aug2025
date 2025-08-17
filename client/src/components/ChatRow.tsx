import { User, Bot, FileDiff } from 'lucide-react';
import { InspectableReasoning } from './InspectableReasoning';
import { useVllama } from '../context/VllamaContext';
import type { VllamaMessage } from '../types/ipc-contract';

interface ChatRowProps {
  message: VllamaMessage;
}

export function ChatRow({ message }: ChatRowProps) {
  const { sendMessage } = useVllama();

  const handleViewDiff = (toolCallId: string) => {
    sendMessage({ type: 'view_diff', payload: { toolCallId } });
  };

  const isUser = message.sender === 'user';

  return (
    <div className="flex space-x-3" data-testid={`chat-row-${message.id}`}>
      <div className={`flex-shrink-0 w-8 h-8 ${isUser ? 'bg-vscode-blue' : 'bg-vscode-green'} bg-opacity-20 rounded-full flex items-center justify-center`}>
        {isUser ? (
          <User className="w-4 h-4 text-vscode-blue" />
        ) : (
          <Bot className="w-4 h-4 text-vscode-green" />
        )}
      </div>
      
      <div className="flex-1 space-y-3">
        <div className="text-sm leading-relaxed" data-testid={`text-message-${message.id}`}>
          {message.text}
          {message.isStreaming && (
            <span className="inline-block w-2 h-4 bg-vscode-text ml-1 animate-pulse"></span>
          )}
        </div>

        {message.reasoningTree && (
          <InspectableReasoning reasoningTree={message.reasoningTree} />
        )}

        {message.diffBadge && (
          <div className="flex items-center space-x-2">
            <button 
              className="inline-flex items-center space-x-1 px-2 py-1 bg-vscode-yellow bg-opacity-20 text-vscode-yellow rounded text-xs hover:bg-opacity-30 transition-colors"
              onClick={() => handleViewDiff(message.diffBadge!.toolCallId)}
              data-testid={`button-view-diff-${message.diffBadge.toolCallId}`}
            >
              <FileDiff className="w-3 h-3" />
              <span>{message.diffBadge.text}</span>
            </button>
            <span className="text-xs text-vscode-text-secondary">Press Ctrl+D to review</span>
          </div>
        )}
      </div>
    </div>
  );
}
