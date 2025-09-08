import { createClient } from "@supabase/supabase-js";

const supabaseURL = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseURL || !supabaseAnonKey) {
  throw new Error("Missing supabase environment variable. please check your");
}

export const supabase = createClient(supabaseURL, supabaseAnonKey);

export const auth = {
  signUp: async (email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    return { data, error };
  },

  signIn: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  resetPassword: async (email) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    return { data, error };
  },

  getCurrentUser: () => {
    return supabase.auth.getUser();
  },

  onAuthStateChange: (callback) => {
    return supabase.auth.onAuthStateChange(callback);
  },
};
export const database = {
  getTasks: async () => {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: false });

    return { data, error };
  },

  addTasks: async (taskName) => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { data: null, error: { message: "User not authenticated" } };
    }

    const { data, error } = await supabase
      .from("tasks")
      .insert([
        {
          task_name: taskName,
          user_id: user.id,
          is_complete: false,
        },
      ])
      .select();
    return { data, error };
  },

  updateTasks: async (tasksId, updates) => {
    const { data, error } = await supabase
      .from("tasks")
      .update(updates)
      .eq("id", tasksId)
      .select();
    return { data, error };
  },

  deleteTasks: async (tasksId) => {
    const { data, error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", tasksId);
    return { data, error };
  },
};
