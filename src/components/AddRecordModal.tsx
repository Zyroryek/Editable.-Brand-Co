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
  const [packageName, setPackageName] = useState("Website (Annual)");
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
    setPackageName("Website (Annual)");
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
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className="w-full max-w-xl bg-white dark:bg-[#1c1c1e] border border-black/[0.08] dark:border-white/[0.1] rounded-[28px] p-6 sm:p-7 shadow-2xl relative z-10 max-h-[90vh] flex flex-col overflow-hidden text-neutral-900 dark:text-white"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-black/[0.06] dark:border-white/[0.08] mb-4 relative z-10 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#ff5500]/10 border border-[#ff5500]/20 flex items-center justify-center text-[#ff5500]">
                <Sparkles size={15} />
              </div>
              <h3 className="font-semibold text-base text-neutral-900 dark:text-white">
                Add New Company Record
              </h3>
            </div>
            <button
              onClick={onClose}
              disabled={isLoading}
              className="w-8 h-8 rounded-full border border-black/[0.08] dark:border-white/[0.1] hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              <X size={14} />
            </button>
          </div>

          {/* Category Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 bg-black/[0.05] dark:bg-white/[0.08] rounded-full mb-4 text-xs font-normal relative z-10 shrink-0">
            <button
              type="button"
              onClick={() => { setRecordCategory("booking"); setErrorMsg(""); setSuccessMsg(""); }}
              className={`py-1.5 px-3 rounded-full transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                recordCategory === "booking" 
                  ? "bg-white dark:bg-[#2c2c2e] text-neutral-900 dark:text-white shadow-xs font-medium" 
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              }`}
            >
              <Layers size={13} />
              <span>Package Deal</span>
            </button>
            <button
              type="button"
              onClick={() => { setRecordCategory("inquiry"); setErrorMsg(""); setSuccessMsg(""); }}
              className={`py-1.5 px-3 rounded-full transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                recordCategory === "inquiry" 
                  ? "bg-white dark:bg-[#2c2c2e] text-neutral-900 dark:text-white shadow-xs font-medium" 
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              }`}
            >
              <Mail size={13} />
              <span>General Lead</span>
            </button>
            <button
              type="button"
              onClick={() => { setRecordCategory("internship"); setErrorMsg(""); setSuccessMsg(""); }}
              className={`py-1.5 px-3 rounded-full transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                recordCategory === "internship" 
                  ? "bg-white dark:bg-[#2c2c2e] text-neutral-900 dark:text-white shadow-xs font-medium" 
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              }`}
            >
              <Briefcase size={13} />
              <span>Applicant</span>
            </button>
            <button
              type="button"
              onClick={() => { setRecordCategory("employee"); setErrorMsg(""); setSuccessMsg(""); }}
              className={`py-1.5 px-3 rounded-full transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                recordCategory === "employee" 
                  ? "bg-white dark:bg-[#2c2c2e] text-neutral-900 dark:text-white shadow-xs font-medium" 
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              }`}
            >
              <User size={13} />
              <span>Team Officer</span>
            </button>
          </div>

          {/* Scrollable Form Body */}
          <form onSubmit={handleSubmit} className="space-y-3.5 overflow-y-auto pr-1 relative z-10 flex-grow">
            
            {/* Common Inputs: Name, Email, Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                  {recordCategory === "employee" ? "Officer Full Name *" : recordCategory === "internship" ? "Candidate Full Name *" : "Client / Contact Name *"}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="rahul@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="text"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                  Record Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white font-medium cursor-pointer"
                >
                  <option value="pending">Pending</option>
                  <option value="contacted">Contacted / Shortlisted</option>
                  <option value="project_started">Project Started</option>
                  <option value="closed">Closed / Completed</option>
                </select>
              </div>
            </div>

            {/* Category Specific Fields */}
            {recordCategory === "booking" && (
              <div className="space-y-3 pt-3 border-t border-black/[0.06] dark:border-white/[0.08]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                      Brand / Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Zenith Fashion Ltd"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                      Selected Service Package Tier
                    </label>
                    <select
                      value={packageName}
                      onChange={(e) => setPackageName(e.target.value)}
                      className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white font-medium cursor-pointer"
                    >
                      <option value="Social Media (Annual)">Social Media — Annual (₹9,999 / year)</option>
                      <option value="Social Media (Monthly)">Social Media — Monthly (₹1,999 / month)</option>
                      <option value="Software (Annual)">Software — Annual (₹12,999 / year)</option>
                      <option value="Software (Monthly)">Software — Monthly (₹3,999 / month)</option>
                      <option value="Website (Annual)">Website — Annual (₹13,999 / year · excl. domain)</option>
                      <option value="Website (Monthly)">Website — Monthly (₹2,999 / month · excl. domain)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                    Project Brief & Contract Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Enter project deliverables, scope, timeline, or notes..."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white resize-none"
                  />
                </div>
              </div>
            )}

            {recordCategory === "inquiry" && (
              <div className="space-y-2 pt-3 border-t border-black/[0.06] dark:border-white/[0.08]">
                <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                  Inquiry Message / Request
                </label>
                <textarea
                  rows={3}
                  placeholder="Enter details of client lead or inquiry..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white resize-none"
                />
              </div>
            )}

            {recordCategory === "internship" && (
              <div className="space-y-3 pt-3 border-t border-black/[0.06] dark:border-white/[0.08]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                      Target Role
                    </label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white cursor-pointer"
                    >
                      <option value="Graphic/UI UX Designer">Graphic/UI UX Designer</option>
                      <option value="Social Media Manager">Social Media Manager</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                      Commitment Mode
                    </label>
                    <select
                      value={commitmentType}
                      onChange={(e) => setCommitmentType(e.target.value)}
                      className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white cursor-pointer"
                    >
                      <option value="remote">Remote</option>
                      <option value="onsite">On-site (Chennai)</option>
                      <option value="hybrid">Hybrid</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                      Portfolio / Behance / Drive Link
                    </label>
                    <input
                      type="url"
                      placeholder="https://behance.net/candidate"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                      Canva Experience Level
                    </label>
                    <select
                      value={canvaExperience}
                      onChange={(e) => setCanvaExperience(e.target.value)}
                      className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white cursor-pointer"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="Expert">Expert</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                    Candidate Statement / Background
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Candidate motivation, skills, or experience..."
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white resize-none"
                  />
                </div>
              </div>
            )}

            {recordCategory === "employee" && (
              <div className="space-y-3 pt-3 border-t border-black/[0.06] dark:border-white/[0.08]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                      Role / Designation
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Lead Brand Strategist"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 block">
                      Department
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Creative Direction"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full bg-[#f5f5f7] dark:bg-[#2c2c2e] border border-black/[0.08] dark:border-white/[0.1] rounded-[14px] px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#ff5500]/30 focus:border-[#ff5500] transition-colors text-neutral-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Error / Success Feedback Banners */}
            {errorMsg && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-[16px] flex items-center gap-2 text-xs text-rose-600 dark:text-rose-400">
                <ShieldAlert size={14} className="shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-[16px] flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                <CheckCircle size={14} className="shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-black/[0.06] dark:border-white/[0.08] shrink-0">
              <button
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className="px-4 py-2 rounded-full border border-black/[0.08] dark:border-white/[0.1] hover:bg-black/5 dark:hover:bg-white/10 text-xs font-normal text-neutral-700 dark:text-neutral-300 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-5 py-2 rounded-full bg-[#ff5500] hover:bg-[#ff661a] text-white text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50 shadow-xs"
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
