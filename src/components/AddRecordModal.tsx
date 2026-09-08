import React, { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { db, handleFirestoreError, OperationType } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { 
  X, 
  Sparkles, 
  User, 
  Briefcase, 
  Mail, 
  Phone, 
  Building, 
  FileText, 
  CheckCircle, 
  ShieldAlert, 
  Layers,
  Award
} from "lucide-react";

interface AddRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRecordAdded: (collectionName: "inquiries" | "internship_applications" | "employees", newRecord: any) => void;
}

export default function AddRecordModal({
  isOpen,
  onClose,
  onRecordAdded
}: AddRecordModalProps) {
  const [recordCategory, setRecordCategory] = useState<"booking" | "inquiry" | "internship" | "employee">("booking");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form Fields State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [packageName, setPackageName] = useState("Brand Foundation");
  const [projectType, setProjectType] = useState("New Business / Startup Website");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState("pending");

  // Internship specific fields
  const [role, setRole] = useState("Graphic/UI UX Designer");
  const [commitmentType, setCommitmentType] = useState("remote");
  const [degree, setDegree] = useState("Bachelor of Design / Engineering");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [canvaExperience, setCanvaExperience] = useState("Intermediate");
  const [interest, setInterest] = useState("");

  // Employee specific fields
  const [department, setDepartment] = useState("Design & Creative Direction");

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setBusinessName("");
    setPackageName("Brand Foundation");
    setProjectType("New Business / Startup Website");
    setDetails("");
    setStatus("pending");
    setRole("Graphic/UI UX Designer");
    setCommitmentType("remote");
    setDegree("Bachelor of Design / Engineering");
    setPortfolioUrl("");
    setCanvaExperience("Intermediate");
    setInterest("");
    setDepartment("Design & Creative Direction");
    setErrorMsg("");
    setSuccessMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!name.trim() || !email.trim()) {
      setErrorMsg("Please provide at least a name and valid email address.");
      return;
    }

    setIsLoading(true);

    try {
      if (recordCategory === "booking") {
        const payload: any = {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          businessName: businessName.trim(),
          package: packageName,
          details: details.trim() || `[Package Booking] Recorded manually via Admin Cabinet.`,
          status: status || "pending",
          projectType: packageName,
          createdAt: serverTimestamp()
        };

        const docRef = await addDoc(collection(db, "inquiries"), payload);
        const newDoc = {
          id: docRef.id,
          ...payload,
          createdAt: { seconds: Math.floor(Date.now() / 1000) }
        };

        onRecordAdded("inquiries", newDoc);
        setSuccessMsg(`Package booking for ${packageName} added successfully!`);

      } else if (recordCategory === "inquiry") {
        const payload: any = {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          details: details.trim() || "General inbound business inquiry.",
          status: status || "pending",
          createdAt: serverTimestamp()
        };

        const docRef = await addDoc(collection(db, "inquiries"), payload);
        const newDoc = {
          id: docRef.id,
          ...payload,
          createdAt: { seconds: Math.floor(Date.now() / 1000) }
        };

        onRecordAdded("inquiries", newDoc);
        setSuccessMsg(`Inquiry from ${name} recorded successfully!`);

      } else if (recordCategory === "internship") {
        const payload: any = {
          fullName: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          role: role,
          type: commitmentType,
          degree: degree,
          portfolioUrl: portfolioUrl.trim(),
          canvaExperience: canvaExperience,
          interest: interest.trim() || details.trim() || "Applicant record created via Admin Cabinet.",
          status: status || "pending",
          createdAt: serverTimestamp()
        };

        const docRef = await addDoc(collection(db, "internship_applications"), payload);
        const newDoc = {
          id: docRef.id,
          ...payload,
          createdAt: { seconds: Math.floor(Date.now() / 1000) }
        };

        onRecordAdded("internship_applications", newDoc);
        setSuccessMsg(`Internship application for ${name} added successfully!`);

      } else if (recordCategory === "employee") {
        const newEmp = {
          name: name.trim(),
          role: role || "Creative Specialist",
          department: department,
          status: "Active",
          email: email.trim().toLowerCase(),
          since: new Date().getFullYear().toString()
        };

        onRecordAdded("employees", newEmp);
        setSuccessMsg(`Team Officer ${name} added to Studio Directory!`);
      }

      setTimeout(() => {
        resetForm();
        onClose();
      }, 1200);

    } catch (err: any) {
      console.error("Failed to add record:", err);
      setErrorMsg(`Failed to save record: ${err.message || String(err)}`);
      handleFirestoreError(err, OperationType.CREATE, "admin_manual_record");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-ink/60 dark:bg-black/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className="w-full max-w-xl bg-bg dark:bg-zinc-900 border border-ink/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10 max-h-[90vh] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-ink/10 dark:border-white/10 mb-5 relative z-10 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <Sparkles size={16} />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-ink dark:text-white uppercase tracking-tight">
                Add New Company Record
              </h3>
            </div>
            <button
              onClick={onClose}
              disabled={isLoading}
              className="w-8 h-8 rounded-full border border-ink/10 dark:border-white/10 hover:bg-ink hover:text-bg dark:hover:bg-white dark:hover:text-ink flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>

          {/* Category Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-ink/5 dark:bg-white/5 rounded-2xl mb-5 text-[10px] font-mono font-bold uppercase tracking-wider relative z-10 shrink-0">
            <button
              type="button"
              onClick={() => { setRecordCategory("booking"); setErrorMsg(""); setSuccessMsg(""); }}
              className={`py-2 px-1 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 ${
                recordCategory === "booking" 
                  ? "bg-accent text-white shadow-sm" 
                  : "text-ink/60 dark:text-white/60 hover:text-ink dark:hover:text-white"
              }`}
            >
              <Layers size={11} />
              <span>Package Deal</span>
            </button>
            <button
              type="button"
              onClick={() => { setRecordCategory("inquiry"); setErrorMsg(""); setSuccessMsg(""); }}
              className={`py-2 px-1 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 ${
                recordCategory === "inquiry" 
                  ? "bg-amber-500 text-white shadow-sm" 
                  : "text-ink/60 dark:text-white/60 hover:text-ink dark:hover:text-white"
              }`}
            >
              <Mail size={11} />
              <span>General Lead</span>
            </button>
            <button
              type="button"
              onClick={() => { setRecordCategory("internship"); setErrorMsg(""); setSuccessMsg(""); }}
              className={`py-2 px-1 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 ${
                recordCategory === "internship" 
                  ? "bg-emerald-500 text-white shadow-sm" 
                  : "text-ink/60 dark:text-white/60 hover:text-ink dark:hover:text-white"
              }`}
            >
              <Briefcase size={11} />
              <span>Applicant</span>
            </button>
            <button
              type="button"
              onClick={() => { setRecordCategory("employee"); setErrorMsg(""); setSuccessMsg(""); }}
              className={`py-2 px-1 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 ${
                recordCategory === "employee" 
                  ? "bg-cyan-500 text-white shadow-sm" 
                  : "text-ink/60 dark:text-white/60 hover:text-ink dark:hover:text-white"
              }`}
            >
              <User size={11} />
              <span>Team Officer</span>
            </button>
          </div>

          {/* Scrollable Form Body */}
          <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto pr-1 relative z-10 flex-grow">
            
            {/* Common Inputs: Name, Email, Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                  {recordCategory === "employee" ? "Officer Full Name *" : recordCategory === "internship" ? "Candidate Full Name *" : "Client / Contact Name *"}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="rahul@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="text"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                  Record Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono font-bold uppercase cursor-pointer"
                >
                  <option value="pending" className="dark:bg-zinc-900">Pending</option>
                  <option value="contacted" className="dark:bg-zinc-900">Contacted / Shortlisted</option>
                  <option value="project_started" className="dark:bg-zinc-900">Project Started</option>
                  <option value="closed" className="dark:bg-zinc-900">Closed / Completed</option>
                </select>
              </div>
            </div>

            {/* Category Specific Fields */}
            {recordCategory === "booking" && (
              <div className="space-y-4 pt-2 border-t border-ink/10 dark:border-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                      Brand / Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Zenith Fashion Ltd"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                      Selected Service Package Tier
                    </label>
                    <select
                      value={packageName}
                      onChange={(e) => setPackageName(e.target.value)}
                      className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono font-bold cursor-pointer"
                    >
                      <option value="Brand Foundation" className="dark:bg-zinc-900">Brand Foundation (₹2,000 – ₹15,000)</option>
                      <option value="UI/UX & Website" className="dark:bg-zinc-900">UI/UX & Website (₹5,000 – ₹20,000)</option>
                      <option value="Content & Video" className="dark:bg-zinc-900">Content & Video (₹3,000 – ₹12,000)</option>
                      <option value="Growth Combo" className="dark:bg-zinc-900">Growth Combo (₹5,000 – ₹25,000)</option>
                      <option value="Monthly Retainer" className="dark:bg-zinc-900">Monthly Retainer (Custom)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                    Project Brief & Contract Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Enter project deliverables, scope, timeline, or notes..."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono resize-none"
                  />
                </div>
              </div>
            )}

            {recordCategory === "inquiry" && (
              <div className="space-y-2 pt-2 border-t border-ink/10 dark:border-white/10">
                <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                  Inquiry Message / Request
                </label>
                <textarea
                  rows={3}
                  placeholder="Enter details of client lead or inquiry..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono resize-none"
                />
              </div>
            )}

            {recordCategory === "internship" && (
              <div className="space-y-4 pt-2 border-t border-ink/10 dark:border-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                      Target Role
                    </label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono cursor-pointer"
                    >
                      <option value="Graphic/UI UX Designer" className="dark:bg-zinc-900">Graphic/UI UX Designer</option>
                      <option value="Social Media Manager" className="dark:bg-zinc-900">Social Media Manager</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                      Commitment Mode
                    </label>
                    <select
                      value={commitmentType}
                      onChange={(e) => setCommitmentType(e.target.value)}
                      className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono cursor-pointer"
                    >
                      <option value="remote" className="dark:bg-zinc-900">Remote</option>
                      <option value="onsite" className="dark:bg-zinc-900">On-site (Chennai)</option>
                      <option value="hybrid" className="dark:bg-zinc-900">Hybrid</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                      Portfolio / Behance / Drive Link
                    </label>
                    <input
                      type="url"
                      placeholder="https://behance.net/candidate"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                      Canva Experience Level
                    </label>
                    <select
                      value={canvaExperience}
                      onChange={(e) => setCanvaExperience(e.target.value)}
                      className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono cursor-pointer"
                    >
                      <option value="Beginner" className="dark:bg-zinc-900">Beginner</option>
                      <option value="Intermediate" className="dark:bg-zinc-900">Intermediate</option>
                      <option value="Advanced" className="dark:bg-zinc-900">Advanced</option>
                      <option value="Expert" className="dark:bg-zinc-900">Expert</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                    Candidate Statement / Background
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Candidate motivation, skills, or experience..."
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono resize-none"
                  />
                </div>
              </div>
            )}

            {recordCategory === "employee" && (
              <div className="space-y-4 pt-2 border-t border-ink/10 dark:border-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                      Role / Designation
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Lead Brand Strategist"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono font-bold tracking-widest opacity-60 block">
                      Department
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Creative Direction"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors text-ink dark:text-white font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Error / Success Feedback Banners */}
            {errorMsg && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2 text-xs text-red-500 font-mono">
                <ShieldAlert size={14} className="shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-mono font-bold">
                <CheckCircle size={14} className="shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-ink/10 dark:border-white/10 shrink-0">
              <button
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className="px-4 py-2 rounded-full border border-ink/10 dark:border-white/10 hover:bg-ink/5 dark:hover:bg-white/5 text-xs uppercase font-mono font-bold transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-6 py-2 rounded-full bg-ink text-bg dark:bg-white dark:text-ink hover:bg-accent hover:text-white dark:hover:bg-accent dark:hover:text-white text-xs uppercase font-mono font-bold tracking-wider transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <div className="w-3.5 h-3.5 rounded-full border-t border-current border-2 animate-spin" />
                    <span>Writing Record...</span>
                  </>
                ) : (
                  <>
                    <span>Commit Record</span>
                    <CheckCircle size={14} />
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}
