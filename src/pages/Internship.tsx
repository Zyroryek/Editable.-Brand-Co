import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import PageTransition from "../components/PageTransition";
import { db, handleFirestoreError, OperationType } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  CheckCircle2, 
  Send, 
  Flame, 
  Sparkles, 
  ArrowLeft, 
  ArrowRight,
  Monitor, 
  Instagram, 
  Clock, 
  Globe 
} from "lucide-react";
import Magnetic from "../components/Magnetic";

type RoleType = "Graphic/UI UX Designer" | "Social Media Manager";
type CommitmentType = "Full-time" | "Part-time";

export default function Internship() {
  // Step flow states
  // 1 = Select Role, 2 = Select Commitment, 3 = Details & Form
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedRole, setSelectedRole] = useState<RoleType | null>(null);
  const [selectedType, setSelectedType] = useState<CommitmentType | null>(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    portfolioUrl: "",
    degree: "",
    interest: "",
    canvaExperience: "Beginner"
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole || !selectedType) {
      setErrorMsg("Please select a role and commitment type before submitting.");
      return;
    }
    if (!form.fullName || !form.email || !form.portfolioUrl || !form.degree || !form.interest) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    setErrorMsg("");
    setIsSubmitting(true);
    try {
      const collectionPath = "internship_applications";
      // 1. Record application in Firestore
      await addDoc(collection(db, collectionPath), {
        fullName: form.fullName,
        email: form.email,
        portfolioUrl: form.portfolioUrl,
        degree: form.degree,
        interest: form.interest,
        canvaExperience: form.canvaExperience,
        role: selectedRole,
        type: selectedType,
        status: "submitted",
        createdAt: serverTimestamp()
      });

      // 1b. Record in the secure separate registry for private applicant ledger
      const secureCollectionPath = "secure_internship_registry";
      await addDoc(collection(db, secureCollectionPath), {
        fullName: form.fullName,
        email: form.email,
        role: selectedRole,
        createdAt: serverTimestamp()
      });

      // 2. Dispatch a notification email via backend SMTP route
      try {
        await fetch("/api/internship/apply", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName: form.fullName,
            email: form.email,
            portfolioUrl: form.portfolioUrl,
            degree: form.degree,
            interest: form.interest,
            canvaExperience: form.canvaExperience,
            role: selectedRole,
            type: selectedType
          }),
        });
      } catch (emailErr) {
        console.warn("Emails notification delivery issue (may be unconfigured in dev):", emailErr);
      }

      setIsSubmitted(true);
    } catch (error) {
      setErrorMsg("Something went wrong while submitting. Please try again.");
      console.error("Submission error:", error);
      handleFirestoreError(error, OperationType.WRITE, "internship_applications");
    } finally {
      setIsSubmitting(false);
    }
  };

  const companyDescription = 
    "Editable creative studio empowers small businesses, solopreneurs, and local shops with professional yet flexible graphic and web design solutions. Specializing in Canva-powered Design Kits, Editable Creative Studio offers tailored services, including custom brand identities, editable social media templates, and launch-ready Canva websites. With an emphasis on user empowerment, Editable equips clients to manage and evolve their visual presence while ensuring a blend of quality, affordability, and simplicity. The company is committed to creating designs that are both beautiful and functional, enabling entrepreneurs to build stunning and manageable brands that drive growth and success.";

  // Tailored details depending on selection
  const getRoleDetails = () => {
    if (selectedRole === "Social Media Manager") {
      return {
        title: "Social Media Manager Intern",
        desc: `This is a ${selectedType ? selectedType.toLowerCase() : "part-time"} remote role for a Social Media Manager Intern at Editable Creative Studio. As a Social Media Manager Intern, you will assist in structuring, scheduling and creating engaging brand campaigns, contribute to digital growth strategies, and analyze audience engagement logs across major platforms. Key responsibilities include maintaining beautiful layout consistency, conducting target audience research to spot design/engagement trends, and utilizing Canva to tailor fast, impactful templates for viral social dissemination.`,
        qualifications: [
          "Passion for Digital Marketing, Copywriting, and Community Engagement.",
          "Ability to conduct Audience Research and track performance metrics.",
          "Competency with Canva for high-tempo layout editing and templates.",
          "Eye for consistent color, style, and typography in curated feeds.",
          "Outstanding written communication and visual storytelling abilities.",
          "Self-motivated, proactive, and highly disciplined in remote workflows.",
          "Understanding of social media algorithms and post-scheduling tools.",
          "Currently pursuing or recently completed a degree in Marketing, Communications, Design, or equivalent."
        ]
      };
    } else {
      // Graphic/UI UX Designer default
      return {
        title: "Graphic / UIUX Design Intern",
        desc: `This is a ${selectedType ? selectedType.toLowerCase() : "part-time"} remote role for a Graphic & UI/UX Design Intern at Editable Creative Studio. As a Graphic/UI UX Design Intern, you will assist in creating high-quality graphic assets, designing beautiful web interfaces (UI), prototyping seamless experiences (UX), contributing to brand strategy projects, and developing reusable template libraries. Key responsibilities include designing custom landing pages, collaborating with team members, conducting user and style research, and utilizing design tools like Figma and Canva to produce cohesive, visually stunning, and highly intuitive layouts.`,
        qualifications: [
          "Proficiency in Graphic Design, user interface styling, and user experience principles.",
          "Solid experience with design tools, specifically Figma and Canva.",
          "Ability to conduct user research, brand audits, and wireframing.",
          "Strong understanding of responsive layouts, typography, and web architectural grids.",
          "Eye for consistent typography, modern clean colors, and micro-interactions.",
          "Excellent collaboration and written communication skills.",
          "Disciplined and organized when executing tasks in a remote-first setup.",
          "Currently pursuing or recently completed a degree in Graphic Design, UI/UX Design, Human-Computer Interaction, or a relevant visual field."
        ]
      };
    }
  };

  const roleDetails = getRoleDetails();

  return (
    <PageTransition>
      <div className="min-h-screen pt-8 sm:pt-12 md:pt-16 pb-24 w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        
        {/* Navigation / Apple Progress Indicator */}
        <div className="mb-10 sm:mb-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {step > 1 && (
              <button 
                onClick={() => setStep((prev) => (prev - 1) as any)}
                className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center text-ink hover:bg-black/10 dark:hover:bg-white/15 transition-all cursor-pointer"
                title="Go Back"
              >
                <ArrowLeft size={16} />
              </button>
            )}
            <div>
              <span className="apple-badge mb-1">
                Editable Studio Careers
              </span>
              <p className="text-xs sm:text-sm text-muted mt-1">
                {step === 1 && "Step 1 of 3: Choose Your Specialization"}
                {step === 2 && "Step 2 of 3: Choose Commitment Level"}
                {step === 3 && `Step 3 of 3: Direct Application for ${selectedRole}`}
              </p>
            </div>
          </div>

          {/* Stepper pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-black/5 dark:bg-white/10 border border-black/[0.04] dark:border-white/[0.06]">
            {[1, 2, 3].map((num) => (
              <button 
                key={num}
                onClick={() => {
                  if (num === 1) {
                    setStep(1);
                  } else if (num === 2 && selectedRole) {
                    setStep(2);
                  } else if (num === 3 && selectedRole && selectedType) {
                    setStep(3);
                  }
                }}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium cursor-pointer transition-all ${
                  step === num 
                    ? "bg-[#ff5500] text-white shadow-sm" 
                    : (num === 1 || (num === 2 && selectedRole) || (num === 3 && selectedRole && selectedType))
                      ? "text-ink hover:bg-black/5 dark:hover:bg-white/10"
                      : "opacity-40 cursor-not-allowed text-muted"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* STEP 1: SELECT ROLE */}
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8 sm:space-y-12"
            >
              <div className="max-w-2xl">
                <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ink leading-tight">
                  Choose your role.
                </h1>
                <p className="mt-3 text-base sm:text-lg text-muted leading-relaxed font-normal">
                  Select the discipline that matches your creative craft. We are looking for ambitious design talent to work on high-tempo client systems and brand projects.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Option A: Graphic/UI UX Designer */}
                <motion.div 
                  whileHover={{ y: -4 }}
                  onClick={() => {
                    setSelectedRole("Graphic/UI UX Designer");
                    setStep(2);
                  }}
                  className={`p-8 sm:p-10 rounded-[28px] cursor-pointer transition-all flex flex-col justify-between group min-h-[320px] border ${
                    selectedRole === "Graphic/UI UX Designer" 
                      ? "border-[#ff5500] ring-2 ring-[#ff5500]/20 bg-white dark:bg-[#1f1f21]" 
                      : "border-black/[0.06] dark:border-white/[0.08] bg-[#f5f5f7] dark:bg-[#161617] hover:border-black/20 dark:hover:border-white/20"
                  }`}
                >
                  <div className="space-y-5">
                    <div className="w-12 h-12 rounded-full bg-[#ff5500]/10 flex items-center justify-center text-[#ff5500]">
                      <Monitor size={22} />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#ff5500] uppercase tracking-wider block">
                        Design &amp; Systems
                      </span>
                      <h3 className="text-2xl font-semibold text-ink mt-1">
                        Graphic / UI UX Design
                      </h3>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      Assist in drafting customizable social layouts and brand campaigns, sculpting premium digital interfaces (UI/UX) for websites, launching scalable Canva/Figma templates, and crafting beautifully cohesive user-centric assets.
                    </p>
                  </div>

                  <div className="pt-6 flex items-center gap-2 text-xs font-semibold text-[#ff5500] group-hover:underline">
                    <span>Select this position</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>

                {/* Option B: Social Media Manager */}
                <motion.div 
                  whileHover={{ y: -4 }}
                  onClick={() => {
                    setSelectedRole("Social Media Manager");
                    setStep(2);
                  }}
                  className={`p-8 sm:p-10 rounded-[28px] cursor-pointer transition-all flex flex-col justify-between group min-h-[320px] border ${
                    selectedRole === "Social Media Manager" 
                      ? "border-[#ff5500] ring-2 ring-[#ff5500]/20 bg-white dark:bg-[#1f1f21]" 
                      : "border-black/[0.06] dark:border-white/[0.08] bg-[#f5f5f7] dark:bg-[#161617] hover:border-black/20 dark:hover:border-white/20"
                  }`}
                >
                  <div className="space-y-5">
                    <div className="w-12 h-12 rounded-full bg-[#ff5500]/10 flex items-center justify-center text-[#ff5500]">
                      <Instagram size={22} />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#ff5500] uppercase tracking-wider block">
                        Audience &amp; Growth
                      </span>
                      <h3 className="text-2xl font-semibold text-ink mt-1">
                        Social Media Manager
                      </h3>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      Lead content calendars, design custom social dissemination media kits, execute digital campaigns, draft trend audits, and optimize brand consistency across feed layouts.
                    </p>
                  </div>

                  <div className="pt-6 flex items-center gap-2 text-xs font-semibold text-[#ff5500] group-hover:underline">
                    <span>Select this position</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: SELECT COMMITMENT */}
          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-8 sm:space-y-12"
            >
              <div className="max-w-2xl">
                <span className="apple-badge mb-2">Role: {selectedRole}</span>
                <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ink leading-tight mt-2">
                  Dedication level.
                </h1>
                <p className="mt-3 text-base sm:text-lg text-muted leading-relaxed font-normal">
                  Select your available weekly hours. Both pathways offer verified completion certificates and direct mentorship from our leadership.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Part-Time choice */}
                <motion.div 
                  whileHover={{ y: -4 }}
                  onClick={() => {
                    setSelectedType("Part-time");
                    setStep(3);
                  }}
                  className={`p-8 sm:p-10 rounded-[28px] cursor-pointer transition-all flex flex-col justify-between group min-h-[260px] border ${
                    selectedType === "Part-time" 
                      ? "border-[#ff5500] ring-2 ring-[#ff5500]/20 bg-white dark:bg-[#1f1f21]" 
                      : "border-black/[0.06] dark:border-white/[0.08] bg-[#f5f5f7] dark:bg-[#161617] hover:border-black/20 dark:hover:border-white/20"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#ff5500]/10 flex items-center justify-center text-[#ff5500]">
                      <Clock size={22} />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#ff5500] uppercase tracking-wider block">
                        15 – 20 hours / week
                      </span>
                      <h4 className="text-2xl font-semibold text-ink mt-1">Part-Time Internship</h4>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      Ideal for contemporary students working around semester classes, or designers pursuing external certifications simultaneously. Fully remote.
                    </p>
                  </div>
                  
                  <div className="pt-6 flex items-center gap-2 text-xs font-semibold text-[#ff5500] group-hover:underline">
                    <span>Choose Part-Time</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>

                {/* Full-Time choice */}
                <motion.div 
                  whileHover={{ y: -4 }}
                  onClick={() => {
                    setSelectedType("Full-time");
                    setStep(3);
                  }}
                  className={`p-8 sm:p-10 rounded-[28px] cursor-pointer transition-all flex flex-col justify-between group min-h-[260px] border ${
                    selectedType === "Full-time" 
                      ? "border-[#ff5500] ring-2 ring-[#ff5500]/20 bg-white dark:bg-[#1f1f21]" 
                      : "border-black/[0.06] dark:border-white/[0.08] bg-[#f5f5f7] dark:bg-[#161617] hover:border-black/20 dark:hover:border-white/20"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#ff5500]/10 flex items-center justify-center text-[#ff5500]">
                      <Globe size={22} />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#ff5500] uppercase tracking-wider block">
                        35 – 40 hours / week
                      </span>
                      <h4 className="text-2xl font-semibold text-ink mt-1">Full-Time Internship</h4>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      Immersive daily environment. Directly integrated with leadership, taking charge of robust key accounts. Outstanding acceleration path.
                    </p>
                  </div>

                  <div className="pt-6 flex items-center gap-2 text-xs font-semibold text-[#ff5500] group-hover:underline">
                    <span>Choose Full-Time</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: DETAILS & APPLICATION FORM */}
          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-10 sm:space-y-14"
            >
              {/* Header */}
              <header className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#ff5500] mb-3">
                  <span>Careers</span>
                  <span>•</span>
                  <span>{selectedRole}</span>
                  <span>•</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ff5500]/10 text-[#ff5500]">{selectedType}</span>
                </div>
                <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ink leading-tight">
                  {roleDetails.title}.
                </h1>
                <p className="mt-3 text-base sm:text-lg text-muted max-w-2xl leading-relaxed font-normal">
                  Join Editable Creative Studio as a remote <strong className="font-semibold text-ink">{selectedType}</strong> collaborator. Check out our scope, prerequisites, and submit your portfolio below.
                </p>
              </header>

              {/* Content split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                
                {/* Details Column */}
                <div className="lg:col-span-7 space-y-10">
                  
                  {/* The Studio */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#ff5500]/10 flex items-center justify-center text-[#ff5500]">
                        <Sparkles size={16} />
                      </div>
                      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Company Description</h2>
                    </div>
                    <p className="text-sm sm:text-base text-muted leading-relaxed">
                      {companyDescription}
                    </p>
                  </section>

                  {/* The Role */}
                  <section className="space-y-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#ff5500]/10 flex items-center justify-center text-[#ff5500]">
                        <Briefcase size={16} />
                      </div>
                      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Role Description</h2>
                    </div>
                    <p className="text-sm sm:text-base text-muted leading-relaxed">
                      {roleDetails.desc}
                    </p>
                  </section>

                  {/* Qualifications */}
                  <section className="space-y-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#ff5500]/10 flex items-center justify-center text-[#ff5500]">
                        <GraduationCap size={16} />
                      </div>
                      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Qualifications</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {roleDetails.qualifications.map((qual, index) => (
                        <div 
                           key={index}
                          className="flex gap-3 items-start p-4 rounded-[18px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.04] dark:border-white/[0.06]"
                        >
                          <CheckCircle2 size={16} className="text-[#ff5500] shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-muted leading-relaxed">{qual}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Benefits */}
                  <section className="space-y-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#ff5500]/10 flex items-center justify-center text-[#ff5500]">
                        <Award size={16} />
                      </div>
                      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Program Perks</h2>
                    </div>
                    <div className="p-6 rounded-[24px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] flex items-center gap-5">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-2xl shrink-0">
                        🎓
                      </div>
                      <div>
                        <h4 className="font-semibold text-base text-ink">Certificate of Completion</h4>
                        <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">
                          A certified internship certificate is awarded to validate your contributions and project deliveries upon successful completion of the period.
                        </p>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Form Column */}
                <div className="lg:col-span-5">
                  <div className="sticky top-24">
                    <div className="p-8 sm:p-10 rounded-[28px] border border-black/[0.06] dark:border-white/[0.08] bg-[#f5f5f7] dark:bg-[#161617]">
                      
                      <AnimatePresence mode="wait">
                        {!isSubmitted ? (
                          <motion.form 
                            key="intern-form-main"
                            onSubmit={handleSubmit}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-5"
                          >
                            <div>
                              <h3 className="text-xl font-semibold text-ink">Apply Online</h3>
                              <p className="text-xs text-muted mt-0.5">Submit your coordinates &amp; portfolio link.</p>
                            </div>

                            {errorMsg && (
                              <div className="p-3 bg-rose-500/10 text-rose-500 rounded-[12px] text-xs font-medium border border-rose-500/20">
                                {errorMsg}
                              </div>
                            )}

                            <div className="space-y-4">
                              {/* Name */}
                              <div>
                                <label className="text-xs font-medium text-ink block mb-1.5">Full Name *</label>
                                <input 
                                  required
                                  type="text" 
                                  placeholder="Robin Sen"
                                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                                  value={form.fullName}
                                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                                />
                              </div>

                              {/* Email */}
                              <div>
                                <label className="text-xs font-medium text-ink block mb-1.5">Email Address *</label>
                                <input 
                                  required
                                  type="email" 
                                  placeholder="name@example.com"
                                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                                  value={form.email}
                                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                                />
                              </div>

                              {/* Education */}
                              <div>
                                <label className="text-xs font-medium text-ink block mb-1.5">Education / Degree *</label>
                                <input 
                                  required
                                  type="text" 
                                  placeholder="e.g. BFA in Graphic Design / Self-taught"
                                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                                  value={form.degree}
                                  onChange={(e) => setForm({ ...form, degree: e.target.value })}
                                />
                              </div>

                              {/* Portfolio */}
                              <div>
                                <label className="text-xs font-medium text-ink block mb-1.5">Portfolio / Drive / Behance Link *</label>
                                <input 
                                  required
                                  type="url" 
                                  placeholder="https://behance.net/work"
                                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#ff5500] transition-colors"
                                  value={form.portfolioUrl}
                                  onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                                />
                              </div>

                              {/* Canva Proficiency */}
                              <div>
                                <label className="text-xs font-medium text-ink block mb-1.5">Canva Experience Level *</label>
                                <select 
                                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#ff5500] transition-colors cursor-pointer"
                                  value={form.canvaExperience}
                                  onChange={(e) => setForm({ ...form, canvaExperience: e.target.value })}
                                >
                                  <option value="Beginner">Beginner (Basic usage)</option>
                                  <option value="Intermediate">Intermediate (Design custom templates)</option>
                                  <option value="Advanced">Advanced (Expert Canva layout &amp; features)</option>
                                  <option value="None">None / Use other tools (e.g. Figma, Photoshop)</option>
                                </select>
                              </div>

                              {/* Cover Letter / Interest */}
                              <div>
                                <label className="text-xs font-medium text-ink block mb-1.5">Why do you want to join? *</label>
                                <textarea 
                                  required
                                  rows={4}
                                  placeholder="Share your experience and motivation to work with us..."
                                  className="w-full px-4 py-3 text-xs sm:text-sm rounded-[12px] border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1f1f21] text-ink focus:outline-none focus:border-[#ff5500] resize-none transition-colors"
                                  value={form.interest}
                                  onChange={(e) => setForm({ ...form, interest: e.target.value })}
                                />
                              </div>
                            </div>

                            <button
                              type="submit"
                              disabled={isSubmitting}
                              className="apple-pill-btn w-full py-3 text-sm font-medium flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                            >
                              {isSubmitting ? (
                                "Sending application..."
                              ) : (
                                <>
                                  <span>Submit Application</span>
                                  <Send size={15} />
                                </>
                              )}
                            </button>
                          </motion.form>
                        ) : (
                          <motion.div 
                            key="success-card-main"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className="text-center py-8 space-y-5"
                          >
                            <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                              <CheckCircle2 size={32} />
                            </div>
                            
                            <div className="space-y-2">
                              <h3 className="text-2xl font-semibold text-ink">Application Sent</h3>
                              <p className="text-sm text-muted leading-relaxed">
                                Thank you for applying, <span className="font-semibold text-ink">{form.fullName}</span>! We have successfully registered your candidacy.
                              </p>
                              <p className="text-xs text-muted mt-2">
                                Our directors will review your graphic portfolio and background details. We'll be in touch via <span className="text-ink font-semibold">{form.email}</span> within 3-5 business days.
                              </p>
                            </div>

                            <div className="pt-4">
                              <button 
                                onClick={() => {
                                  _resetForm();
                                }}
                                className="px-6 py-2.5 rounded-full border border-black/[0.1] dark:border-white/[0.15] text-ink text-xs font-medium hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                              >
                                Back to selection
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </PageTransition>
  );

  function _resetForm() {
    setForm({
      fullName: "",
      email: "",
      portfolioUrl: "",
      degree: "",
      interest: "",
      canvaExperience: "Beginner"
    });
    setStep(1);
    setSelectedRole(null);
    setSelectedType(null);
    setIsSubmitted(false);
  }
}
