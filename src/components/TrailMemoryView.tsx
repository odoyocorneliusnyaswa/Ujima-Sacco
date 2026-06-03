import { useState, FormEvent } from 'react';
import { Member, TrailMemoryLog } from '../types';
import {
  Cpu,
  Lock,
  Search,
  CheckCircle,
  PlusCircle,
  Database,
  CloudRain,
  Users,
  Award,
  CreditCard
} from 'lucide-react';

interface TrailMemoryViewProps {
  logs: TrailMemoryLog[];
  members: Member[];
  onAddLog: (newLog: TrailMemoryLog) => void;
}

export default function TrailMemoryView({ logs, members, onAddLog }: TrailMemoryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Input form state for new block simulation
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [categoryInput, setCategoryInput] = useState<'Satellite' | 'Community Trust' | 'Yield Record' | 'Repayment'>('Community Trust');
  const [titleInput, setTitleInput] = useState('');
  const [summaryInput, setSummaryInput] = useState('');
  const [showInjectForm, setShowInjectForm] = useState(false);
  const [successToast, setSuccessToast] = useState(false);

  // Map category to icons
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Satellite':
        return CloudRain;
      case 'Community Trust':
        return Users;
      case 'Yield Record':
        return Award;
      case 'Repayment':
        return CreditCard;
      default:
        return Database;
    }
  };

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'Satellite':
        return 'bg-white/5 text-primary border-primary/20';
      case 'Community Trust':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'Yield Record':
        return 'bg-white/10 text-white border-white/20';
      default:
        return 'bg-[#FF3E00]/10 text-[#FF3E00] border-[#FF3E00]/20';
    }
  };

  // Submit new block injection
  const handleDeployBlock = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedMemberId || !titleInput || !summaryInput) return;

    const matchedMember = members.find(m => m.id === selectedMemberId);
    if (!matchedMember) return;

    // Create a mock cryptographic hash
    const randomHex = Math.floor(Math.random() * 65535).toString(16).padStart(4, '0');
    const mockHash = `0x${randomHex}e...${Math.floor(Math.random() * 9000 + 1000)}`;

    const newLog: TrailMemoryLog = {
      id: `TL-${Math.floor(Math.random() * 900 + 200)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      memberId: matchedMember.id,
      memberName: matchedMember.name,
      category: categoryInput,
      icon: categoryInput === 'Satellite' ? 'CloudRain' : categoryInput === 'Community Trust' ? 'Users' : categoryInput === 'Yield Record' ? 'Award' : 'CreditCard',
      title: titleInput,
      summary: summaryInput,
      integrityVerified: true,
      blockHash: mockHash
    };

    onAddLog(newLog);

    // Reset fields
    setTitleInput('');
    setSummaryInput('');
    setShowInjectForm(false);
    setSuccessToast(true);
    setTimeout(() => {
      setSuccessToast(false);
    }, 4000);
  };

  // Filter logs
  const filteredLogs = logs.filter((log) => {
    const matchesSearch = log.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          log.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          log.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || log.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300 text-left">
      
      {/* Intro cryptographic banner */}
      <section className="bg-[#121212] border border-white/10 rounded-none p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1.5 flex-1">
          <div className="flex items-center gap-2 text-primary border-b border-white/5 pb-2.5">
            <Lock className="w-5 h-5" />
            <h3 className="text-xs font-headline font-bold uppercase tracking-widest text-primary">
              Cryptographic Trust Ledger (TRAIL Memory Protocol)
            </h3>
          </div>
          <p className="text-[11px] font-sans text-white/50 max-w-2xl leading-relaxed mt-2.5">
            All qualitative and ecological parameters in the Ujima Pride network are validated on-chain via cooperative ledger verification signatures, 
            blocking algorithm manipulation by external agents and ensuring direct, high-integrity auditability.
          </p>
        </div>
        
        <button
          onClick={() => setShowInjectForm(!showInjectForm)}
          className="bg-white text-black hover:bg-primary hover:text-white px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-colors duration-300 flex items-center gap-2 cursor-pointer select-none shrink-0"
        >
          <PlusCircle className="w-4 h-4" /> Simulate Ledger Block Injection
        </button>
      </section>

      {/* Deploy Block simulated Form */}
      {showInjectForm && (
        <fieldset className="bg-[#121212] border border-white/15 rounded-none p-6 animate-in slide-in-from-top-4 duration-250 text-left">
          <legend className="text-[10px] uppercase tracking-wider font-bold text-primary px-3 bg-[#0C0C0C] border border-white/10 py-1 font-mono">
            Validate New Trust Block Credentials
          </legend>
          <form onSubmit={handleDeployBlock} className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
            
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white uppercase tracking-widest">Target Member</label>
              <select
                required
                value={selectedMemberId}
                onChange={(e) => setSelectedMemberId(e.target.value)}
                className="w-full bg-[#181818] border border-white/10 rounded-none p-2.5 text-xs font-semibold text-white cursor-pointer focus:outline-none uppercase tracking-wider"
              >
                <option value="">-- Choose Member Profile --</option>
                {members.map(m => (
                  <option key={m.id} value={m.id}>{m.name} ({m.cooperative})</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white uppercase tracking-widest">Parameter Category</label>
              <select
                value={categoryInput}
                onChange={(e) => setCategoryInput(e.target.value as any)}
                className="w-full bg-[#181818] border border-white/10 rounded-none p-2.5 text-xs font-semibold text-white cursor-pointer focus:outline-none uppercase tracking-wider"
              >
                <option value="Community Trust">Community Vouch Entry</option>
                <option value="Satellite">Satellite Telemetry Log</option>
                <option value="Yield Record">Yield / Mill Certificate</option>
                <option value="Repayment">Cooperative Repayment Entry</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white uppercase tracking-widest">Block Voucher Title</label>
              <input
                required
                placeholder="e.g. Soil Nutrient Certificate V8"
                type="text"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                className="w-full bg-[#181818] border border-white/10 rounded-none p-2.5 text-xs text-white focus:outline-none uppercase tracking-wider placeholder:text-white/20"
              />
            </div>

            <div className="md:col-span-3 space-y-1.5">
              <label className="text-[10px] font-bold text-white uppercase tracking-widest">Voucher Summary &amp; Verification Details</label>
              <textarea
                required
                placeholder="Dignified qualitative explanation. Vouched for by sub-county cooperative directors..."
                rows={2}
                value={summaryInput}
                onChange={(e) => setSummaryInput(e.target.value)}
                className="w-full bg-[#181818] border border-white/10 rounded-none p-3 text-xs text-white focus:outline-none placeholder:text-white/20"
              />
            </div>

            <div className="md:col-span-3 flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowInjectForm(false)}
                className="text-[10px] text-white/50 hover:text-white uppercase tracking-widest cursor-pointer px-4"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-primary text-white hover:bg-white hover:text-black px-5 py-2.5 rounded-none text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 cursor-pointer flex items-center gap-1.5"
              >
                <Cpu className="w-4 h-4" /> Deploy Cryptographic Block
              </button>
            </div>

          </form>
        </fieldset>
      )}

      {/* Success alert toast */}
      {successToast && (
        <div className="p-4 bg-primary/10 text-primary border border-primary/20 rounded-none text-[10px] uppercase tracking-widest font-black flex items-center gap-2 animate-bounce">
          <CheckCircle className="w-4 h-4 text-primary shrink-0" />
          Cryptographic block securely integrated into the immutable ledger and verified against consensus mechanisms.
        </div>
      )}

      {/* Search and Category Filters tab group */}
      <section className="bg-[#121212] border border-white/10 rounded-none p-5 flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search Input */}
        <div className="w-full md:w-1/3 relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-white/30" />
          <input
            type="text"
            placeholder="Search verified blocks in the audit trail..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#181818] border border-white/10 rounded-none pl-11 pr-4 py-2.5 text-xs text-white uppercase tracking-wider focus:outline-none placeholder:text-white/20"
          />
        </div>

        {/* Categories Tab navigation */}
        <div className="flex flex-wrap gap-2 select-none">
          {['All', 'Community Trust', 'Satellite', 'Yield Record', 'Repayment'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-white border border-primary/20'
                  : 'bg-white/5 text-white/50 border border-white/5 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat === 'All' ? 'All Blocks' : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Ledger timeline vertical registry */}
      <div className="relative border-l border-white/10 ml-6 pl-8 space-y-6 text-left">
        {filteredLogs.map((log) => {
          const CategoryIcon = getCategoryIcon(log.category);
          return (
            <div key={log.id} className="relative group animate-in fade-in duration-200 text-left">
              
              {/* Category Circle marker */}
              <div className="absolute -left-[45px] top-1 px-1.5 py-1.5 bg-[#0C0C0C] border border-white/10 rounded-none group-hover:border-primary/50 transition-colors">
                <CategoryIcon className="w-4 h-4 text-primary shrink-0" />
              </div>

              {/* Block Body Content */}
              <div className="bg-[#121212] p-6 rounded-none border border-white/10 space-y-4 hover:border-white/20 transition-all">
                
                <div className="flex flex-col md:flex-row justify-between items-start gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-white uppercase tracking-wider">
                        {log.title}
                      </h4>
                      <span className={`text-[8px] border px-2 py-0.5 rounded-none font-bold uppercase tracking-widest ${getCategoryBadgeClass(log.category)}`}>
                        {log.category}
                      </span>
                    </div>
                    <p className="text-[10px] text-white/50 uppercase tracking-widest">
                      Reference Candidate:{' '}
                      <span className="text-white font-bold">{log.memberName}</span> ({log.memberId})
                    </p>
                  </div>
                  
                  {/* Ledger encryption metrics */}
                  <div className="text-left md:text-right shrink-0">
                    <span className="text-[9px] bg-white/5 text-primary border border-white/10 px-2 py-0.5 font-bold flex items-center gap-1.5 uppercase font-mono tracking-widest">
                      <Lock className="w-3 h-3 text-primary" /> Hash: {log.blockHash}
                    </span>
                    <span className="text-[9px] text-[#FF3E00] uppercase font-bold tracking-widest block mt-1.5">
                      Deployed: {log.timestamp} UTC
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-white/80 leading-relaxed font-sans bg-[#0C0C0C] p-4 border border-white/5">
                  {log.summary}
                </p>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
