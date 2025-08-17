// src/types/ipc-contract.ts

// UI -> Scaffold (Extension Host)
export type UiToScaffoldMessage = 
  | { type: 'ui_ready' }
  | { type: 'user_prompt'; payload: { text: string } }
  | { type: 'view_diff'; payload: { toolCallId: string } }
  | { type: 'approve_diff'; payload: { toolCallId: string } }
  | { type: 'reject_diff'; payload: { toolCallId: string } }
  | { type: 'start_indexing' };

// Scaffold (Extension Host) -> UI
export type ScaffoldToUiMessage =
  | { type: 'state_update'; payload: VllamaState }
  | { type: 'agent_status_update'; payload: { status: AgentStatus } }
  | { type: 'add_message'; payload: { message: VllamaMessage } }
  | { type: 'stream_token'; payload: { messageId: string; token: string } }
  | { type: 'stream_end'; payload: { messageId: string } }
  | { type: 'show_error'; payload: { title: string; message: string } }
  | { type: 'show_toast'; payload: { message: string, actions?: { label: string, toolCallId: string, command: 'undo_write' | 'open_file' }[] } };

// Data Structures
export type AgentStatus = 'idle' | 'connecting' | 'thinking_triage' | 'escalating' | 'thinking_primary' | 'indexing' | 'diff_pending' | 'error' | 'restarting';

export interface VllamaMessage { 
  id: string; 
  sender: 'user' | 'agent'; 
  text: string; 
  isStreaming?: boolean; 
  reasoningTree?: ReasoningStep[]; 
  diffBadge?: { text: string; toolCallId: string }; 
}

export interface ReasoningStep { 
  kind: 'summary' | 'context' | 'tool_call' | 'result' | 'lifecycle'; 
  title: string; 
  content: any; 
  children?: ReasoningStep[]; 
  isUnsafe?: boolean; 
}

export interface VllamaState { 
  messages: VllamaMessage[]; 
  agentStatus: AgentStatus; 
  isIndexed: boolean; 
}
