import { useState } from 'react';
import { ChevronRight, Search, Wrench, Lightbulb, AlertTriangle } from 'lucide-react';
import type { ReasoningStep } from '../types/ipc-contract';

interface InspectableReasoningProps {
  reasoningTree: ReasoningStep[];
}

function ReasoningStepComponent({ step, level = 0 }: { step: ReasoningStep; level?: number }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getIcon = () => {
    switch (step.kind) {
      case 'context': return <Search className="w-3 h-3 text-vscode-blue mt-0.5" />;
      case 'tool_call': return <Wrench className="w-3 h-3 text-vscode-yellow mt-0.5" />;
      case 'result': return <Lightbulb className="w-3 h-3 text-vscode-green mt-0.5" />;
      default: return <Search className="w-3 h-3 text-vscode-blue mt-0.5" />;
    }
  };

  const getColor = () => {
    switch (step.kind) {
      case 'context': return 'text-vscode-blue';
      case 'tool_call': return 'text-vscode-yellow';
      case 'result': return 'text-vscode-green';
      default: return 'text-vscode-blue';
    }
  };

  return (
    <div className={`${level > 0 ? 'ml-4 border-l border-vscode-border pl-2' : ''}`}>
      <div className="flex items-start space-x-2 text-xs">
        {step.isUnsafe && (
          <AlertTriangle className="w-3 h-3 text-vscode-red mt-0.5" />
        )}
        {getIcon()}
        <div className="flex-1">
          <div className={`font-medium ${getColor()} ${step.isUnsafe ? 'line-through' : ''}`}>
            {step.title}
          </div>
          {step.content && (
            <div className="text-vscode-text-secondary mt-1">
              {typeof step.content === 'string' ? step.content : JSON.stringify(step.content)}
            </div>
          )}
          
          {step.children && step.children.length > 0 && (
            <>
              <button
                className="flex items-center space-x-1 mt-2 text-vscode-text-secondary hover:text-vscode-text"
                onClick={() => setIsExpanded(!isExpanded)}
                data-testid={`button-expand-${step.kind}`}
              >
                <ChevronRight 
                  className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                />
                <span>{step.children.length} sub-steps</span>
              </button>
              
              {isExpanded && (
                <div className="mt-2 space-y-2">
                  {step.children.map((child, index) => (
                    <ReasoningStepComponent 
                      key={index} 
                      step={child} 
                      level={level + 1} 
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function InspectableReasoning({ reasoningTree }: InspectableReasoningProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!reasoningTree || reasoningTree.length === 0) return null;

  const summary = reasoningTree[0]?.title || 'Processing...';

  return (
    <div className="bg-vscode-surface border border-vscode-border rounded-lg">
      <button 
        className="w-full flex items-center justify-between p-3 text-left hover:bg-vscode-hover transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
        data-testid="button-toggle-reasoning"
      >
        <div className="flex items-center space-x-2">
          <ChevronRight 
            className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
          />
          <span className="text-xs font-medium text-vscode-text-secondary">REASONING</span>
        </div>
        <span className="text-xs text-vscode-text-secondary">{summary}</span>
      </button>
      
      {isExpanded && (
        <div className="border-t border-vscode-border p-3 space-y-2">
          {reasoningTree.map((step, index) => (
            <ReasoningStepComponent key={index} step={step} />
          ))}
        </div>
      )}
    </div>
  );
}
