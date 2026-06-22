"use client";

import { useState } from "react";
import type { User } from "@supabase/supabase-js";
import { User as UserIcon, Mail, Calendar, Shield, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";

export default function ProfileClient({ user }: { user: User }) {
  const [fullName, setFullName] = useState(user.user_metadata?.full_name || "");
  const [loading, setLoading] = useState(false);

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        data: { full_name: fullName },
      });
      if (error) throw error;
      toast.success("Profile updated!");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setLoading(false);
    }
  }

  const initials = (fullName || user.email || "?").slice(0, 2).toUpperCase();

  return (
    <div className="space-y-6">
      {/* Avatar card */}
      <div className="card p-6 flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-brand-500/30 flex items-center justify-center text-2xl font-bold text-brand-300 shrink-0">
          {initials}
        </div>
        <div>
          <div className="font-semibold text-lg">{fullName || "No name set"}</div>
          <div className="text-sm text-white/50">{user.email}</div>
          <div className="mt-1">
            <span className="text-xs bg-surface border border-surface-border text-white/50 px-2 py-0.5 rounded-full">
              Free plan
            </span>
          </div>
        </div>
      </div>

      {/* Edit form */}
      <div className="card p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <UserIcon className="w-4 h-4 text-brand-400" />
          Personal Information
        </h2>
        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="label" htmlFor="name">Full name</label>
            <input
              id="name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="input-field"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label className="label">Email address</label>
            <div className="input-field text-white/40 cursor-default select-none flex items-center gap-2">
              <Mail className="w-4 h-4" />
              {user.email}
            </div>
            <p className="text-xs text-white/30 mt-1.5">Email cannot be changed here</p>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary flex items-center gap-2"
          >
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</> : "Save changes"}
          </button>
        </form>
      </div>

      {/* Account info */}
      <div className="card p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Shield className="w-4 h-4 text-brand-400" />
          Account Details
        </h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-surface-border text-sm">
            <div className="flex items-center gap-2 text-white/50">
              <Calendar className="w-4 h-4" /> Member since
            </div>
            <span className="text-white/70">{formatDate(user.created_at)}</span>
          </div>
          <div className="flex items-center justify-between py-2 text-sm">
            <div className="flex items-center gap-2 text-white/50">
              <Shield className="w-4 h-4" /> Plan
            </div>
            <span className="text-white/70">Free (10 emails/month)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
