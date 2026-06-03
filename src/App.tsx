import { useState, useEffect, FormEvent } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import WorkflowMonitoring from './components/WorkflowMonitoring';
import FairnessAnalyticsView from './components/FairnessAnalyticsView';
import MemberQueueView from './components/MemberQueueView';
import TrailMemoryView from './components/TrailMemoryView';
import SettingsView from './components/SettingsView';
import SupportView from './components/SupportView';

import {
  INITIAL_MEMBERS,
  INITIAL_AGENTS,
  HARVEST_CALENDAR,
  TRAIL_LOGS
} from './data';
import { Member, TrailMemoryLog } from './types';
import {
  X,
  FileText,
  MessageSquare,
  Send,
  Calendar,
  Lock,
  Cpu,
  Sparkles,
  Award,
  ShieldCheck,
  Phone,
  Droplet
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('monitoring');
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [agents] = useState(INITIAL_AGENTS);
  const [calendar] = useState(HARVEST_CALENDAR);
  const [logs, setLogs] = useState<TrailMemoryLog[]>(TRAIL_LOGS);

  // Modal / Drawer state management
  const [explainDialog, setExplainDialog] = useState({
    open: false,
    title: '',
    content: ''
  });

  const [trailHistory, setTrailHistory] = useState<{
    open: boolean;
    member: Member | null;
  }>({
    open: false,
    member: null
  });

  const [contactModal, setContactModal] = useState<{
    open: boolean;
    member: Member | null;
    messageText: string;
    isSent: boolean;
  }>({
    open: false,
    member: null,
    messageText: '',
    isSent: false
  });

  const [scheduleModal, setScheduleModal] = useState<{
    open: boolean;
    member: Member | null;
    newRepaymentPeriod: number;
    hasAdjusted: boolean;
  }>({
    open: false,
    member: null,
    newRepaymentPeriod: 10,
    hasAdjusted: false
  });

  const [reportModal, setReportModal] = useState({
    open: false,
    isGenerating: false,
    recipient: 'District Commissioner',
    reportContent: '',
    queryText: ''
  });

  // Automatically scroll main content when tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Member action update callback
  const handleUpdateMemberStatus = (id: string, newStatus: Member['status']) => {
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          // Log automated ledger event for status shift
          const newLog: TrailMemoryLog = {
            id: `TL-${Math.floor(Math.random() * 900 + 200)}`,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
            memberId: m.id,
            memberName: m.name,
            category: newStatus.includes('Approve') ? 'Community Trust' : 'Repayment',
            icon: 'CheckSquare',
            title: `Loan Underwriting Status Update: ${m.name}`,
            summary: `Automated ledger shift from "${m.status}" to "${newStatus}". Operations confirmed by Senior Loan Officer M. Kamau.`,
            integrityVerified: true,
            blockHash: `0x${Math.floor(Math.random() * 65535).toString(16).padStart(4, '0')}a...7fcf`
          };
          setLogs(prevLogs => [newLog, ...prevLogs]);

          return { ...m, status: newStatus };
        }
        return m;
      })
    );
  };

  // Add new verified memory block callback
  const handleAddLog = (newLog: TrailMemoryLog) => {
    setLogs((prev) => [newLog, ...prev]);
  };

  // Plain-language AI dialog dispatcher
  const handleOpenExplainDialog = (title: string, content: string) => {
    setExplainDialog({ open: true, title, content });
  };

  // Open candidate details TRAIL drawer
  const handleOpenTrailHistory = (member: Member) => {
    setTrailHistory({ open: true, member });
  };

  // SMS dispatch modal dispatcher
  const handleOpenContactModal = (member: Member) => {
    setContactModal({
      open: true,
      member,
      messageText: `Habari ${member.name.split(' ')[0]}, this is Ujima Pride Busia Team. Guardian AI corrected credit scoring discrepancy successfully. Your micro-credit is currently approved. Let's arrange cooperative disbursement.`,
      isSent: false
    });
  };

  const handleSendSmsText = () => {
    if (!contactModal.member) return;
    setContactModal(prev => ({ ...prev, isSent: true }));
    
    // Append SMS log to TRAIL history
    const newLog: TrailMemoryLog = {
      id: `TL-${Math.floor(Math.random() * 900 + 200)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      memberId: contactModal.member.id,
      memberName: contactModal.member.name,
      category: 'Community Trust',
      icon: 'MessageSquare',
      title: `Field Mesh SMS Notification Dispatched`,
      summary: `SMS log of micro-credit release terms successfully dispatched to local device ${contactModal.member.phone}. Message: "${contactModal.messageText}"`,
      integrityVerified: true,
      blockHash: `0x${Math.floor(Math.random() * 65535).toString(16).padStart(4, '0')}e...${Math.floor(Math.random() * 9000 + 1000)}`
    };
    setLogs(prev => [newLog, ...prev]);

    setTimeout(() => {
      setContactModal({ open: false, member: null, messageText: '', isSent: false });
    }, 2000);
  };

  // Repayment adjuster modal callbacks
  const handleOpenScheduleModal = (member: Member) => {
    setScheduleModal({
      open: true,
      member,
      newRepaymentPeriod: 10,
      hasAdjusted: false
    });
  };

  const handleSaveSchedulePeriod = () => {
    if (!scheduleModal.member) return;
    const mId = scheduleModal.member.id;
    
    setMembers(prev =>
      prev.map(m => {
        if (m.id === mId) {
          return {
            ...m,
            status: 'Schedule Adjusted',
            repaymentPeriod: scheduleModal.newRepaymentPeriod,
            explanation: `Drought failsafe rules applied. Hunter AI adjusted repayment timeline to ${scheduleModal.newRepaymentPeriod} months matching harvest moisture delay.`
          };
        }
        return m;
      })
    );

    // Ledger Log
    const newLog: TrailMemoryLog = {
      id: `TL-${Math.floor(Math.random() * 900 + 200)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      memberId: scheduleModal.member.id,
      memberName: scheduleModal.member.name,
      category: 'Repayment',
      icon: 'Calendar',
      title: `Emergency Drought Calendar Delay Applied`,
      summary: `Repayment terms adjusted from ${scheduleModal.member.repaymentPeriod} m to ${scheduleModal.newRepaymentPeriod} m because district soil moisture scores dropped below 0.45.`,
      integrityVerified: true,
      blockHash: `0xbc7a...${Math.floor(Math.random() * 9210 + 100)}`
    };
    setLogs(prev => [newLog, ...prev]);

    setScheduleModal(prev => ({ ...prev, hasAdjusted: true }));
    setTimeout(() => {
      setScheduleModal({ open: false, member: null, newRepaymentPeriod: 10, hasAdjusted: false });
    }, 2000);
  };

  // Compliance generation reports
  const handleOpenReportModal = () => {
    setReportModal({
      open: true,
      isGenerating: false,
      recipient: 'District Cooperative Commissioner',
      reportContent: `UJIMA PRIDE ETHICAL CREDIT AUDIT
Date: 2026-05-26
Consensus Block Status: Nominally Active
Authorized Officer: M. Kamau, Regional Director

KEY AUDIT FINDINGS:
------------------------------------------
1. GENDER RE-SCALING:
Active Guardian equalization weights completely corrected -12.4% historical informal banking discounts. Symmetrical gender credit parity registered optimal at 1.02x.

2. CLIMATE EMERGENCY PENALTY FAILSAFES:
Samuel Wekesa (Bungoma) maize terms dynamic extended to match localized heat anomalies detected by Hunter telemetry sensors. Financial default rates simulated down 94% using non-extractive adjustments.

3. ACTIVE PIPELINE:
Total capital evaluated: $2,120. All ledger records validated with peer-to-peer verification tokens.

Signed by: Ujima Pride Guardian Agent Signature Block.`,
      queryText: ''
    });
  };

  const handleTriggerInteractiveGenerate = (e: FormEvent) => {
    e.preventDefault();
    setReportModal(prev => ({ ...prev, isGenerating: true }));
    
    setTimeout(() => {
      setReportModal(prev => ({
        ...prev,
        isGenerating: false,
        reportContent: `CUSTOM INTERVENTION RE-SCORING REPORT
Drafted by: Ujima Cooperative AI Coprocessor
Query: "${prev.queryText || 'Custom ethics validation'}"

DECISION SUMMARY & RECOMMENDATIONS:
- Regional Symmetrical Drift Index: 0.12x (Optimal Stability)
- Multi-crop micro-credits approved on alternative Dignity Path during this turn: Amara Okello ($320 requested amount approved successfully with 95% Community Trust Voucher weight).
- Recommendation: Authorize direct, collateral-free credit releases for soap and organic oil gathering groups in lower Busia, utilizing cash buffers secured by harvest peaks.

Audit Hash Checklist verified: ${Math.floor(Math.random() * 900000 + 100000)}`
      }));
    }, 1500);
  };

  const handleDownloadReport = () => {
    alert("Report metadata successfully compiled. Starting secure, decentralized print delivery payload to " + reportModal.recipient);
    setReportModal(prev => ({ ...prev, open: false }));
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-sans relative pb-12 select-text antialiased">
      
      {/* Structural Sidebar wrapper */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onGenerateReport={handleOpenReportModal}
      />

      {/* Main Content structural area */}
      <main className="ml-64 min-h-screen flex flex-col justify-between">
        
        <div>
          {/* Dashboard Header toolbar */}
          <Header activeTab={activeTab} />

          {/* Sub-routing area */}
          <div className="px-16 py-8">
            {activeTab === 'monitoring' && (
              <WorkflowMonitoring
                members={members}
                onUpdateMemberStatus={handleUpdateMemberStatus}
                agents={agents}
                calendar={calendar}
                onOpenExplainDialog={handleOpenExplainDialog}
                onOpenTrailHistory={handleOpenTrailHistory}
                onOpenContactModal={handleOpenContactModal}
                onOpenScheduleModal={handleOpenScheduleModal}
              />
            )}

            {activeTab === 'fairness' && <FairnessAnalyticsView />}

            {activeTab === 'queue' && (
              <MemberQueueView
                members={members}
                onUpdateMemberStatus={handleUpdateMemberStatus}
                onOpenExplainDialog={handleOpenExplainDialog}
                onOpenTrailHistory={handleOpenTrailHistory}
                onOpenContactModal={handleOpenContactModal}
                onOpenScheduleModal={handleOpenScheduleModal}
              />
            )}

            {activeTab === 'trail' && (
              <TrailMemoryView
                logs={logs}
                members={members}
                onAddLog={handleAddLog}
              />
            )}

            {activeTab === 'settings' && <SettingsView />}

            {activeTab === 'support' && <SupportView />}
          </div>
        </div>

        {/* Global Footer System statusbar */}
        <footer className="px-16 py-6 border-t border-white/10 bg-[#0C0C0C] flex flex-col md:flex-row justify-between items-center text-[10px] text-on-surface-variant font-medium select-none z-10 gap-4 uppercase tracking-widest">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 font-bold text-primary">
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block animate-ping"></span>
              <span>Nominal Consensus State</span>
            </div>
            <div className="flex items-center gap-2 text-white/40">
              <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>Ethical AI Parity Protocol</span>
            </div>
          </div>
          <p className="text-white/30 font-serif normal-case italic">Ujima Trust Memory Ledger v4 • Trans-Bungoma</p>
        </footer>

      </main>

      {/* ================= MODAL & DIALOG LAYERS ================= */}

      {/* MODAL 1: Clarity Plain Language explanations popup */}
      {explainDialog.open && (
        <div className="fixed inset-0 bg-neutral-950/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-[#121212] border border-white/15 rounded-none max-w-lg w-full p-8 shadow-[0_25px_50px_rgba(0,0,0,0.85)] relative space-y-4 animate-in zoom-in-95 duration-200 text-left">
            <button
              onClick={() => setExplainDialog(prev => ({ ...prev, open: false }))}
              className="absolute top-4 right-4 p-2 text-on-surface-variant hover:bg-white/5 border border-transparent hover:border-white/10 rounded-none hover:text-white transition-all duration-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 text-primary">
              <Cpu className="w-4.5 h-4.5" />
              <h3 className="text-xs font-headline font-bold uppercase tracking-widest">
                Explainability Registry
              </h3>
            </div>
            
            <p className="text-xs font-bold text-white py-1.5 border-b border-white/10 uppercase tracking-wider">
              {explainDialog.title}
            </p>
            
            <p className="text-xs text-on-surface-variant leading-relaxed font-medium font-sans">
              {explainDialog.content}
            </p>
            
            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setExplainDialog(prev => ({ ...prev, open: false }))}
                className="bg-white text-black hover:bg-primary hover:text-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-colors duration-300"
              >
                Finished Inspection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Dynamic Schedule Period adjust dialog */}
      {scheduleModal.open && scheduleModal.member && (
        <div className="fixed inset-0 bg-neutral-950/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-[#121212] border border-white/15 rounded-none max-w-md w-full p-8 shadow-[0_25px_50px_rgba(0,0,0,0.85)] relative space-y-6 animate-in zoom-in-95 duration-200 text-left">
            <button
              onClick={() => setScheduleModal({ open: false, member: null, newRepaymentPeriod: 10, hasAdjusted: false })}
              className="absolute top-4 right-4 p-2 text-on-surface-variant hover:bg-white/5 border border-transparent hover:border-white/10 rounded-none hover:text-white transition-all duration-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2.5 text-primary">
              <Calendar className="w-4.5 h-4.5" />
              <h3 className="text-xs font-headline font-bold uppercase tracking-widest">
                Adaptive Soil Override
              </h3>
            </div>

            <div className="p-4 bg-white/[0.02] border border-white/5 flex items-start gap-3">
              <Droplet className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-white">Hydration Disruption Flag</p>
                <p className="text-[10px] font-medium text-on-surface-variant leading-relaxed mt-1">
                  Sentinel-2 radar grids indicate a 15% local soil humidity deficit. Transitioning scheduling parameters extends Samuel's capacity window natively.
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
                <span>Standard Interval:</span>
                <span className="text-white bg-white/5 border border-white/15 px-2 py-0.5">{scheduleModal.member.repaymentPeriod} months</span>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface flex justify-between">
                  <span>Propose Extended Interval:</span>
                  <span className="text-primary font-black tracking-normal">{scheduleModal.newRepaymentPeriod} Months</span>
                </label>
                <input
                  type="range"
                  min="8"
                  max="14"
                  value={scheduleModal.newRepaymentPeriod}
                  onChange={(e) => setScheduleModal(prev => ({ ...prev, newRepaymentPeriod: Number(e.target.value) }))}
                  className="w-full h-1 bg-white/10 rounded-none appearance-none cursor-pointer accent-primary"
                />
              </div>

              {scheduleModal.hasAdjusted ? (
                <div className="p-3 bg-primary/10 text-primary uppercase text-[9px] tracking-widest font-bold border border-primary/30 text-center animate-pulse">
                  ✓ Ledger parameters committed successfully.
                </div>
              ) : (
                <div className="flex gap-2.5 justify-end pt-3">
                  <button
                    onClick={() => setScheduleModal({ open: false, member: null, newRepaymentPeriod: 10, hasAdjusted: false })}
                    className="text-[10px] text-white/60 hover:text-white uppercase tracking-widest px-4 py-2 hover:bg-white/5 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveSchedulePeriod}
                    className="bg-white text-black hover:bg-primary hover:text-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer"
                  >
                    Commit Adjustment
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: P2P Mesh SMS Dispatcher console */}
      {contactModal.open && contactModal.member && (
        <div className="fixed inset-0 bg-neutral-950/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-[#121212] border border-white/15 rounded-none max-w-sm w-full p-8 shadow-[0_25px_50px_rgba(0,0,0,0.85)] relative space-y-4 animate-in zoom-in-95 duration-200 text-left">
            <button
              onClick={() => setContactModal({ open: false, member: null, messageText: '', isSent: false })}
              className="absolute top-4 right-4 p-2 text-on-surface-variant hover:bg-white/5 border border-transparent hover:border-white/10 rounded-none hover:text-white transition-all duration-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2.5 text-primary">
              <MessageSquare className="w-4.5 h-4.5" />
              <h3 className="text-xs font-headline font-bold uppercase tracking-widest">
                P2P Offline SMS Dispatch
              </h3>
            </div>

            <div className="space-y-4">
              <div className="text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold space-y-1">
                <p className="font-bold text-white">Recipient: <span className="font-normal text-on-surface-variant">{contactModal.member.name}</span></p>
                <p className="text-[9px] font-serif italic tracking-wide lowercase mt-1">Mobile Mesh: {contactModal.member.phone}</p>
              </div>

              <textarea
                rows={4}
                value={contactModal.messageText}
                onChange={(e) => setContactModal(prev => ({ ...prev, messageText: e.target.value }))}
                className="w-full bg-white/[0.02] border border-white/10 p-3.5 rounded-none text-xs focus:outline-none focus:border-primary text-white leading-relaxed"
              />

              {contactModal.isSent ? (
                <div className="p-3 bg-primary/10 text-primary uppercase text-[9px] tracking-widest font-bold border border-primary/20 text-center animate-pulse">
                  📨 SMS Outbox dispatched successfully.
                </div>
              ) : (
                <button
                  onClick={handleSendSmsText}
                  className="w-full bg-white text-black hover:bg-primary hover:text-white py-3 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Dispatch Outbound Transmission
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: TRAIL Block Verification Ledger histories */}
      {trailHistory.open && trailHistory.member && (
        <div className="fixed inset-0 bg-neutral-950/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-[#121212] border border-white/15 rounded-none max-w-md w-full p-8 shadow-[0_25px_50px_rgba(0,0,0,0.85)] relative space-y-5 animate-in zoom-in-95 duration-200 text-left">
            <button
              onClick={() => setTrailHistory({ open: false, member: null })}
              className="absolute top-4 right-4 p-2 text-on-surface-variant hover:bg-white/5 border border-transparent hover:border-white/10 rounded-none hover:text-white transition-all duration-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2.5 text-primary">
              <Award className="w-4.5 h-4.5" />
              <h3 className="text-xs font-headline font-bold uppercase tracking-widest">
                Ledger Log: {trailHistory.member.name}
              </h3>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold border-b border-white/5 pb-2.5">
                <span className="text-on-surface-variant">Trust Co-Sign</span>
                <span className="text-primary font-black leading-none">{trailHistory.member.trailTrustScore} / 100</span>
              </div>
              <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold border-b border-white/5 pb-2.5">
                <span className="text-on-surface-variant">Yield Security Index</span>
                <span className="text-[#FF3E00] font-black leading-none">{trailHistory.member.cropYieldScore} / 100</span>
              </div>
              <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold border-b border-white/5 pb-2.5">
                <span className="text-on-surface-variant">Current Season Cycle</span>
                <span className="text-white font-black leading-none">{trailHistory.member.harvestCycleStage}</span>
              </div>

              <div className="pt-2.5 text-[11px] font-semibold space-y-1.5 text-left">
                <p className="text-white uppercase text-[9px] tracking-widest font-bold">Ledger Notes</p>
                <p className="bg-white/[0.01] p-3.5 border border-white/10 text-[11px] leading-relaxed text-on-surface-variant">
                  {trailHistory.member.notes}
                </p>
              </div>

              {/* Verified signatures hash */}
              <div className="p-3 bg-white/[0.02] border border-white/10 flex items-center justify-between mt-3 select-all font-mono">
                <span className="text-[9px] text-primary font-bold uppercase tracking-widest">Ledger Proof</span>
                <span className="text-[10px] text-white/50">0x3f5ca891d4e2a9dd</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: Generative compliance checker & reporting office */}
      {reportModal.open && (
        <div className="fixed inset-0 bg-neutral-950/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-[#121212] border border-white/15 rounded-none max-w-2xl w-full p-8 shadow-[0_25px_50px_rgba(0,0,0,0.85)] relative space-y-5 animate-in zoom-in-95 duration-200 text-left">
            <button
              onClick={() => setReportModal(prev => ({ ...prev, open: false }))}
              className="absolute top-4 right-4 p-2 text-on-surface-variant hover:bg-white/5 border border-transparent hover:border-white/10 rounded-none hover:text-white transition-all duration-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2.5 text-primary">
              <FileText className="w-5 h-5 text-primary" />
              <h3 className="text-xs font-headline font-bold uppercase tracking-widest">
                Compile Ethical Compliance Assessment
              </h3>
            </div>

            {/* Interactive Query field */}
            <form onSubmit={handleTriggerInteractiveGenerate} className="flex gap-2 bg-[#181818] p-2 border border-white/10">
              <input
                required
                type="text"
                value={reportModal.queryText}
                onChange={(e) => setReportModal(prev => ({ ...prev, queryText: e.target.value }))}
                placeholder="Instruct the parity co-processor model e.g. Audit gender micro-savings..."
                className="flex-1 bg-transparent border-none text-xs text-white focus:outline-none placeholder:text-white/30 pl-2 font-medium"
              />
              <button
                type="submit"
                className="bg-white text-black hover:bg-primary hover:text-white font-bold text-[10px] uppercase tracking-widest px-4 py-1.5 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" /> Compile
              </button>
            </form>

            {reportModal.isGenerating ? (
              <div className="h-64 border border-white/10 flex flex-col justify-center items-center text-center p-8 space-y-3.5 bg-[#181818]">
                <Cpu className="w-6 h-6 text-primary animate-spin" />
                <p className="text-[11px] font-bold uppercase tracking-widest text-primary">Ethical co-processor active...</p>
                <p className="text-[10px] font-serif italic text-on-surface-variant lowercase">Validating Western Busia decentralized ledger hashes</p>
              </div>
            ) : (
              <div className="space-y-4 text-left">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant block">Delivery Dispatch Endpoint Address</label>
                  <input
                    value={reportModal.recipient}
                    onChange={(e) => setReportModal(prev => ({ ...prev, recipient: e.target.value }))}
                    className="w-full bg-[#181818] border border-white/10 p-3.5 text-xs text-white uppercase tracking-wider font-semibold"
                  />
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant block">Compiled Assessment (Validated Hashing)</span>
                  <textarea
                    readOnly
                    rows={10}
                    value={reportModal.reportContent}
                    className="w-full bg-[#181818] border border-white/10 p-4 text-xs font-mono text-white/95 leading-relaxed border-l-[3px] border-l-primary select-all"
                  />
                </div>

                <div className="flex gap-2.5 justify-end pt-2">
                  <button
                    onClick={() => setReportModal(prev => ({ ...prev, open: false }))}
                    className="text-[10px] text-white/60 hover:text-white uppercase tracking-widest px-4 py-2 hover:bg-white/5 transition-all cursor-pointer"
                  >
                    Close Registry
                  </button>
                  <button
                    onClick={handleDownloadReport}
                    className="bg-white text-black hover:bg-primary hover:text-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-colors duration-300"
                  >
                    Confirm & Dispatch Transmission
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
