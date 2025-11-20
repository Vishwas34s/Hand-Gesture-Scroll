import React, { useState } from 'react';
import GestureControlPanel from './components/GestureControlPanel';
import { GestureStatus } from './constants';

// This component is now the specific "Widget" that appears in the top-right corner
// of any website when the extension is activated.
const App: React.FC = () => {
  const [status, setStatus] = useState<GestureStatus>(GestureStatus.IDLE);

  const handleClose = () => {
    // Send message to content script to remove this iframe
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'CLOSE_WIDGET' }, '*');
    } else {
      alert("This would close the widget in the extension.");
    }
  };

  return (
    <div className="min-h-screen w-full bg-transparent flex flex-col items-center justify-center p-2 font-sans">
      {/* Control Header */}
      <div className="w-full flex justify-between items-center mb-2 bg-white/90 backdrop-blur px-3 py-2 rounded-t-lg shadow-sm">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${status === GestureStatus.ACTIVE ? 'bg-green-500 animate-pulse' : 'bg-slate-400'}`} />
          <span className="text-xs font-bold text-slate-700">AirScroll</span>
        </div>
        <button onClick={handleClose} className="text-slate-500 hover:text-red-500 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Camera Widget */}
      <div className="w-full aspect-[4/3] bg-black rounded-b-lg overflow-hidden shadow-lg">
        <GestureControlPanel onStatusChange={setStatus} />
      </div>

      {/* Mini Hint */}
      <div className="mt-2 px-2 py-1 bg-black/70 rounded text-white text-[10px] text-center backdrop-blur-sm">
        Two fingers Up + Move Up/Down
      </div>
    </div>
  );
};

export default App;