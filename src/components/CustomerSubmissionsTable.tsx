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
      <div className="p-5 rounded-3xl border border-ink/10 dark:border-white/10 bg-surface/50 dark:bg-surface/20 space-y-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40 text-ink dark:text-white" />
            <input
              type="text"
              placeholder="Search customer name, email, phone, business, package..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent border border-ink/10 dark:border-white/10 rounded-full pl-10 pr-10 py-2.5 text-xs focus:outline-none focus:border-accent transition-colors font-mono text-ink dark:text-white placeholder:text-ink/40 dark:placeholder:text-white/40"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink dark:text-white/40 dark:hover:text-white"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 self-end lg:self-auto">
            <button
              onClick={exportToCSV}
              className="px-4 py-2.5 rounded-full border border-ink/15 dark:border-white/15 hover:bg-ink hover:text-bg dark:hover:bg-white dark:hover:text-ink text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Download size={13} />
              <span>Export CSV ({filteredSubmissions.length})</span>
            </button>
          </div>
        </div>

        {/* Filter Chips & Selectors */}
        <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-ink/10 dark:border-white/10 text-xs font-mono">
          <span className="text-[10px] uppercase font-bold text-ink/40 dark:text-white/40 flex items-center gap-1 mr-1">
            <Filter size={11} /> Filters:
          </span>

          {/* Category Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as any)}
            className="bg-transparent border border-ink/10 dark:border-white/10 rounded-full px-3 py-1.5 text-[11px] font-mono font-semibold focus:outline-none text-ink dark:text-white cursor-pointer"
          >
            <option value="all" className="bg-bg dark:bg-zinc-900">All Submissions ({bookings.length})</option>
            <option value="packages" className="bg-bg dark:bg-zinc-900">Package Bookings ({bookings.filter(b => b.package).length})</option>
            <option value="inquiries" className="bg-bg dark:bg-zinc-900">General Inquiries ({bookings.filter(b => !b.package).length})</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-transparent border border-ink/10 dark:border-white/10 rounded-full px-3 py-1.5 text-[11px] font-mono font-semibold focus:outline-none text-ink dark:text-white cursor-pointer"
          >
            <option value="all" className="bg-bg dark:bg-zinc-900">All Statuses</option>
            <option value="pending" className="bg-bg dark:bg-zinc-900">Pending</option>
            <option value="contacted" className="bg-bg dark:bg-zinc-900">Contacted</option>
            <option value="project_started" className="bg-bg dark:bg-zinc-900">In Progress</option>
            <option value="closed" className="bg-bg dark:bg-zinc-900">Closed / Done</option>
          </select>

          {/* Package filter if applicable */}
          {uniquePackages.length > 0 && (
            <select
              value={packageFilter}
              onChange={(e) => setPackageFilter(e.target.value)}
              className="bg-transparent border border-ink/10 dark:border-white/10 rounded-full px-3 py-1.5 text-[11px] font-mono font-semibold focus:outline-none text-ink dark:text-white cursor-pointer"
            >
              <option value="all" className="bg-bg dark:bg-zinc-900">All Package Types</option>
              {uniquePackages.map((pkg) => (
                <option key={pkg} value={pkg} className="bg-bg dark:bg-zinc-900">{pkg}</option>
              ))}
            </select>
          )}

          {/* Sort By selector */}
          <div className="ml-auto flex items-center gap-1.5">
            <span className="text-[10px] uppercase font-bold text-ink/40 dark:text-white/40 flex items-center gap-1">
              <ArrowUpDown size={11} /> Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent border border-ink/10 dark:border-white/10 rounded-full px-3 py-1.5 text-[11px] font-mono font-semibold focus:outline-none text-ink dark:text-white cursor-pointer"
            >
              <option value="newest" className="bg-bg dark:bg-zinc-900">Newest First</option>
              <option value="oldest" className="bg-bg dark:bg-zinc-900">Oldest First</option>
              <option value="name" className="bg-bg dark:bg-zinc-900">Customer Name</option>
              <option value="value" className="bg-bg dark:bg-zinc-900">Highest Value</option>
            </select>
          </div>
        </div>
      </div>

      {/* Clear Tabular List Container */}
      <div className="rounded-3xl border border-ink/10 dark:border-white/10 bg-surface/50 dark:bg-surface/20 overflow-hidden shadow-xs">
        {filteredSubmissions.length === 0 ? (
          <div className="py-20 text-center space-y-3">
            <div className="w-12 h-12 rounded-full border border-dashed border-ink/20 dark:border-white/20 mx-auto flex items-center justify-center text-ink/40 dark:text-white/40">
              <Search size={18} />
            </div>
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-ink/60 dark:text-white/60">
              No matching customer submissions found
            </p>
            <button
              onClick={() => { setSearchTerm(""); setTypeFilter("all"); setPackageFilter("all"); setStatusFilter("all"); }}
              className="text-[11px] font-mono text-accent hover:underline uppercase font-bold"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="border-b border-ink/10 dark:border-white/10 bg-ink/[0.03] dark:bg-white/[0.03] text-[10px] uppercase tracking-wider text-ink/50 dark:text-white/50 font-bold">
                  <th className="py-4 px-4 w-12 text-center">#</th>
                  <th className="py-4 px-4">Date / Time</th>
                  <th className="py-4 px-4">Customer & Organization</th>
                  <th className="py-4 px-4">Contact Info</th>
                  <th className="py-4 px-4">Package / Classification</th>
                  <th className="py-4 px-4">Est. Pipeline</th>
                  <th className="py-4 px-4">Status</th>
                  <th className="py-4 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5 dark:divide-white/5">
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
                          ? "bg-accent/[0.08] dark:bg-accent/[0.12]" 
                          : "hover:bg-ink/[0.02] dark:hover:bg-white/[0.02]"
                      }`}
                    >
                      {/* Row Index */}
                      <td className="py-4 px-4 text-center text-ink/40 dark:text-white/40 font-mono text-[11px] font-bold">
                        {String(idx + 1).padStart(2, "0")}
                      </td>

                      {/* Date & Time */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="font-semibold text-ink dark:text-white flex items-center gap-1.5">
                          <Calendar size={12} className="text-ink/40 dark:text-white/40" />
                          <span>{dateFormatted}</span>
                        </div>
                        {timeFormatted && (
                          <span className="text-[10px] text-ink/40 dark:text-white/40 block mt-0.5 ml-4">
                            {timeFormatted}
                          </span>
                        )}
                      </td>

                      {/* Customer & Business */}
                      <td className="py-4 px-4">
                        <div className="font-bold font-display text-sm text-ink dark:text-white group-hover:text-accent transition-colors">
                          {sub.name || sub.fullName || "Unnamed Client"}
                        </div>
                        {sub.businessName && (
                          <div className="text-[11px] text-ink/60 dark:text-white/60 font-medium">
                            🏢 {sub.businessName}
                          </div>
                        )}
                      </td>

                      {/* Contact Info */}
                      <td className="py-4 px-4 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <div className="space-y-1">
                          {sub.email && (
                            <a
                              href={`mailto:${sub.email}`}
                              className="text-ink/80 dark:text-white/80 hover:text-accent flex items-center gap-1.5 transition-colors text-[11px]"
                              title="Send Email"
                            >
                              <Mail size={12} className="text-ink/40 dark:text-white/40" />
                              <span className="underline decoration-ink/20 hover:decoration-accent">{sub.email}</span>
                            </a>
                          )}
                          {sub.phone && (
                            <div className="flex items-center gap-2 text-[11px]">
                              <a
                                href={`tel:${sub.phone}`}
                                className="text-ink/70 dark:text-white/70 hover:text-accent flex items-center gap-1.5 transition-colors"
                              >
                                <Phone size={12} className="text-ink/40 dark:text-white/40" />
                                <span>{sub.phone}</span>
                              </a>
                              <a
                                href={`https://wa.me/${sub.phone.replace(/[^0-9]/g, "")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white transition-colors"
                                title="Chat on WhatsApp"
                              >
                                <MessageSquare size={10} />
                              </a>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Package / Classification */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        {isPackage ? (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 inline-flex items-center gap-1">
                            <Layers size={11} />
                            {sub.package}
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 inline-block">
                            General Inquiry
                          </span>
                        )}
                      </td>

                      {/* Est. Pipeline Value */}
                      <td className="py-4 px-4 whitespace-nowrap font-bold text-ink dark:text-white">
                        {formatINR(estimatedVal)}
                      </td>

                      {/* Status Dropdown */}
                      <td className="py-4 px-4 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={statusKey}
                          onChange={(e) => onUpdateStatus(sub.id, e.target.value)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border focus:outline-none cursor-pointer ${statusInfo.bg} ${statusInfo.text} ${statusInfo.border}`}
                        >
                          <option value="pending" className="bg-bg dark:bg-zinc-900 text-ink dark:text-white">Pending</option>
                          <option value="contacted" className="bg-bg dark:bg-zinc-900 text-ink dark:text-white">Contacted</option>
                          <option value="project_started" className="bg-bg dark:bg-zinc-900 text-ink dark:text-white">In Progress</option>
                          <option value="closed" className="bg-bg dark:bg-zinc-900 text-ink dark:text-white">Closed</option>
                        </select>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4 whitespace-nowrap text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onSelectSubmission(sub)}
                            className="p-1.5 rounded-full hover:bg-ink/10 dark:hover:bg-white/10 text-ink/70 dark:text-white/70 hover:text-ink dark:hover:text-white transition-colors cursor-pointer"
                            title="View Full Submission Details"
                          >
                            <Eye size={14} />
                          </button>

                          {deletingId === sub.id ? (
                            <div className="flex items-center gap-1 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/20">
                              <span className="text-[9px] uppercase font-bold text-red-500">Delete?</span>
                              <button
                                onClick={() => { onDeleteSubmission(sub.id); setDeletingId(null); }}
                                className="px-1.5 py-0.5 bg-red-500 hover:bg-red-600 text-white rounded-full text-[8px] font-bold uppercase"
                              >
                                Yes
                              </button>
                              <button
                                onClick={() => setDeletingId(null)}
                                className="px-1.5 py-0.5 bg-ink/10 text-ink dark:text-white rounded-full text-[8px] font-bold uppercase"
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeletingId(sub.id)}
                              className="p-1.5 rounded-full hover:bg-red-500/10 text-ink/40 dark:text-white/40 hover:text-red-500 transition-colors cursor-pointer"
                              title="Delete Submission"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}

                          <ChevronRight size={14} className="opacity-30 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-ink dark:text-white" />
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
        <div className="p-4 border-t border-ink/10 dark:border-white/10 bg-ink/[0.02] dark:bg-white/[0.02] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-ink/60 dark:text-white/60">
          <div>
            Showing <span className="font-bold text-ink dark:text-white">{filteredSubmissions.length}</span> of <span className="font-bold text-ink dark:text-white">{bookings.length}</span> Total Customer Records
          </div>
          <div className="flex items-center gap-4">
            <div>
              Active View Valuation: <span className="font-bold text-accent">{formatINR(totalValueInView)}</span>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Live Synced" />
          </div>
        </div>
      </div>
    </div>
  );
}
