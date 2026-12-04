import React, { useState } from 'react';
import { AUTOMATED_REPORTS } from '../engine/simulationData';
import { FileText, Copy, Printer, Plus } from 'lucide-react';

export default function AutoReportGenerator({ customReports = [] }) {
  const [localReports, setLocalReports] = useState(AUTOMATED_REPORTS);
  const reports = [...customReports, ...localReports];
  const [selectedReportId, setSelectedReportId] = useState(reports[0]?.id);
  const selectedReport = reports.find(r => r.id === selectedReportId) || reports[0];
  const [copied, setCopied] = useState(false);

  const handleGenerateNewReport = () => {
    const newRep = {
      id: `REP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      title: 'AUTOMATED AI THREAT REPORT: Robbery, Crash & Racing Sweep',
      generatedTime: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC',
      sector: 'Sector 1 (Downtown Central Plaza)',
      cameraId: 'CAM-101',
      threatLevel: 'HIGH',
      pedestrianCountAtIncident: 342,
      suspectId: 'THREAT-909',
      summary: 'AI Vision Engine detected multi-threat corridor anomaly accompanied by rapid crowd density increase. Automated drone SkyGuard Alpha dispatched.',
      recommendedDispatch: 'Police Unit #101 + EMS Medic #03',
      status: 'AUTOMATICALLY_FILED'
    };

    setLocalReports([newRep, ...localReports]);
    setSelectedReportId(newRep.id);
  };

  const handleCopyReport = () => {
    const text = `
VISIONRL SMART CITY SURVEILLANCE — AUTOMATED INCIDENT REPORT
Report ID: ${selectedReport.id}
Time: ${selectedReport.generatedTime}
Sector: ${selectedReport.sector} (Camera: ${selectedReport.cameraId})
Threat Level: ${selectedReport.threatLevel}
Pedestrians Count: ${selectedReport.pedestrianCountAtIncident}
Threat ID: ${selectedReport.suspectId}
Summary: ${selectedReport.summary}
Recommended Action: ${selectedReport.recommendedDispatch}
Status: ${selectedReport.status}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800">
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-cyan-400" />
          <div>
            <h2 className="text-sm font-hud text-white">Automated AI Incident Report Generator & Filing Hub</h2>
            <p className="text-[11px] text-slate-400 font-mono">Autonomous Evidence Compilation & Police Intelligence Dossier Export</p>
          </div>
        </div>

        <button
          onClick={handleGenerateNewReport}
          className="btn-cyber text-xs"
        >
          <Plus className="w-4 h-4" />
          <span>GENERATE NEW AUTOMATED REPORT</span>
        </button>
      </div>

      {/* Reports List & Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Reports Stream */}
        <div className="space-y-3">
          <p className="text-[10px] font-hud text-slate-500 uppercase px-1">Filed Automated Reports</p>
          {reports.map((rep) => {
            const isSelected = selectedReport.id === rep.id;
            return (
              <div
                key={rep.id}
                onClick={() => setSelectedReportId(rep.id)}
                className={`glass-panel p-4 cursor-pointer transition-all border space-y-2 ${
                  isSelected ? 'border-cyan-500 bg-cyan-950/20 shadow-lg shadow-cyan-500/15' : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-hud font-bold text-cyan-400">{rep.id}</span>
                  <span className={`badge ${rep.threatLevel === 'HIGH' || rep.threatLevel === 'CRITICAL' ? 'badge-rose' : 'badge-amber'}`}>
                    {rep.threatLevel}
                  </span>
                </div>
                <h4 className="text-xs font-semibold text-slate-200 line-clamp-1">{rep.title}</h4>
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>{rep.sector}</span>
                  <span className="text-emerald-400">{rep.status}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 2 Columns: Official Document Viewport */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel p-6 border border-slate-800 space-y-6 bg-slate-950/90 font-mono">
            {/* Report Document Header */}
            <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-cyan-400 font-hud tracking-widest block uppercase">VISIONRL AUTONOMOUS INCIDENT REPORT</span>
                <h3 className="text-lg font-hud font-bold text-white mt-1">{selectedReport.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">Report Reference: {selectedReport.id}</p>
              </div>
              <div className="text-right">
                <span className="badge badge-rose text-xs font-bold">{selectedReport.threatLevel} SEVERITY</span>
                <p className="text-[10px] text-slate-500 mt-1">{selectedReport.generatedTime}</p>
              </div>
            </div>

            {/* Document Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-slate-500 text-[10px] block">LOCATION SECTOR</span>
                <span className="text-cyan-300">{selectedReport.sector}</span>
              </div>

              <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-slate-500 text-[10px] block">PRIMARY CAMERA</span>
                <span className="text-cyan-300">{selectedReport.cameraId}</span>
              </div>

              <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-slate-500 text-[10px] block">PEDESTRIAN COUNT</span>
                <span className="text-amber-400 font-bold">{selectedReport.pedestrianCountAtIncident}</span>
              </div>

              <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-slate-500 text-[10px] block">THREAT ID</span>
                <span className="text-rose-400 font-bold">{selectedReport.suspectId}</span>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="space-y-2">
              <h4 className="text-xs font-hud text-cyan-400 uppercase">AI Vision Executive Incident Summary:</h4>
              <p className="text-xs text-slate-300 bg-slate-900/90 p-4 rounded-xl border border-slate-800 leading-relaxed">
                {selectedReport.summary}
              </p>
            </div>

            {/* Recommended Protocol */}
            <div className="space-y-2">
              <h4 className="text-xs font-hud text-emerald-400 uppercase">Recommended Law Enforcement Action:</h4>
              <p className="text-xs text-emerald-300 bg-emerald-950/20 p-3 rounded-xl border border-emerald-500/30 font-bold">
                {selectedReport.recommendedDispatch}
              </p>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800">
              <button
                onClick={handleCopyReport}
                className="btn-cyber text-xs"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? 'COPIED TO CLIPBOARD!' : 'COPY REPORT TEXT'}</span>
              </button>

              <button
                onClick={() => window.print()}
                className="btn-cyber text-xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>PRINT / SAVE AS PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
