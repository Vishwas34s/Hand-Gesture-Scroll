import React from 'react';
import GestureControlPanel from './GestureControlPanel';
import { GestureStatus } from '../constants';

interface SidebarProps {
  status: GestureStatus;
  setStatus: (s: GestureStatus) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ status, setStatus }) => {
  return (
    <aside className="fixed top-4 right-4 z-50 w-80 flex flex-col gap-4">
      
      {/* Status Card */}
      <div className={`p-4 rounded-xl shadow-lg backdrop-blur-md border transition-colors duration-300 ${
        status === GestureStatus.ACTIVE 
          ? 'bg-emerald-500/90 border-emerald-400 text-white' 
          : 'bg-white/90 border-slate-200 text-slate-800'
      }`}>
        <h2 className="text-sm font-bold uppercase tracking-wider opacity-80 mb-1">System Status</h2>
        <div className="flex items-center gap-2 text-lg font-semibold">
          <span className={`inline-block w-3 h-3 rounded-full ${
             status === GestureStatus.ACTIVE ? 'bg-white animate-pulse' : 'bg-slate-400'
          }`}></span>
          {status === GestureStatus.ACTIVE ? 'SCROLL ACTIVE' : status}
        </div>
      </div>

      {/* Camera Feed */}
      <GestureControlPanel onStatusChange={setStatus} />

      {/* Instructions */}
      <div className="bg-white/90 backdrop-blur-md p-5 rounded-xl shadow-lg border border-slate-200">
        <h3 className="font-bold text-slate-900 mb-3">Gesture Guide</h3>
        <ul className="space-y-3 text-sm text-slate-600">
          <li className="flex items-start gap-3">
            <div className="bg-indigo-100 text-indigo-600 w-6 h-6 rounded flex items-center justify-center shrink-0 font-bold">1</div>
            <span>Wait for camera to initialize. Ensure good lighting.</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="bg-indigo-100 text-indigo-600 w-6 h-6 rounded flex items-center justify-center shrink-0 font-bold">2</div>
            <span>Raise <strong>Index</strong> and <strong>Middle</strong> fingers together (Peace sign, fingers closed).</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="bg-indigo-100 text-indigo-600 w-6 h-6 rounded flex items-center justify-center shrink-0 font-bold">3</div>
            <span>Move hand <strong>Up</strong> or <strong>Down</strong> to scroll the page.</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="bg-indigo-100 text-indigo-600 w-6 h-6 rounded flex items-center justify-center shrink-0 font-bold">4</div>
            <span>Close your hand (make a fist) to stop scrolling.</span>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;