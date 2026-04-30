import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, X, Copy, CheckCircle } from "lucide-react";
import { MOCK_TOKENS, COURSES } from "../../lib/mockData";

export default function AdminTokens() {
  const [tokens, setTokens] = useState(MOCK_TOKENS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingToken, setEditingToken] = useState(null);
  const [form, setForm] = useState({ token: "", courseId: "", status: "active" });
  const [copied, setCopied] = useState(null);

  const openAdd = () => {
    setEditingToken(null);
    setForm({ token: "", courseId: COURSES[0]?.id || "", status: "active" });
    setModalOpen(true);
  };

  const openEdit = (token) => {
    setEditingToken(token);
    setForm({ token: token.token, courseId: token.courseId, status: token.status });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (editingToken) {
      setTokens(tokens.map((t) =>
        t.id === editingToken.id
          ? { ...t, ...form, courseName: COURSES.find((c) => c.id === form.courseId)?.title || "" }
          : t
      ));
    } else {
      setTokens([...tokens, {
        id: Date.now().toString(),
        ...form,
        courseName: COURSES.find((c) => c.id === form.courseId)?.title || "",
        uses: 0,
      }]);
    }
    setModalOpen(false);
  };

  const copyToken = (token) => {
    navigator.clipboard.writeText(token);
    setCopied(token);
    setTimeout(() => setCopied(null), 1500);
  };

  const toggleStatus = (id) => {
    setTokens(tokens.map((t) =>
      t.id === id ? { ...t, status: t.status === "active" ? "disabled" : "active" } : t
    ));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="font-sora font-bold text-2xl text-white/90 mb-1">Tokens</h1>
          <p className="font-space text-sm text-white/30">Manage purchase tokens</p>
        </motion.div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-5 py-2.5 bg-white text-black font-space font-medium text-xs rounded-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          Create Token
        </button>
      </div>

      {/* Tokens table */}
      <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] overflow-hidden">
        {/* Header */}
        <div className="hidden md:grid grid-cols-5 gap-4 px-5 py-3 border-b border-white/[0.06] text-[10px] font-space tracking-wider uppercase text-white/25">
          <span>Token</span>
          <span>Course</span>
          <span>Status</span>
          <span>Uses</span>
          <span className="text-right">Actions</span>
        </div>

        {/* Rows */}
        <div className="divide-y divide-white/[0.04]">
          {tokens.map((token, i) => (
            <motion.div
              key={token.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="grid grid-cols-1 md:grid-cols-5 gap-2 md:gap-4 px-5 py-4 items-center group"
            >
              <div className="flex items-center gap-2">
                <code className="text-xs font-space text-white/60 bg-white/[0.03] px-2 py-1 rounded">
                  {token.token}
                </code>
                <button
                  onClick={() => copyToken(token.token)}
                  className="w-6 h-6 rounded flex items-center justify-center text-white/20 hover:text-white/50 transition-colors"
                >
                  {copied === token.token ? (
                    <CheckCircle className="w-3 h-3 text-green-400/70" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>
              </div>
              <span className="text-xs font-space text-white/40">{token.courseName}</span>
              <div>
                <button
                  onClick={() => toggleStatus(token.id)}
                  className={`px-2.5 py-1 rounded text-[10px] font-space transition-colors ${
                    token.status === "active"
                      ? "bg-green-500/10 text-green-400/60 border border-green-500/20"
                      : "bg-white/[0.03] text-white/25 border border-white/[0.06]"
                  }`}
                >
                  {token.status}
                </button>
              </div>
              <span className="text-xs font-space text-white/30">{token.uses} uses</span>
              <div className="flex items-center gap-1 md:justify-end">
                <button
                  onClick={() => openEdit(token)}
                  className="w-7 h-7 rounded-lg bg-white/[0.03] flex items-center justify-center text-white/25 hover:text-white/60 transition-colors"
                >
                  <Pencil className="w-3 h-3" />
                </button>
                <button
                  onClick={() => setTokens(tokens.filter((t) => t.id !== token.id))}
                  className="w-7 h-7 rounded-lg bg-white/[0.03] flex items-center justify-center text-white/25 hover:text-red-400/60 transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModalOpen(false)} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="w-full max-w-md p-6 rounded-2xl bg-[#0a0a0a] border border-white/[0.08]">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-sora font-semibold text-white/80">
                    {editingToken ? "Edit Token" : "Create Token"}
                  </h3>
                  <button onClick={() => setModalOpen(false)} className="text-white/30 hover:text-white/60">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-space tracking-wider uppercase text-white/30 mb-1.5">Token</label>
                    <input
                      value={form.token}
                      onChange={(e) => setForm({ ...form, token: e.target.value })}
                      placeholder="UNIQUE-TOKEN-CODE"
                      className="w-full px-3 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm font-space text-white/70 placeholder:text-white/15 focus:outline-none focus:border-white/[0.12] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-space tracking-wider uppercase text-white/30 mb-1.5">Course</label>
                    <select
                      value={form.courseId}
                      onChange={(e) => setForm({ ...form, courseId: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm font-space text-white/70 focus:outline-none focus:border-white/[0.12] transition-all"
                    >
                      {COURSES.map((c) => (
                        <option key={c.id} value={c.id} className="bg-[#0a0a0a]">{c.title}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-space tracking-wider uppercase text-white/30 mb-1.5">Status</label>
                    <div className="flex gap-2">
                      {["active", "disabled"].map((s) => (
                        <button
                          key={s}
                          onClick={() => setForm({ ...form, status: s })}
                          className={`px-4 py-2 rounded-lg text-xs font-space transition-all ${
                            form.status === s
                              ? "bg-white/[0.08] text-white border border-white/[0.1]"
                              : "text-white/30 bg-white/[0.02] border border-white/[0.04]"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleSave}
                  className="w-full mt-5 py-3 bg-white text-black font-space font-semibold text-sm rounded-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all"
                >
                  {editingToken ? "Save Changes" : "Create Token"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}