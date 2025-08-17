import { useState, useEffect } from 'preact/hooks';
import { VllamaProvider } from './context/VllamaContext';
import { Header } from './components/Header';
import { ErrorBanner } from './components/ErrorBanner';
import { MessageHistory } from './components/MessageHistory';
import { Composer } from './components/Composer';
import { Settings } from './components/Settings';
import { IndexingReport } from './components/IndexingReport';
import { Toast } from './components/Toast';

// Add global error boundary
window.addEventListener('error', (event) => {
  // Ignore the runtime error plugin's startsWith error
  if (event.message?.includes('startsWith')) {
    event.preventDefault();
    return false;
  }
});

function AppContent() {
  const [showSettings, setShowSettings] = useState(false);
  const [showIndexingReport, setShowIndexingReport] = useState(false);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+D for diff view
      if (e.ctrlKey && e.key === 'd') {
        e.preventDefault();
        // The diff view would be handled by the extension host
        console.log('Diff view shortcut triggered');
      }
      
      // Escape for closing modals
      if (e.key === 'Escape') {
        setShowSettings(false);
        setShowIndexingReport(false);
      }

      // Ctrl+/ for focus composer
      if (e.ctrlKey && e.key === '/') {
        e.preventDefault();
        const textarea = document.querySelector('[data-testid="input-message"]') as HTMLTextAreaElement;
        textarea?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex flex-col h-screen max-h-screen bg-vscode-bg text-vscode-text font-ui">
      <Header onSettingsToggle={() => setShowSettings(true)} />
      <ErrorBanner />
      
      <div className="flex-1 flex flex-col min-h-0">
        <MessageHistory />
        <Composer />
      </div>

      <Settings 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)} 
      />
      
      <IndexingReport
        isOpen={showIndexingReport}
        onClose={() => setShowIndexingReport(false)}
      />
      
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <VllamaProvider>
      <AppContent />
    </VllamaProvider>
  );
}
