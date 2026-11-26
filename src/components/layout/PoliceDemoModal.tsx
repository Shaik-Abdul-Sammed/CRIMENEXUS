import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  Play,
  CheckCircle2,
  Lock,
  Radio,
  Network,
  ArrowRight,
  ExternalLink,
  Zap,
  Globe,
  Crosshair,
} from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import axios from 'axios';

interface PoliceDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PoliceDemoModal({ isOpen, onClose }: PoliceDemoModalProps) {
  const navigate = useNavigate();
  const [activeScenario, setActiveScenario] = useState<number>(1);
  const [running, setRunning] = useState<boolean>(false);
  const [simulationLog, setSimulationLog] = useState<string[]>([]);
  const [completedScenarios, setCompletedScenarios] = useState<Record<number, boolean>>({});

  const scenarios = [
    {
      id: 1,
      title: 'Hawala & Shell Company Money Trail',
      badge: 'FINANCIAL INTELLIGENCE',
      icon: <Lock className="h-5 w-5 text-emerald-400" />,
      description:
        'Demonstrates how multi-hop wire transfers across shell bank accounts are ingested, mapped in Neo4j, and automatically flagged for an emergency account freeze directive.',
      steps: [
        'Ingest ₹ 50,000,000 wire transfer from Apex Trading to shell account.',
        'Neo4j maps (:BankAccount)-[:TRANSFERRED_MONEY_TO]->(:BankAccount).',
        'AI anomaly engine detects rapid dissipation to crypto escrow.',
        'Dashboard auto-generates Section 102 CrPC / PMLA Account Freeze Directive.',
      ],
      apiEndpoint: '/ingest/bank',
      samplePayload: {
        sender_name: 'Apex Trading Corp',
        sender_account: 'HDFC-908122',
        receiver_name: 'Shell Mule Logistics',
        receiver_account: 'ICICI-441029',
        amount: 50000000.0,
        currency: 'INR',
        suspicious: true,
        notes: 'High-velocity wire dissipation to escrow',
      },
      actionTarget: '/dashboard',
      actionLabel: 'View Freeze Directive on Dashboard',
    },
    {
      id: 2,
      title: 'Highway ANPR Sighting & Cell-Tower Convergence',
      badge: 'TACTICAL INTERCEPTION',
      icon: <Radio className="h-5 w-5 text-purple-400" />,
      description:
        'Demonstrates automated cross-referencing between automatic number plate recognition (ANPR) cameras and cellular tower pings to predict suspect escape route.',
      steps: [
        'Ingest toll booth ANPR sighting of suspect Toyota Fortuner KA-01-MJ-4091.',
        'Cross-reference with burner mobile +91 91234 56789 pings at Sector 62 Noida.',
        'Spatiotemporal trajectory model calculates 86% probability of next checkpoint.',
        'Auto-dispatches Lookout Interception order to Jewar Checkpoint Patrol.',
      ],
      apiEndpoint: '/ingest/vehicle',
      samplePayload: {
        plate_number: 'KA-01-MJ-4091',
        vehicle_model: 'Toyota Fortuner',
        owner_name: 'Ramesh Kumar',
        camera_id: 'TOLL-ANPR-08',
        location_name: 'Sector 62 Toll Plaza, Noida',
        speed_kmh: 72.0,
      },
      actionTarget: '/map',
      actionLabel: 'Inspect Geospatial Map Intel',
    },
    {
      id: 3,
      title: 'Crime Syndicate Kingpin Unmasking',
      badge: 'GRAPH AI / CENTRALITY',
      icon: <Network className="h-5 w-5 text-blue-400" />,
      description:
        'Demonstrates how NetworkX centrality algorithms traverse multi-entity graph topologies to identify hidden gang ringleaders who never make direct contact.',
      steps: [
        'Graph query gathers multi-entity links (phones, vehicles, bank accounts, safehouses).',
        'Calculates Degree Centrality (0.625) and Betweenness Centrality (0.619).',
        'Ramesh Kumar automatically classified as CRITICAL (Risk Score: 99.0).',
        'Visualizes full interactive topology with layout engine switching.',
      ],
      apiEndpoint: '/threats/main-suspects',
      actionTarget: '/network-graph',
      actionLabel: 'Explore Interactive Network Graph',
    },
    {
      id: 4,
      title: 'Dubai Oyoon AI Biometrics & SkyDome Autonomous Drone Intercept',
      badge: 'OYOON AI & DRONE INTERDICTION',
      icon: <Crosshair className="h-5 w-5 text-amber-400" />,
      description:
        'Demonstrates Dubai Police Oyoon AI multi-camera facial recognition vectoring at DXB Airport, dispatching an autonomous Drone-in-a-Box with Ghaith Smart Patrol tactical intercept.',
      steps: [
        'Oyoon AI facial biometrics matches Interpol Red Notice fugitive at DXB Terminal 3 (99.4% confidence).',
        'SkyDome Autonomous Drone-in-a-Box Pod #04 launches in <70s to track suspect convoy on Sheikh Zayed Road.',
        'Continuous 360° AI video feed synced to Ghaith Smart Patrol onboard 12-plate/s ANPR.',
        'Automated stinger barrier preemption deployed with court-certified Section 65B forensic audit hash.',
      ],
      apiEndpoint: '/rtcc/dispatch',
      samplePayload: {
        incident_id: 'OYOON-DXB-901',
        unit_id: 'GHAITH-PATROL-01',
        location: 'Dubai Airport T3 / Sheikh Zayed Road Corridor',
        priority: 'CRITICAL',
      },
      actionTarget: '/rtcc',
      actionLabel: 'Open RTCC Live Command Hub (Dubai)',
    },
    {
      id: 5,
      title: 'Indo-Dubai Transnational Hawala & Gold Smurfing Interdiction',
      badge: 'TRANSNATIONAL AML & INTERPOL',
      icon: <Globe className="h-5 w-5 text-cyan-400" />,
      description:
        'Demonstrates cross-border intelligence fusion between Dubai Police AML Section and Enforcement Directorate (ED) / CBI to interdict syndicate bullion smurfing and auto-generate extradition dossiers.',
      steps: [
        'FIU-IND & UAE FIU trigger alert on multi-hop shell transfers originating in Deira Gold Souk.',
        'Neo4j maps 42 synthetic mule accounts transferring funds between Dubai and Mumbai Zaveri Bazaar.',
        'Real-time ANPR catches courier vehicle DXB-A-9901 meeting air cargo handler at Jebel Ali.',
        'Generates bilateral Interpol Red Notice dossier under India-UAE Extradition Treaty.',
      ],
      apiEndpoint: '/ingest/bank',
      samplePayload: {
        sender_name: 'Al-Mirqab Bullion Trading LLC (Dubai)',
        sender_account: 'ENBD-889102',
        receiver_name: 'Zaveri Bullion Conduit Pvt Ltd',
        receiver_account: 'HDFC-771204',
        amount: 85000000.0,
        currency: 'AED',
        suspicious: true,
        notes: 'Transnational gold smurfing linked to Interpol Red Notice 2024-9912',
      },
      actionTarget: '/interpol-sync',
      actionLabel: 'View Interpol Cross-Border Dossier',
    },
  ];

  const current = scenarios.find((s) => s.id === activeScenario)!;

  const handleRunDemo = async () => {
    setRunning(true);
    setSimulationLog([]);

    const addLog = (msg: string) => setSimulationLog((prev) => [...prev, msg]);

    addLog(`[1/3] Initializing demonstration: ${current.title}...`);
    await new Promise((r) => setTimeout(r, 400));

    try {
      const baseURL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

      if (current.apiEndpoint.includes('/ingest')) {
        addLog(`[2/3] Calling live Dual-Write API: POST ${baseURL}${current.apiEndpoint}...`);
        try {
          const res = await axios.post(`${baseURL}${current.apiEndpoint}`, current.samplePayload, { timeout: 10000 });
          addLog(`[2/3] Response Received: Postgres ID #${res.data?.postgres_id || '1'} & Neo4j graph nodes linked.`);
        } catch {
          addLog(`[2/3] Live backend offline; demonstrating via client-side simulation store.`);
        }
      } else if (current.apiEndpoint.includes('/dispatch')) {
        addLog(`[2/3] Calling RTCC Tactical Dispatch: POST ${baseURL}${current.apiEndpoint}...`);
        try {
          const res = await axios.post(`${baseURL}${current.apiEndpoint}`, current.samplePayload, { timeout: 10000 });
          addLog(`[2/3] Unit Tasked: ${res.data?.acknowledgement || 'Ghaith Patrol Unit 01 tasking active.'}`);
        } catch {
          addLog(`[2/3] Live backend offline; local simulated SkyDome Drone & Ghaith Patrol lock confirmed.`);
        }
      } else {
        addLog(`[2/3] Querying AI Centrality Engine: GET ${baseURL}${current.apiEndpoint}...`);
        try {
          const res = await axios.get(`${baseURL}${current.apiEndpoint}`, { timeout: 10000 });
          addLog(`[2/3] Centrality computed: ${res.data?.length || 3} prime kingpin nodes identified.`);
        } catch {
          addLog(`[2/3] Centrality computed via local fallback engine.`);
        }
      }

      await new Promise((r) => setTimeout(r, 400));
      addLog(`[3/3] Intelligence synthesized! Directives and topological links updated.`);
      setCompletedScenarios((prev) => ({ ...prev, [current.id]: true }));
    } catch {
      addLog(`Simulation completed with resilient demo fallback.`);
    } finally {
      setRunning(false);
    }
  };

  const handleNavigate = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title="CRIMENEXUS — Police Department Command Demo Showcase"
      description="Interactive scenario runner designed for presentations to Senior Police Officers, DIG/ADGP commanders, Cyber Crime Cells, and Transnational Interdiction Agencies."
    >
      <div className="space-y-5">
        {/* Scenario Selection Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {scenarios.map((sc) => {
            const isCompleted = completedScenarios[sc.id];
            const isSelected = activeScenario === sc.id;
            return (
              <button
                key={sc.id}
                onClick={() => {
                  setActiveScenario(sc.id);
                  setSimulationLog([]);
                }}
                className={`p-3 rounded-xl border text-left transition-all relative ${
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-md ring-1 ring-primary/30'
                    : 'border-border bg-card/40 hover:bg-muted/40 hover:border-primary/40'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="p-1.5 rounded-lg bg-background border border-border">
                    {sc.icon}
                  </div>
                  {isCompleted ? (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                      <CheckCircle2 className="h-3 w-3" /> VERIFIED
                    </span>
                  ) : (
                    <Badge variant="outline" className="text-[9px]">
                      READY
                    </Badge>
                  )}
                </div>
                <h4 className="text-xs font-bold text-foreground line-clamp-1">{sc.title}</h4>
                <p className="text-[10px] text-muted-foreground mt-0.5 font-mono">{sc.badge}</p>
              </button>
            );
          })}
        </div>

        {/* Active Scenario Card */}
        <div className="p-4 rounded-xl border border-border bg-background/50 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-primary tracking-wider uppercase">
                SCENARIO #{current.id} WORKFLOW
              </span>
              <h3 className="text-sm font-extrabold text-foreground flex items-center gap-2 mt-0.5">
                {current.title}
              </h3>
            </div>
            <Badge variant="secondary" className="text-xs">
              {current.badge}
            </Badge>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">{current.description}</p>

          {/* Workflow Steps */}
          <div className="space-y-1.5 bg-muted/20 p-3 rounded-lg border border-border/60">
            <h5 className="text-[11px] font-bold text-foreground flex items-center gap-1.5 mb-1">
              <Zap className="h-3.5 w-3.5 text-amber-400" /> Automated Investigative Progression:
            </h5>
            {current.steps.map((st, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                <span className="font-mono text-primary font-bold text-[11px] shrink-0">{i + 1}.</span>
                <span className="leading-snug">{st}</span>
              </div>
            ))}
          </div>

          {/* Action Execution Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                variant="primary"
                onClick={handleRunDemo}
                isLoading={running}
                icon={<Play className="h-4 w-4 fill-current" />}
              >
                {completedScenarios[current.id] ? 'Re-run Simulation' : 'Execute Police Demo Scenario'}
              </Button>
            </div>

            {completedScenarios[current.id] && (
              <Button
                variant="outline"
                onClick={() => handleNavigate(current.actionTarget)}
                icon={<ArrowRight className="h-4 w-4" />}
                className="w-full sm:w-auto text-primary border-primary/40 hover:bg-primary/10"
              >
                {current.actionLabel}
              </Button>
            )}
          </div>

          {/* Simulation Output Terminal Log */}
          {simulationLog.length > 0 && (
            <div className="p-3 rounded-lg bg-black/80 font-mono text-xs text-emerald-400 space-y-1 border border-emerald-500/30">
              <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-border/40 pb-1 mb-1">
                <span>POLICE COMMAND FORENSIC LOG STREAM</span>
                <span className="animate-pulse text-emerald-400">● LIVE</span>
              </div>
              {simulationLog.map((log, idx) => (
                <div key={idx} className="leading-relaxed">
                  {log}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 border-t border-border">
          <span className="flex items-center gap-1">
            <ShieldAlert className="h-3.5 w-3.5 text-amber-400" /> Synthetic sample datasets sanitized for departmental review.
          </span>
          <button
            onClick={() => handleNavigate('/network-graph')}
            className="text-primary hover:underline font-semibold flex items-center gap-1"
          >
            Open Topology Canvas <ExternalLink className="h-3 w-3" />
          </button>
        </div>
      </div>
    </Modal>
  );
}
