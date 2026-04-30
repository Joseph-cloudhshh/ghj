import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MessageSquare } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submit
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#050505] pt-28 pb-20 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[10px] font-space tracking-[0.3em] uppercase text-white/30 mb-3 block">
            Get in Touch
          </span>
          <h1 className="font-sora font-bold text-4xl sm:text-5xl tracking-tight text-white/90">
            Contact Us
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          <div className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.06]">
            <Mail className="w-5 h-5 text-white/40 mb-3" />
            <h3 className="font-sora font-medium text-sm text-white/70 mb-1">Email</h3>
            <p className="font-space text-xs text-white/30">support@aiwealthacademy.com</p>
          </div>
          <div className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.06]">
            <MessageSquare className="w-5 h-5 text-white/40 mb-3" />
            <h3 className="font-sora font-medium text-sm text-white/70 mb-1">Response Time</h3>
            <p className="font-space text-xs text-white/30">Within 24 hours</p>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-4 p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06]"
        >
          <div>
            <label className="block text-[10px] font-space tracking-wider uppercase text-white/30 mb-2">
              Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm font-space text-white/70 placeholder:text-white/15 focus:outline-none focus:border-white/[0.12] transition-all"
              placeholder="Your name"
              required
            />
          </div>
          <div>
            <label className="block text-[10px] font-space tracking-wider uppercase text-white/30 mb-2">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm font-space text-white/70 placeholder:text-white/15 focus:outline-none focus:border-white/[0.12] transition-all"
              placeholder="your@email.com"
              required
            />
          </div>
          <div>
            <label className="block text-[10px] font-space tracking-wider uppercase text-white/30 mb-2">
              Message
            </label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={5}
              className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm font-space text-white/70 placeholder:text-white/15 focus:outline-none focus:border-white/[0.12] transition-all resize-none"
              placeholder="How can we help?"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-white text-black font-space font-semibold text-sm rounded-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] transition-all duration-500 flex items-center justify-center gap-2"
          >
            {sent ? "Message Sent!" : (
              <>
                <Send className="w-4 h-4" />
                Send Message
              </>
            )}
          </button>
        </motion.form>
      </div>
    </div>
  );
}