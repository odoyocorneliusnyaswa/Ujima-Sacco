import { Activity, Scale, Users, Cpu, Settings, HelpCircle } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onGenerateReport: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onGenerateReport }: SidebarProps) {
  const navItems = [
    { id: 'monitoring', label: 'Workflow Monitoring', icon: Activity },
    { id: 'fairness', label: 'Fairness Analytics', icon: Scale },
    { id: 'queue', label: 'Member Queue', icon: Users },
    { id: 'trail', label: 'TRAIL Memory', icon: Cpu },
  ];

  const bottomItems = [
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'support', label: 'Support & FAQs', icon: HelpCircle },
  ];

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 z-50 bg-[#0C0C0C] border-r border-white/10 flex flex-col py-8 px-4 justify-between select-none">
      <div>
        {/* Brand Header with NOUVELLE style branding */}
        <div className="mb-10 px-4">
          <h1 className="text-xl font-headline font-semibold tracking-tighter text-on-surface">
            UJIMA <span className="font-serif italic text-primary font-semibold">PRIDE</span><span className="text-primary font-bold">.</span>
          </h1>
          <p className="text-[10px] font-sans text-on-surface-variant font-medium tracking-widest uppercase mt-1 opacity-60">
            Ethical AI Lending
          </p>
        </div>

        {/* Main Navigation with spacing, uppercase design, and thin border separations */}
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full text-left font-headline rounded-none px-4 py-3 flex items-center gap-3.5 transition-all duration-300 cursor-pointer uppercase tracking-widest text-[10px] border-b border-white/5 ${
                  isActive
                    ? 'border-l-2 border-l-primary bg-white/5 text-primary font-medium'
                    : 'text-on-surface-variant hover:bg-white/[0.03] hover:text-on-surface'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-on-surface-variant'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Setup */}
      <div className="pt-4 border-t border-white/10 flex flex-col gap-1">
        {bottomItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left font-headline rounded-none px-4 py-3 flex items-center gap-3.5 transition-all duration-300 cursor-pointer uppercase tracking-widest text-[10px] border-b border-white/5 ${
                isActive
                  ? 'border-l-2 border-l-primary bg-white/5 text-primary font-medium'
                  : 'text-on-surface-variant hover:bg-white/[0.03] hover:text-on-surface'
              }`}
            >
              <Icon className="w-4 h-4 text-on-surface-variant" />
              <span>{item.label}</span>
            </button>
          );
        })}

        <button
          onClick={onGenerateReport}
          className="mt-6 w-full bg-white text-black hover:bg-primary hover:text-white font-bold uppercase tracking-widest py-3.5 text-[10px] transition-all duration-300 cursor-pointer text-center"
        >
          Generate Report
        </button>
      </div>
    </aside>
  );
}
