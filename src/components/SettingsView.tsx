import { useState, FormEvent } from 'react';
import { Settings, ShieldCheck, Save, BellRing, Lock } from 'lucide-react';

export default function SettingsView() {
  const [automaticVerification, setAutomaticVerification] = useState(true);
  const [strictBiasCorrection, setStrictBiasCorrection] = useState(true);
  const [droughtFailsafe, setDroughtFailsafe] = useState(true);
  const [regionScanRadius, setRegionScanRadius] = useState('50km');

  const [showSavedFeedback, setShowSavedFeedback] = useState(false);

  const handleSaveSettings = (e: FormEvent) => {
    e.preventDefault();
    setShowSavedFeedback(true);
    setTimeout(() => {
      setShowSavedFeedback(false);
    }, 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 text-left">
      
      {showSavedFeedback && (
        <div className="p-4 bg-primary/10 text-primary border border-primary/20 rounded-none text-[10px] uppercase tracking-widest font-bold shadow-md animate-pulse">
          ✓ Parameters successfully updated in local decentralized escrow cache. Re-indexing consensus weights...
        </div>
      )}

      <form onSubmit={handleSaveSettings} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Core AI Guardrails settings (Left 8 cols) */}
        <section className="lg:col-span-8 bg-[#121212] border border-white/10 rounded-none p-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-2 text-white border-b border-white/5 pb-3">
              <Settings className="w-5 h-5 text-primary" />
              <h3 className="text-xs font-headline font-bold uppercase tracking-widest">
                Automated Underwriting &amp; Algorithm Controls
              </h3>
            </div>

            <div className="divide-y divide-white/5 space-y-4">
              
              {/* Setting 1 */}
              <div className="flex justify-between items-start gap-4 pt-1">
                <div>
                  <label className="text-[11px] font-bold text-white uppercase tracking-wider block">
                    Automatic Verification &amp; Routing
                  </label>
                  <span className="text-[10px] text-white/50 leading-relaxed font-sans mt-0.5 block">
                    Automatically approves candidates whose TRAIL scores exceed 90 points, bypassing manual underwriting queues.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={automaticVerification}
                  onChange={(e) => setAutomaticVerification(e.target.checked)}
                  className="w-4 h-4 text-primary bg-[#181818] border-white/10 rounded-none accent-primary cursor-pointer mt-1"
                />
              </div>

              {/* Setting 2 */}
              <div className="flex justify-between items-start gap-4 pt-4">
                <div>
                  <label className="text-[11px] font-bold text-white uppercase tracking-wider block">
                    Strict Multi-Criteria Bias Check
                  </label>
                  <span className="text-[10px] text-white/50 leading-relaxed font-sans mt-0.5 block">
                    Actively equalizes traditional credit scores to correct anomalies against gatherers and non-standard seasonal cash co-ops.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={strictBiasCorrection}
                  onChange={(e) => setStrictBiasCorrection(e.target.checked)}
                  className="w-4 h-4 text-primary bg-[#181818] border-white/10 rounded-none accent-primary cursor-pointer mt-1"
                />
              </div>

              {/* Setting 3 */}
              <div className="flex justify-between items-start gap-4 pt-4">
                <div>
                  <label className="text-[11px] font-bold text-white uppercase tracking-wider block">
                    Environmental Drought Failsafes
                  </label>
                  <span className="text-[10px] text-white/50 leading-relaxed font-sans mt-0.5 block">
                    Links satellite soil telemetry directly into smart contracts, applying grace-period rules automatically upon regional moisture drops.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={droughtFailsafe}
                  onChange={(e) => setDroughtFailsafe(e.target.checked)}
                  className="w-4 h-4 text-primary bg-[#181818] border-white/10 rounded-none accent-primary cursor-pointer mt-1"
                />
              </div>

              {/* Setting 4 */}
              <div className="flex justify-between items-center gap-4 pt-4">
                <div>
                  <label className="text-[11px] font-bold text-white uppercase tracking-wider block">
                    Scout Scan Radius (Bungoma Grid)
                  </label>
                  <span className="text-[10px] text-white/50 leading-relaxed font-sans mt-0.5 block">
                    Set the geographic boundary size when Scout checks regional cooperative market rates.
                  </span>
                </div>
                <select
                  value={regionScanRadius}
                  onChange={(e) => setRegionScanRadius(e.target.value)}
                  className="bg-[#181818] border border-white/15 rounded-none px-3 py-2 text-[10px] uppercase font-bold text-white cursor-pointer focus:outline-none"
                >
                  <option value="25km">25 km (Local District)</option>
                  <option value="50km">50 km (Sub-County Grid)</option>
                  <option value="100km">100 km (Wide Region)</option>
                </select>
              </div>

            </div>
          </div>

          <div className="pt-6 border-t border-white/5 flex justify-end">
            <button
              type="submit"
              className="bg-white text-black hover:bg-primary hover:text-white px-6 py-2.5 rounded-none text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 cursor-pointer flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" /> Save System Variables
            </button>
          </div>
        </section>

        {/* Informational security policy (Right 4 cols) */}
        <section className="lg:col-span-4 bg-[#121212] border border-white/10 rounded-none p-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-1.5 text-white border-b border-white/5 pb-3">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <h3 className="text-xs font-headline font-bold uppercase tracking-widest">
                Compliance &amp; Security Profile
              </h3>
            </div>

            <div className="bg-[#0C0C0C] p-4 rounded-none border border-white/10 space-y-4">
              <div className="flex items-start gap-2">
                <Lock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold text-white uppercase tracking-wider leading-normal">
                    GDPR &amp; Community-led Alignment
                  </p>
                  <p className="text-[10px] text-white/50 leading-relaxed mt-1 font-sans">
                    Ujima Pride maintains standard GDPR compliance. No biometric or non-ledger micro-financial details are saved on-chain.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <BellRing className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold text-white uppercase tracking-wider leading-normal">
                    Field SMS Broadcast Alerts
                  </p>
                  <p className="text-[10px] text-white/50 leading-relaxed mt-1 font-sans">
                    Upon approval on alternative Dignity Path, a secure peer-to-peer SMS notification is queued at District Field Offices.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-white/5 pt-5 text-center text-[10px] uppercase tracking-widest text-white/30 font-black font-serif italic normal-case">
            Trail Ledger Protocol Sec V4.2 • Standby State
          </div>
        </section>

      </form>

    </div>
  );
}
