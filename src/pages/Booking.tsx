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
      <div className="min-h-screen pt-28 pb-24 md:pt-36 md:pb-36 flex items-center justify-center px-4 md:px-6">
        <div className="w-full max-w-2xl rounded-[28px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] p-8 sm:p-12 md:p-14 relative shadow-xl">

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="space-y-8 relative z-10"
              >
                <header className="space-y-2">
                  <span className="apple-badge mb-2">
                    Step 1 of 2 • Direct Inquiry
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink leading-tight">
                    Tell us about your project.
                  </h1>
                  <p className="text-sm text-muted">Provide your contact details and desired studio service.</p>
                </header>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-ink block mb-1.5">Your Name *</label>
                    <input 
                      type="text" 
                      placeholder="Alex Taylor"
                      className="w-full px-4 py-3 text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#0071e3] transition-colors"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-ink block mb-1.5">Email Address *</label>
                    <input 
                      type="email" 
                      placeholder="alex@example.com"
                      className="w-full px-4 py-3 text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#0071e3] transition-colors"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-ink block mb-1.5">Phone / WhatsApp</label>
                    <input 
                      type="tel" 
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#0071e3] transition-colors"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-ink block mb-1.5">Selected Package / Service *</label>
                    <div className="relative">
                      <select 
                        className="w-full px-4 py-3 text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#0071e3] transition-colors appearance-none cursor-pointer pr-10"
                        value={form.package}
                        onChange={(e) => setForm({ ...form, package: e.target.value })}
                      >
                        <option value="The Startup Launch Kit">The Startup Launch Kit (₹75,000) — Flagship Engine</option>
                        <option value="Brand Starter Sprint">Brand Starter Sprint (₹15,000)</option>
                        <option value="Digital Web Sprint">Digital Web Sprint (₹35,000)</option>
                        <option value="Product &amp; SaaS UI/UX Sprint">Product &amp; SaaS UI/UX Sprint (₹60,000)</option>
                        <option value="48-Hour UI/UX Audit">48-Hour UI/UX Audit (₹12,000)</option>
                        <option value="Motion Branding &amp; Identity">Motion Branding &amp; Identity (₹18,000)</option>
                        <option value="White-Label Agency Partner">White-Label Agency Partner (Custom Retainer)</option>
                        <option value="Basic Care">Basic Care (₹3,000 / month)</option>
                        <option value="Growth Care">Growth Care (₹7,500 / month) — Recommended</option>
                        <option value="Studio Partner">Studio Partner (₹18,000 / month)</option>
                        <option value="Custom Studio Scope">Custom Studio Scope (Bespoke)</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted">
                        <ArrowUpRight size={18} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-ink block mb-1.5">Project Brief / Details</label>
                    <textarea 
                      placeholder="Briefly describe your objectives, timeline, or links..."
                      rows={4}
                      className="w-full px-4 py-3 text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#0071e3] resize-none transition-colors"
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                    />
                  </div>
                </div>

                <button 
                  onClick={nextStep}
                  disabled={!form.name || !form.email}
                  className="apple-pill-btn w-full py-3.5 text-sm font-medium cursor-pointer disabled:opacity-40"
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
                transition={{ duration: 0.4 }}
                className="space-y-8 relative z-10"
              >
                <header className="space-y-2">
                  <span className="apple-badge mb-2">
                    Step 2 of 2 • Review &amp; Confirm
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink leading-tight">
                    Confirm your details.
                  </h1>
                  <p className="text-sm text-muted">
                    Review your inquiry coordinates before submitting.
                  </p>
                </header>

                <div className="p-6 rounded-[20px] bg-white dark:bg-[#1f1f21] border border-black/[0.06] dark:border-white/[0.08] space-y-3">
                  <div className="flex justify-between items-center text-xs text-muted border-b border-black/[0.04] dark:border-white/[0.06] pb-2.5">
                    <span>Selected Plan</span>
                    <span className="font-semibold text-ink">{form.package}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-muted border-b border-black/[0.04] dark:border-white/[0.06] pb-2.5">
                    <span>Applicant</span>
                    <span className="font-semibold text-ink">{form.name}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-muted">
                    <span>Contact</span>
                    <span className="font-semibold text-ink">{form.email}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button 
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="apple-pill-btn w-full py-3.5 text-sm font-medium flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? "Processing Inquiry..." : "Confirm & Pay Online"}
                    {!isSubmitting && <QrCode className="w-4 h-4" />}
                  </button>

                  <p className="text-xs text-center text-muted">
                    Scan QR code on the next screen to finalize verification
                  </p>
                </div>

                <div className="flex justify-center pt-2">
                  <button 
                    onClick={() => setStep(1)}
                    className="text-xs text-muted hover:text-ink transition-colors px-4 py-2 rounded-full border border-black/10 dark:border-white/15 cursor-pointer"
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
                transition={{ duration: 0.4 }}
                className="text-center space-y-6 relative z-10 py-6"
              >
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                   <Check className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                    <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">Your Request Is In.</h1>
                    <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">We’ll review your coordinates and reach out within 24 hours to begin your creative journey.</p>
                </div>
                <div className="pt-2">
                  <a 
                    href="https://wa.me/917604969891?text=Hi%20Editable%20Team,%20I've%20made%20the%20payment%20for%20my%20booking.%20Here%20is%20the%20proof."
                    target="_blank"
                    rel="noreferrer"
                    className="apple-pill-btn inline-flex items-center gap-2 px-8 py-3 text-sm font-medium cursor-pointer"
                  >
                    Send Payment Proof on WhatsApp
                  </a>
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
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-md"
              >
                <motion.div
                  initial={{ scale: 0.95, y: 10 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.95, y: 10 }}
                  className="bg-white dark:bg-[#1d1d1f] p-8 sm:p-10 max-w-md w-full relative space-y-6 text-center shadow-2xl rounded-[28px] border border-black/[0.08] dark:border-white/[0.12]"
                >
                  <button 
                    onClick={handlePaymentConfirmation}
                    className="absolute top-5 right-5 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer text-muted"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  
                  <div className="space-y-2">
                    <h2 className="text-2xl font-semibold text-ink">Scan to Pay</h2>
                    <div className="flex flex-col items-center gap-1.5">
                       <span className="text-xs text-muted">UPI Payment Address</span>
                       <button 
                        onClick={handleCopyUPI}
                        className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-black/5 dark:bg-white/10 text-ink hover:bg-black/10 transition-all cursor-pointer"
                       >
                         <span>7604969891@ybl</span>
                         {isCopied ? (
                           <Check className="w-3.5 h-3.5 text-emerald-500" />
                         ) : (
                           <Copy className="w-3.5 h-3.5 text-muted" />
                         )}
                       </button>
                    </div>
                  </div>

                  <div className="aspect-square bg-white rounded-[20px] overflow-hidden flex items-center justify-center border border-black/[0.06] shadow-sm p-4 mx-auto max-w-[220px]">
                    <img 
                      src="/payment-qr.png" 
                      alt="Payment QR Code"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-ink">
                      Step 1: Scan &amp; Pay via any UPI App
                    </p>
                    <p className="text-xs text-muted max-w-[260px] mx-auto">
                      Please take a clear screenshot of the payment receipt.
                    </p>
                  </div>

                  <button 
                    onClick={handlePaymentConfirmation}
                    className="apple-pill-btn w-full py-3 text-sm font-medium cursor-pointer"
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
