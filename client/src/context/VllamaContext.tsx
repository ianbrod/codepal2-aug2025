import { createContext } from 'preact';
import { useContext, useReducer, useEffect, useState } from 'preact/hooks';
import { ComponentChildren } from 'preact';
import type { VllamaState, ScaffoldToUiMessage, UiToScaffoldMessage } from '../types/ipc-contract';
import { getVSCodeApi } from '../utils/vscode';

interface VllamaContextType {
  state: VllamaState;
  sendMessage: (message: UiToScaffoldMessage) => void;
  error: string | null;
  toast: { message: string; actions?: { label: string; toolCallId: string; command: string }[] } | null;
  dismissToast: () => void;
  dispatch: (action: VllamaAction) => void;
}

const VllamaContext = createContext<VllamaContextType | null>(null);

type VllamaAction = 
  | { type: 'UPDATE_STATE'; payload: VllamaState }
  | { type: 'UPDATE_STATUS'; payload: { status: string } }
  | { type: 'ADD_MESSAGE'; payload: { message: any } }
  | { type: 'STREAM_TOKEN'; payload: { messageId: string; token: string } }
  | { type: 'STREAM_END'; payload: { messageId: string } }
  | { type: 'SHOW_ERROR'; payload: { title: string; message: string } }
  | { type: 'SHOW_TOAST'; payload: { message: string; actions?: any[] } }
  | { type: 'DISMISS_TOAST' }
  | { type: 'CLEAR_ERROR' };

const initialState: VllamaState = {
  messages: [],
  agentStatus: 'idle',
  isIndexed: false
};

function vllamaReducer(state: VllamaState, action: VllamaAction): VllamaState {
  switch (action.type) {
    case 'UPDATE_STATE':
      return { ...action.payload };
    
    case 'UPDATE_STATUS':
      return { ...state, agentStatus: action.payload.status as any };
    
    case 'ADD_MESSAGE':
      return { 
        ...state, 
        messages: [...state.messages, action.payload.message] 
      };
    
    case 'STREAM_TOKEN':
      return {
        ...state,
        messages: state.messages.map(msg => 
          msg.id === action.payload.messageId 
            ? { ...msg, text: msg.text + action.payload.token }
            : msg
        )
      };
    
    case 'STREAM_END':
      return {
        ...state,
        messages: state.messages.map(msg =>
          msg.id === action.payload.messageId
            ? { ...msg, isStreaming: false }
            : msg
        )
      };
    
    default:
      return state;
  }
}

const VllamaContextImpl = createContext<VllamaContextType | null>(null);

export function VllamaProvider({ children }: { children: ComponentChildren }) {
  const [state, dispatch] = useReducer(vllamaReducer, initialState);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<any>(null);

  const sendMessage = (message: UiToScaffoldMessage) => {
    getVSCodeApi().postMessage(message);
  };

  const dismissToast = () => {
    setToast(null);
  };

  useEffect(() => {
    const handleMessage = (event: any) => {
      const message: ScaffoldToUiMessage = event.detail?.data || event.data;
      
      if (!message || typeof message.type !== 'string') {
        return; // Ignore invalid messages
      }
      
      switch (message.type) {
        case 'state_update':
          dispatch({ type: 'UPDATE_STATE', payload: message.payload });
          break;
        
        case 'agent_status_update':
          dispatch({ type: 'UPDATE_STATUS', payload: message.payload });
          break;
        
        case 'add_message':
          dispatch({ type: 'ADD_MESSAGE', payload: message.payload });
          break;
        
        case 'stream_token':
          dispatch({ type: 'STREAM_TOKEN', payload: message.payload });
          break;
        
        case 'stream_end':
          dispatch({ type: 'STREAM_END', payload: message.payload });
          break;
        
        case 'show_error':
          setError(`${message.payload.title}: ${message.payload.message}`);
          break;
        
        case 'show_toast':
          setToast(message.payload);
          break;
      }
    };

    // Listen for VS Code messages and custom events (for mock API)
    window.addEventListener('message', handleMessage);

    // Send UI ready message
    sendMessage({ type: 'ui_ready' });

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const contextValue: VllamaContextType = {
    state,
    sendMessage,
    error,
    toast,
    dismissToast,
    dispatch
  };

  return (
    <VllamaContextImpl.Provider value={contextValue}>
      {children}
    </VllamaContextImpl.Provider>
  );
}

export function useVllama(): VllamaContextType {
  const context = useContext(VllamaContextImpl);
  if (!context) {
    throw new Error('useVllama must be used within VllamaProvider');
  }
  return context;
}
