"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { supabase } from "@/lib/supabase";

export default function AdminDashboard() {
  const { user, role, fetchProfile } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) {
        router.push("/");
        return;
      }
      if (!user) await fetchProfile(session.user.id);
    };
    checkAuth();
  }, [user, fetchProfile, router]);

  useEffect(() => {
    // SECURITY KICKOUT: Redirect if they are logged in but NOT an admin
    if (role && role !== "admin") router.push("/");
  }, [role, router]);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0e1a] flex items-center justify-center">
        <div className="text-slate-400 text-sm">Loading admin dashboard...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0e1a] text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">
              System Admin Console — {user.full_name}
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Global Platform Controls · Administrator
            </p>
          </div>
          <button
            onClick={() =>
              useAuthStore
                .getState()
                .signOut()
                .then(() => router.push("/"))
            }
            className="text-slate-400 hover:text-white text-sm transition"
          >
            Sign out
          </button>
        </div>

        <div className="bg-[#111827] border border-slate-700/50 rounded-2xl p-8 text-center">
          <div className="text-4xl mb-4">⚙️</div>
          <h2 className="text-xl font-semibold mb-2">
            Admin console coming in Phase 7
          </h2>
          <p className="text-slate-400 text-sm">
            Auth system linked. Your clearance level:{" "}
            <span className="text-red-400 font-mono">{role}</span>
          </p>
        </div>
      </div>
    </main>
  );
}
