import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Upload, Target, Rocket, TrendingUp, ArrowRight } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Submit Your Track",
    description: "Share your Spotify track link. We only need the URL — no passwords or account access required.",
    icon: Upload,
  },
  {
    step: "02",
    title: "Choose Campaign Size",
    description: "Select the package that matches your goals. All streams are monetized and come from targeted Spotify ads.",
    icon: Target,
  },
  {
    step: "03",
    title: "Launch Promotion Instantly",
    description: "Your music goes live in targeted Spotify ad campaigns across USA, Canada, UK, EU, NZ & more within minutes.",
    icon: Rocket,
  },
  {
    step: "04",
    title: "Earn While You Grow",
    description: "Watch your streams grow AND earn royalty revenue on every play. Real results with real returns.",
    icon: TrendingUp,
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-24 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-medium mb-6">
            <Target className="w-4 h-4" />
            Simple Process
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            How It <span className="text-green-400">Works</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get your Spotify campaign running in just a few easy steps. The fastest way to get more streams, increase monthly listeners, and grow your Spotify followers — no complicated setup required.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="relative group"
              >
                {/* Arrow connector (desktop only, between cards) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-8 -right-3 z-10 items-center justify-center">
                    <ArrowRight className="w-5 h-5 text-green-500/40" />
                  </div>
                )}

                <div className="relative rounded-2xl border border-[#2A2A2A] bg-[#141414]/50 p-6 h-full hover:border-green-500/20 transition-all duration-300">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-green-400" />
                    </div>
                    <span className="text-xs font-mono text-green-500/50 tracking-widest">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
