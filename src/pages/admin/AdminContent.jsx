import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, GripVertical, Play, FileText, Image, ExternalLink, X } from "lucide-react";
import { COURSES } from "../../lib/mockData";

const TYPE_OPTIONS = [
  { value: "video", label: "Video", icon: Play },
  { value: "pdf", label: "PDF", icon: FileText },
  { value: "image", label: "Image", icon: Image },
  { value: "link", label: "Link", icon: ExternalLink },
];

export default function AdminContent() {
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0]?.id || "");
  const [modalOpen, setModalOpen] = useState(false);
  const [newContent, setNewContent] = useState({ title: "", type: "video", url: "" });

  const course = COURSES.find((c) => c.id === selectedCourse);

  return (
    <div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
        <h1 className="font-sora font-bold text-2xl text-white/90 mb-1">Content Manager</h1>
        <p className="font-space text-sm text-white/30">Manage content per course</p>
      </motion.div>

      {/* Course selector */}
      <div className="flex items-center gap-3 mb-8 flex-wrap">
        {COURSES.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCourse(c.id)}
            className={`px-4 py-2 rounded-lg text-xs font-space transition-all ${
              selectedCourse === c.id
                ? "bg-white/[0.08] text-white border border-white/[0.1]"
                : "text-white/30 hover:text-white/50 bg-white/[0.02] border border-white/[0.04]"
            }`}
          >
            {c.title}
          </button>
        ))}
      </div>

      {/* Add content button */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-sora font-medium text-sm text-white/60">
          {course?.title} — Modules
        </h2>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-white/[0.06] border border-white/[0.08] text-xs font-space text-white/60 rounded-lg hover:bg-white/[0.1] transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Content
        </button>
      </div>

      {/* Content list */}
      <div className="space-y-4">
        {course?.modules.map((module) => (
          <div key={module.id} className="rounded-xl bg-white/[0.02] border border-white/[0.06] overflow-hidden">
            <div className="px-5 py-3 border-b border-white/[0.04]">
              <h3 className="font-sora font-medium text-xs text-white/60">{module.title}</h3>
            </div>
            <div className="divide-y divide-white/[0.03]">
              {module.lessons.map((lesson) => {
                const typeOpt = TYPE_OPTIONS.find((t) => t.value === lesson.type);
                const Icon = typeOpt?.icon || FileText;
                return (
                  <div key={lesson.id} className="flex items-center gap-3 px-5 py-3 group">
                    <GripVertical className="w-3.5 h-3.5 text-white/10 cursor-grab" />
                    <div className="w-7 h-7 rounded bg-white/[0.04] flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5 text-white/30" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-space text-white/50 block truncate">{lesson.title}</span>
                    </div>
                    <span className="text-[10px] font-space text-white/20 uppercase">{lesson.type}</span>
                    <button className="w-7 h-7 rounded bg-white/[0.03] flex items-center justify-center text-white/15 hover:text-red-400/60 opacity-0 group-hover:opacity-100 transition-all">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Add Content Modal */}
      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModalOpen(false)} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="w-full max-w-md p-6 rounded-2xl bg-[#0a0a0a] border border-white/[0.08]">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-sora font-semibold text-white/80">Add Content</h3>
                  <button onClick={() => setModalOpen(false)} className="text-white/30 hover:text-white/60">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-space tracking-wider uppercase text-white/30 mb-1.5">Title</label>
                    <input
                      value={newContent.title}
                      onChange={(e) => setNewContent({ ...newContent, title: e.target.value })}
                      placeholder="Content title"
                      className="w-full px-3 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm font-space text-white/70 placeholder:text-white/15 focus:outline-none focus:border-white/[0.12] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-space tracking-wider uppercase text-white/30 mb-1.5">Type</label>
                    <div className="flex gap-2">
                      {TYPE_OPTIONS.map((opt) => {
                        const Icon = opt.icon;
                        return (
                          <button
                            key={opt.value}
                            onClick={() => setNewContent({ ...newContent, type: opt.value })}
                            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-space transition-all ${
                              newContent.type === opt.value
                                ? "bg-white/[0.08] text-white border border-white/[0.1]"
                                : "text-white/30 bg-white/[0.02] border border-white/[0.04]"
                            }`}
                          >
                            <Icon className="w-3 h-3" />
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-space tracking-wider uppercase text-white/30 mb-1.5">URL</label>
                    <input
                      value={newContent.url}
                      onChange={(e) => setNewContent({ ...newContent, url: e.target.value })}
                      placeholder="https://..."
                      className="w-full px-3 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm font-space text-white/70 placeholder:text-white/15 focus:outline-none focus:border-white/[0.12] transition-all"
                    />
                  </div>
                </div>

                <button
                  onClick={() => setModalOpen(false)}
                  className="w-full mt-5 py-3 bg-white text-black font-space font-semibold text-sm rounded-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all"
                >
                  Add Content
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}