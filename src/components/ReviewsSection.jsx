import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
  {
    id: 1,
    name: "Marcus R.",
    role: "Digital Entrepreneur",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
    rating: 5,
    text: "AI Automation Mastery completely changed how I run my business. I replaced 40+ hours of manual work per week with automated workflows. Revenue up 300% in 3 months.",
    course: "AI Automation Mastery",
  },
  {
    id: 2,
    name: "Sophia L.",
    role: "Content Creator",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
    rating: 5,
    text: "The AI Content Empire course is insane. I went from 2k to 80k followers in 6 weeks using the exact systems they teach. This is the real deal.",
    course: "AI Content Empire",
  },
  {
    id: 3,
    name: "Derek T.",
    role: "Freelance Developer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
    rating: 5,
    text: "Tripled my freelance rate after taking the Freelancing With AI course. Clients have no idea I deliver in 1/10th the time. Absolute game-changer.",
    course: "Freelancing With AI",
  },
  {
    id: 4,
    name: "Aisha K.",
    role: "Agency Founder",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&q=80",
    rating: 5,
    text: "Built a 6-figure AI agency in 4 months following the Agency Accelerator blueprint. The systems, scripts, and templates alone are worth 100x the price.",
    course: "AI Agency Accelerator",
  },
  {
    id: 5,
    name: "James W.",
    role: "SaaS Founder",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80",
    rating: 5,
    text: "The AI Tools Masterclass saved me months of trial and error. I now have a complete AI stack running my entire business. Unmatched quality.",
    course: "AI Tools Masterclass",
  },
  {
    id: 6,
    name: "Priya M.",
    role: "E-commerce Owner",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80",
    rating: 5,
    text: "The Monetization Blueprint gave me a clear roadmap. I launched my first AI product in 3 weeks and made $12k. The strategy is bulletproof.",
    course: "AI Monetization Blueprint",
  },
];

export default function ReviewsSection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Background noise */}
      <div className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-space tracking-[0.3em] uppercase text-white/25 mb-3 block">
            Student Results
          </span>
          <h2 className="font-sora font-bold text-3xl sm:text-4xl tracking-tight text-white/90 mb-4">
            Real People. Real Results.
          </h2>
          <p className="font-space text-sm text-white/30 max-w-md mx-auto">
            Thousands of students are already building wealth with AI. Here's what they have to say.
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative p-6 bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.1] hover:bg-white/[0.03] transition-all duration-300 group"
            >
              {/* Quote icon */}
              <Quote className="absolute top-5 right-5 w-5 h-5 text-white/[0.05]" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: review.rating }).map((_, si) => (
                  <Star key={si} className="w-3 h-3 fill-white/40 text-white/40" />
                ))}
              </div>

              {/* Text */}
              <p className="font-space text-sm text-white/50 leading-relaxed mb-6">
                "{review.text}"
              </p>

              {/* Footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.04]">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-9 h-9 object-cover grayscale opacity-60 group-hover:opacity-80 transition-opacity"
                />
                <div>
                  <p className="font-sora font-semibold text-xs text-white/70">{review.name}</p>
                  <p className="font-space text-[10px] text-white/25">{review.role}</p>
                </div>
                <span className="ml-auto text-[9px] font-space text-white/15 uppercase tracking-wider">
                  {review.course}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Aggregate rating */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 border border-white/[0.06] p-8"
        >
          <div className="text-center">
            <div className="font-sora font-bold text-5xl text-white/90 mb-1">4.9</div>
            <div className="flex gap-0.5 justify-center mb-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-white/50 text-white/50" />
              ))}
            </div>
            <p className="text-[10px] font-space text-white/25 uppercase tracking-wider">Average Rating</p>
          </div>
          <div className="w-px h-12 bg-white/[0.06] hidden sm:block" />
          <div className="text-center">
            <div className="font-sora font-bold text-5xl text-white/90 mb-1">2,400+</div>
            <p className="text-[10px] font-space text-white/25 uppercase tracking-wider mt-1">Students Enrolled</p>
          </div>
          <div className="w-px h-12 bg-white/[0.06] hidden sm:block" />
          <div className="text-center">
            <div className="font-sora font-bold text-5xl text-white/90 mb-1">97%</div>
            <p className="text-[10px] font-space text-white/25 uppercase tracking-wider mt-1">Satisfaction Rate</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}