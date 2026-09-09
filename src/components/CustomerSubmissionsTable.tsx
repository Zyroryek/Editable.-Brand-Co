import React, { useState, useMemo } from "react";
import { 
  Search, 
  Filter, 
  Calendar, 
  Mail, 
  Phone, 
  MessageSquare, 
  ChevronRight, 
  Trash2, 
  Download, 
  ArrowUpDown, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Layers, 
  Eye, 
  X,
  Sparkles,
  ExternalLink
} from "lucide-react";

export interface SubmissionRecord {
  id: string;
  name?: string;
  fullName?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  package?: string;
  projectType?: string;
  details?: string;
  status?: string;
  budget?: string;
  timeline?: string;
  goals?: string[];
  createdAt?: { seconds: number } | any;
  [key: string]: any;
}

interface CustomerSubmissionsTableProps {
  bookings: SubmissionRecord[];
  onSelectSubmission: (submission: SubmissionRecord) => void;
  onUpdateStatus: (id: string, newStatus: string) => void;
  onDeleteSubmission: (id: string) => void;
  selectedSubmissionId?: string | null;
}

const PACKAGE_VALUES: Record<string, number> = {
  "Brand Foundation": 25000,
  "UI/UX & Website": 45000,
  "Content & Video": 35000,
  "Growth Combo": 95000,
};

const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string; border: string }> = {
  pending: {
    label: "Pending",
    bg: "bg-amber-500/10",
    text: "text-amber-600 dark:text-amber-400",
    border: "border-amber-500/20"
  },
  contacted: {
    label: "Contacted",
    bg: "bg-blue-500/10",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-500/20"
  },
  project_started: {
    label: "In Progress",
    bg: "bg-emerald-500/10",
    text: "text-emerald-600 dark:text-emerald-400",
    border: "border-emerald-500/20"
  },
  closed: {
    label: "Closed / Done",
    bg: "bg-purple-500/10",
    text: "text-purple-600 dark:text-purple-400",
    border: "border-purple-500/20"
  }
};

export default function CustomerSubmissionsTable({
  bookings,
  onSelectSubmission,
  onUpdateStatus,
  onDeleteSubmission,
  selectedSubmissionId,
}: CustomerSubmissionsTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "packages" | "inquiries">("all");
  const [packageFilter, setPackageFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "name" | "value">("newest");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Available unique packages
  const uniquePackages = useMemo(() => {
    const pkgs = new Set<string>();
    bookings.forEach((b) => {
      if (b.package) pkgs.add(b.package);
    });
    return Array.from(pkgs);
  }, [bookings]);

  // Filter and Sort Submissions
  const filteredSubmissions = useMemo(() => {
    return bookings.filter((sub) => {
      const name = (sub.name || sub.fullName || "").toLowerCase();
      const email = (sub.email || "").toLowerCase();
      const phone = (sub.phone || "").toLowerCase();
      const businessName = (sub.businessName || "").toLowerCase();
      const pkg = (sub.package || sub.projectType || "").toLowerCase();
      const details = (sub.details || "").toLowerCase();
      const q = searchTerm.toLowerCase().trim();

      // Search match
      const matchesSearch = !q || 
        name.includes(q) || 
        email.includes(q) || 
        phone.includes(q) || 
        businessName.includes(q) || 
        pkg.includes(q) || 
        details.includes(q);

      if (!matchesSearch) return false;

      // Type filter
      if (typeFilter === "packages" && !sub.package) return false;
      if (typeFilter === "inquiries" && sub.package) return false;

      // Package filter
      if (packageFilter !== "all" && sub.package !== packageFilter) return false;

      // Status filter
      if (statusFilter !== "all") {
        const itemStatus = sub.status || "pending";
        if (itemStatus !== statusFilter) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "newest") {
        const timeA = a.createdAt?.seconds ? a.createdAt.seconds * 1000 : 0;
        const timeB = b.createdAt?.seconds ? b.createdAt.seconds * 1000 : 0;
        return timeB - timeA;
      }
      if (sortBy === "oldest") {
        const timeA = a.createdAt?.seconds ? a.createdAt.seconds * 1000 : 0;
        const timeB = b.createdAt?.seconds ? b.createdAt.seconds * 1000 : 0;
        return timeA - timeB;
      }
      if (sortBy === "name") {
        const nameA = (a.name || a.fullName || "").toLowerCase();
        const nameB = (b.name || b.fullName || "").toLowerCase();
        return nameA.localeCompare(nameB);
      }
      if (sortBy === "value") {
        const valA = a.package ? (PACKAGE_VALUES[a.package] || 25000) : 10000;
        const valB = b.package ? (PACKAGE_VALUES[b.package] || 25000) : 10000;
        return valB - valA;
      }
      return 0;
    });
  }, [bookings, searchTerm, typeFilter, packageFilter, statusFilter, sortBy]);

  // Aggregate Metrics for current filtered view
  const totalValueInView = useMemo(() => {
    return filteredSubmissions.reduce((sum, item) => {
      return sum + (item.package ? (PACKAGE_VALUES[item.package] || 25000) : 10000);
    }, 0);
  }, [filteredSubmissions]);

  // Export to CSV
  const exportToCSV = () => {
    if (filteredSubmissions.length === 0) return;

    const headers = ["Index", "Customer Name", "Business Name", "Email", "Phone", "Type", "Package", "Status", "Estimated Value (INR)", "Date", "Details"];
    const rows = filteredSubmissions.map((s, idx) => {
      const dateStr = s.createdAt?.seconds 
        ? new Date(s.createdAt.seconds * 1000).toLocaleString() 
        : "N/A";
      const val = s.package ? (PACKAGE_VALUES[s.package] || 25000) : 10000;
      return [
        idx + 1,
        `"${(s.name || s.fullName || "").replace(/"/g, '""')}"`,
        `"${(s.businessName || "").replace(/"/g, '""')}"`,
        `"${(s.email || "").replace(/"/g, '""')}"`,
        `"${(s.phone || "").replace(/"/g, '""')}"`,
        s.package ? "Package Booking" : "General Inquiry",
        `"${(s.package || s.projectType || "General Inquiry").replace(/"/g, '""')}"`,
        s.status || "pending",
        val,
        `"${dateStr}"`,
        `"${(s.details || "").replace(/"/g, '""').replace(/\n/g, ' ')}"`
      ].join(",");
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Editable_Studio_Customer_Submissions_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatINR = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="space-y-6">
      {/* Search, Filter & Quick Export Toolbar */}
      <div className="p-4 sm:p-5 rounded-[20px] border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#161617] space-y-3.5 shadow-xs">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500" />
            <input
              type="text"
              placeholder="Search customer name, email, phone, business, package..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/[0.06] dark:border-white/[0.08] rounded-full pl-10 pr-9 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#0071e3]/30 focus:border-[#0071e3] transition-colors text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-pointer"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 self-end lg:self-auto">
            <button
              onClick={exportToCSV}
              className="px-4 py-2 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-[#f5f5f7] dark:bg-[#1d1d1f] hover:bg-black/5 dark:hover:bg-white/10 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap text-neutral-800 dark:text-neutral-200 shadow-2xs"
            >
              <Download size={13} />
              <span>Export CSV ({filteredSubmissions.length})</span>
            </button>
          </div>
        </div>

        {/* Filter Chips & Selectors */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-black/[0.04] dark:border-white/[0.06] text-xs">
          <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 flex items-center gap-1 mr-1">
            <Filter size={11} /> Filters:
          </span>

          {/* Category Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as any)}
            className="bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/[0.06] dark:border-white/[0.08] rounded-full px-3 py-1.5 text-xs font-normal focus:outline-none focus:ring-2 focus:ring-[#0071e3]/30 text-neutral-800 dark:text-neutral-200 cursor-pointer"
          >
            <option value="all">All Submissions ({bookings.length})</option>
            <option value="packages">Package Bookings ({bookings.filter(b => b.package).length})</option>
            <option value="inquiries">General Inquiries ({bookings.filter(b => !b.package).length})</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/[0.06] dark:border-white/[0.08] rounded-full px-3 py-1.5 text-xs font-normal focus:outline-none focus:ring-2 focus:ring-[#0071e3]/30 text-neutral-800 dark:text-neutral-200 cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="contacted">Contacted</option>
            <option value="project_started">In Progress</option>
            <option value="closed">Closed / Done</option>
          </select>

          {/* Package filter if applicable */}
          {uniquePackages.length > 0 && (
            <select
              value={packageFilter}
              onChange={(e) => setPackageFilter(e.target.value)}
              className="bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/[0.06] dark:border-white/[0.08] rounded-full px-3 py-1.5 text-xs font-normal focus:outline-none focus:ring-2 focus:ring-[#0071e3]/30 text-neutral-800 dark:text-neutral-200 cursor-pointer"
            >
              <option value="all">All Package Types</option>
              {uniquePackages.map((pkg) => (
                <option key={pkg} value={pkg}>{pkg}</option>
              ))}
            </select>
          )}

          {/* Sort By selector */}
          <div className="ml-auto flex items-center gap-1.5">
            <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
              <ArrowUpDown size={11} /> Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/[0.06] dark:border-white/[0.08] rounded-full px-3 py-1.5 text-xs font-normal focus:outline-none focus:ring-2 focus:ring-[#0071e3]/30 text-neutral-800 dark:text-neutral-200 cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name">Customer Name</option>
              <option value="value">Highest Value</option>
            </select>
          </div>
        </div>
      </div>

      {/* Clear Tabular List Container */}
      <div className="rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#161617] overflow-hidden shadow-xs">
        {filteredSubmissions.length === 0 ? (
          <div className="py-20 text-center space-y-3">
            <div className="w-12 h-12 rounded-full border border-dashed border-black/15 dark:border-white/15 mx-auto flex items-center justify-center text-neutral-400 dark:text-neutral-500">
              <Search size={18} />
            </div>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              No matching customer submissions found
            </p>
            <button
              onClick={() => { setSearchTerm(""); setTypeFilter("all"); setPackageFilter("all"); setStatusFilter("all"); }}
              className="text-xs text-[#0071e3] hover:underline font-medium"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-black/[0.06] dark:border-white/[0.08] bg-[#f5f5f7]/80 dark:bg-[#1d1d1f]/80 text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-medium">
                  <th className="py-3 px-4 w-12 text-center">#</th>
                  <th className="py-3 px-4 font-medium">Date / Time</th>
                  <th className="py-3 px-4 font-medium">Customer & Organization</th>
                  <th className="py-3 px-4 font-medium">Contact Info</th>
                  <th className="py-3 px-4 font-medium">Package / Classification</th>
                  <th className="py-3 px-4 font-medium">Est. Pipeline</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04] dark:divide-white/[0.04]">
                {filteredSubmissions.map((sub, idx) => {
                  const isSelected = selectedSubmissionId === sub.id;
                  const statusKey = sub.status || "pending";
                  const statusInfo = STATUS_CONFIG[statusKey] || STATUS_CONFIG.pending;
                  const estimatedVal = sub.package ? (PACKAGE_VALUES[sub.package] || 25000) : 10000;
                  const isPackage = Boolean(sub.package);
                  
                  let dateFormatted = "Pending";
                  let timeFormatted = "";
                  if (sub.createdAt?.seconds) {
                    const dateObj = new Date(sub.createdAt.seconds * 1000);
                    dateFormatted = dateObj.toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" });
                    timeFormatted = dateObj.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
                  }

                  return (
                    <tr
                      key={sub.id}
                      onClick={() => onSelectSubmission(sub)}
                      className={`group transition-colors cursor-pointer ${
                        isSelected 
                          ? "bg-[#0071e3]/10 dark:bg-[#0071e3]/15" 
                          : "hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                      }`}
                    >
                      {/* Row Index */}
                      <td className="py-3.5 px-4 text-center text-neutral-400 dark:text-neutral-500 font-mono text-[11px]">
                        {String(idx + 1).padStart(2, "0")}
                      </td>

                      {/* Date & Time */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="font-medium text-neutral-900 dark:text-white flex items-center gap-1.5">
                          <Calendar size={12} className="text-neutral-400 dark:text-neutral-500" />
                          <span>{dateFormatted}</span>
                        </div>
                        {timeFormatted && (
                          <span className="text-[10px] text-neutral-400 dark:text-neutral-500 block mt-0.5 ml-4">
                            {timeFormatted}
                          </span>
                        )}
                      </td>

                      {/* Customer & Business */}
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-xs text-neutral-900 dark:text-white group-hover:text-accent transition-colors">
                          {sub.name || sub.fullName || "Unnamed Client"}
                        </div>
                        {sub.businessName && (
                          <div className="text-[11px] text-neutral-500 dark:text-neutral-400 font-normal">
                            🏢 {sub.businessName}
                          </div>
                        )}
                      </td>

                      {/* Contact Info */}
                      <td className="py-3.5 px-4 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <div className="space-y-1">
                          {sub.email && (
                            <a
                              href={`mailto:${sub.email}`}
                              className="text-neutral-700 dark:text-neutral-300 hover:text-accent flex items-center gap-1.5 transition-colors text-[11px]"
                              title="Send Email"
                            >
                              <Mail size={12} className="text-neutral-400" />
                              <span className="underline decoration-neutral-300 hover:decoration-accent">{sub.email}</span>
                            </a>
                          )}
                          {sub.phone && (
                            <div className="flex items-center gap-2 text-[11px]">
                              <a
                                href={`tel:${sub.phone}`}
                                className="text-neutral-600 dark:text-neutral-400 hover:text-accent flex items-center gap-1.5 transition-colors font-mono"
                              >
                                <Phone size={12} className="text-neutral-400" />
                                <span>{sub.phone}</span>
                              </a>
                              <a
                                href={`https://wa.me/${sub.phone.replace(/[^0-9]/g, "")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-1 py-0.5 rounded-[2px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white transition-colors text-[10px] font-semibold"
                                title="Chat on WhatsApp"
                              >
                                WA
                              </a>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Package / Classification */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {isPackage ? (
                          <span className="px-2 py-0.5 rounded-[2px] text-[11px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 inline-flex items-center gap-1">
                            <Layers size={11} />
                            {sub.package}
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-[2px] text-[11px] font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 inline-block">
                            General Inquiry
                          </span>
                        )}
                      </td>

                      {/* Est. Pipeline Value */}
                      <td className="py-3.5 px-4 whitespace-nowrap font-semibold font-mono text-neutral-900 dark:text-white">
                        {formatINR(estimatedVal)}
                      </td>

                      {/* Status Dropdown */}
                      <td className="py-3.5 px-4 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={statusKey}
                          onChange={(e) => onUpdateStatus(sub.id, e.target.value)}
                          className={`px-2 py-0.5 rounded-[2px] text-[11px] font-semibold border focus:outline-none cursor-pointer ${statusInfo.bg} ${statusInfo.text} ${statusInfo.border}`}
                        >
                          <option value="pending" className="bg-white dark:bg-zinc-900 text-neutral-900 dark:text-white">Pending</option>
                          <option value="contacted" className="bg-white dark:bg-zinc-900 text-neutral-900 dark:text-white">Contacted</option>
                          <option value="project_started" className="bg-white dark:bg-zinc-900 text-neutral-900 dark:text-white">In Progress</option>
                          <option value="closed" className="bg-white dark:bg-zinc-900 text-neutral-900 dark:text-white">Closed</option>
                        </select>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 whitespace-nowrap text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onSelectSubmission(sub)}
                            className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
                            title="View Full Submission Details"
                          >
                            <Eye size={14} />
                          </button>

                          {deletingId === sub.id ? (
                            <div className="flex items-center gap-1 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/20">
                              <span className="text-[10px] font-medium text-red-500">Delete?</span>
                              <button
                                onClick={() => { onDeleteSubmission(sub.id); setDeletingId(null); }}
                                className="px-2 py-0.5 bg-red-500 hover:bg-red-600 text-white rounded-full text-[10px] font-medium"
                              >
                                Yes
                              </button>
                              <button
                                onClick={() => setDeletingId(null)}
                                className="px-2 py-0.5 bg-neutral-200 dark:bg-neutral-700 text-neutral-800 dark:text-neutral-200 rounded-full text-[10px] font-medium"
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeletingId(sub.id)}
                              className="p-1.5 rounded-full hover:bg-red-500/10 text-neutral-400 hover:text-red-500 transition-colors cursor-pointer"
                              title="Delete Submission"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}

                          <ChevronRight size={14} className="opacity-30 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-neutral-400" />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Tabular List Summary Footer */}
        <div className="p-3.5 border-t border-black/[0.06] dark:border-white/[0.08] bg-[#f5f5f7]/60 dark:bg-[#1d1d1f]/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500 dark:text-neutral-400">
          <div>
            Showing <span className="font-semibold text-neutral-900 dark:text-white">{filteredSubmissions.length}</span> of <span className="font-semibold text-neutral-900 dark:text-white">{bookings.length}</span> Total Customer Records
          </div>
          <div className="flex items-center gap-4">
            <div>
              Active View Valuation: <span className="font-semibold text-[#0071e3] font-mono">{formatINR(totalValueInView)}</span>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500" title="Live Synced" />
          </div>
        </div>
      </div>
    </div>
  );
}
