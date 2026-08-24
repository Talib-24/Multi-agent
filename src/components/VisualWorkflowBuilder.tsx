import React, { useState } from 'react';
import { Workflow, Plus, Trash2, Play, CheckCircle, ArrowRight, Settings2, Sliders, Shield, RefreshCw } from 'lucide-react';

interface WorkflowNode {
  id: string;
  name: string;
  type: 'INGESTION' | 'AGENT' | 'ARBITRATION' | 'OUTPUT';
  agentCode: string;
  threshold: number;
  active: boolean;
}

export const VisualWorkflowBuilder: React.FC = () => {
  const [nodes, setNodes] = useState<WorkflowNode[]>([
    { id: 'n-1', name: 'FIX 5.0 & SWIFT Feed Ingestion', type: 'INGESTION', agentCode: 'STREAM_INGEST', threshold: 0, active: true },
    { id: 'n-2', name: 'TMA-01 Quantitative Surveillance', type: 'AGENT', agentCode: 'TMA-01', threshold: 85, active: true },
    { id: 'n-3', name: 'CSA-02 NLP Intent Scanner', type: 'AGENT', agentCode: 'CSA-02', threshold: 80, active: true },
    { id: 'n-4', name: 'RUTA-03 Regulatory Knowledge Graph', type: 'AGENT', agentCode: 'RUTA-03', threshold: 90, active: true },
    { id: 'n-5', name: 'Bayesian Evidentiary Arbitration Hub', type: 'ARBITRATION', agentCode: 'CONFLICT_ENGINE', threshold: 88, active: true },
    { id: 'n-6', name: 'RGAA-04 FinCEN SAR & Audit Ledger', type: 'OUTPUT', agentCode: 'RGAA-04', threshold: 95, active: true }
  ]);

  const [selectedNodeId, setSelectedNodeId] = useState<string>('n-2');
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [simulationResult, setSimulationResult] = useState<string | null>(null);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) || nodes[0];

  const handleUpdateThreshold = (val: number) => {
    setNodes(nodes.map((n) => (n.id === selectedNodeId ? { ...n, threshold: val } : n)));
  };

  const handleToggleNode = (id: string) => {
    setNodes(nodes.map((n) => (n.id === id ? { ...n, active: !n.active } : n)));
  };

  const handleRunPipelineTest = () => {
    setSimulationRunning(true);
    setSimulationResult(null);
    setTimeout(() => {
      setSimulationRunning(false);
      setSimulationResult(
        `Pipeline Validation Passed: 4 active agents synchronized with 0 message drops. Total execution latency: 420ms. Bayesian Composite Threshold: ${selectedNode.threshold}%. Audit Hash committed.`
      );
    }, 1200);
  };

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'INGESTION':
        return 'bg-[#0B0E14] border-blue-500/50 text-blue-300';
      case 'AGENT':
        return 'bg-[#0B0E14] border-emerald-500/50 text-emerald-300';
      case 'ARBITRATION':
        return 'bg-[#0B0E14] border-cyan-500/50 text-cyan-300';
      case 'OUTPUT':
        return 'bg-[#0B0E14] border-purple-500/50 text-purple-300';
      default:
        return 'bg-[#0B0E14] border-slate-800 text-slate-300';
    }
  };

  return (
    <div className="bg-[#11151C] border border-slate-800 rounded p-3 sm:p-4 shadow-md text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4 pb-3 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <Workflow className="w-4 h-4 text-teal-400" />
            <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase">
              No-Code Multi-Agent Workflow Canvas Builder
            </h3>
          </div>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">
            Interactive drag-and-connect visual pipeline orchestration for students, non-coders, and compliance architects
          </p>
        </div>

        <button
          onClick={handleRunPipelineTest}
          disabled={simulationRunning}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs transition cursor-pointer disabled:opacity-50"
        >
          {simulationRunning ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
          <span>{simulationRunning ? 'Validating Graph...' : 'Test Pipeline'}</span>
        </button>
      </div>

      {/* Grid: Canvas on Left, Inspector on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Visual Pipeline Canvas */}
        <div className="lg:col-span-2 bg-[#0B0E14] rounded p-3.5 border border-slate-800 min-h-[350px] flex flex-col justify-between">
          <div className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>PIPELINE EXECUTION GRAPH</span>
            <span>Sequential & Cyclic DAG</span>
          </div>

          {/* Connected Step Cards */}
          <div className="space-y-2">
            {nodes.map((node, index) => {
              const isSelected = selectedNodeId === node.id;
              const colorClass = getNodeColor(node.type);
              return (
                <div key={node.id} className="relative">
                  <div
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`p-2.5 rounded border transition-all cursor-pointer flex items-center justify-between ${colorClass} ${
                      isSelected ? 'ring-1 ring-teal-400 bg-slate-900/90' : 'opacity-90 hover:opacity-100'
                    } ${!node.active ? 'opacity-40 grayscale' : ''}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded bg-[#11151C] text-white font-mono font-bold text-[10px] flex items-center justify-center border border-slate-700">
                        {index + 1}
                      </span>
                      <div>
                        <h4 className="text-xs font-bold text-white">{node.name}</h4>
                        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                          <span>Code: {node.agentCode}</span>
                          {node.threshold > 0 && <span>&bull; Trigger: {node.threshold}%</span>}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 font-mono">
                      <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-[#11151C] border border-slate-700 text-slate-300">
                        {node.type}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleNode(node.id);
                        }}
                        className={`text-[9px] px-1.5 py-0.2 rounded font-semibold cursor-pointer ${
                          node.active ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-slate-800 text-slate-500 border border-slate-700'
                        }`}
                      >
                        {node.active ? 'Active' : 'Disabled'}
                      </button>
                    </div>
                  </div>

                  {index < nodes.length - 1 && (
                    <div className="flex justify-center my-0.5">
                      <div className="w-0.5 h-2 bg-teal-500/40"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Simulation Output Banner */}
          {simulationResult && (
            <div className="mt-3 p-2.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2 font-mono">
              <CheckCircle className="w-3.5 h-3.5 flex-shrink-0 text-emerald-400" />
              <span>{simulationResult}</span>
            </div>
          )}
        </div>

        {/* Node Inspector & Configuration */}
        <div className="bg-[#0B0E14] p-3.5 rounded border border-slate-800 space-y-3">
          <div className="flex items-center gap-1.5 pb-2 border-b border-slate-800">
            <Sliders className="w-3.5 h-3.5 text-teal-400" />
            <h4 className="text-[10px] font-bold font-mono text-slate-300 uppercase tracking-wider">Node Inspector & Thresholds</h4>
          </div>

          {selectedNode ? (
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] font-mono text-slate-400 font-semibold mb-1">Selected Component</label>
                <input
                  type="text"
                  readOnly
                  value={selectedNode.name}
                  className="w-full bg-[#11151C] border border-slate-700 rounded p-1.5 text-white text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-400 font-semibold mb-1">Component Classification</label>
                <div className="px-2 py-1 rounded bg-[#11151C] border border-slate-700 text-teal-300 font-mono text-[11px]">
                  {selectedNode.type} &bull; {selectedNode.agentCode}
                </div>
              </div>

              {selectedNode.threshold > 0 && (
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[10px] font-mono text-slate-400 font-semibold">Risk Alert Threshold</label>
                    <span className="font-mono font-bold text-teal-400 text-xs">{selectedNode.threshold}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="99"
                    value={selectedNode.threshold}
                    onChange={(e) => handleUpdateThreshold(Number(e.target.value))}
                    className="w-full accent-teal-500 cursor-pointer"
                  />
                  <p className="text-[9px] text-slate-500 mt-1">
                    Lower threshold increases alert volume (high recall); higher threshold filters benign noise (high precision).
                  </p>
                </div>
              )}

              <div className="p-2.5 rounded bg-[#11151C] border border-slate-800 text-[10px] text-slate-300 space-y-1">
                <span className="font-bold text-white block font-mono">Orchestration Hook:</span>
                <p className="leading-relaxed">
                  In a production LangGraph or AutoGen runtime, this node publishes to Kafka topic <code className="text-teal-400 font-mono">compliance.{selectedNode.agentCode.toLowerCase()}.events</code>.
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-500">Select a pipeline step to configure agent parameters.</p>
          )}
        </div>
      </div>
    </div>
  );
};
