import { useState } from 'react';
import { Member, AIAgent, HarvestCycleMonth } from '../types';
import {
  Compass,
  ShieldCheck,
  Target,
  Map,
  Info,
  Check,
  Calendar,
  Sparkles,
  MapPin,
  ChevronRight,
  AlertCircle,
  Clock,
  MessageSquare
} from 'lucide-react';

interface WorkflowMonitoringProps {
  members: Member[];
  onUpdateMemberStatus: (id: string, newStatus: Member['status']) => void;
  agents: AIAgent[];
  calendar: HarvestCycleMonth[];
  onOpenExplainDialog: (title: string, content: string) => void;
  onOpenTrailHistory: (member: Member) => void;
  onOpenContactModal: (member: Member) => void;
  onOpenScheduleModal: (member: Member) => void;
}

export default function WorkflowMonitoring({
  members,
  onUpdateMemberStatus,
  agents,
  calendar,
  onOpenExplainDialog,
  onOpenTrailHistory,
  onOpenContactModal,
  onOpenScheduleModal
}: WorkflowMonitoringProps) {
  const [selectedSubCounty, setSelectedSubCounty] = useState<string | null>(null);

  // Filter flagged members
  const flaggedMembers = members.filter(
    (m) => m.status === 'Manual Review Required' || m.status === 'High Stress Flag'
  );

  const getAgentIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return Compass;
      case 'ShieldAlert':
        return ShieldCheck;
      case 'Target':
        return Target;
      default:
        return Compass;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Bento Grid: Agent Activity & Fairness */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Summary of Agent Activities (Left 8 cols) */}
        <section className="lg:col-span-8 bg-[#121212] border border-white/10 rounded-none p-8 relative">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xs font-headline font-semibold text-primary uppercase tracking-widest">
              Agent Status: <span className="font-serif italic text-white font-medium normal-case">Ujima Pride Ecosystem</span>
            </h3>
            <span className="text-[10px] font-bold uppercase tracking-widest bg-white/5 border border-white/10 text-primary px-3 py-1 rounded-none flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>
              3 Agents Active
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {agents.map((agent) => {
              const AgentIcon = getAgentIcon(agent.iconName);
              return (
                <div
                  key={agent.id}
                  className="bg-[#181818] p-6 rounded-none border border-white/5 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-white/5 text-primary shrink-0">
                      <AgentIcon className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-on-surface">
                      {agent.name}
                    </h4>
                  </div>
                  <p className="text-[11px] text-on-surface-variant font-medium leading-relaxed mb-6">
                    {agent.description}
                  </p>
                  
                  {/* Progress bar */}
                  <div className="w-full bg-white/5 h-1 rounded-none overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-1000"
                      style={{ width: `${agent.metricValue}%` }}
                    ></div>
                  </div>
                  <p className="text-[10px] mt-3 font-semibold flex justify-between items-center uppercase tracking-wide">
                    <span className="text-on-surface-variant">{agent.metricLabel}</span>
                    <span className="text-primary font-bold">
                      {agent.metricValue}%
                    </span>
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Fairness & Bias Monitoring Panel (Right 4 cols) */}
        <section className="lg:col-span-4 bg-[#121212] border border-white/10 rounded-none p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-headline font-semibold text-primary uppercase tracking-widest mb-6">
              Fairness & <span className="font-serif italic text-white font-medium normal-case">Parity Analytics</span>
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                <span>County Approval Parity</span>
                <span className="text-primary">84% Approved</span>
              </div>
              
              {/* Stacked Custom Bar */}
              <div className="w-full h-8 bg-white/5 flex gap-0.5 rounded-none overflow-hidden select-none border border-white/10">
                <div
                  className="h-full bg-primary relative group flex items-center justify-center text-[9px] text-white font-bold tracking-widest"
                  style={{ width: '84%' }}
                  title="Approved Ledger Applications"
                >
                  84%
                </div>
                <div
                  className="h-full bg-neutral-700 relative group flex items-center justify-center text-[9px] text-white font-bold tracking-widest"
                  style={{ width: '10%' }}
                  title="Alternative Dignity Path Redirects"
                >
                  10%
                </div>
                <div
                  className="h-full bg-[#FF3E00]/40 relative group flex items-center justify-center text-[9px] text-white font-bold tracking-widest"
                  style={{ width: '6%' }}
                  title="Bias Corrected / Awaiting Re-scoring"
                >
                  6%
                </div>
              </div>
              <p className="text-[11px] text-on-surface-variant font-serif italic leading-relaxed">
                Equity Drift index: <span className="font-bold text-primary not-italic font-sans">+/- 1.2%</span> (optimal, strict legal consensus of 2.0%)
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <h4 className="text-[10px] font-bold text-on-surface uppercase tracking-widest mb-3">
              Approval Rates by Sub-County
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setSelectedSubCounty(selectedSubCounty === 'Matayos' ? null : 'Matayos')}
                className={`p-4 rounded-none border text-center transition-all cursor-pointer ${
                  selectedSubCounty === 'Matayos'
                    ? 'bg-primary/5 border-primary'
                    : 'bg-white/[0.02] border-white/5 hover:border-white/20'
                }`}
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Matayos</p>
                <p className="text-xl font-headline font-bold text-primary mt-1">89%</p>
              </button>
              <button
                onClick={() => setSelectedSubCounty(selectedSubCounty === 'Butula' ? null : 'Butula')}
                className={`p-4 rounded-none border text-center transition-all cursor-pointer ${
                  selectedSubCounty === 'Butula'
                    ? 'bg-primary/5 border-primary'
                    : 'bg-white/[0.02] border-white/5 hover:border-white/20'
                }`}
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Butula</p>
                <p className="text-xl font-headline font-bold text-primary mt-1">76%</p>
              </button>
            </div>

            {selectedSubCounty && (
              <div className="mt-4 p-3.5 bg-white/[0.01] rounded-none border border-white/10 text-xs text-on-surface duration-150 animate-in fade-in">
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary">{selectedSubCounty} Data Hub:</p>
                <p className="text-on-surface-variant text-[11px] font-medium leading-relaxed mt-1.5">
                  {selectedSubCounty === 'Matayos'
                    ? 'Vouched heavily by the Matayos Cassava Guild. High active women micro-savings and soap-making group sample sizes of 142.'
                    : 'Relatively lower micro-loan integration due to delayed transport logistic vouchers. Hunter recommending corrective adjustments.'}
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Middle Section: PRIDE Pause Point (Queue) & Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* "PRIDE Pause Point" active queue (Left 7 cols) */}
        <section className="lg:col-span-7 bg-[#121212] border border-white/10 rounded-none overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-6 bg-[#181818] border-b border-white/10 flex justify-between items-center">
              <div>
                <h3 className="text-xs font-headline font-semibold text-primary uppercase tracking-widest">
                  PRIDE <span className="font-serif italic text-white font-medium normal-case">Pause Point</span>
                </h3>
                <p className="text-[11px] font-serif italic text-on-surface-variant mt-1.5">
                  {flaggedMembers.length} co-op gatherers flagged for ethical review
                </p>
              </div>
              <div className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">
                Queue State
              </div>
            </div>
            
            <div className="divide-y divide-white/5">
              {flaggedMembers.length === 0 ? (
                <div className="p-12 text-center text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
                  <span className="inline-block p-4 bg-white/5 border border-white/10 text-primary mb-4">
                    <Check className="w-5 h-5" />
                  </span>
                  <p className="text-on-surface">Queue completely processed</p>
                  <p className="text-[10px] font-serif italic tracking-normal text-on-surface-variant mt-1.5 lowercase">All micro-savings parity models optimal.</p>
                </div>
              ) : (
                flaggedMembers.map((member) => (
                  <div
                    key={member.id}
                    className="p-6 flex gap-5 items-start hover:bg-white/[0.01] transition-all duration-300 relative"
                  >
                    {/* Architectural contrast bar for reviews */}
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary"></div>
                    
                    <img
                      alt={member.avatarAlt}
                      className="w-16 h-16 rounded-none object-cover border border-white/10 shadow-md grayscale-[10%]"
                      src={member.avatar}
                    />
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <h4 className="font-bold text-sm tracking-tight text-on-surface">
                            {member.id === 'M-001' ? `"The Shea Trader" — ${member.name}` : member.name}
                          </h4>
                          <p className="text-[10px] font-semibold text-on-surface-variant tracking-wider uppercase mt-1">
                            {member.county} • {member.children} Children • {member.cooperative}
                          </p>
                        </div>
                        <div className="shrink-0 bg-white/5 border border-white/10 text-primary px-2.5 py-1 rounded-none text-[9px] font-bold tracking-widest uppercase">
                          {member.status}
                        </div>
                      </div>
                      
                      <p className="text-xs mt-3.5 text-on-surface-variant font-medium leading-relaxed">
                        {member.explanation}
                      </p>
                      
                      <div className="mt-4.5 flex flex-wrap items-center gap-3">
                        {member.status === 'Manual Review Required' ? (
                          <button
                            onClick={() => onUpdateMemberStatus(member.id, 'Approved (Dignity Path)')}
                            className="bg-white text-black hover:bg-primary hover:text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer flex items-center gap-1.5"
                          >
                            <Check className="w-3.5 h-3.5" /> Approve (Dignity Path)
                          </button>
                        ) : (
                          <button
                            onClick={() => onOpenScheduleModal(member)}
                            className="bg-white text-black hover:bg-primary hover:text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer"
                          >
                            Adjust Schedule
                          </button>
                        )}

                        <button
                          onClick={() => onOpenTrailHistory(member)}
                          className="text-on-surface border border-white/15 hover:bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-wide transition-all cursor-pointer"
                        >
                          TRAIL Details
                        </button>

                        <button
                          onClick={() =>
                            onOpenExplainDialog(
                              `Explain ${member.flagType === 'None' ? 'Parity' : member.flagType} Flag: ${member.name}`,
                              member.biasExplanationDetail
                            )
                          }
                          className="clarity-chip bg-[#1E120E] text-primary border border-[#FF3E00]/20 hover:border-[#FF3E00]/40 px-3 py-1 text-[10px] font-bold tracking-wide flex items-center gap-1 uppercase cursor-help"
                        >
                          <Info className="w-3 h-3 text-primary" />
                          {member.flagType === 'Bias' ? 'Bias Log' : 'Drought Sensor'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          <div className="p-4 bg-[#181818] border-t border-white/5 text-right select-none">
            <span className="text-[10px] font-serif italic text-on-surface-variant">
              Symmetrical alternative path aligns with local county co-op regulations.
            </span>
          </div>
        </section>

        {/* Financial Stress Heatmap (Right 5 cols) */}
        <section className="lg:col-span-5 bg-[#121212] border border-white/10 rounded-none p-8 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xs font-headline font-semibold text-primary uppercase tracking-widest">
                Financial <span className="font-serif italic text-white font-medium normal-case">Stress Heatmap</span>
              </h3>
              <div className="p-2 bg-white/5 border border-white/10 text-primary flex items-center justify-center">
                <Map className="w-4 h-4" />
              </div>
            </div>
            
            <div className="relative w-full aspect-square bg-white/5 rounded-none overflow-hidden border border-white/10 group">
              {/* Simulated Heatmap Map Overlay */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-750 group-hover:scale-102"
                style={{
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDgaUmJckbZZEECU9CzSYwl8HIWLjc_slcFd5Srdlq_j-48GW9w5LlFYzPI4k8tWy_gJJ7YUYUf0FuZsE1WWUuU35KkiXT45k0DlMXGX0BTB9_kHmBS3x9A19TjdnO5cYTEDQnu_QrJS60PzQRRJle3fgMSZzW2YmPOU8gltsH8DVp7N0Kp3gr8O9gpRUkd-Oc4l8lL1CZlOUZV0aqET-Z8ijF9-6Mz_7xIBVaKY8-0pifqxmLe7LHPOoLBEVTnzQxfvcJoxHf1iF02')`,
                }}
              ></div>
              
              {/* Pulse Dots for Coordinate Location */}
              {/* Location 1: Amara's Cooperative region */}
              <div className="absolute top-[35%] left-[45%] group/pin cursor-pointer">
                <span className="absolute -top-8 -left-12 bg-black px-2 py-1 text-[9px] font-bold tracking-wider uppercase text-white hidden group-hover/pin:block border border-white/10 leading-none">
                  Busia Soap Co-op
                </span>
                <div className="w-7 h-7 bg-primary/30 rounded-full animate-ping absolute -top-1.5 -left-1.5"></div>
                <div className="w-4 h-4 bg-primary rounded-full border-2 border-black flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
              </div>

              {/* Location 2: Samuel's drought region */}
              <div className="absolute top-[65%] left-[62%] group/pin cursor-pointer">
                <span className="absolute -top-8 -left-12 bg-black px-2 py-1 text-[9px] font-bold tracking-wider uppercase text-white hidden group-hover/pin:block border border-white/10 leading-none">
                  Bungoma Drought Cluster
                </span>
                <div className="w-9 h-9 bg-[#FF3E00]/20 rounded-full animate-pulse absolute -top-2.5 -left-2.5"></div>
                <div className="w-4 h-4 bg-primary rounded-full border-2 border-black flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
              </div>

              {/* Legend Card */}
              <div className="absolute bottom-4 left-4 bg-black/90 backdrop-blur-md p-3 rounded-none border border-white/10">
                <p className="text-[9px] font-bold text-white mb-1.5 uppercase tracking-widest">
                  Stress Triggers
                </p>
                <div className="flex gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-white/20 inline-block"></span>
                    <span className="text-[9px] uppercase tracking-wider font-semibold text-white/60">Low</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-primary/50 inline-block"></span>
                    <span className="text-[9px] uppercase tracking-wider font-semibold text-white/60">Mod</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-primary inline-block"></span>
                    <span className="text-[9px] uppercase tracking-wider font-semibold text-white/60">High</span>
                  </div>
                </div>
              </div>

              <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-xs p-1.5 border border-white/10 text-[9px] font-bold uppercase tracking-wider text-white flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                Busia-Bungoma Grid
              </div>
            </div>
          </div>

          <div className="mt-5 pt-5 border-t border-white/10 text-[11px] text-on-surface-variant leading-relaxed">
            <strong className="text-primary font-bold uppercase tracking-wider">Observer Alert:</strong> High stress cluster in southern Busia linked to delayed Matooke transport. Recommend emergency liquidity release for local logistics co-ops.
          </div>
        </section>
      </div>

      {/* Bottom Section: Harvest Cycle Calendar */}
      <section className="bg-[#121212] border border-white/10 rounded-none p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h3 className="text-xs font-headline font-semibold text-primary uppercase tracking-widest">
              Harvest Cycle & <span className="font-serif italic text-white font-medium normal-case">Agricultural Sync</span>
            </h3>
            <p className="text-[11px] font-serif italic text-on-surface-variant mt-1.5">
              Micro-savings and repayment parameters matching geological cycles rather than rigid solar calendars
            </p>
          </div>
          <div className="flex items-center gap-5 text-[9px] font-bold uppercase tracking-widest leading-none select-none">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-primary inline-block"></span>
              <span className="text-white/70">Repayment Target</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-white/10 border border-white/10 inline-block"></span>
              <span className="text-white/70">Harvest Window</span>
            </div>
          </div>
        </div>

        {/* Custom Calendar Columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 border-t border-white/10 pt-6">
          {calendar.map((month) => {
            const isOct = month.id === 'M-OCT';
            const isNov = month.id === 'M-NOV';
            const isDec = month.id === 'M-DEC';
            const isJan = month.id === 'M-JAN';
            const isFeb = month.id === 'M-FEB';
            const isMar = month.id === 'M-MAR';

            let cellContent = null;

            if (isOct) {
              cellContent = (
                <div className="h-24 bg-white/[0.01] rounded-none relative overflow-hidden p-3.5 border border-white/5 hover:border-primary/20 transition-all cursor-pointer">
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-white/5"></div>
                  <div className="absolute top-4 left-3 right-3 h-0.5 bg-primary"></div>
                  <span className="absolute bottom-3 left-3 text-[9px] font-bold uppercase tracking-widest text-primary flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-primary" />
                    Maize Peak
                  </span>
                </div>
              );
            } else if (isNov) {
              cellContent = (
                <div className="h-24 bg-[#181818] rounded-none relative border border-primary overflow-hidden p-3.5 hover:shadow-xs transition-all cursor-pointer">
                  <div className="absolute inset-0 bg-primary/5"></div>
                  <div className="absolute top-10 left-3 right-3 h-0.5 bg-primary opacity-50"></div>
                  <span className="absolute top-3 left-3 text-[9px] font-bold uppercase tracking-widest text-primary">
                    Matooke Harvest
                  </span>
                </div>
              );
            } else if (isDec) {
              cellContent = (
                <div className="h-24 bg-primary text-black rounded-none relative p-3.5 flex flex-col justify-between hover:scale-[1.01] transition-transform cursor-pointer">
                  <div className="flex justify-center mt-1">
                    <Sparkles className="w-5 h-5 text-black" />
                  </div>
                  <p className="text-center text-[9px] font-bold uppercase tracking-widest mb-1">
                    Bonus Cycle
                  </p>
                </div>
              );
            } else if (isJan) {
              cellContent = (
                <div className="h-24 bg-white/[0.01] rounded-none border border-white/5 flex items-center justify-center text-center p-3.5 italic text-on-surface-variant text-[11px] font-serif hover:border-white/20 transition-all cursor-pointer">
                  Post-Harvest Lull
                </div>
              );
            } else if (isFeb) {
              cellContent = (
                <div className="h-24 bg-white/[0.01] rounded-none relative overflow-hidden p-3.5 border border-white/5 hover:border-primary/25 transition-all cursor-pointer">
                  <div className="absolute top-4 left-3 right-3 h-0.5 bg-white/10"></div>
                  <span className="absolute bottom-3 left-3 text-[9px] font-bold uppercase tracking-widest text-white/55">
                    Sowing Phase
                  </span>
                </div>
              );
            } else if (isMar) {
              cellContent = (
                <div className="h-24 bg-white/[0.01] rounded-none relative overflow-hidden p-3.5 border border-white/5 hover:border-primary/20 transition-all cursor-pointer">
                  <div className="absolute top-12 left-3 right-3 h-0.5 bg-primary"></div>
                  <span className="absolute bottom-3 left-3 text-[9px] font-bold uppercase tracking-widest text-primary">
                    Lending Active
                  </span>
                </div>
              );
            }

            return (
              <div key={month.id} className="space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/60 flex items-center justify-between">
                  <span>{month.monthName}</span>
                  {month.harvestWindowActive && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>}
                </h4>
                {cellContent}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
