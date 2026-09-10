import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import PageTransition from "../components/PageTransition";
import { User, Package, Settings, LogOut, ChevronRight, Chrome } from "lucide-react";
import { cn } from "@/lib/utils";
import { auth, db, handleFirestoreError, OperationType } from "@/lib/firebase";
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  signOut,
  User as FirebaseUser 
} from "firebase/auth";
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  orderBy 
} from "firebase/firestore";

export default function Profile() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const projectsPath = 'projects';
    const qProjects = query(
      collection(db, projectsPath), 
      where("clientId", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribeProjects = onSnapshot(qProjects, (snapshot) => {
      setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, projectsPath);
    });

    return () => unsubscribeProjects();
  }, [user]);

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  const handleLogout = () => signOut(auth);

  if (loading) return null;

  if (!user) {
    return (
      <PageTransition>
        <div className="min-h-screen pt-32 pb-24 flex items-center justify-center px-4">
          <div className="w-full max-w-md p-8 sm:p-12 rounded-[28px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] space-y-8 text-center relative shadow-xl">
            
            <header className="space-y-3">
              <span className="apple-badge mx-auto">
                <User size={12} className="text-[#ff5500]" />
                <span>Client Access</span>
              </span>
              <h1 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tight">Welcome Back.</h1>
              <p className="text-sm text-muted">Sign in with your verified Google account to manage active deliverables, invoices, and brand kits.</p>
            </header>

            <button 
              onClick={handleLogin}
              className="apple-pill-btn w-full py-3.5 text-sm font-medium flex items-center justify-center gap-3 cursor-pointer"
            >
              <Chrome size={18} />
              <span>Continue with Google</span>
            </button>

            <p className="text-xs text-center text-muted leading-relaxed font-normal">
              Authorized clients have exclusive dashboard access. Need support? Email us at <a href="mailto:editablecreativestudio@gmail.com" className="text-[#ff5500] hover:underline">editablecreativestudio@gmail.com</a>.
            </p>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen pt-28 md:pt-36 pb-24 w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12 border-b border-black/[0.06] dark:border-white/[0.08] pb-8">
          <div className="space-y-2">
            <span className="apple-badge">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Client Dashboard</span>
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-ink">
              Hi, {user.displayName?.split(' ')[0] || 'Client'}.
            </h1>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-black/10 dark:border-white/15 text-muted hover:text-rose-500 hover:border-rose-500/30 text-xs font-medium transition-all cursor-pointer"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="md:col-span-2 space-y-10">
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Active Projects</h2>
                <span className="text-xs text-muted font-mono">{projects.length} Total</span>
              </div>
              
              <div className="space-y-3">
                {projects.length > 0 ? projects.map(project => (
                   <div key={project.id} className="p-6 rounded-[22px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] flex justify-between items-center group hover:border-[#ff5500]/40 transition-all cursor-pointer">
                      <div className="space-y-1.5">
                          <span className="text-[10px] uppercase font-semibold px-2.5 py-0.5 rounded-full bg-[#ff5500]/10 text-[#ff5500]">
                            {project.status?.replace('_', ' ')}
                          </span>
                          <h3 className="text-xl font-semibold text-ink group-hover:text-[#ff5500] transition-colors">{project.title}</h3>
                          <p className="text-xs text-muted">{project.description || "Studio design & development package"}</p>
                      </div>
                      <ChevronRight size={20} className="text-muted group-hover:text-[#ff5500] group-hover:translate-x-1 transition-all" />
                   </div>
                )) : (
                  <div className="p-8 rounded-[24px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] text-center space-y-2">
                    <Package className="w-8 h-8 text-muted mx-auto" />
                    <p className="text-sm font-medium text-ink">No active projects yet</p>
                    <p className="text-xs text-muted">Book a package to start your creative deliverables with us.</p>
                  </div>
                )}
              </div>
            </section>

             <section className="space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Recent Invoices</h2>
              <div className="p-6 rounded-[24px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] space-y-3">
                 {invoices.length > 0 ? invoices.map((inv) => (
                    <div key={inv.id} className="py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-black/[0.06] dark:border-white/[0.08] last:border-0 group cursor-pointer">
                        <div className="flex gap-3 items-center">
                            <span className="text-xs font-mono text-muted">#{inv.id.slice(0,6)}</span>
                            <span className="text-sm font-medium text-ink">{inv.description}</span>
                        </div>
                        <div className="flex gap-5 items-center w-full sm:w-auto justify-between">
                            <span className="text-xs text-muted font-mono">
                              {inv.createdAt?.toDate().toLocaleDateString('en-IN')}
                            </span>
                            <span className="text-sm font-semibold font-mono text-ink">₹{inv.amount.toLocaleString('en-IN')}</span>
                            <span className={cn(
                              "text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full",
                              inv.status === 'paid' ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                            )}>{inv.status}</span>
                        </div>
                    </div>
                 )) : (
                  <p className="text-xs text-muted text-center py-4">No invoices issued yet.</p>
                 )}
              </div>
            </section>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-6">
             <div className="p-6 sm:p-8 rounded-[24px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] space-y-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">Client Account</h3>
                <div className="flex items-center gap-4">
                  <img 
                    src={user.photoURL || `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(user.email || 'user')}`} 
                    alt="" 
                    className="w-14 h-14 rounded-full object-cover border border-black/10 dark:border-white/20 bg-surface"
                    referrerPolicy="no-referrer"
                  />
                  <div className="space-y-0.5">
                      <h4 className="text-base font-semibold text-ink leading-tight">{user.displayName}</h4>
                      <p className="text-xs text-muted truncate max-w-[170px]">{user.email}</p>
                  </div>
                </div>
                <div className="pt-2">
                  <div className="text-xs text-muted bg-white dark:bg-[#1f1f21] p-3.5 rounded-[14px] border border-black/[0.04] dark:border-white/[0.06]">
                    <span className="font-semibold text-ink block mb-0.5">Verified Account</span>
                    Your profile has active access to Editable Studio deliverables.
                  </div>
                </div>
             </div>

             <div className="p-6 sm:p-8 rounded-[24px] bg-[#f5f5f7] dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">Direct Support</h3>
                <div className="space-y-3 text-sm">
                    <p className="text-xs text-muted leading-relaxed">Dedicated support for active clients. We typically respond within 2–4 hours.</p>
                    <a 
                      href="mailto:editablecreativestudio@gmail.com" 
                      className="block text-center py-2.5 rounded-full border border-black/10 dark:border-white/15 text-xs font-medium text-ink hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                    >
                        Contact Director
                    </a>
                </div>
             </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
