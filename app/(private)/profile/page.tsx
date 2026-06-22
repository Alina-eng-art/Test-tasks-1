import { createClient } from "@/lib/supabase/server";
import ProfileClient from "@/components/dashboard/ProfileClient";

export default async function ProfilePage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="pt-14 lg:pt-0 min-h-screen bg-mesh">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 lg:py-10">
        <h1 className="text-3xl font-bold mb-2">Profile</h1>
        <p className="text-white/50 mb-8">Manage your account settings</p>
        <ProfileClient user={user!} />
      </div>
    </div>
  );
}
