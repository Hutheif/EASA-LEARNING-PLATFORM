import { create } from "zustand";
import { supabase } from "@/lib/supabase";

type Role = "student" | "instructor" | "admin" | null;

interface User {
  id: string;
  email: string;
  full_name: string;
  role: Role;
  admission_number?: string;
  course?: string;
}

interface AuthStore {
  user: User | null;
  role: Role;
  loading: boolean;
  setUser: (user: User | null) => void;
  signIn: (
    email: string,
    password: string,
  ) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  fetchProfile: (userId: string) => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  role: null,
  loading: true,

  setUser: (user) => set({ user, role: user?.role ?? null, loading: false }),

  signIn: async (email, password) => {
    // Set loading to true while we process the login
    set({ loading: true });

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      set({ loading: false });
      return { error: error.message };
    }

    if (data.user) {
      // Fetch the profile from our users table to get role
      const { data: profile } = await supabase
        .from("users")
        .select("*")
        .eq("id", data.user.id)
        .single();

      if (profile) {
        // FIX: Explicitly set loading to false here!
        set({ user: profile, role: profile.role, loading: false });
      } else {
        set({ loading: false });
      }
    } else {
      set({ loading: false });
    }

    return { error: null };
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null, role: null, loading: false });
  },

  fetchProfile: async (userId) => {
    const { data: profile } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (profile) {
      set({ user: profile, role: profile.role, loading: false });
    } else {
      set({ loading: false });
    }
  },
}));
