import { motion } from "framer-motion";
import { BookOpen, Key, FileText, Upload } from "lucide-react";
import { ADMIN_STATS } from "../../lib/mockData";

const STATS = [
  { label: "Total Courses", value: ADMIN_STATS.totalCourses, icon: BookOpen },
  { label: "Total Tokens", value: ADMIN_STATS.totalTokens, icon: Key },
  { label: "Active Content", value: ADMIN_STATS.activeContent, icon: FileText },
  { label: "Recent Uploads", value: ADMIN_STATS.recentUploads, icon: Upload },
];

export default function Dashboard() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-sora font-bold text-2xl text-white/90 mb-2">Dashboard</h1>
        <p className="font-space text-sm text-white/30 mb-8">Overview of your platform</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {STATS.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.1] hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center group-hover:bg-white/[0.06] transition-all">
                  <Icon className="w-4 h-4 text-white/40" />
                </div>
              </div>
              <div className="font-sora font-bold text-3xl text-white/80 mb-1">
                {stat.value}
              </div>
              <div className="font-space text-[10px] tracking-wider uppercase text-white/25">
                {stat.label}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Activity feed placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-6"
      >
        <h2 className="font-sora font-semibold text-sm text-white/70 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {["New token created for AI Automation Mastery", "Course content updated: AI Content Empire", "3 new users enrolled today", "PDF resource added to Freelancing With AI"].map((activity, i) => (
            <div key={i} className="flex items-center gap-3 py-2 border-b border-white/[0.03] last:border-0">
              <div className="w-1.5 h-1.5 rounded-full bg-white/20 shrink-0" />
              <span className="text-xs font-space text-white/35">{activity}</span>
              <span className="text-[10px] font-space text-white/15 ml-auto whitespace-nowrap">
                {i + 1}h ago
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}