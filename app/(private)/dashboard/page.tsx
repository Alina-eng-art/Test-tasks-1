import { createClient } from "@/lib/supabase/server";
import EmailGenerator from "@/components/dashboard/EmailGenerator";
import { Mail, Zap, TrendingUp } from "lucide-react";

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const displayName = user?.user_metadata?.full_name?.split(" ")[0] || "there";

  return (
    <div className="pt-14 lg:pt-0 min-h-screen bg-mesh">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 lg:py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1">
            Hey, {displayName} 👋
          </h1>
          <p className="text-white/50">Generate your next perfect email below.</p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: Mail,       label: "Emails generated", value: "0",    color: "text-brand-400"  },
            { icon: Zap,        label: "Time saved",       value: "0 min", color: "text-purple-400" },
            { icon: TrendingUp, label: "Success rate",     value: "98%",   color: "text-green-400"  },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="card p-4 text-center">
              <Icon className={`w-5 h-5 mx-auto mb-2 ${color}`} />
              <div className="text-xl font-bold">{value}</div>
              <div className="text-xs text-white/40 mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Generator */}
        <EmailGenerator />
      </div>
    </div>
  );
}
