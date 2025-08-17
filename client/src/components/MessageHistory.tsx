import { FixedSizeList as List } from 'react-window';
import { useVllama } from '../context/VllamaContext';
import { ChatRow } from './ChatRow';
import { FirstRun } from './FirstRun';
import { useRef, useEffect } from 'preact/hooks';

const MESSAGE_HEIGHT = 100; // Approximate height per message

function MessageItem({ index, style, data }: any) {
  const message = data[index];
  
  return (
    <div style={style} className="px-4">
      <div className="py-2">
        <ChatRow message={message} />
      </div>
    </div>
  );
}

export function MessageHistory() {
  const { state } = useVllama();
  const listRef = useRef<any>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (listRef.current && state.messages.length > 0) {
      listRef.current.scrollToItem(state.messages.length - 1, 'end');
    }
  }, [state.messages.length]);

  // Show first run screen if not indexed and no messages
  if (!state.isIndexed && state.messages.length === 0) {
    return (
      <div className="flex-1 overflow-hidden" data-testid="first-run-screen">
        <FirstRun />
      </div>
    );
  }

  // Show empty state if indexed but no messages
  if (state.messages.length === 0) {
    return (
      <div className="flex-1 overflow-hidden flex items-center justify-center">
        <div className="text-center text-vscode-text-secondary">
          <p>Ready to help! Ask me anything about your code.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-hidden" data-testid="message-history">
      <List
        ref={listRef}
        height={window.innerHeight - 200} // Approximate available height
        width="100%"
        itemCount={state.messages.length}
        itemSize={MESSAGE_HEIGHT}
        itemData={state.messages}
        className="scrollbar-thin scrollbar-thumb-vscode-border"
      >
        {MessageItem}
      </List>
    </div>
  );
}
