import { useState } from 'react';
import { Bell, UserCheck, ShieldClose, AlertTriangle, HelpCircle } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
}

export default function Header({ activeTab }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  const getTitleAndSubtitle = () => {
    switch (activeTab) {
      case 'monitoring':
        return {
          title: 'Executive Dashboard',
          subtitle: 'Welcome back, Senior Loan Officer',
        };
      case 'fairness':
        return {
          title: 'Fairness & Bias Analytics',
          subtitle: 'Verifying mathematical parity to prevent traditional banking exclusions',
        };
      case 'queue':
        return {
          title: 'Member Queue Review',
          subtitle: 'Evaluating cooperative members flagged for customized agricultural reviews',
        };
      case 'trail':
        return {
          title: 'TRAIL Memory Ledger',
          subtitle: 'Trust, Reputation, and Agricultural Integration Ledger (Secured by Community Vouching)',
        };
      case 'settings':
        return {
          title: 'System Configuration',
          subtitle: 'Calibrate risk tolerances, bias margins, and AI agent checking strictness',
        };
      case 'support':
        return {
          title: 'Support & plain-language AI Guides',
          subtitle: 'Providing direct training, ethical definitions, and regulatory alignments',
        };
      default:
        return {
          title: 'UJIMA Executive Space',
          subtitle: 'Communal ethical intelligence matching the rhythm of the harvest',
        };
    }
  };

  const { title, subtitle } = getTitleAndSubtitle();

  const mockAlerts = [
    {
      id: 1,
      type: 'warning',
      text: 'Hunter AI flagged regional drought anomaly in northern Bungoma.',
      time: '12m ago',
      icon: AlertTriangle,
      color: 'text-secondary bg-secondary/10',
    },
    {
      id: 2,
      type: 'security',
      text: 'Guardian corrected -12.4% historical cash balance discount bias for Busia Women Shea Co-op.',
      time: '1h ago',
      icon: ShieldClose,
      color: 'text-primary bg-primary/10',
    },
    {
      id: 3,
      type: 'info',
      text: 'Amara Okello recommended for dignity path approval.',
      time: '2h ago',
      icon: UserCheck,
      color: 'text-blue-600 bg-blue-50',
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full px-16 py-6 bg-[#0C0C0C] border-b border-white/10 flex justify-between items-center backdrop-blur-md bg-opacity-90">
      <div>
        <h2 className="text-lg font-headline font-semibold text-primary uppercase tracking-widest flex items-center gap-1">
          {title}<span className="text-primary font-bold">.</span>
        </h2>
        <p className="text-xs font-serif italic text-on-surface-variant font-normal mt-1.5">
          {subtitle}
        </p>
      </div>

      <div className="flex items-center gap-6">
        {/* Interactive Alerts Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 text-on-surface-variant hover:bg-white/5 border border-transparent hover:border-white/10 rounded-none transition-all duration-300 cursor-pointer relative"
            aria-label="Toggle notifications"
          >
            <Bell className="w-4.5 h-4.5 text-on-surface" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>
          </button>

          {/* Alert Dropdown (Styled with Nouvelle zero-radius borders) */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-[#151515] border border-white/15 rounded-none shadow-[0_15px_50px_rgba(0,0,0,0.8)] py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-250">
              <div className="px-4 pb-2 border-b border-white/10 flex justify-between items-center">
                <span className="text-[10px] font-bold text-on-surface uppercase tracking-widest">
                  Live Ledger Alerts
                </span>
                <span className="text-[9px] bg-primary text-white px-2 py-0.5 font-bold uppercase tracking-wider">
                  3 New
                </span>
              </div>
              <div className="divide-y divide-white/5 max-h-72 overflow-y-auto">
                {mockAlerts.map((alert) => {
                  const AlertIcon = alert.icon;
                  // Map badge style based on alerts
                  const isPrimary = alert.color.includes('primary');
                  const borderStyle = isPrimary ? 'border-l-2 border-l-primary' : 'border-l-2 border-l-on-surface-variant';
                  return (
                    <div key={alert.id} className={`p-4 hover:bg-white/[0.02] transition-colors flex gap-3 ${borderStyle}`}>
                      <div className="p-1.5 bg-white/5 text-primary shrink-0 h-7 w-7 flex items-center justify-center">
                        <AlertIcon className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-[11px] font-medium text-on-surface leading-relaxed">
                          {alert.text}
                        </p>
                        <span className="text-[9px] font-serif italic text-on-surface-variant block mt-1.5">
                          {alert.time}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="px-4 pt-2.5 border-t border-white/10 text-center">
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-[10px] text-primary font-bold uppercase tracking-widest hover:underline cursor-pointer"
                >
                  Mark all as read
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Info matching Kamau */}
        <div className="flex items-center gap-4.5 pl-6 border-l border-white/10">
          <div className="text-right hidden lg:block select-none">
            <p className="text-xs font-sans font-bold text-on-surface tracking-wider uppercase leading-none">
              M. Kamau
            </p>
            <p className="text-[10px] font-serif italic text-on-surface-variant mt-1">
              Regional Director
            </p>
          </div>
          <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary font-bold text-xs select-none uppercase tracking-widest">
            MK
          </div>
        </div>
      </div>
    </header>
  );
}
