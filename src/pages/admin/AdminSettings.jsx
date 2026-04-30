import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, CheckCircle } from "lucide-react";

export default function AdminSettings() {
  const [currentPin, setCurrentPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    setError("");

    if (currentPin !== "1234") {
      setError("Current PIN is incorrect");
      return;
    }
    if (newPin.length < 4) {
      setError("New PIN must be at least 4 characters");
      return;
    }
    if (newPin !== confirmPin) {
      setError("PINs do not match");
      return;
    }

    setSaved(true);
    setCurrentPin("");
    setNewPin("");
    setConfirmPin("");
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-lg">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
        <h1 className="font-sora font-bold text-2xl text-white/90 mb-1">Settings</h1>
        <p className="font-space text-sm text-white/30">Manage admin credentials</p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSave}
        className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-5"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
            <Shield className="w-4 h-4 text-white/40" />
          </div>
          <h2 className="font-sora font-medium text-sm text-white/70">Change Admin PIN</h2>
        </div>

        <div>
          <label className="block text-[10px] font-space tracking-wider uppercase text-white/30 mb-1.5">
            Current PIN
          </label>
          <input
            type="password"
            value={currentPin}
            onChange={(e) => setCurrentPin(e.target.value)}
            placeholder="••••"
            className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm font-space text-white/70 placeholder:text-white/15 focus:outline-none focus:border-white/[0.12] transition-all"
          />
        </div>

        <div>
          <label className="block text-[10px] font-space tracking-wider uppercase text-white/30 mb-1.5">
            New PIN
          </label>
          <input
            type="password"
            value={newPin}
            onChange={(e) => setNewPin(e.target.value)}
            placeholder="••••"
            className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm font-space text-white/70 placeholder:text-white/15 focus:outline-none focus:border-white/[0.12] transition-all"
          />
        </div>

        <div>
          <label className="block text-[10px] font-space tracking-wider uppercase text-white/30 mb-1.5">
            Confirm New PIN
          </label>
          <input
            type="password"
            value={confirmPin}
            onChange={(e) => setConfirmPin(e.target.value)}
            placeholder="••••"
            className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/[0.06] text-sm font-space text-white/70 placeholder:text-white/15 focus:outline-none focus:border-white/[0.12] transition-all"
          />
        </div>

        {error && (
          <p className="text-xs text-red-400/70 font-space">{error}</p>
        )}

        <button
          type="submit"
          className="w-full py-3 bg-white text-black font-space font-semibold text-sm rounded-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all flex items-center justify-center gap-2"
        >
          {saved ? (
            <>
              <CheckCircle className="w-4 h-4" />
              Saved
            </>
          ) : (
            "Update PIN"
          )}
        </button>
      </motion.form>
    </div>
  );
}