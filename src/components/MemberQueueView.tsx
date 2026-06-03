import { useState } from 'react';
import { Member } from '../types';
import {
  Search,
  Filter,
  Coins,
  Sprout,
  Users2,
  FileCheck2,
  PhoneCall,
  Calendar,
  AlertCircle,
  Check
} from 'lucide-react';

interface MemberQueueViewProps {
  members: Member[];
  onUpdateMemberStatus: (id: string, newStatus: Member['status']) => void;
  onOpenExplainDialog: (title: string, content: string) => void;
  onOpenTrailHistory: (member: Member) => void;
  onOpenContactModal: (member: Member) => void;
  onOpenScheduleModal: (member: Member) => void;
}

export default function MemberQueueView({
  members,
  onUpdateMemberStatus,
  onOpenExplainDialog,
  onOpenTrailHistory,
  onOpenContactModal,
  onOpenScheduleModal,
}: MemberQueueViewProps) {
  const [search, setSearch] = useState('');
  const [selectedCounty, setSelectedCounty] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Filter members
  const filteredMembers = members.filter((member) => {
    const matchesSearch = member.name.toLowerCase().includes(search.toLowerCase()) ||
                          member.cooperative.toLowerCase().includes(search.toLowerCase());
    const matchesCounty = selectedCounty === 'All' || member.county.includes(selectedCounty);
    const matchesStatus = selectedStatus === 'All' || member.status === selectedStatus;
    return matchesSearch && matchesCounty && matchesStatus;
  });

  // Highlight colors by status in the high-contrast Artistic theme
  const getStatusBadgeClass = (status: Member['status']) => {
    switch (status) {
      case 'Manual Review Required':
        return 'bg-white/5 text-[#FF3E00] border border-[#FF3E00]/30';
      case 'High Stress Flag':
        return 'bg-[#FF3E00]/10 text-[#FF3E00] border border-[#FF3E00]/20';
      case 'Approved (Dignity Path)':
        return 'bg-primary/10 text-primary border border-primary/20';
      case 'Schedule Adjusted':
        return 'bg-white/10 text-white border border-white/20';
      case 'Pending':
        return 'bg-[#181818] text-white/50 border border-white/5';
      default:
        return 'bg-white/5 text-primary border border-primary/30';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 text-left">
      
      {/* Dynamic Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#121212] border border-white/10 p-6 rounded-none flex items-center gap-4">
          <div className="p-3 bg-white/5 text-primary">
            <Users2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] text-white/40 uppercase tracking-widest font-black block">App Registry</span>
            <p className="text-xl font-headline font-black text-white mt-1 leading-none">{members.length}</p>
          </div>
        </div>

        <div className="bg-[#121212] border border-white/10 p-6 rounded-none flex items-center gap-4">
          <div className="p-3 bg-white/5 text-[#FF3E00]">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] text-white/40 uppercase tracking-widest font-black block">Unresolved Flags</span>
            <p className="text-xl font-headline font-black text-[#FF3E00] mt-1 leading-none">
              {members.filter(m => m.status === 'Manual Review Required' || m.status === 'High Stress Flag').length}
            </p>
          </div>
        </div>

        <div className="bg-[#121212] border border-white/10 p-6 rounded-none flex items-center gap-4">
          <div className="p-3 bg-white/5 text-primary-container">
            <FileCheck2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] text-white/40 uppercase tracking-widest font-black block">Approved Dignity</span>
            <p className="text-xl font-headline font-black text-primary mt-1 leading-none">
              {members.filter(m => m.status === 'Approved (Dignity Path)').length}
            </p>
          </div>
        </div>

        <div className="bg-[#121212] border border-white/10 p-6 rounded-none flex items-center gap-4">
          <div className="p-3 bg-white/5 text-primary">
            <Coins className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] text-white/40 uppercase tracking-widest font-black block">Capital Monitored</span>
            <p className="text-xl font-headline font-black text-white mt-1 leading-none">
              ${members.reduce((sum, m) => sum + m.requestedAmount, 0).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Control Filters panel */}
      <section className="bg-[#121212] border border-white/10 rounded-none p-5">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search container */}
          <div className="w-full md:w-1/3 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-white/30" />
            <input
              type="text"
              placeholder="Search by candidate name or cooperative..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#181818] border border-white/10 rounded-none pl-11 pr-4 py-2.5 text-xs focus:outline-none focus:border-primary text-white font-medium uppercase tracking-wider placeholder:text-white/30"
            />
          </div>

          {/* Location and Category dropdowns */}
          <div className="w-full md:w-auto flex flex-wrap gap-3 items-center">
            
            <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest text-[#FF3E00]">
              <Filter className="w-3.5 h-3.5" /> Filter Parameters:
            </div>

            {/* County Select */}
            <select
              value={selectedCounty}
              onChange={(e) => setSelectedCounty(e.target.value)}
              className="bg-[#181818] border border-white/10 rounded-none px-3 py-2 text-[10px] uppercase tracking-wider font-bold text-white cursor-pointer focus:outline-none"
            >
              <option value="All">All Counties</option>
              <option value="Busia">Busia County</option>
              <option value="Bungoma">Bungoma County</option>
              <option value="Trans-Nzoia">Trans-Nzoia County</option>
            </select>

            {/* Status Select */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-[#181818] border border-white/10 rounded-none px-3 py-2 text-[10px] uppercase tracking-wider font-bold text-white cursor-pointer focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Manual Review Required">Manual Review Required</option>
              <option value="High Stress Flag">High Stress Flag</option>
              <option value="Approved (Dignity Path)">Approved (Dignity Path)</option>
              <option value="Schedule Adjusted">Schedule Adjusted</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

        </div>
      </section>

      {/* Members Board Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Applicants List */}
        <section className="lg:col-span-12 bg-[#121212] border border-white/10 rounded-none overflow-hidden">
          <div className="p-5 bg-[#0C0C0C] border-b border-white/10 font-bold text-xs uppercase tracking-widest text-primary">
            Active Loan Underwriting Registry ({filteredMembers.length} records matched)
          </div>

          <div className="divide-y divide-white/5 bg-[#121212]">
            {filteredMembers.length === 0 ? (
              <div className="p-16 text-center text-xs font-serif italic text-white/50">
                No cooperative applicants match your current query.
              </div>
            ) : (
              filteredMembers.map((member) => (
                <div key={member.id} className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-5 hover:bg-white/[0.01] transition-colors">
                  
                  {/* Avatar and Primary Bio details */}
                  <div className="flex gap-4 items-start md:items-center">
                    <img
                      src={member.avatar}
                      alt={member.avatarAlt}
                      className="w-14 h-14 rounded-none object-cover border border-white/15"
                    />
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h4 className="font-bold text-sm text-white uppercase tracking-wider">
                          {member.name}
                        </h4>
                        <span className="text-[9px] text-white bg-white/5 border border-white/10 px-2 py-0.5 font-bold uppercase tracking-widest">
                          {member.id}
                        </span>
                      </div>
                      <p className="text-[10px] text-white/50 font-semibold mt-1 leading-none uppercase tracking-wider">
                        Location: <span className="text-white">{member.county}</span> • Clan Unit: <span className="text-white">{member.cooperative}</span>
                      </p>
                      
                      {/* Sub-status crop badges */}
                      <div className="mt-2.5 flex items-center gap-2.5">
                        <span className="text-[9px] bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 uppercase tracking-widest font-black flex items-center gap-1">
                          <Sprout className="w-2.5 h-2.5 shrink-0" />
                          {member.crops}
                        </span>
                        <span className="text-[9px] bg-white/5 text-white/70 border border-white/10 px-2 py-0.5 uppercase tracking-widest font-bold">
                          {member.children} Children Vouched
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quantitative Trust Parameters */}
                  <div className="grid grid-cols-3 gap-6 md:gap-12 text-center md:text-left">
                    <div>
                      <span className="text-[9px] text-white/40 block uppercase font-bold tracking-widest">Requested</span>
                      <span className="text-sm font-bold text-white font-headline leading-none mt-1 block">${member.requestedAmount}</span>
                      <span className="text-[9px] text-primary block mt-1 tracking-widest uppercase font-bold">{member.repaymentPeriod} Mo. Term</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-white/40 block uppercase font-bold tracking-widest">Yield Score</span>
                      <span className="text-sm font-bold text-primary font-headline leading-none mt-1 block">{member.cropYieldScore}/100</span>
                      <span className="text-[9px] text-white/30 block mt-1 uppercase tracking-widest font-extrabold">Soil High</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-white/40 block uppercase font-bold tracking-widest">Trust Index</span>
                      <span className="text-sm font-bold text-[#FF3E00] font-headline leading-none mt-1 block">{member.trailTrustScore}/100</span>
                      <span className="text-[9px] text-[#FF3E00] block mt-1 uppercase tracking-widest font-extrabold">Peer Vouch</span>
                    </div>
                  </div>

                  {/* Operational Controls and Dynamic Actions */}
                  <div className="flex flex-col items-stretch md:items-end gap-2 shrink-0 w-full md:w-auto">
                    <div className={`text-center px-3 py-1 text-[9px] font-bold uppercase tracking-widest select-none ${getStatusBadgeClass(member.status)}`}>
                      {member.status}
                    </div>

                    <div className="flex gap-2 justify-end mt-1.5">
                      {member.status === 'Manual Review Required' && (
                        <button
                          onClick={() => onUpdateMemberStatus(member.id, 'Approved (Dignity Path)')}
                          className="bg-white text-black hover:bg-primary hover:text-white px-3 py-2 text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-colors duration-300 flex items-center gap-1 shadow-xs"
                          title="Click to approve client under Ujima protective rules"
                        >
                          <Check className="w-3.5 h-3.5" /> Approve
                        </button>
                      )}

                      {member.status === 'High Stress Flag' && (
                        <button
                          onClick={() => onOpenScheduleModal(member)}
                          className="bg-white text-black hover:bg-primary hover:text-white px-3 py-2 text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-colors duration-300 flex items-center gap-1 shadow-xs"
                          title="Change terms dynamically to align with delay patterns"
                        >
                          <Calendar className="w-3.5 h-3.5" /> Adjust
                        </button>
                      )}

                      <button
                        onClick={() => onOpenTrailHistory(member)}
                        className="text-white bg-white/5 border border-white/10 hover:border-white/25 px-3 py-2 text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-all duration-300 shrink-0"
                        title="View Immutable Audit Trails"
                      >
                        Ledger Info
                      </button>

                      <button
                        onClick={() => onOpenContactModal(member)}
                        className="text-white bg-white/5 border border-white/10 hover:border-white/25 px-3.5 py-2 cursor-pointer transition-all duration-300 shrink-0"
                        title="Dispatch Secure Mesh-SMS notification to agricultural community leader"
                      >
                        <PhoneCall className="w-3.5 h-3.5 text-primary" />
                      </button>
                    </div>
                  </div>

                </div>
              ))
            )}
          </div>
        </section>
      </div>

    </div>
  );
}
