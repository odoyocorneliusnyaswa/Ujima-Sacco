import { useState } from 'react';
import { Scale, Award, ShieldAlert, Sparkles, Sliders, CheckCircle2 } from 'lucide-react';
import { SUB_COUNTY_METRICS } from '../data';

export default function FairnessAnalyticsView() {
  const [socialParity, setSocialParity] = useState(85);
  const [biasCorrectionWeight, setBiasCorrectionWeight] = useState(74);
  const [droughtBuffer, setDroughtBuffer] = useState(60);

  // Dynamic calculations based on user inputs
  const calculatedBiasOffset = Math.max(0.2, (100 - biasCorrectionWeight) / 25).toFixed(2);
  const overallParityScore = Math.min(100, Math.round((socialParity * 0.4) + (biasCorrectionWeight * 0.4) + (droughtBuffer * 0.2) + 12));
  
  const metrics = [
    { name: 'GENDER PARITY RATIO', value: '1.02x', status: 'Symmetrical parity met', desc: 'Symmetrical credit allocation between female cooperative gatherers and male cash crop farms.' },
    { name: 'CROP PORTFOLIO PARITY', value: '94%', status: 'Optimal', desc: 'Equalizes traditional collateral models to credit multi-crop gatherers (e.g., Shea, Cassava).' },
    { name: 'YOUTH OPPORTUNITY', value: '91%', status: 'Normal Range', desc: 'Checks eligibility ratios for first and second generation cooperative farmers.' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Intro Metrics banner */}
      <section className="bg-[#121212] border border-white/15 rounded-none p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5 text-primary">
            <Scale className="w-5 h-5" />
            <h3 className="text-sm font-headline font-black uppercase tracking-widest text-primary">
              Systematic Symmetrical Parity Tracker
            </h3>
          </div>
          <p className="text-[11px] text-white/70 max-w-2xl font-medium leading-relaxed font-sans">
            Unlike cold automated credit scores used in standard Western banking which penalize seasonal liquidity, 
            <span className="font-serif italic text-white font-normal lowercase"> Ujima Pride’s Guardian Agent </span> injects co-operative trust vouchers to mathematically align scoring with dignity metrics.
          </p>
        </div>
        
        <div className="bg-[#181818] p-5 rounded-none border border-white/10 text-center shrink-0 min-w-44 select-none">
          <p className="text-[9px] uppercase tracking-widest text-white/50 font-bold">
            Ecosystem Parity Index
          </p>
          <p className="text-3xl font-headline font-black text-white mt-1.5 leading-none">
            {overallParityScore}%
          </p>
          <span className="text-[9px] bg-primary/10 border border-primary/20 px-2 py-1 text-primary font-bold block mt-2.5 uppercase tracking-widest">
            Strict Mode
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Interactive Calibrator Panel */}
        <section className="lg:col-span-5 bg-[#121212] border border-white/10 rounded-none p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-6 text-white border-b border-white/5 pb-3">
              <Sliders className="w-4.5 h-4.5 text-primary" />
              <h3 className="text-xs font-headline font-bold uppercase tracking-widest">
                Parity Guardrail Calibrator
              </h3>
            </div>
            
            <p className="text-[11px] font-serif italic text-white/50 mb-6">
              Adjust parameters below to simulate regional bias offsets and cooperative buffer overrides in real-time.
            </p>

            <div className="space-y-6">
              
              {/* Slider 1 */}
              <div className="space-y-2.5">
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider text-white">
                  <span>Target Acceptance Limit</span>
                  <span className="text-primary">{socialParity}% Parity</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={socialParity}
                  onChange={(e) => setSocialParity(Number(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-none appearance-none cursor-pointer accent-primary"
                />
                <p className="text-[10px] text-white/40 leading-relaxed">
                  Forces algorithm to balance credit approvals symmetrically across gender and landholder patterns.
                </p>
              </div>

              {/* Slider 2 */}
              <div className="space-y-2.5">
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider text-white">
                  <span>Historical Equalization</span>
                  <span className="text-primary">{biasCorrectionWeight}% Weight</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="100"
                  value={biasCorrectionWeight}
                  onChange={(e) => setBiasCorrectionWeight(Number(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-none appearance-none cursor-pointer accent-primary"
                />
                <p className="text-[10px] text-white/40 leading-relaxed">
                  Corrects traditional default algorithms that structurally penalize informal micro-savings history.
                </p>
              </div>

              {/* Slider 3 */}
              <div className="space-y-2.5">
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider text-white">
                  <span>Satellite Drought Buffer</span>
                  <span className="text-primary">{droughtBuffer}% Offset</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={droughtBuffer}
                  onChange={(e) => setDroughtBuffer(Number(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-none appearance-none cursor-pointer accent-primary"
                />
                <p className="text-[10px] text-white/40 leading-relaxed">
                  Softens late-repayment penalties dynamically when satellite moisture scans identify dry climate events.
                </p>
              </div>

            </div>
          </div>

          <div className="mt-8 p-4 bg-white/[0.02] border border-white/5 space-y-3">
            <h4 className="text-[10px] uppercase tracking-widest font-black text-primary flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              Simulated Forecast
            </h4>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-[#181818] p-2.5 border border-white/10">
                <span className="text-[9px] text-white/40 block uppercase font-bold tracking-wider">Bias Variance</span>
                <span className="text-xs font-bold text-white mt-1 block">{calculatedBiasOffset}% variance</span>
              </div>
              <div className="bg-[#181818] p-2.5 border border-white/10">
                <span className="text-[9px] text-white/40 block uppercase font-bold tracking-wider">Status Forecast</span>
                <span className="text-xs font-bold text-primary flex items-center justify-center gap-1 leading-none mt-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" /> STABLE
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Parity Indicators & Sub-County comparisons */}
        <section className="lg:col-span-7 bg-[#121212] border border-white/10 rounded-none p-6 space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-6 text-white border-b border-white/5 pb-3">
              <Award className="w-4.5 h-4.5 text-primary" />
              <h3 className="text-xs font-headline font-bold uppercase tracking-widest">
                Dynamic Credit Fairness Indicators
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {metrics.map((metric, i) => (
                <div key={i} className="bg-[#0C0C0C] border border-white/10 p-4 rounded-none flex flex-col justify-between space-y-4">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-wider font-bold text-white leading-snug">{metric.name}</h4>
                    <span className="text-[9px] bg-primary/10 text-white border border-primary/20 px-2 py-0.5 mt-2.5 uppercase tracking-widest font-bold inline-block">
                      {metric.status}
                    </span>
                  </div>
                  <div>
                    <span className="text-2xl font-headline font-black text-primary block leading-none">{metric.value}</span>
                    <p className="text-[10px] text-white/50 leading-relaxed mt-1 font-sans font-medium">{metric.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold text-white uppercase tracking-wider mb-4">
              Regional Disparity Scorecard (Sub-County Distribution)
            </h4>
            
            {/* Symmetrical graph */}
            <div className="space-y-4">
              {SUB_COUNTY_METRICS.map((county, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-semibold text-white">
                    <span>{county.name} Sub-County ({county.sampleSize} borrowers)</span>
                    <span className="font-bold text-primary">{county.approvalRate}% Rate</span>
                  </div>
                  <div className="w-full bg-[#181818] h-2.5 rounded-none border border-white/10 flex overflow-hidden">
                    {/* Approved chunk */}
                    <div
                      className={`h-full ${idx === 1 ? 'bg-primary/50' : 'bg-primary'}`}
                      style={{ width: `${county.approvalRate}%` }}
                    ></div>
                    {/* Buffer offset calculated on user settings */}
                    <div
                      className="h-full bg-white/20"
                      style={{ width: `${Math.min(100 - county.approvalRate, Math.round(socialParity / 8))}%` }}
                    ></div>
                    {/* Remaining */}
                    <div
                      className="h-full bg-transparent"
                      style={{ width: '100%' }}
                    ></div>
                  </div>
                  <div className="flex justify-between items-center text-[9px] text-white/40">
                    <span>Symmetrical Variance: +/- {county.historicalVariance}%</span>
                    <span className="text-primary font-bold uppercase tracking-wider">Constitutional ✅</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#181818] p-4 rounded-none border border-white/10 text-[10px] text-white/60 leading-relaxed font-sans">
            <ShieldAlert className="w-4 h-4 text-primary inline-block mr-1.5 -mt-0.5" />
            <strong className="text-white uppercase tracking-wider">Guardian Audit Rule:</strong> Automatic safeguards veto any regional micro-scoring standard deviations exceeding 3.5%. Matayos currently records optimal historical stability scores under the live blockchain protocol templates.
          </div>
        </section>
      </div>

    </div>
  );
}
