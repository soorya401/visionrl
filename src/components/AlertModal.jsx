import React from 'react';
import { AlertTriangle, ShieldAlert, X, Zap, Siren, CheckCircle2 } from 'lucide-react';

export default function AlertModal({ isOpen, onClose, onConfirmDispatch }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-panel glass-panel-rose max-w-lg w-full p-6 space-y-5 animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between border-b border-rose-500/30 pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-pulse">
              <Siren className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-hud font-bold text-rose-300">HIGH-SEVERITY URBAN ANOMALY DETECTED</h3>
              <p className="text-[10px] text-rose-400 font-mono">SECTOR 1 — DOWNTOWN CENTRAL PLAZA</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 bg-slate-950/80 rounded-xl border border-rose-500/30 text-xs space-y-3 font-mono">
          <div className="flex justify-between text-slate-300">
            <span>Detection Engine:</span>
            <span className="text-rose-400 font-bold">ViolenceNet-3D + MediaPipe Pose</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>AI Model Confidence:</span>
            <span className="text-emerald-400 font-bold">96.8%</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>Crowd Density Surge:</span>
            <span className="text-amber-400">4.8 pers/m² (Critical)</span>
          </div>
          <p className="text-slate-400 pt-2 border-t border-slate-800">
            Aggressive altercation detected near Plaza Fountain. MARL Policy recommends immediate deployment of Police Unit #101 and SkyGuard Alpha drone.
          </p>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={() => {
              onConfirmDispatch();
              onClose();
            }}
            className="btn-cyber btn-cyber-rose text-xs w-full justify-center py-2.5"
          >
            <Zap className="w-4 h-4" />
            <span>CONFIRM AUTONOMOUS DISPATCH NOW</span>
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2.5 bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-300 rounded-lg text-xs font-hud"
          >
            DISMISS
          </button>
        </div>
      </div>
    </div>
  );
}
