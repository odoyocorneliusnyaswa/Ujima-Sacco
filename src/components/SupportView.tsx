import { useState, FormEvent } from 'react';
import { ChevronDown, ChevronUp, MapPin, Send, Mail, Phone, HeartHandshake } from 'lucide-react';

export default function SupportView() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [supportMessage, setSupportMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  const faqs = [
    {
      q: 'How does Ujima Pride correct traditional credit bias?',
      a: 'Traditional models require static continuous bank ledger rolls which systematically penalize seasonal small cooperative gatherers (like shea leaf, wild herb, cotton guilds). We replace the collateral requirement with the TRAIL memory vouch, combining satellite crop scans and community co-signing signatures into an immutable trust score.'
    },
    {
      q: 'What is the "Dignity Path" under PRIDE rules?',
      a: 'The Dignity Path is an alternative underwriting flow triggered whenever our Guardian Agent detects standard model exclusion. Instead of rejecting the applicant, it forces manual review of their municipal co-signing logs and local yields, allowing ethical human alignment to save the loan.'
    },
    {
      q: 'Does environmental monitoring affect repayment rates?',
      a: 'Yes. Our "Hunter" agent scans ESA satellite moisture models twice a week. In the event of a micro-climate moisture deficit or localized drought, the system triggers failsafe rules that dynamically extend repayment periods from let\'s say 8 to 10 months, bypassing technical default penalties.'
    },
    {
      q: 'Is my cooperative data sold or exposed to private credit bureaus?',
      a: 'Absolutely not. All credit and yield logs are secured on a localized trust ledger with private consensus. Ujima is purely community-owned and strictly ethical.'
    }
  ];

  const handleSendSupport = (e: FormEvent) => {
    e.preventDefault();
    if (!supportMessage) return;
    setMessageSent(true);
    setSupportMessage('');
    setTimeout(() => setMessageSent(false), 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in duration-300 text-left">
      
      {/* Policy statement (Left 8 cols) */}
      <section className="lg:col-span-8 space-y-6">
        <div className="bg-[#121212] border border-white/10 rounded-none p-6">
          <div className="flex items-center gap-2 mb-3 text-primary border-b border-white/5 pb-2.5">
            <HeartHandshake className="w-5 h-5 text-primary" />
            <h3 className="text-xs font-headline font-bold uppercase tracking-widest text-primary">
              Ethical AI Lending Philosophy (Ujima)
            </h3>
          </div>
          <p className="text-[11px] text-white/70 leading-relaxed font-sans mt-2.5">
            Standard Western micro-lending is often extractive, using severe daily interest compounds and calling automatic bailiffs upon late payments. Under the East African concept of <strong className="font-serif italic text-white font-normal lowercase">Ujima</strong> (collective work and responsibility), loans are considered community fuel. The technology is built specifically to protect the borrower’s human dignity and stimulate sustainable agricultural growth.
          </p>
        </div>

        <div className="bg-[#121212] border border-white/10 rounded-none p-6">
          <h3 className="text-xs font-headline font-bold text-white mb-6 uppercase tracking-widest border-b border-white/5 pb-3">
            Frequently Asked Questions
          </h3>
          
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border border-white/10 rounded-none overflow-hidden bg-[#0C0C0C]">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-4 hover:bg-white/[0.02] flex justify-between items-center cursor-pointer"
                  >
                    <span className="text-xs font-bold text-white leading-snug uppercase tracking-wider">{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-primary shrink-0" /> : <ChevronDown className="w-4 h-4 text-white/35 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-[#121212] text-[11px] text-white/50 leading-relaxed border-t border-white/5 font-sans">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Field Support contact & SMS messaging console (Right 4 cols) */}
      <section className="lg:col-span-4 space-y-6">
        <div className="bg-[#121212] border border-white/10 rounded-none p-6 flex flex-col justify-between h-full bg-gradient-to-b from-[#121212] to-[#0C0C0C]">
          <div className="space-y-5">
            <h3 className="text-xs font-headline font-bold text-white uppercase tracking-widest border-b border-white/5 pb-3">
              UJIMA Pride Field Hubs
            </h3>
            
            <div className="space-y-4 text-xs font-semibold">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-white uppercase text-[10px] tracking-wider font-bold">Busia Municipal Field HQ</p>
                  <p className="text-[10px] text-white/40 font-normal leading-normal font-sans">Cooperative Plaza, Block C, Busia Town</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-white uppercase text-[10px] tracking-wider font-bold">Bungoma Agronomics Office</p>
                  <p className="text-[10px] text-white/40 font-normal leading-normal font-sans">Agro-Service Center Complex, Bungoma City</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-white uppercase text-[10px] tracking-wider font-bold">Direct Email Contacts</p>
                  <p className="text-[10px] text-white/40 font-normal leading-normal font-sans">ethics@ujimafinancial.or.ke</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-white uppercase text-[10px] tracking-wider font-bold">Helpline (SMS Mesh)</p>
                  <p className="text-[10px] text-white/40 font-normal leading-normal font-sans">+254 800 123 456 (Toll-Free)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-white/5 space-y-4">
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-white leading-none">Dispatch Support Request</h4>
            
            {messageSent ? (
              <div className="p-3 bg-primary/10 text-primary border border-primary/20 text-[9px] uppercase tracking-widest font-black text-center animate-pulse">
                📨 Request successfully placed in dispatch outbox queue.
              </div>
            ) : (
              <form onSubmit={handleSendSupport} className="space-y-3">
                <textarea
                  required
                  rows={3}
                  placeholder="Need local translation assistance, or field travel confirmation logs?"
                  value={supportMessage}
                  onChange={(e) => setSupportMessage(e.target.value)}
                  className="w-full bg-[#181818] border border-white/10 rounded-none p-3.5 text-xs text-white focus:outline-none placeholder:text-white/30"
                />
                <button
                  type="submit"
                  className="w-full bg-white text-black hover:bg-primary hover:text-white py-3 text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Dispatch urgent request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
