import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useSearchParams } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import { cn } from "@/lib/utils";
import { X, QrCode, ArrowUpRight, Copy, Check, Sparkles, Send } from "lucide-react";

type Step = 1 | 2 | 3;

export default function Booking() {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState<Step>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const rawPkg = searchParams.get("package") || searchParams.get("pkg");
  const initialPkg = rawPkg ? (
    rawPkg.includes("startup") ? "The Startup Launch Kit" :
    rawPkg.includes("brand") ? "Brand Starter Sprint" :
    rawPkg.includes("digital") || rawPkg.includes("web") ? "Digital Web Sprint" :
    rawPkg.includes("product") ? "Product & SaaS UI/UX Sprint" :
    rawPkg.includes("audit") ? "48-Hour UI/UX Audit" :
    rawPkg.includes("motion") ? "Motion Branding & Identity" :
    rawPkg.includes("agency") ? "White-Label Agency Partner" :
    rawPkg.includes("growth") ? "Growth Care" :
    rawPkg.includes("partner") ? "Studio Partner" :
    rawPkg.includes("basic") ? "Basic Care" : rawPkg
  ) : "The Startup Launch Kit";

  const handleCopyUPI = () => {
    navigator.clipboard.writeText("7604969891@ybl");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    details: "",
    package: initialPkg
  });

  useEffect(() => {
    const pkgFromUrl = searchParams.get("package");
    if (pkgFromUrl) {
      setForm(f => ({ ...f, package: pkgFromUrl }));
    }
  }, [searchParams]);

  const nextStep = () => setStep((s) => (s + 1) as Step);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        businessName: form.businessName || "Independent Client",
        package: form.package,
        details: form.details
      };

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit booking');
      }

      setShowQR(true);
      
    } catch (error: any) {
      console.error("Booking error:", error);
      alert(error?.message || "Failed to submit booking. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePaymentConfirmation = () => {
    // UI state updates
    setShowQR(false);
    setTimeout(() => {
      setStep(3);
    }, 500);
  };

  return (
    <PageTransition>
      <div className="min-h-screen pt-28 pb-24 md:pt-40 md:pb-36 flex items-center justify-center px-4 md:px-8">
        <div className="w-full max-w-3xl glass-panel rounded-3xl p-6 sm:p-12 md:p-16 lg:p-20 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-alt/10 rounded-full blur-3xl pointer-events-none" />

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6 sm:space-y-10 relative z-10"
              >
                <header>
                  <div className="glass-badge mb-3">
                    <Sparkles className="w-3 h-3 text-accent animate-pulse" />
                    <span>Step 01 / Direct Inquiry</span>
                  </div>
                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-medium leading-tight text-gradient-alt uppercase">
                    Tell us about your project.
                  </h1>
                </header>

                <div className="space-y-4 sm:space-y-6">
                  <div>
                    <label className="text-[10px] uppercase font-mono tracking-widest text-ink/50 block mb-1">Your Name *</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Alex Taylor"
                      className="glass-input text-base sm:text-lg"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-mono tracking-widest text-ink/50 block mb-1">Email Address *</label>
                    <input 
                      type="email" 
                      placeholder="alex@example.com"
                      className="glass-input text-base sm:text-lg"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-mono tracking-widest text-ink/50 block mb-1">Phone / WhatsApp</label>
                    <input 
                      type="tel" 
                      placeholder="+91 98765 43210"
                      className="glass-input text-base sm:text-lg"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-mono tracking-widest text-ink/50 block mb-1">Selected Package / Service *</label>
                    <div className="relative">
                      <select 
                        className="glass-input text-base sm:text-lg appearance-none cursor-pointer pr-10"
                        value={form.package}
                        onChange={(e) => setForm({ ...form, package: e.target.value })}
                      >
                        <option value="The Startup Launch Kit" className="bg-slate-900 text-white">The Startup Launch Kit (₹75,000) — Flagship Engine</option>
                        <option value="Brand Starter Sprint" className="bg-slate-900 text-white">Brand Starter Sprint (₹15,000)</option>
                        <option value="Digital Web Sprint" className="bg-slate-900 text-white">Digital Web Sprint (₹35,000)</option>
                        <option value="Product & SaaS UI/UX Sprint" className="bg-slate-900 text-white">Product & SaaS UI/UX Sprint (₹60,000)</option>
                        <option value="48-Hour UI/UX Audit" className="bg-slate-900 text-white">48-Hour UI/UX Audit (₹12,000)</option>
                        <option value="Motion Branding & Identity" className="bg-slate-900 text-white">Motion Branding & Identity (₹18,000)</option>
                        <option value="White-Label Agency Partner" className="bg-slate-900 text-white">White-Label Agency Partner (Custom Retainer)</option>
                        <option value="Basic Care" className="bg-slate-900 text-white">Basic Care (₹3,000 / month)</option>
                        <option value="Growth Care" className="bg-slate-900 text-white">Growth Care (₹7,500 / month) — Recommended</option>
                        <option value="Studio Partner" className="bg-slate-900 text-white">Studio Partner (₹18,000 / month)</option>
                        <option value="Custom Studio Scope" className="bg-slate-900 text-white">Custom Studio Scope (Bespoke)</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-ink/50">
                        <ArrowUpRight size={18} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-mono tracking-widest text-ink/50 block mb-1">Project Brief / Details</label>
                    <textarea 
                      placeholder="Briefly describe your objectives, ideas, or timeline..."
                      rows={4}
                      className="glass-input text-base sm:text-lg resize-none"
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                    />
                  </div>
                </div>

                <button 
                  onClick={nextStep}
                  disabled={!form.name || !form.email}
                  className="w-full py-4 sm:py-5 bg-gradient-to-r from-accent to-accent-alt text-white rounded-2xl text-xs uppercase tracking-[0.3em] font-bold hover:opacity-95 transition-all shadow-xl shadow-accent/20 cursor-pointer disabled:opacity-30 border border-white/20"
                >
                  Continue to Verification
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-8 sm:space-y-10 relative z-10"
              >
                <header>
                  <div className="glass-badge mb-3">
                    <Sparkles className="w-3 h-3 text-accent" />
                    <span>Step 02 / Finalize Inquiry</span>
                  </div>
                  <h1 className="text-3xl md:text-5xl font-display font-medium text-gradient-alt uppercase">
                    Ready to Send?
                  </h1>
                  <p className="mt-3 text-base sm:text-lg text-ink/70 leading-relaxed font-light">
                    Complete your inquiry by confirming the details. Scan the QR code on the next screen to proceed.
                  </p>
                </header>

                <div className="glass-card p-6 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center text-xs font-mono text-ink/60 border-b border-white/10 pb-2">
                    <span>Selected Plan</span>
                    <span className="font-bold text-ink">{form.package}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-ink/60 border-b border-white/10 pb-2">
                    <span>Applicant</span>
                    <span className="font-bold text-ink">{form.name}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-ink/60">
                    <span>Contact</span>
                    <span className="font-bold text-ink">{form.email}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="w-full py-5 bg-gradient-to-r from-accent to-accent-alt text-white rounded-full hover:opacity-95 transition-all text-base sm:text-lg font-display text-center px-8 group flex justify-center items-center gap-3 disabled:opacity-50 shadow-xl shadow-accent/25 cursor-pointer border border-white/20"
                  >
                    {isSubmitting ? "Processing Inquiry..." : "Confirm & Pay Online"}
                    {!isSubmitting && <QrCode className="w-5 h-5" />}
                  </button>

                  <p className="text-[10px] text-center uppercase tracking-widest text-ink/40 font-mono">
                    Scan QR to complete your booking inquiry
                  </p>
                </div>

                <div className="flex justify-center">
                  <button 
                    onClick={() => setStep(1)}
                    className="text-xs uppercase tracking-widest text-ink/50 hover:text-accent transition-colors glass-pill px-4 py-2"
                  >
                    ← Edit Project Details
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-center space-y-8 sm:space-y-10 relative z-10 py-6"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-accent/15 rounded-full flex items-center justify-center mx-auto text-accent shadow-inner border border-accent/30">
                   <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="text-3xl sm:text-4xl"
                   >
                     ✓
                   </motion.div>
                </div>
                <div className="space-y-3">
                    <h1 className="text-3xl md:text-5xl font-display font-medium text-gradient-alt uppercase">Your Request Is In.</h1>
                    <p className="text-base sm:text-lg text-ink/70 max-w-md mx-auto leading-relaxed font-light">We’ll reach out to you within 24 hours to begin your creative journey.</p>
                </div>
                <div>
                  <motion.a 
                    href="https://wa.me/917604969891?text=Hi%20Editable%20Team,%20I've%20made%20the%20payment%20for%20my%20booking.%20Here%20is%20the%20proof."
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-block px-8 sm:px-12 py-4 bg-gradient-to-r from-accent to-accent-alt text-white rounded-2xl text-xs uppercase tracking-[0.3em] font-bold shadow-xl shadow-accent/20 border border-white/20"
                  >
                    Send Payment Proof on WhatsApp
                  </motion.a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showQR && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-black/60 backdrop-blur-2xl"
              >
                <motion.div
                  initial={{ scale: 0.95, y: 10 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.95, y: 10 }}
                  className="glass-panel p-6 sm:p-10 max-w-[calc(100vw-2rem)] md:max-w-md w-full relative space-y-6 text-center shadow-2xl rounded-3xl"
                >
                  <button 
                    onClick={handlePaymentConfirmation}
                    className="absolute top-5 right-5 p-2 glass hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  
                  <div className="space-y-3">
                    <h2 className="text-2xl sm:text-3xl font-display font-bold uppercase tracking-tight text-gradient-alt">Scan to Pay</h2>
                    <div className="flex flex-col items-center gap-1.5">
                       <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-ink/50">UPI Payment Address</span>
                       <button 
                        onClick={handleCopyUPI}
                        className="flex items-center gap-2.5 text-xs font-mono glass-pill px-4 py-2 hover:bg-white/20 transition-all cursor-pointer"
                       >
                         <span>7604969891@ybl</span>
                         {isCopied ? (
                           <Check className="w-3.5 h-3.5 text-accent" />
                         ) : (
                           <Copy className="w-3.5 h-3.5 opacity-40 hover:opacity-100 transition-opacity" />
                         )}
                       </button>
                    </div>
                  </div>

                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="aspect-square bg-white rounded-2xl overflow-hidden flex items-center justify-center border border-white/20 shadow-2xl p-4 relative group mx-auto max-w-[240px]"
                  >
                    <motion.img 
                      animate={{ scale: [1, 1.02, 1] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      src="/payment-qr.png" 
                      alt="Payment QR Code"
                      className="w-full h-full object-contain"
                    />
                  </motion.div>

                  <div className="space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-accent font-bold font-mono">
                      Step 1: Scan & Pay via any UPI App
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-ink/60 leading-relaxed max-w-[260px] mx-auto font-light">
                      Please take a <span className="text-ink font-bold">clear screenshot</span> of the successful payment page.
                    </p>
                  </div>

                  <button 
                    onClick={handlePaymentConfirmation}
                    className="w-full py-4 bg-gradient-to-r from-accent to-accent-alt text-white rounded-xl text-[10px] uppercase tracking-[0.2em] font-bold shadow-lg shadow-accent/20 cursor-pointer border border-white/20"
                  >
                    I've Made the Payment
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  );
}
