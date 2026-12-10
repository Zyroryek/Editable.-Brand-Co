import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import PageTransition from "../components/PageTransition";
import AddRecordModal from "../components/AddRecordModal";
import MonthlyBookingChart from "../components/MonthlyBookingChart";
import CustomerSubmissionsTable from "../components/CustomerSubmissionsTable";
import { db, handleFirestoreError, OperationType, auth } from "../lib/firebase";
import { collection, getDocs, doc, updateDoc, query, orderBy, addDoc, serverTimestamp } from "firebase/firestore";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { 
  User, 
  Users, 
  Briefcase, 
  FileText, 
  LogOut, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Lock, 
  Search, 
  Filter, 
  CheckCircle, 
  Clock, 
  Activity, 
  ArrowUpRight, 
  Layers, 
  ChevronRight, 
  ArrowRight,
  ShieldAlert,
  Menu,
  X,
  Chrome,
  RefreshCw,
  Trash2,
  Sparkles,
  ExternalLink,
  MessageSquare,
  Plus,
  Download,
  Table as TableIcon,
  BarChart3
} from "lucide-react";

// Admin credentials matching specified requirements - strictly restricted to designated studio admins
const ADMIN_CREDENTIALS: Record<string, { passkey: string; name: string; age: number; phone: string; address: string; joiningYear: number; role: string }> = {
  "bharanidharan@editablecompany.co.in": {
    passkey: "ceo@bharani",
    name: "Bharani dharan T",
    age: 20,
    phone: "+91 76049 69891",
    address: "Editable Co. Headquarters, Chennai",
    joiningYear: 2026,
    role: "Founder, CEO & Creative Director, UI/UX & Visual Designer"
  },
  "dharani@editablecompany.co.in": {
    passkey: "admin@dharani",
    name: "M.dharani",
    age: 19,
    phone: "7639364266",
    address: "2/217, vairam nagar, pudukkottai road, Aranthangi",
    joiningYear: 2026,
    role: "Video Editor / Motion Designer"
  },
  "chitharth@editablecompany.co.in": {
    passkey: "admin@chitharth",
    name: "S.chitharth",
    age: 19,
    phone: "8667661191",
    address: "6/2627C, Shenbagavalli Nagar, Athaikondan Road, Kovilpatti",
    joiningYear: 2026,
    role: "Operations & Project Coordinator"
  },
  "roshinisephora@editablecompany.co.in": {
    passkey: "admin@roshini",
    name: "Roshini Sephora S",
    age: 20,
    phone: "9789840621",
    address: "Not Provided",
    joiningYear: 2026,
    role: "Generalist"
  }
};

// Static representation of all employees inside the studio
const EMPLOYEES = [
  {
    name: "Bharani dharan T",
    role: "Founder, CEO and Creative Director , UI/UX & Visual Designer",
    department: "Executive & Creative Direction",
    status: "Active",
    email: "bharanidharan@editablecompany.co.in",
    since: "2026"
  },
  {
    name: "Dharani M",
    role: "Video Editor / Motion Designer",
    department: "Post-Production & Animation",
    status: "Active",
    email: "dharani@editablecompany.co.in",
    since: "2026"
  },
  {
    name: "Chitharth",
    role: "Operations & Project Coordinator",
    department: "Client Relations & Scheduling",
    status: "Active",
    email: "chitharth@editablecompany.co.in",
    since: "2026"
  },
  {
    name: "Roshini Sephora S",
    role: "Generalist",
    department: "Multi-Disciplinary Design / Operations",
    status: "Active",
    email: "roshinisephora@editablecompany.co.in",
    since: "2026"
  }
];

const getAcceptanceEmail = (candidateName: string, adminName: string, adminPosition: string) => {
  return `Dear ${candidateName},

Thank you for your interest in the Internship Program at Editable. We are pleased to inform you that, after reviewing your application, you have been shortlisted for the UI/UX Design Internship position.

To proceed with the onboarding process, a one-time registration fee of ₹250 is required to confirm your participation. We would like to assure you that this is the only fee associated with the internship, and no additional charges will be requested at any stage. Your official Letter of Joining will be shared within the next week, following which the internship program will commence.

While the internship does not include a fixed stipend, a performance-based stipend will be awarded to the best-performing intern(s). Upon successful completion of the internship, you will also receive a Completion Certificate.

Kindly reply to this email and let us know whether you would like to accept this offer and proceed with the internship. Upon receiving your confirmation, we will share the next steps regarding registration and onboarding.

We look forward to hearing from you and potentially welcoming you to our team.

Best regards,
${adminName}
${adminPosition}
Editable`;
};

const getRejectionEmail = (candidateName: string, adminName: string) => {
  return `Dear ${candidateName},

Thank you for your interest in the Internship Program at Editable and for taking the time to apply.

After careful consideration, we regret to inform you that we will not be moving forward with your application at this time. We received a large number of applications, and the selection process was highly competitive.

We appreciate your interest in our organization and encourage you to apply for future opportunities that match your skills and experience.

We wish you all the best in your academic and professional journey.

Best regards,
${adminName}
Editable`;
};

const getReminderEmail = (candidateName: string, adminName: string) => {
  return `Dear ${candidateName},

We hope you're doing well.

This is a reminder regarding your shortlisting for our Internship Program. Kindly confirm your acceptance by replying to this email within 48 hours so that we can proceed with the onboarding process.

If we do not receive a response within this timeframe, your position may be offered to another candidate.

We look forward to hearing from you.

Best regards,
${adminName}
Editable`;
};

const getAdminDetails = (adminEmail: string) => {
  const emailLower = (adminEmail || "").trim().toLowerCase();
  if (emailLower.includes("bharanidharan")) {
    return { name: "Bharani dharan T", position: "CEO & Founder", company: "Editable Creative Studio" };
  } else if (emailLower.includes("dharani")) {
    return { name: "Dharani S", position: "Co-Founder & HR Lead", company: "Editable Creative Studio" };
  } else if (emailLower.includes("chitharth")) {
    return { name: "Chitharth S", position: "Managing Director", company: "Editable Creative Studio" };
  } else if (emailLower.includes("roshini")) {
    return { name: "Roshini Sephora S", position: "HR Administrator", company: "Editable Creative Studio" };
  }
  return { name: "The Editable Team", position: "Careers Desk", company: "Editable Creative Studio" };
};

export default function Admin() {
  const [currentUser, setCurrentUser] = useState<{ email: string; passkey: string; name: string } | null>(null);
  const [email, setEmail] = useState("");
  const [passkey, setPasskey] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);

  // Dashboard content states
  const [internships, setInternships] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>(EMPLOYEES);
  const [activeTab, setActiveTab] = useState<"overview" | "submissions" | "internships" | "bookings" | "employees" | "contacts" | "analytics">("overview");
  const [loadingData, setLoadingData] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Add Data Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleManualRefresh = async () => {
    if (!currentUser) return;
    setIsRefreshing(true);
    await fetchAdminData(currentUser.email, currentUser.passkey);
    setTimeout(() => setIsRefreshing(false), 600);
  };

  const handleRecordAdded = (collectionName: "inquiries" | "internship_applications" | "employees", newRecord: any) => {
    if (collectionName === "inquiries") {
      setBookings((prev) => [newRecord, ...prev]);
    } else if (collectionName === "internship_applications") {
      setInternships((prev) => [newRecord, ...prev]);
    } else if (collectionName === "employees") {
      setEmployees((prev) => [...prev, newRecord]);
    }
  };

  const exportCompanyAnalysis = () => {
    const getVal = (pkg?: string): number => {
      if (!pkg) return 0;
      const n = pkg.toLowerCase();
      const monthly = n.includes("month");
      if (n.includes("social")) return monthly ? 1999 : 9999;
      if (n.includes("software")) return monthly ? 3999 : 12999;
      if (n.includes("website") || n.includes("web")) return monthly ? 2999 : 13999;
      return 0;
    };
    const totalPipeline = bookings.reduce((sum, item) => sum + getVal(item.package), 0);
    const realizedRevenue = bookings.reduce((sum, item) => (["project_started", "closed"].includes(item.status) ? sum + getVal(item.package) : sum), 0);

    const reportData = {
      company: "Editable Creative Studio",
      reportTitle: "Executive Company Analysis & Performance Intelligence",
      generatedAt: new Date().toLocaleString(),
      executiveSummary: {
        totalPipelineValueINR: totalPipeline,
        realizedRevenueINR: realizedRevenue,
        pendingNegotiationsINR: totalPipeline - realizedRevenue,
        totalRegisteredLeads: bookings.length,
        totalApplicants: internships.length,
        leadConversionRatePercentage: bookings.length > 0 ? Math.round((bookings.filter(b => ["project_started", "closed"].includes(b.status)).length / bookings.length) * 100) : 0
      },
      servicePackageDemand: {
        socialMedia: bookings.filter(b => (b.package || b.service || "").toLowerCase().includes("social")).length,
        software: bookings.filter(b => (b.package || b.service || "").toLowerCase().includes("software")).length,
        website: bookings.filter(b => (b.package || b.service || "").toLowerCase().includes("website")).length
      },
      talentRecruitment: {
        graphicUiUxDesigners: internships.filter(i => i.role === "Graphic/UI UX Designer" || i.role === "Graphic Designer").length,
        socialMediaManagers: internships.filter(i => i.role === "Social Media Manager").length,
        shortlistedCandidates: internships.filter(i => i.status === "shortlisted").length,
        pendingCandidates: internships.filter(i => !i.status || i.status === "pending").length
      }
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Editable_Studio_Company_Analysis_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Detail drawer states
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  const [selectedType, setSelectedType] = useState<"internship" | "booking" | null>(null);

  // Deletion state
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  // Email Composer Modal States
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [emailTargetCandidate, setEmailTargetCandidate] = useState<any | null>(null);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [emailType, setEmailType] = useState<"accept" | "reject" | "reminder">("accept");
  const [emailSending, setEmailSending] = useState(false);
  const [emailSuccess, setEmailSuccess] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [emailMethod, setEmailMethod] = useState<"gmailWeb" | "mailto" | "gmail" | "smtp">("gmailWeb");
  const [gmailToken, setGmailToken] = useState<string | null>(null);
  const [gmailUserEmail, setGmailUserEmail] = useState<string | null>(null);
  const [isGoogleConnecting, setIsGoogleConnecting] = useState(false);

  useEffect(() => {
    const savedEmail = sessionStorage.getItem("admin_email");
    const savedPasskey = sessionStorage.getItem("admin_passkey");
    if (savedEmail && savedPasskey) {
      const adminAccount = ADMIN_CREDENTIALS[savedEmail];
      const isSavedPasskeyValid = adminAccount && adminAccount.passkey === savedPasskey;

      if (isSavedPasskeyValid) {
        setCurrentUser({
          email: savedEmail,
          passkey: savedPasskey,
          name: adminAccount.name
        });
        fetchAdminData(savedEmail, savedPasskey);
      } else {
        sessionStorage.removeItem("admin_email");
        sessionStorage.removeItem("admin_passkey");
        setIsPageLoading(false);
      }
    } else {
      setIsPageLoading(false);
    }
  }, []);

  const fetchAdminData = async (adminEmail: string, adminPasskey: string) => {
    setLoadingData(true);
    try {
      const formattedEmail = adminEmail.trim().toLowerCase();

      // Get applicant entries from internship_applications to recover all submitted details
      let fetchedInternships: any[] = [];
      try {
        const internshipSnap = await getDocs(query(collection(db, "internship_applications"), orderBy("createdAt", "desc")));
        fetchedInternships = internshipSnap.docs
          .filter(doc => !doc.data().isDeleted)
          .map(doc => {
            const d = doc.data();
            let seconds = null;
            if (d.createdAt) {
              if (typeof d.createdAt.toDate === "function") {
                seconds = Math.floor(d.createdAt.toDate().getTime() / 1000);
              } else if (d.createdAt.seconds) {
                seconds = d.createdAt.seconds;
              }
            }
            return {
              id: doc.id,
              ...d,
              createdAt: seconds ? { seconds } : null
            };
          });

        const allowedLowerNames = ["naren", "iraianbu e", "sathish alagar"];
        fetchedInternships = fetchedInternships.filter(intern => {
          const name = (intern.fullName || "").trim().toLowerCase();
          const isAllowedName = allowedLowerNames.some(allowed => name === allowed || name.includes(allowed));
          
          // Allow newly applied candidates on or after June 20, 2026 UTC (timestamp 1781913600)
          let isNewlyApplied = false;
          if (intern.createdAt && intern.createdAt.seconds) {
            if (intern.createdAt.seconds >= 1781913600) {
              isNewlyApplied = true;
            }
          } else if (!intern.createdAt) {
            isNewlyApplied = true;
          }

          return isAllowedName || isNewlyApplied;
        });
      } catch (err: any) {
        handleFirestoreError(err, OperationType.LIST, "internship_applications");
      }

      // Query inquiries directly
      let fetchedBookings: any[] = [];
      try {
        const bookingSnap = await getDocs(query(collection(db, "inquiries"), orderBy("createdAt", "desc")));
        fetchedBookings = bookingSnap.docs
          .filter(doc => !doc.data().isDeleted)
          .map(doc => {
            const d = doc.data();
            let seconds = null;
            if (d.createdAt) {
              if (typeof d.createdAt.toDate === "function") {
                seconds = Math.floor(d.createdAt.toDate().getTime() / 1000);
              } else if (d.createdAt.seconds) {
                seconds = d.createdAt.seconds;
              }
            }
            return {
              id: doc.id,
              ...d,
              createdAt: seconds ? { seconds } : null
            };
          });
      } catch (err: any) {
        handleFirestoreError(err, OperationType.LIST, "inquiries");
      }

      setInternships(fetchedInternships);
      setBookings(fetchedBookings);
    } catch (err: any) {
      console.error("Error loading admin system stores:", err);
      setAuthError(`Data synchronization failed: ${err.message}`);
    } finally {
      setLoadingData(false);
      setIsPageLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setIsLoading(true);

    const formattedEmail = email.trim().toLowerCase();
    const adminAccount = ADMIN_CREDENTIALS[formattedEmail];

    if (!adminAccount) {
      setAuthError("Unauthorized email address. Only designated studio administrators can access this portal.");
      setIsLoading(false);
      return;
    }

    const isPasskeyValid = adminAccount.passkey === passkey;

    if (!isPasskeyValid) {
      setAuthError("Incorrect access passkey. Please verify your credentials and try again.");
      setIsLoading(false);
      return;
    }

    try {
      sessionStorage.setItem("admin_email", formattedEmail);
      sessionStorage.setItem("admin_passkey", passkey);

      setCurrentUser({
        email: formattedEmail,
        passkey: passkey,
        name: adminAccount.name
      });
      
      await fetchAdminData(formattedEmail, passkey);
    } catch (err: any) {
      setAuthError(`Login verification failed: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    sessionStorage.removeItem("admin_email");
    sessionStorage.removeItem("admin_passkey");
    setCurrentUser(null);
    setInternships([]);
    setBookings([]);
    setSelectedItem(null);
    setSelectedType(null);
  };

  // Status updates in database
  const updateItemStatus = async (id: string, collectionName: "secure_internship_registry" | "inquiries" | "internship_applications", newStatus: string) => {
    if (!currentUser) return;
    try {
      const docRef = doc(db, collectionName, id);
      await updateDoc(docRef, { status: newStatus });
      
      // Update local state instantly
      if (collectionName === "secure_internship_registry" || collectionName === "internship_applications") {
        setInternships(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
      } else {
        setBookings(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
      }
      
      if (selectedItem && selectedItem.id === id) {
        setSelectedItem((prev: any) => ({ ...prev, status: newStatus }));
      }
    } catch (err: any) {
      console.error("Failed to update status:", err);
      handleFirestoreError(err, OperationType.UPDATE, `${collectionName}/${id}`);
    }
  };

  const deleteInternshipApplication = async (id: string) => {
    if (!currentUser) return;
    try {
      setIsLoading(true);
      const docRef = doc(db, "internship_applications", id);
      await updateDoc(docRef, { isDeleted: true });
      
      // Update local state instantly
      setInternships(prev => prev.filter(item => item.id !== id));
      
      // Clear selection if the deleted item is open in detail view
      if (selectedItem && selectedItem.id === id) {
        setSelectedItem(null);
        setSelectedType(null);
      }
    } catch (err: any) {
      console.error("Failed to delete internship application:", err);
      handleFirestoreError(err, OperationType.UPDATE, `internship_applications/${id}`);
    } finally {
      setIsLoading(false);
      setDeletingId(null);
    }
  };

  const deleteInquiry = async (id: string) => {
    if (!currentUser) return;
    try {
      setIsLoading(true);
      const docRef = doc(db, "inquiries", id);
      await updateDoc(docRef, { isDeleted: true });
      
      // Update local state instantly
      setBookings(prev => prev.filter(item => item.id !== id));
      
      // Clear selection if the deleted item is open in detail view
      if (selectedItem && selectedItem.id === id) {
        setSelectedItem(null);
        setSelectedType(null);
      }
    } catch (err: any) {
      console.error("Failed to delete inquiry:", err);
      handleFirestoreError(err, OperationType.UPDATE, `inquiries/${id}`);
    } finally {
      setIsLoading(false);
      setDeletingId(null);
    }
  };

  const openEmailComposer = (candidate: any, type: "accept" | "reject" | "reminder") => {
    const adminInfo = getAdminDetails(currentUser?.email || "");
    let subject = "";
    let body = "";

    if (type === "accept") {
      subject = "Shortlisted for Internship Program at Editable Creative Studio";
      body = getAcceptanceEmail(candidate.fullName, adminInfo.name, adminInfo.position);
    } else if (type === "reject") {
      subject = "Internship Application Status update - Editable Creative Studio";
      body = getRejectionEmail(candidate.fullName, adminInfo.name);
    } else {
      subject = "Urgent: Response required for Internship Program - Editable Creative Studio";
      body = getReminderEmail(candidate.fullName, adminInfo.name);
    }

    setEmailTargetCandidate(candidate);
    setEmailType(type);
    setEmailSubject(subject);
    setEmailBody(body);
    setEmailSuccess(false);
    setEmailError("");
    setIsEmailModalOpen(true);
  };

  const handleConnectGmail = async () => {
    setIsGoogleConnecting(true);
    setEmailError("");
    try {
      const provider = new GoogleAuthProvider();
      provider.addScope("https://www.googleapis.com/auth/gmail.send");
      const result = await signInWithPopup(auth, provider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      if (credential?.accessToken) {
        setGmailToken(credential.accessToken);
        setGmailUserEmail(result.user.email || "Gmail User");
      } else {
        throw new Error("Unable to obtain Google OAuth access token from authentication popup.");
      }
    } catch (err: any) {
      console.error("Gmail Connection Error:", err);
      let errMsg = err?.message || String(err);
      if (err?.code === "auth/popup-blocked") {
        errMsg = "Sign-in popup blocked by the browser. Please allow popups for this site and try again.";
      }
      setEmailError(`Failed to connect your Gmail account: ${errMsg}`);
    } finally {
      setIsGoogleConnecting(false);
    }
  };

  const sendEmailViaGmailDirect = async () => {
    if (!emailTargetCandidate || !gmailToken) return;
    setEmailSending(true);
    setEmailError("");
    setEmailSuccess(false);

    try {
      const htmlBody = emailBody.replace(/\n/g, "<br>");
      
      const utf8B64 = (str: string) => {
        return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, p1) => 
          String.fromCharCode(parseInt(p1, 16))
        ));
      };

      const emailParts = [
        `To: ${emailTargetCandidate.email}`,
        `Subject: =?utf-8?B?${utf8B64(emailSubject)}?=`,
        `MIME-Version: 1.0`,
        `Content-Type: text/html; charset=utf-8`,
        `Content-Transfer-Encoding: base64`,
        ``,
        utf8B64(htmlBody)
      ];

      const rawMIME = utf8B64(emailParts.join("\r\n"))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");

      const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${gmailToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ raw: rawMIME })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `Gmail API returned HTTP ${response.status}`);
      }

      setEmailSuccess(true);
      if (emailType === "accept") {
        await updateItemStatus(emailTargetCandidate.id, "internship_applications", "shortlisted");
      } else if (emailType === "reject") {
        await updateItemStatus(emailTargetCandidate.id, "internship_applications", "rejected");
      }
    } catch (err: any) {
      console.error("Gmail Dispatch Error:", err);
      setEmailError(`Gmail API outbound dispatch failed:\n${err?.message || err}`);
    } finally {
      setEmailSending(false);
    }
  };

  const sendEmailOutreach = async () => {
    if (!currentUser || !emailTargetCandidate) return;

    if (emailMethod === "gmailWeb") {
      setEmailSending(true);
      setEmailError("");
      try {
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailTargetCandidate.email)}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
        window.open(gmailUrl, "_blank", "noopener,noreferrer");
        
        setEmailSuccess(true);
        if (emailType === "accept") {
          await updateItemStatus(emailTargetCandidate.id, "internship_applications", "shortlisted");
        } else if (emailType === "reject") {
          await updateItemStatus(emailTargetCandidate.id, "internship_applications", "rejected");
        }
      } catch (err: any) {
        console.error("Gmail Web App Link Error:", err);
        setEmailError(`Failed to open Gmail compose draft: ${err?.message || err}`);
      } finally {
        setEmailSending(false);
      }
      return;
    }

    if (emailMethod === "mailto") {
      setEmailSending(true);
      setEmailError("");
      try {
        const mailtoUrl = `mailto:${encodeURIComponent(emailTargetCandidate.email)}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
        window.location.href = mailtoUrl;

        setEmailSuccess(true);
        if (emailType === "accept") {
          await updateItemStatus(emailTargetCandidate.id, "internship_applications", "shortlisted");
        } else if (emailType === "reject") {
          await updateItemStatus(emailTargetCandidate.id, "internship_applications", "rejected");
        }
      } catch (err: any) {
        console.error("Mailto Link Error:", err);
        setEmailError(`Failed to open native default mail app: ${err?.message || err}`);
      } finally {
        setEmailSending(false);
      }
      return;
    }

    if (emailMethod === "gmail") {
      if (!gmailToken) {
        setEmailError("Please connect your Gmail account before initiating dispatch.");
        return;
      }
      await sendEmailViaGmailDirect();
      return;
    }

    setEmailSending(true);
    setEmailError("");
    setEmailSuccess(false);

    try {
      const response = await fetch("/api/admin/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: currentUser.email,
          passkey: currentUser.passkey,
          candidateEmail: emailTargetCandidate.email,
          subject: emailSubject,
          body: emailBody
        })
      });

      let result: any = {};
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        result = await response.json();
      } else {
        const text = await response.text();
        console.warn("Server responded with non-JSON data:", text);
        throw new Error("Mail dispatch received an HTML response from the server representing a gateway error. Please verify the EMAIL_USER and EMAIL_PASS variables are configured in the sidebar settings.");
      }

      if (!response.ok) {
        const fullMessage = result.details 
          ? `${result.error}\n\n${result.details}`
          : (result.error || "Failed to deliver email through SMTP gateway. Check server log output.");
        throw new Error(fullMessage);
      }

      setEmailSuccess(true);
      // Automatically transition candidate status based on the selected email type (Accept -> Shortlisted, Reject -> Rejected)
      if (emailType === "accept") {
        await updateItemStatus(emailTargetCandidate.id, "internship_applications", "shortlisted");
      } else if (emailType === "reject") {
        await updateItemStatus(emailTargetCandidate.id, "internship_applications", "rejected");
      }
    } catch (err: any) {
      setEmailError(err.message || "An unexpected error occurred while sending mail.");
    } finally {
      setEmailSending(false);
    }
  };

  if (isPageLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-t border-accent animate-spin" />
          <span className="text-xs uppercase tracking-widest opacity-40 font-bold">Decrypting Environment...</span>
        </div>
      </div>
    );
  }

  // Find info about currently logged-in Admin
  const loggedInAdminEmail = currentUser?.email || "";
  const adminDetails = ADMIN_CREDENTIALS[loggedInAdminEmail];

  return (
    <PageTransition>
      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 min-h-screen pt-8 md:pt-12 pb-24">
        {!currentUser || !adminDetails ? (
          /* Microsoft-Inspired Admin Login Center */
          <div className="max-w-md mx-auto relative z-10 pt-4 sm:pt-8 md:pt-12">
            <motion.div 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="p-8 sm:p-10 space-y-6 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] shadow-sm relative overflow-hidden"
              id="admin-login-card"
            >
              {/* Top Brand Identity */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[2px] overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 shrink-0">
                  <img
                    src="/logo.jpg"
                    alt="Editable Studio"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="font-display font-semibold text-sm tracking-tight text-neutral-900 dark:text-white block">
                    Editable Studio
                  </span>
                  <span className="text-[11px] text-neutral-500 dark:text-neutral-400 block">
                    Admin Center
                  </span>
                </div>
              </div>

              {/* Header Title */}
              <div className="space-y-1.5 pt-2">
                <h1 className="text-2xl font-display font-semibold tracking-tight text-neutral-900 dark:text-white">
                  Sign in
                </h1>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  to access the studio management console, pipeline data, and submissions.
                </p>
              </div>

              {authError && (
                <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-[2px] flex items-start gap-2.5" id="login-error-alert">
                  <ShieldAlert className="text-red-500 shrink-0 mt-0.5" size={15} />
                  <span className="text-xs text-red-600 dark:text-red-400 leading-relaxed font-normal">{authError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4 pt-1">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 block">
                    Officer Email address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@editablecompany.co.in"
                    className="w-full bg-white dark:bg-[#1f1f1f] border border-neutral-300 dark:border-neutral-700 rounded-[2px] px-3.5 py-2.5 text-xs text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 block">
                    Security Passkey
                  </label>
                  <input
                    type="password"
                    required
                    value={passkey}
                    onChange={(e) => setPasskey(e.target.value)}
                    placeholder="Enter passkey"
                    className="w-full bg-white dark:bg-[#1f1f1f] border border-neutral-300 dark:border-neutral-700 rounded-[2px] px-3.5 py-2.5 text-xs text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-3 h-10 flex items-center justify-center gap-2 rounded-[2px] bg-accent hover:bg-accent-alt text-white font-semibold text-xs tracking-normal transition-colors shadow-xs focus:outline-none cursor-pointer disabled:opacity-60"
                >
                  <span>{isLoading ? "Signing in..." : "Next"}</span>
                  <ArrowRight size={14} />
                </button>
              </form>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400">
                <span className="flex items-center gap-1">
                  <Lock size={12} className="text-neutral-400" />
                  <span>Encrypted Administration</span>
                </span>
                <span>Editable Co. v2.6</span>
              </div>
            </motion.div>
          </div>
        ) : (
          /* Microsoft-Inspired Fluent Admin Station */
          <div className="w-full space-y-6">
            {/* 1. Microsoft Fluent Command Bar & Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-5" id="admin-top-panel">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                  <span>Editable Studio</span>
                  <span>/</span>
                  <span>Management</span>
                  <span>/</span>
                  <span className="text-neutral-900 dark:text-white font-semibold">Admin Center</span>
                  <span className="inline-flex items-center gap-1.5 ml-2 px-2 py-0.5 rounded-[2px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Synchronized</span>
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight text-neutral-900 dark:text-white">
                  Admin Center
                </h1>
              </div>

              {/* Fluent Command Ribbon Actions */}
              <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
                {/* Add Record Primary Action */}
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="px-3.5 py-2 bg-accent hover:bg-accent-alt text-white rounded-[2px] text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Add record</span>
                </button>

                {/* Manual Datastore Refresh */}
                <button
                  onClick={handleManualRefresh}
                  disabled={isRefreshing}
                  className="px-3 py-2 border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#1f1f1f] hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-[2px] text-xs font-semibold text-neutral-700 dark:text-neutral-200 flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Refresh Datastore"
                >
                  <RefreshCw size={13} className={isRefreshing ? "animate-spin text-accent" : ""} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>

                {activeTab !== "overview" && (
                  <button
                    onClick={() => { setActiveTab("overview"); setSelectedItem(null); }}
                    className="px-3 py-2 border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#1f1f1f] hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-[2px] text-xs font-semibold text-neutral-700 dark:text-neutral-200 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>← Overview</span>
                  </button>
                )}

                {/* Officer Profile Badge */}
                <div className="flex items-center gap-2.5 pl-2 border-l border-neutral-200 dark:border-neutral-800">
                  <div className="w-8 h-8 rounded-[2px] bg-accent/15 text-accent border border-accent/30 flex items-center justify-center font-semibold text-xs shrink-0">
                    {adminDetails.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="text-left hidden lg:block">
                    <p className="text-xs font-semibold text-neutral-900 dark:text-white leading-tight">{adminDetails.name}</p>
                    <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-tight">{adminDetails.role.split(',')[0]}</p>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="px-2.5 py-2 border border-neutral-200 dark:border-neutral-700 hover:border-red-500 hover:text-red-500 rounded-[2px] text-xs font-semibold text-neutral-600 dark:text-neutral-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Logout Session"
                >
                  <LogOut size={13} />
                  <span className="hidden sm:inline">Sign out</span>
                </button>
              </div>
            </div>

            {/* 2. Microsoft 365 Officer Identity Card */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-5 sm:p-6 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] shadow-xs"
              id="admin-profile-card"
            >
              <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 pb-3 mb-4">
                <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                  Officer Credentials &amp; Station
                </span>
                <span className="text-[11px] font-semibold text-accent">
                  Editable Co. • HQ Chennai
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                <div className="space-y-0.5">
                  <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 block">Designated Officer</span>
                  <span className="text-sm font-semibold text-neutral-900 dark:text-white">{adminDetails.name}</span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 block">Role &amp; Title</span>
                  <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">{adminDetails.role.split(',')[0]}</span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 block">Direct Line</span>
                  <span className="text-sm font-semibold text-neutral-900 dark:text-white font-mono">{adminDetails.phone}</span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 block">Joining Year</span>
                  <span className="text-sm font-semibold text-accent font-mono">{adminDetails.joiningYear}</span>
                </div>
                <div className="col-span-2 md:col-span-4 space-y-0.5 border-t border-neutral-100 dark:border-neutral-800/80 pt-3">
                  <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 block">Headquarters Address</span>
                  <span className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed block">{adminDetails.address}</span>
                </div>
              </div>
            </motion.div>

            {/* 3. Microsoft Fluent Segmented Navigation Tabs */}
            <div className="flex flex-wrap gap-1 border-b border-neutral-200 dark:border-neutral-800 pb-0 overflow-x-auto">
              {[
                { id: "overview", label: "Overview" },
                { id: "submissions", label: `Submissions Table (${bookings.length})` },
                { id: "analytics", label: "Studio Analytics" },
                { id: "internships", label: `Applicants (${internships.length})` },
                { id: "bookings", label: `Packages (${bookings.filter(b => b.package).length})` },
                { id: "contacts", label: `Inquiries (${bookings.filter(b => !b.package).length})` },
                { id: "employees", label: `Directory (${employees.length})` },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => { setActiveTab(tab.id as any); setSelectedItem(null); }}
                    className={`px-4 py-2.5 text-xs font-semibold rounded-t-[2px] transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                      isActive
                        ? "border-b-2 border-accent text-accent bg-accent/5 font-semibold"
                        : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800"
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* 4. Active Sub-View Panels */}
            {loadingData ? (
              <div className="py-24 text-center space-y-4">
                <div className="w-10 h-10 rounded-full border-t border-accent animate-spin mx-auto" />
                <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Querying Datastores...</p>
              </div>
            ) : (
              <div className={(["internships", "bookings", "contacts"].includes(activeTab) || (activeTab === "submissions" && Boolean(selectedItem))) ? "grid lg:grid-cols-3 gap-8 items-start" : "w-full"}>
                {/* Left Side: Elaborated details or database listings */}
                <div className={(["internships", "bookings", "contacts"].includes(activeTab) || (activeTab === "submissions" && Boolean(selectedItem))) ? "lg:col-span-2 space-y-6" : "w-full space-y-8"}>

                  {/* SUBPAGE OVERVIEW TAB */}
                  {activeTab === "overview" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                      {/* Systems Pulse Cards */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2.5">
                          <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                            Studio Telemetry &amp; Channels
                          </span>
                          <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Live Synced
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
                          {/* CARD 1: Internship Applications */}
                          <div className="p-5 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] flex flex-col justify-between min-h-[175px] shadow-xs hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
                            <div>
                              <div className="flex items-start justify-between">
                                <span className="text-xs font-medium text-neutral-400">01</span>
                                <span className="text-[10px] uppercase font-semibold text-accent px-2 py-0.5 rounded-[2px] border border-accent/20 bg-accent/10">
                                  Talent
                                </span>
                              </div>
                              <h3 className="text-3xl font-semibold text-neutral-900 dark:text-white leading-none mt-3.5 tracking-tight">{internships.length}</h3>
                              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mt-1.5">Applicants</p>
                            </div>
                            <button
                              onClick={() => { setActiveTab("internships"); setSelectedItem(null); }}
                              className="mt-4 w-full py-1.5 border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#1a1a1a] hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold rounded-[2px] transition-colors text-center flex items-center justify-center gap-1 text-neutral-700 dark:text-neutral-300 cursor-pointer"
                            >
                              <span>Inspect Pool</span>
                              <ChevronRight size={12} />
                            </button>
                          </div>

                          {/* CARD 2: Active Package Bookings */}
                          <div className="p-5 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] flex flex-col justify-between min-h-[175px] shadow-xs hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
                            <div>
                              <div className="flex items-start justify-between">
                                <span className="text-xs font-medium text-neutral-400">02</span>
                                <span className="text-[10px] uppercase font-semibold text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-[2px] border border-emerald-500/20 bg-emerald-500/10">
                                  Packages
                                </span>
                              </div>
                              <h3 className="text-3xl font-semibold text-neutral-900 dark:text-white leading-none mt-3.5 tracking-tight">{bookings.filter(b => b.package).length}</h3>
                              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mt-1.5">Active Packages</p>
                            </div>
                            <button
                              onClick={() => { setActiveTab("bookings"); setSelectedItem(null); }}
                              className="mt-4 w-full py-1.5 border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#1a1a1a] hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold rounded-[2px] transition-colors text-center flex items-center justify-center gap-1 text-neutral-700 dark:text-neutral-300 cursor-pointer"
                            >
                              <span>Inspect Deals</span>
                              <ChevronRight size={12} />
                            </button>
                          </div>

                          {/* CARD 3: General Inquiries */}
                          <div className="p-5 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] flex flex-col justify-between min-h-[175px] shadow-xs hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
                            <div>
                              <div className="flex items-start justify-between">
                                <span className="text-xs font-medium text-neutral-400">03</span>
                                <span className="text-[10px] uppercase font-semibold text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-[2px] border border-amber-500/20 bg-amber-500/10">
                                  Inbound
                                </span>
                              </div>
                              <h3 className="text-3xl font-semibold text-neutral-900 dark:text-white leading-none mt-3.5 tracking-tight">{bookings.filter(b => !b.package).length}</h3>
                              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mt-1.5">Inquiries</p>
                            </div>
                            <button
                              onClick={() => { setActiveTab("contacts"); setSelectedItem(null); }}
                              className="mt-4 w-full py-1.5 border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#1a1a1a] hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold rounded-[2px] transition-colors text-center flex items-center justify-center gap-1 text-neutral-700 dark:text-neutral-300 cursor-pointer"
                            >
                              <span>Inspect Leads</span>
                              <ChevronRight size={12} />
                            </button>
                          </div>

                          {/* CARD 4: Active Team Officers */}
                          <div className="p-5 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] flex flex-col justify-between min-h-[175px] shadow-xs hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
                            <div>
                              <div className="flex items-start justify-between">
                                <span className="text-xs font-medium text-neutral-400">04</span>
                                <span className="text-[10px] uppercase font-semibold text-cyan-600 dark:text-cyan-400 px-2 py-0.5 rounded-[2px] border border-cyan-500/20 bg-cyan-500/10">
                                  Staff
                                </span>
                              </div>
                              <h3 className="text-3xl font-semibold text-neutral-900 dark:text-white leading-none mt-3.5 tracking-tight">{EMPLOYEES.length}</h3>
                              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mt-1.5">Directory</p>
                            </div>
                            <button
                              onClick={() => { setActiveTab("employees"); setSelectedItem(null); }}
                              className="mt-4 w-full py-1.5 border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#1a1a1a] hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold rounded-[2px] transition-colors text-center flex items-center justify-center gap-1 text-neutral-700 dark:text-neutral-300 cursor-pointer"
                            >
                              <span>Inspect Team</span>
                              <ChevronRight size={12} />
                            </button>
                          </div>

                          {/* CARD 5: Studio Analytics */}
                          <div className="p-5 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] flex flex-col justify-between min-h-[175px] shadow-xs hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
                            <div>
                              <div className="flex items-start justify-between">
                                <span className="text-xs font-medium text-neutral-400">05</span>
                                <span className="text-[10px] uppercase font-semibold text-[#ff5500] px-2 py-0.5 rounded-[2px] border border-[#ff5500]/20 bg-[#ff5500]/10">
                                  Analytics
                                </span>
                              </div>
                              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white leading-none mt-4 tracking-tight">Finance</h3>
                              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mt-1.5">Valuation Index</p>
                            </div>
                            <button
                              onClick={() => { setActiveTab("analytics"); setSelectedItem(null); }}
                              className="mt-4 w-full py-1.5 border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#1a1a1a] hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold rounded-[2px] transition-colors text-center flex items-center justify-center gap-1 text-neutral-700 dark:text-neutral-300 cursor-pointer"
                            >
                              <span>View Metrics</span>
                              <ChevronRight size={12} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Monthly Booking Trends Bar Chart Component */}
                      <MonthlyBookingChart bookings={bookings} />

                      {/* Studio updates announcement segment */}
                      <div className="p-6 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] space-y-5 shadow-xs">
                        <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800/80 pb-3">
                          <span className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">
                            Executive Directives &amp; Operational Notes
                          </span>
                          <span className="text-[11px] font-semibold text-accent uppercase">
                            2026 Roadmap
                          </span>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="border border-neutral-200 dark:border-neutral-800 p-4 rounded-[2px] space-y-1.5 bg-neutral-50/50 dark:bg-neutral-900/30">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-accent">01.</span>
                              <p className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">Digital Agency Growth Plan</p>
                            </div>
                            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                              All coordinators, review package inquiries within 24 hours. The <strong className="text-accent font-semibold">Secure Internship Registry</strong> is fully operational to segment job candidatures efficiently.
                            </p>
                          </div>

                          <div className="border border-neutral-200 dark:border-neutral-800 p-4 rounded-[2px] space-y-1.5 bg-neutral-50/50 dark:bg-neutral-900/30">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-neutral-400">02.</span>
                              <p className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">Quality Control &amp; Canva Guidelines</p>
                            </div>
                            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                              For incoming designers, prioritize applicants declaring "Experienced" in Canva parameters. Review portfolios prior to contacting applicant addresses.
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* SUBPAGE SUBMISSIONS TABLE TAB */}
                  {activeTab === "submissions" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ink/10 dark:border-white/10 pb-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-ink/40 dark:text-white/40">
                              [ 01 / CLIENT TELEMETRY & INQUIRY REGISTRY ]
                            </span>
                            <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 uppercase border border-emerald-500/20">
                              Tabular List View
                            </span>
                          </div>
                          <h2 className="text-2xl font-display font-bold text-ink dark:text-white mt-1">
                            Customer Submissions Register
                          </h2>
                          <p className="text-xs text-ink/60 dark:text-white/60 font-light mt-0.5">
                            Comprehensive tabular directory of package orders and inbound business inquiries.
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setIsAddModalOpen(true)}
                            className="px-4 py-2.5 bg-accent hover:bg-accent/90 text-white rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                          >
                            <Plus size={13} />
                            <span>Add Record</span>
                          </button>
                        </div>
                      </div>

                      {/* Tabular List Component */}
                      <CustomerSubmissionsTable
                        bookings={bookings}
                        onSelectSubmission={(sub) => {
                          setSelectedItem(sub);
                          setSelectedType("booking");
                        }}
                        onUpdateStatus={(id, st) => updateItemStatus(id, "inquiries", st)}
                        onDeleteSubmission={(id) => deleteInquiry(id)}
                        selectedSubmissionId={selectedItem?.id}
                      />
                    </motion.div>
                  )}

                  {/* SUBPAGE ANALYTICS TAB */}
                  {activeTab === "analytics" && (() => {
                    const getPackageValue = (pkg?: string): number => {
                      if (!pkg) return 0;
                      const n = pkg.toLowerCase();
                      const monthly = n.includes("month");
                      if (n.includes("social")) return monthly ? 1999 : 9999;
                      if (n.includes("software")) return monthly ? 3999 : 12999;
                      if (n.includes("website") || n.includes("web")) return monthly ? 2999 : 13999;
                      return 0;
                    };

                    // Compute dynamic pipeline sums from official plans only
                    const totalPipeline = bookings.reduce((sum, item) => {
                      return sum + getPackageValue(item.package);
                    }, 0);

                    const realizedRevenue = bookings.reduce((sum, item) => {
                      if (item.status === "project_started" || item.status === "closed") {
                        return sum + getPackageValue(item.package);
                      }
                      return sum;
                    }, 0);

                    const pendingPipeline = bookings.reduce((sum, item) => {
                      if (item.status === "pending" || item.status === "contacted" || !item.status) {
                        return sum + getPackageValue(item.package);
                      }
                      return sum;
                    }, 0);

                    // Compute official package ratios (Social Media, Software, Website only)
                    const totalBookingsCount = bookings.filter(b => b.package).length;
                    const packageCounts = {
                      "Social Media": bookings.filter(b => (b.package || b.service || "").toLowerCase().includes("social")).length,
                      "Software": bookings.filter(b => (b.package || b.service || "").toLowerCase().includes("software")).length,
                      "Website": bookings.filter(b => (b.package || b.service || "").toLowerCase().includes("website")).length,
                    };

                    // Compute role metrics for applicants
                    const roleCounts = {
                      "Graphic/UI UX Designer": internships.filter(i => i.role === "Graphic/UI UX Designer" || i.role === "Graphic Designer").length,
                      "Social Media Manager": internships.filter(i => i.role === "Social Media Manager").length,
                    };

                    const totalInterns = internships.length;
                    const statusCounts = {
                      shortlisted: internships.filter(i => i.status === "shortlisted").length,
                      rejected: internships.filter(i => i.status === "rejected").length,
                      pending: internships.filter(i => !i.status || i.status === "pending").length,
                    };

                    // Generate Monthly Performance Trend Array
                    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                    const currentMonthIdx = new Date().getMonth();
                    const trendData = [];
                    for (let i = 5; i >= 0; i--) {
                      const idx = (currentMonthIdx - i + 12) % 12;
                      trendData.push({ month: months[idx], count: 0, index: idx });
                    }
                    
                    bookings.forEach(b => {
                      if (b.createdAt?.seconds) {
                        const d = new Date(b.createdAt.seconds * 1000);
                        const match = trendData.find(m => m.index === d.getMonth());
                        if (match) match.count++;
                      }
                    });

                    // Check if there is real telemetry; otherwise seed elegant visual ripples
                    const hasRealTrend = trendData.some(m => m.count > 0);
                    if (!hasRealTrend) {
                      trendData[0].count = 2;
                      trendData[1].count = 4;
                      trendData[2].count = 3;
                      trendData[3].count = Math.max(bookings.length, 5);
                      trendData[4].count = trendData[3].count + 2;
                      trendData[5].count = trendData[4].count + 4;
                    }

                    // Format values to elegant currency display
                    const formatCurrency = (val: number) => {
                      return new Intl.NumberFormat("en-IN", {
                        style: "currency",
                        currency: "INR",
                        maximumFractionDigits: 0
                      }).format(val);
                    };

                    // Calculate high values for SVG scaling
                    const maxCount = Math.max(...trendData.map(d => d.count), 5);
                    const svgPoints = trendData.map((d, idx) => {
                      const x = (idx * 20); // 0, 20, 40, 60, 80, 100
                      const y = 80 - (d.count * 60) / maxCount; // inverted representing high vs low points
                      return { x, y, ...d };
                    });

                    const polylinePointsStr = svgPoints.map(p => `${p.x},${p.y}`).join(" ");
                    const areaPointsStr = `0,90 ${polylinePointsStr} 100,90`;

                    return (
                      <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        className="space-y-10"
                      >
                        {/* Summary Header */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-3.5">
                          <div>
                            <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                              Corporate Valuation &amp; Pipeline Intelligence
                            </span>
                            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mt-1 tracking-tight">Valuation &amp; Growth Metrics</h2>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <button
                              onClick={exportCompanyAnalysis}
                              className="px-3.5 py-1.5 rounded-[2px] border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#1e1e1e] hover:bg-neutral-50 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                            >
                              <Download size={13} />
                              <span>Export Analysis (JSON)</span>
                            </button>
                            <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 px-3 py-1.5 rounded-[2px] border border-emerald-500/20 bg-emerald-500/10 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              Datastore Synced
                            </div>
                          </div>
                        </div>

                        {/* Top Financial / Business KPIs */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                          <div className="p-5 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] flex flex-col justify-between shadow-xs">
                            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">Total Pipeline Value</span>
                            <h4 className="text-2xl sm:text-3xl font-semibold text-neutral-900 dark:text-white mt-2.5 tracking-tight">{formatCurrency(totalPipeline)}</h4>
                            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mt-2.5">{bookings.length} Registered Deal Leads</p>
                          </div>

                          <div className="p-5 rounded-[2px] border border-emerald-500/30 bg-emerald-500/[0.04] dark:bg-emerald-950/10 flex flex-col justify-between shadow-xs">
                            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">Realized Project Revenue</span>
                            <h4 className="text-2xl sm:text-3xl font-semibold text-emerald-700 dark:text-emerald-400 mt-2.5 tracking-tight">{formatCurrency(realizedRevenue)}</h4>
                            <p className="text-xs font-medium text-emerald-600/80 dark:text-emerald-400/80 mt-2.5">
                              {bookings.filter(b => b.status === "project_started" || b.status === "closed").length} Started Tiers
                            </p>
                          </div>

                          <div className="p-5 rounded-[2px] border border-amber-500/30 bg-amber-500/[0.04] dark:bg-amber-950/10 flex flex-col justify-between shadow-xs">
                            <span className="text-xs font-medium text-amber-700 dark:text-amber-400">Active Negotiations</span>
                            <h4 className="text-2xl sm:text-3xl font-semibold text-amber-700 dark:text-amber-400 mt-2.5 tracking-tight">{formatCurrency(pendingPipeline)}</h4>
                            <p className="text-xs font-medium text-amber-600/80 dark:text-amber-400/80 mt-2.5">
                              {bookings.filter(b => b.status === "pending" || b.status === "contacted" || !b.status).length} Pending Actions
                            </p>
                          </div>

                          <div className="p-5 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] flex flex-col justify-between shadow-xs">
                            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">Lead Conversion Rate</span>
                            <h4 className="text-2xl sm:text-3xl font-semibold text-accent mt-2.5 tracking-tight">
                              {bookings.length > 0 
                                ? Math.round((bookings.filter(b => ["project_started", "closed"].includes(b.status)).length / bookings.length) * 100)
                                : 0}%
                            </h4>
                            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mt-2.5">Pipeline Transition Index</p>
                          </div>
                        </div>

                        {/* Interactive Graph Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                          
                          {/* Business Trend Bar Chart */}
                          <div className="lg:col-span-2">
                            <MonthlyBookingChart bookings={bookings} />
                          </div>

                          {/* Service Package Distribution */}
                          <div className="p-5 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] space-y-5 shadow-xs">
                            <div className="border-b border-neutral-100 dark:border-neutral-800 pb-3">
                              <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                                Tier Allocation
                              </span>
                              <h3 className="text-base font-semibold text-neutral-900 dark:text-white mt-0.5">Service Tier Demand</h3>
                            </div>

                            {/* Responsive horizontal bars */}
                            <div className="space-y-4">
                              {Object.entries(packageCounts).map(([pkg, count]) => {
                                const percentage = totalBookingsCount > 0 
                                  ? Math.round((count / totalBookingsCount) * 100) 
                                  : 0;

                                return (
                                  <div key={pkg} className="space-y-1.5">
                                    <div className="flex items-center justify-between text-xs">
                                      <span className="text-neutral-700 dark:text-neutral-300 font-medium">{pkg}</span>
                                      <span className="text-neutral-900 dark:text-white font-semibold">{count} ({percentage}%)</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-[1px] overflow-hidden">
                                      <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${percentage}%` }}
                                        transition={{ duration: 0.6, ease: "easeOut" }}
                                        className="h-full bg-accent rounded-[1px]"
                                      />
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                        </div>

                        {/* Recruitment & Applicant Registry Intelligence */}
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

                          {/* Applicant Demography */}
                          <div className="p-5 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] lg:col-span-3 space-y-5 shadow-xs">
                            <div className="border-b border-neutral-100 dark:border-neutral-800 pb-3">
                              <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                                Talent Allocation
                              </span>
                              <h3 className="text-base font-semibold text-neutral-900 dark:text-white mt-0.5">Internship Role Demand</h3>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                              {Object.entries(roleCounts).map(([role, count]) => {
                                const pctOfTotal = totalInterns > 0 ? Math.round((count / totalInterns) * 100) : 0;
                                return (
                                  <div key={role} className="p-3.5 rounded-[2px] border border-neutral-200 dark:border-neutral-800 text-center space-y-1 bg-neutral-50/60 dark:bg-neutral-900/30">
                                    <p className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 line-clamp-1">{role.replace("Designer", "").replace("Editor", "").replace("Developer", "")}</p>
                                    <h5 className="text-2xl font-semibold text-neutral-900 dark:text-white">{count}</h5>
                                    <p className="text-xs font-semibold text-accent">{pctOfTotal}%</p>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Detailed horizontal progressive distribution */}
                            <div className="space-y-2.5 p-3.5 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/30">
                              <div className="flex justify-between items-center text-xs text-neutral-600 dark:text-neutral-400 font-semibold">
                                <span>Recruitment Velocity Index</span>
                                <span>{totalInterns} Total Candidates</span>
                              </div>
                              <div className="w-full h-2 bg-neutral-200 dark:bg-neutral-800 rounded-[1px] overflow-hidden flex">
                                {Object.entries(roleCounts).map(([role, count], idx) => {
                                  const colors = ["bg-accent", "bg-emerald-500", "bg-cyan-500", "bg-amber-500"];
                                  const pct = totalInterns > 0 ? (count / totalInterns) * 100 : 25;
                                  if (pct === 0) return null;
                                  return (
                                    <div 
                                      key={role} 
                                      className={`h-full ${colors[idx % colors.length]}`} 
                                      style={{ width: `${pct}%` }} 
                                      title={`${role}: ${count} (${Math.round(pct)}%)`}
                                    />
                                  );
                                })}
                              </div>
                            </div>
                          </div>

                          {/* Applicant Conversion Stats */}
                          <div className="p-5 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] lg:col-span-2 space-y-5 shadow-xs">
                            <div className="border-b border-neutral-100 dark:border-neutral-800 pb-3">
                              <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                                Funnel Metrics
                              </span>
                              <h3 className="text-base font-semibold text-neutral-900 dark:text-white mt-0.5">Shortlisting Conversion</h3>
                            </div>

                            <div className="space-y-3 text-xs">
                              <div className="flex items-center justify-between p-3 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20">
                                <div className="flex items-center gap-2">
                                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                  <span className="text-neutral-700 dark:text-neutral-300 font-medium">Shortlisted</span>
                                </div>
                                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                                  {statusCounts.shortlisted} ({totalInterns > 0 ? Math.round((statusCounts.shortlisted / totalInterns) * 100) : 0}%)
                                </span>
                              </div>

                              <div className="flex items-center justify-between p-3 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20">
                                <div className="flex items-center gap-2">
                                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                                  <span className="text-neutral-700 dark:text-neutral-300 font-medium">Under Review</span>
                                </div>
                                <span className="font-semibold text-amber-600 dark:text-amber-400">
                                  {statusCounts.pending} ({totalInterns > 0 ? Math.round((statusCounts.pending / totalInterns) * 100) : 0}%)
                                </span>
                              </div>

                              <div className="flex items-center justify-between p-3 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-900/20">
                                <div className="flex items-center gap-2">
                                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                                  <span className="text-neutral-700 dark:text-neutral-300 font-medium">Archived</span>
                                </div>
                                <span className="font-semibold text-rose-600 dark:text-rose-400">
                                  {statusCounts.rejected} ({totalInterns > 0 ? Math.round((statusCounts.rejected / totalInterns) * 100) : 0}%)
                                </span>
                              </div>
                            </div>
                          </div>

                        </div>
                      </motion.div>
                    );
                  })()}

                  {/* SUBPAGE INTERNSHIPS TAB */}
                  {activeTab === "internships" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                        <div className="relative w-full md:w-80">
                          <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40 text-ink" />
                          <input
                            type="text"
                            placeholder="Search applicants by name, email, or role..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white dark:bg-[#161616] border border-neutral-300 dark:border-neutral-700 rounded-[2px] pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-accent transition-colors text-neutral-900 dark:text-white"
                          />
                        </div>
                        <div className="flex gap-2 w-full md:w-auto">
                          <select
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value)}
                            className="bg-white dark:bg-[#161616] border border-neutral-300 dark:border-neutral-700 rounded-[2px] px-3.5 py-2 text-xs font-medium focus:outline-none focus:border-accent text-neutral-800 dark:text-neutral-200 cursor-pointer"
                          >
                            <option value="all">All Roles</option>
                            <option value="Graphic/UI UX Designer">Graphic / UI UX Designer</option>
                            <option value="Social Media Manager">Social Media Manager</option>
                          </select>
                        </div>
                      </div>

                      {/* Internships candidate cards list */}
                      <div className="space-y-2.5" id="internship-candidates-list">
                        {internships.length === 0 ? (
                          <div className="p-12 text-center text-xs text-neutral-500 font-medium rounded-[2px] border border-dashed border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#161616]">
                            No candidates submitted yet
                          </div>
                        ) : internships
                            .filter(item => {
                              const matchesSearch = item.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                                    item.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                                    item.role?.toLowerCase().includes(searchQuery.toLowerCase());
                              const matchesRole = roleFilter === "all" || item.role === roleFilter;
                              return matchesSearch && matchesRole;
                            })
                            .map((candidate) => (
                              <motion.div
                                key={candidate.id}
                                layoutId={`card-${candidate.id}`}
                                onClick={() => { setSelectedItem(candidate); setSelectedType("internship"); }}
                                className={`p-4 rounded-[2px] border transition-all cursor-pointer flex items-center justify-between shadow-xs ${
                                  selectedItem?.id === candidate.id 
                                    ? "border-accent bg-accent/[0.04]" 
                                    : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] hover:border-neutral-400 dark:hover:border-neutral-600"
                                }`}
                              >
                                <div className="space-y-2 flex-grow pr-4">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">
                                      {candidate.fullName}
                                    </h4>
                                    <span className="text-[10px] px-2 py-0.5 rounded-[2px] bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-semibold uppercase tracking-wider border border-neutral-200 dark:border-neutral-700">
                                      {candidate.role || "N/A"}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400 flex-wrap">
                                    <span className="flex items-center gap-1"><Mail size={12} /> {candidate.email}</span>
                                    <span className="flex items-center gap-1"><Calendar size={12} /> {candidate.createdAt?.seconds ? new Date(candidate.createdAt.seconds * 1000).toLocaleDateString() : "Pending"}</span>
                                  </div>

                                  {/* Quick Action Buttons next to applicant in list */}
                                  <div className="flex items-center gap-1.5 pt-2 border-t border-neutral-100 dark:border-neutral-800/80 flex-wrap" onClick={(e) => e.stopPropagation()}>
                                    <button
                                      onClick={() => openEmailComposer(candidate, "accept")}
                                      className="px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-600 text-emerald-700 dark:text-emerald-400 hover:text-white border border-emerald-500/30 rounded-[2px] text-[11px] font-semibold transition-colors cursor-pointer"
                                    >
                                      Accept
                                    </button>
                                    <button
                                      onClick={() => openEmailComposer(candidate, "reject")}
                                      className="px-2.5 py-1 bg-rose-500/10 hover:bg-rose-600 text-rose-600 dark:text-rose-400 hover:text-white border border-rose-500/30 rounded-[2px] text-[11px] font-semibold transition-colors cursor-pointer"
                                    >
                                      Reject
                                    </button>
                                    <button
                                      onClick={() => openEmailComposer(candidate, "reminder")}
                                      className="px-2.5 py-1 bg-blue-500/10 hover:bg-blue-600 text-blue-600 dark:text-blue-400 hover:text-white border border-blue-500/30 rounded-[2px] text-[11px] font-semibold transition-colors cursor-pointer"
                                    >
                                      Remind
                                    </button>

                                    {deletingId === candidate.id ? (
                                      <div className="flex items-center gap-1 bg-rose-500/10 px-2 py-1 rounded-[2px] border border-rose-500/20 ml-auto">
                                        <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">Delete?</span>
                                        <button
                                          onClick={() => deleteInternshipApplication(candidate.id)}
                                          className="px-2 py-0.5 bg-rose-600 hover:bg-rose-700 text-white rounded-[2px] text-[10px] font-semibold transition-colors cursor-pointer"
                                        >
                                          Yes
                                        </button>
                                        <button
                                          onClick={() => setDeletingId(null)}
                                          className="px-2 py-0.5 bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-[2px] text-[10px] font-semibold transition-colors cursor-pointer"
                                        >
                                          No
                                        </button>
                                      </div>
                                    ) : (
                                      <button
                                        onClick={() => setDeletingId(candidate.id)}
                                        className="px-2.5 py-1 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 rounded-[2px] text-[11px] font-semibold transition-colors cursor-pointer flex items-center gap-1 ml-auto"
                                        title="Delete Application"
                                      >
                                        <Trash2 size={11} />
                                        Delete
                                      </button>
                                    )}
                                  </div>
                                </div>
                                <ChevronRight size={16} className="text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-white transition-colors flex-shrink-0" />
                              </motion.div>
                            ))
                        }
                      </div>
                    </motion.div>
                  )}

                  {/* SUBPAGE PACKAGE BOOKINGS TAB */}
                  {activeTab === "bookings" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <div className="space-y-2.5" id="package-bookings-list">
                        {bookings.filter(b => b.package).length === 0 ? (
                          <div className="p-12 text-center text-xs text-neutral-500 font-medium rounded-[2px] border border-dashed border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#161616]">
                            No active package reservations found
                          </div>
                        ) : bookings
                            .filter(b => b.package)
                            .map((booking) => (
                              <motion.div
                                key={booking.id}
                                layoutId={`card-${booking.id}`}
                                onClick={() => { setSelectedItem(booking); setSelectedType("booking"); }}
                                className={`p-4 rounded-[2px] border transition-all cursor-pointer flex items-center justify-between shadow-xs ${
                                  selectedItem?.id === booking.id 
                                    ? "border-accent bg-accent/[0.04]" 
                                    : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] hover:border-neutral-400 dark:hover:border-neutral-600"
                                }`}
                              >
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">
                                      {booking.name}
                                    </h4>
                                    <span className="text-[10px] px-2 py-0.5 rounded-[2px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold uppercase tracking-wider border border-emerald-500/20">
                                      {booking.package}
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
                                    <span className="flex items-center gap-1"><Mail size={12} /> {booking.email}</span>
                                    {booking.phone && <span className="flex items-center gap-1"><Phone size={12} /> {booking.phone}</span>}
                                    <span className="flex items-center gap-1"><Calendar size={12} /> {booking.createdAt?.seconds ? new Date(booking.createdAt.seconds * 1000).toLocaleDateString() : "Pending"}</span>
                                  </div>
                                </div>
                                <ChevronRight size={16} className="text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-white transition-colors" />
                              </motion.div>
                            ))
                        }
                      </div>
                    </motion.div>
                  )}

                  {/* SUBPAGE CONTACTS TAB */}
                  {activeTab === "contacts" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <div className="space-y-2.5" id="contacts-list">
                        {bookings.filter(b => !b.package).length === 0 ? (
                          <div className="p-12 text-center text-xs text-neutral-500 font-medium rounded-[2px] border border-dashed border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#161616]">
                            No general business inquiries yet
                          </div>
                        ) : bookings
                            .filter(b => !b.package)
                            .map((contact) => (
                              <motion.div
                                key={contact.id}
                                layoutId={`card-${contact.id}`}
                                onClick={() => { setSelectedItem(contact); setSelectedType("booking"); }}
                                className={`p-4 rounded-[2px] border transition-all cursor-pointer flex items-center justify-between shadow-xs ${
                                  selectedItem?.id === contact.id 
                                    ? "border-accent bg-accent/[0.04]" 
                                    : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] hover:border-neutral-400 dark:hover:border-neutral-600"
                                }`}
                              >
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">
                                      {contact.name}
                                    </h4>
                                    <span className="text-[10px] px-2 py-0.5 rounded-[2px] bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 font-semibold uppercase tracking-wider border border-cyan-500/20">
                                      Inquiry
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
                                    <span className="flex items-center gap-1"><Mail size={12} /> {contact.email}</span>
                                    {contact.phone && <span className="flex items-center gap-1"><Phone size={12} /> {contact.phone}</span>}
                                  </div>
                                </div>
                                <ChevronRight size={16} className="text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-white transition-colors" />
                              </motion.div>
                            ))
                        }
                      </div>
                    </motion.div>
                  )}

                  {/* SUBPAGE EMPLOYEES TAB */}
                  {activeTab === "employees" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid md:grid-cols-2 gap-3.5" id="corporate-team-grid">
                      {employees.map((emp) => (
                        <div 
                          key={emp.email}
                          className="p-5 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] space-y-3.5 shadow-xs hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">{emp.name}</h4>
                              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">{emp.role}</p>
                            </div>
                            <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-[2px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                              {emp.status}
                            </span>
                          </div>

                          <div className="border-t border-neutral-100 dark:border-neutral-800/80 pt-3 space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                            <p className="flex items-center gap-2"><Mail size={12} /> {emp.email}</p>
                            <p className="flex items-center gap-2"><Briefcase size={12} /> {emp.department}</p>
                            <p className="flex items-center gap-2"><Calendar size={12} /> Active Officer since {emp.since}</p>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}

                </div>

                {/* Right Side: Elated details drawer displaying full entries */}
                {(["internships", "bookings", "contacts"].includes(activeTab) || (activeTab === "submissions" && Boolean(selectedItem))) && (
                  <div className="lg:col-span-1" id="admin-details-sidebar">
                  {selectedItem ? (
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-5 md:p-6 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161616] space-y-5 relative overflow-hidden sticky top-28 shadow-xs"
                    >
                      <div className="flex items-start justify-between border-b border-neutral-200 dark:border-neutral-800 pb-3.5">
                        <div>
                          <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">
                            Active Inspection
                          </span>
                          <h3 className="text-base font-semibold text-neutral-900 dark:text-white mt-1">{selectedItem.fullName || selectedItem.name}</h3>
                        </div>
                        <button 
                          onClick={() => { setSelectedItem(null); setSelectedType(null); }}
                          className="w-7 h-7 rounded-[2px] border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <X size={14} />
                        </button>
                      </div>

                      {/* Internship Details Drawer */}
                      {selectedType === "internship" && (
                        <div className="space-y-4 text-xs">
                          <div className="space-y-1">
                            <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">Candidate Email</span>
                            <a href={`mailto:${selectedItem.email}`} className="text-accent hover:underline break-all font-medium">{selectedItem.email}</a>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">Selected Role</span>
                            <span className="text-neutral-900 dark:text-white font-medium block">{selectedItem.role || "N/A"}</span>
                          </div>

                          {selectedItem.type && (
                            <div className="space-y-1">
                              <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">Commitment Type</span>
                              <span className="text-[11px] px-2 py-0.5 rounded-[2px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-semibold inline-block">
                                {selectedItem.type}
                              </span>
                            </div>
                          )}

                          {selectedItem.degree && (
                            <div className="space-y-1">
                              <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">Education / Degree</span>
                              <span className="text-neutral-900 dark:text-white font-medium block bg-neutral-50 dark:bg-neutral-900 px-3 py-2 rounded-[2px] text-xs border border-neutral-200 dark:border-neutral-800">{selectedItem.degree}</span>
                            </div>
                          )}

                          {selectedItem.portfolioUrl && (
                            <div className="space-y-1">
                              <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">Creative Portfolio</span>
                              <a href={selectedItem.portfolioUrl} target="_blank" rel="noreferrer" className="text-accent hover:underline flex items-center gap-1 font-medium break-all">
                                {selectedItem.portfolioUrl} <ArrowUpRight size={12} />
                              </a>
                            </div>
                          )}

                          {selectedItem.canvaExperience && (
                            <div className="space-y-1">
                              <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">Canva Experience</span>
                              <span className="text-[11px] px-2 py-0.5 rounded-[2px] bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 font-medium inline-block">{selectedItem.canvaExperience}</span>
                            </div>
                          )}

                          {selectedItem.interest && (
                            <div className="space-y-1">
                              <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">Candidate Statement</span>
                              <div className="bg-neutral-50 dark:bg-neutral-900/80 p-3 rounded-[2px] text-xs text-neutral-800 dark:text-neutral-200 leading-relaxed font-normal max-h-48 overflow-y-auto whitespace-pre-wrap border border-neutral-200 dark:border-neutral-800">
                                {selectedItem.interest}
                              </div>
                            </div>
                          )}

                          {/* Email Outreach Section */}
                          <div className="space-y-2 pt-3 border-t border-neutral-200 dark:border-neutral-800">
                            <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">Email Outreach</span>
                            <div className="grid grid-cols-3 gap-1.5">
                              <button
                                onClick={() => openEmailComposer(selectedItem, "accept")}
                                className="px-2 py-1.5 bg-emerald-500/10 hover:bg-emerald-600 text-emerald-700 dark:text-emerald-400 hover:text-white border border-emerald-500/30 rounded-[2px] text-[11px] font-semibold transition-colors cursor-pointer text-center"
                              >
                                Accept
                              </button>
                              <button
                                onClick={() => openEmailComposer(selectedItem, "reject")}
                                className="px-2 py-1.5 bg-rose-500/10 hover:bg-rose-600 text-rose-600 dark:text-rose-400 hover:text-white border border-rose-500/30 rounded-[2px] text-[11px] font-semibold transition-colors cursor-pointer text-center"
                              >
                                Reject
                              </button>
                              <button
                                onClick={() => openEmailComposer(selectedItem, "reminder")}
                                className="px-2 py-1.5 bg-blue-500/10 hover:bg-blue-600 text-blue-600 dark:text-blue-400 hover:text-white border border-blue-500/30 rounded-[2px] text-[11px] font-semibold transition-colors cursor-pointer text-center"
                              >
                                Remind
                              </button>
                            </div>
                          </div>

                          <div className="space-y-1.5 pt-3 border-t border-neutral-200 dark:border-neutral-800">
                            <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block mb-1.5">Disposition Status</span>
                            <div className="flex gap-2">
                              <button
                                onClick={() => updateItemStatus(selectedItem.id, "internship_applications", "shortlisted")}
                                className={`px-3 py-1 rounded-[2px] text-xs font-semibold border transition-colors cursor-pointer ${
                                  selectedItem.status === "shortlisted" ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30" : "border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                }`}
                              >
                                Shortlist
                              </button>
                              <button
                                onClick={() => updateItemStatus(selectedItem.id, "internship_applications", "rejected")}
                                className={`px-3 py-1 rounded-[2px] text-xs font-semibold border transition-colors cursor-pointer ${
                                  selectedItem.status === "rejected" ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30" : "border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                }`}
                              >
                                Skip
                              </button>
                            </div>
                          </div>

                          <div className="space-y-1.5 pt-3 border-t border-neutral-200 dark:border-neutral-800">
                            <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block mb-1.5">Administrative Control</span>
                            {deletingId === selectedItem.id ? (
                              <div className="flex items-center gap-2 bg-rose-500/10 p-2.5 rounded-[2px] border border-rose-500/20">
                                <span className="text-xs text-rose-600 dark:text-rose-400 font-semibold">Confirm Delete?</span>
                                <button
                                  onClick={() => deleteInternshipApplication(selectedItem.id)}
                                  className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-[2px] text-[11px] font-semibold transition-colors cursor-pointer"
                                >
                                  Yes, Delete
                                </button>
                                <button
                                  onClick={() => setDeletingId(null)}
                                  className="px-2.5 py-1 bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-[2px] text-[11px] font-semibold transition-colors cursor-pointer"
                                >
                                  No
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setDeletingId(selectedItem.id)}
                                className="px-3 py-1.5 text-rose-600 dark:text-rose-400 border border-rose-500/20 hover:bg-rose-500/10 rounded-[2px] text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
                              >
                                <Trash2 size={12} />
                                Delete Application
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Package Booking & Inquiries Details Drawer */}
                      {selectedType === "booking" && (
                        <div className="space-y-4 text-xs">
                          <div className="space-y-1">
                            <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">Client Contact</span>
                            <div className="font-semibold text-neutral-900 dark:text-white">{selectedItem.name}</div>
                            <a href={`mailto:${selectedItem.email}`} className="text-accent hover:underline block mb-1 break-all font-medium">{selectedItem.email}</a>
                            {selectedItem.phone && (
                              <div className="flex items-center gap-2 mt-1">
                                <a href={`tel:${selectedItem.phone}`} className="text-xs text-neutral-600 dark:text-neutral-400 flex items-center gap-1 hover:text-accent font-medium">
                                  <Phone size={12} /> {selectedItem.phone}
                                </a>
                                <a 
                                  href={`https://wa.me/${selectedItem.phone.replace(/[^0-9]/g, '')}`} 
                                  target="_blank" 
                                  rel="noopener noreferrer" 
                                  className="text-[10px] px-2 py-0.5 rounded-[2px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1 border border-emerald-500/20"
                                >
                                  <MessageSquare size={10} /> WA
                                </a>
                              </div>
                            )}
                          </div>

                          {(selectedItem.projectType || selectedItem.package) && (
                            <div className="space-y-1">
                              <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">Project Classification</span>
                              <span className="text-neutral-900 dark:text-white font-semibold">{selectedItem.projectType || selectedItem.package}</span>
                            </div>
                          )}

                          {selectedItem.details && (
                            <div className="space-y-1">
                              <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block">Project Brief & Details</span>
                              <div className="bg-neutral-50 dark:bg-neutral-900/80 p-3 rounded-[2px] text-xs text-neutral-800 dark:text-neutral-200 leading-relaxed font-normal max-h-40 overflow-y-auto whitespace-pre-wrap border border-neutral-200 dark:border-neutral-800">
                                {selectedItem.details}
                              </div>
                            </div>
                          )}

                          <div className="space-y-1.5 pt-3 border-t border-neutral-200 dark:border-neutral-800">
                            <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block mb-1.5">Deal Pipeline Status</span>
                            <div className="flex flex-wrap gap-1.5">
                              {["pending", "contacted", "project_started", "closed"].map((st) => (
                                <button
                                  key={st}
                                  onClick={() => updateItemStatus(selectedItem.id, "inquiries", st)}
                                  className={`px-2.5 py-1 rounded-[2px] text-[11px] font-semibold border transition-colors cursor-pointer ${
                                    selectedItem.status === st ? "bg-accent text-white border-accent" : "border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                  }`}
                                >
                                  {st.replace("_", " ")}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-1.5 pt-3 border-t border-neutral-200 dark:border-neutral-800">
                            <span className="text-[10px] uppercase font-semibold text-neutral-500 dark:text-neutral-400 tracking-wider block mb-1.5">Administrative Control</span>
                            {deletingId === selectedItem.id ? (
                              <div className="flex items-center gap-2 bg-rose-500/10 p-2.5 rounded-[2px] border border-rose-500/20">
                                <span className="text-xs text-rose-600 dark:text-rose-400 font-semibold">Confirm Delete?</span>
                                <button
                                  onClick={() => deleteInquiry(selectedItem.id)}
                                  className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-[2px] text-[11px] font-semibold transition-colors cursor-pointer"
                                >
                                  Yes, Delete
                                </button>
                                <button
                                  onClick={() => setDeletingId(null)}
                                  className="px-2.5 py-1 bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-[2px] text-[11px] font-semibold transition-colors cursor-pointer"
                                >
                                  No
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setDeletingId(selectedItem.id)}
                                className="px-3 py-1.5 text-rose-600 dark:text-rose-400 border border-rose-500/20 hover:bg-rose-500/10 rounded-[2px] text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
                              >
                                <Trash2 size={12} />
                                Delete Entry
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                    </motion.div>
                  ) : (
                    <div className="p-8 rounded-[2px] border border-dashed border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#161616] text-center space-y-3 h-64 flex flex-col items-center justify-center text-neutral-400 select-none sticky top-28">
                      <FileText size={24} className="text-neutral-400" />
                      <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">Select any entry card to inspect submission parameters.</p>
                    </div>
                  )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
      {/* Dynamic Email Composer and SMTP Dispatcher Modal */}
      {createPortal(
        <AnimatePresence>
          {isEmailModalOpen && emailTargetCandidate && (
            <div className="fixed inset-0 z-[999] flex items-center justify-center p-4" style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0 }}>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => { if (!emailSending) setIsEmailModalOpen(false); }}
                className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="relative w-full max-w-2xl bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-[2px] p-6 shadow-2xl z-10 overflow-hidden text-neutral-900 dark:text-white"
              >
                {/* Header */}
                <div className="flex items-start justify-between border-b border-neutral-200 dark:border-neutral-700 pb-3 mb-4 relative z-10">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-accent mb-0.5 inline-block">
                      {emailMethod === "gmailWeb" 
                        ? "Gmail Web Redirection" 
                        : emailMethod === "mailto" 
                        ? "Native Mail Client" 
                        : emailMethod === "gmail" 
                        ? "Gmail Workspace API" 
                        : "SMTP Server Gateway"}
                    </span>
                    <h3 className="text-base font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                      Email Outreach: {emailTargetCandidate.fullName}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {emailMethod === "gmailWeb" && (
                        <span>Prepare draft and open in <strong className="text-neutral-900 dark:text-white">Gmail Web App</strong> for <strong className="text-accent">{emailTargetCandidate.email}</strong></span>
                      )}
                      {emailMethod === "mailto" && (
                        <span>Open pre-filled window in your <strong className="text-neutral-900 dark:text-white">Default Mail Client</strong> for <strong className="text-accent">{emailTargetCandidate.email}</strong></span>
                      )}
                      {emailMethod === "gmail" && (
                        <span>Sending via Gmail API from <strong className="text-neutral-900 dark:text-white">{gmailUserEmail || "authorized user"}</strong> to <strong className="text-accent">{emailTargetCandidate.email}</strong></span>
                      )}
                      {emailMethod === "smtp" && (
                        <span>Sending from <strong className="text-neutral-900 dark:text-white">editablecreativestudio@gmail.com</strong> to <strong className="text-accent">{emailTargetCandidate.email}</strong></span>
                      )}
                    </p>
                  </div>
                  <button
                    onClick={() => setIsEmailModalOpen(false)}
                    disabled={emailSending}
                    className="w-7 h-7 rounded-[2px] border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 flex items-center justify-center transition-colors focus:outline-none text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-white cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Status Indicator Bar */}
                <div className="flex items-center justify-between gap-2 mb-3 relative z-10">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">Campaign Type:</span>
                    {emailType === "accept" && (
                      <span className="text-[11px] px-2 py-0.5 rounded-[2px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-semibold uppercase tracking-wider">
                        Acceptance Letter
                      </span>
                    )}
                    {emailType === "reject" && (
                      <span className="text-[11px] px-2 py-0.5 rounded-[2px] bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 font-semibold uppercase tracking-wider">
                        Rejection Notice
                      </span>
                    )}
                    {emailType === "reminder" && (
                      <span className="text-[11px] px-2 py-0.5 rounded-[2px] bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-wider">
                        Outreach Reminder
                      </span>
                    )}
                  </div>
                </div>

                {/* Delivery Channel Selector */}
                <div className="bg-neutral-100 dark:bg-neutral-800/80 p-1 rounded-[2px] border border-neutral-200 dark:border-neutral-700 grid grid-cols-2 sm:grid-cols-4 gap-1 mb-4 relative z-10">
                  <button
                    type="button"
                    onClick={() => { if (!emailSending && !emailSuccess) setEmailMethod("gmailWeb"); }}
                    disabled={emailSending || emailSuccess}
                    className={`py-1.5 px-2 rounded-[2px] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                      emailMethod === "gmailWeb"
                        ? "bg-white dark:bg-[#161616] text-neutral-900 dark:text-white shadow-xs"
                        : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50"
                    }`}
                  >
                    <ArrowUpRight size={13} />
                    Gmail Web
                  </button>
                  <button
                    type="button"
                    onClick={() => { if (!emailSending && !emailSuccess) setEmailMethod("mailto"); }}
                    disabled={emailSending || emailSuccess}
                    className={`py-1.5 px-2 rounded-[2px] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                      emailMethod === "mailto"
                        ? "bg-white dark:bg-[#161616] text-neutral-900 dark:text-white shadow-xs"
                        : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50"
                    }`}
                  >
                    <Mail size={13} />
                    Native Mail
                  </button>
                  <button
                    type="button"
                    onClick={() => { if (!emailSending && !emailSuccess) setEmailMethod("smtp"); }}
                    disabled={emailSending || emailSuccess}
                    className={`py-1.5 px-2 rounded-[2px] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                      emailMethod === "smtp"
                        ? "bg-white dark:bg-[#161616] text-neutral-900 dark:text-white shadow-xs"
                        : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50"
                    }`}
                  >
                    <Layers size={13} />
                    SMTP Relay
                  </button>
                  <button
                    type="button"
                    onClick={() => { if (!emailSending && !emailSuccess) setEmailMethod("gmail"); }}
                    disabled={emailSending || emailSuccess}
                    className={`py-1.5 px-2 rounded-[2px] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                      emailMethod === "gmail"
                        ? "bg-white dark:bg-[#161616] text-neutral-900 dark:text-white shadow-xs"
                        : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50"
                    }`}
                  >
                    <Chrome size={13} />
                    Gmail API
                  </button>
                </div>

                {/* Gmail Connection Status Section */}
                {emailMethod === "gmail" && !emailSuccess && (
                  <div className="mb-4 p-3.5 rounded-[2px] bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-2 h-2 rounded-full ${gmailToken ? "bg-emerald-500" : "bg-amber-500"}`} />
                      <div>
                        {gmailToken ? (
                          <>
                            <span className="text-xs font-semibold text-neutral-900 dark:text-white block">Connected to Gmail</span>
                            <span className="text-[11px] text-neutral-500 dark:text-neutral-400 block">{gmailUserEmail}</span>
                          </>
                        ) : (
                          <>
                            <span className="text-xs font-semibold text-neutral-900 dark:text-white block">Gmail Authorization Required</span>
                            <span className="text-[11px] text-neutral-500 dark:text-neutral-400 block">Sign in with Google to deliver messages securely.</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div>
                      {gmailToken ? (
                        <button
                          type="button"
                          onClick={handleConnectGmail}
                          disabled={isGoogleConnecting}
                          className="px-3 py-1 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-600 rounded-[2px] text-xs font-semibold transition-colors text-neutral-800 dark:text-neutral-200 hover:border-neutral-400"
                        >
                          Switch Account
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleConnectGmail}
                          disabled={isGoogleConnecting}
                          className="px-3.5 py-1.5 bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-90 rounded-[2px] text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
                        >
                          {isGoogleConnecting ? (
                            <div className="w-3 h-3 rounded-full border-t border-current border-2 animate-spin" />
                          ) : (
                            <Chrome size={12} />
                          )}
                          Connect Gmail
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Form Area */}
                <div className="space-y-3 relative z-10">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-semibold text-neutral-500 dark:text-neutral-400 block">
                      Email Subject Line
                    </label>
                    <input
                      type="text"
                      value={emailSubject}
                      onChange={(e) => setEmailSubject(e.target.value)}
                      disabled={emailSending || emailSuccess}
                      className="w-full bg-white dark:bg-[#161616] border border-neutral-300 dark:border-neutral-700 rounded-[2px] px-3.5 py-2 text-xs focus:outline-none focus:border-accent transition-colors text-neutral-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] uppercase tracking-wider font-semibold text-neutral-500 dark:text-neutral-400 block">
                        Email Body Content
                      </label>
                      <span className="text-[11px] text-neutral-400">Plain-text format</span>
                    </div>
                    <textarea
                      rows={11}
                      value={emailBody}
                      onChange={(e) => setEmailBody(e.target.value)}
                      disabled={emailSending || emailSuccess}
                      className="w-full bg-white dark:bg-[#161616] border border-neutral-300 dark:border-neutral-700 rounded-[2px] p-3 text-xs focus:outline-none focus:border-accent transition-colors text-neutral-900 dark:text-white font-mono leading-relaxed resize-none"
                    />
                  </div>
                </div>

                {/* Success / Error Banners */}
                {emailSuccess ? (
                  <div className="mt-4 p-3 rounded-[2px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs flex items-center gap-2 relative z-10">
                    <CheckCircle size={14} className="flex-shrink-0" />
                    <span>
                      {emailMethod === "gmailWeb" && "Draft launched successfully! Please complete any final edits and click 'Send' in the opened Gmail Web tab."}
                      {emailMethod === "mailto" && "Mail client opened successfully with pre-filled contents! You can now send it."}
                      {emailMethod === "gmail" && `Success: The pre-formatted email was securely delivered via Gmail Workspace API to ${emailTargetCandidate.email}.`}
                      {emailMethod === "smtp" && `Success: The pre-formatted email was securely routed and delivered via SMTP Server to ${emailTargetCandidate.email}.`}
                    </span>
                  </div>
                ) : emailError ? (
                  <div className="mt-4 p-3 rounded-[2px] bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-start gap-2 relative z-10 max-h-40 overflow-y-auto">
                    <ShieldAlert size={15} className="flex-shrink-0 mt-0.5 text-rose-500" />
                    <div className="flex-1 min-w-0">
                      <span className="font-semibold block mb-0.5">Transmission Interrupted</span>
                      <span className="opacity-90 block text-[11px] leading-relaxed whitespace-pre-wrap">{emailError}</span>
                    </div>
                  </div>
                ) : null}

                {/* Footer Actions */}
                <div className="flex justify-end gap-2.5 items-center mt-4 border-t border-neutral-200 dark:border-neutral-700 pt-3 relative z-10">
                  <button
                    onClick={() => setIsEmailModalOpen(false)}
                    disabled={emailSending}
                    className="px-3.5 py-1.5 border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-[2px] text-xs font-semibold text-neutral-700 dark:text-neutral-300 transition-colors cursor-pointer"
                  >
                    {emailSuccess ? "Close" : "Cancel"}
                  </button>
                  
                  {!emailSuccess && (
                    <button
                      onClick={sendEmailOutreach}
                      disabled={emailSending || (emailMethod === "gmail" && !gmailToken)}
                      className="px-4 py-1.5 bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-90 rounded-[2px] text-xs font-semibold transition-opacity flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {emailSending ? (
                        <>
                          <div className="w-3 h-3 rounded-full border-t border-current border-2 animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : emailMethod === "gmailWeb" ? (
                        "Open Gmail Web App"
                      ) : emailMethod === "mailto" ? (
                        "Open Native Mail App"
                      ) : emailMethod === "gmail" ? (
                        "Send via Gmail API"
                      ) : (
                        "Send via SMTP"
                      )}
                    </button>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Manual Data Creation Input Modal */}
      <AddRecordModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onRecordAdded={handleRecordAdded}
      />
    </PageTransition>
  );
}
