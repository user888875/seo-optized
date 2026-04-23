import { motion } from "framer-motion";
import { ArrowRight, Music, Play, Radio, Headphones, Gift } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function FloatingIcon({
  icon: Icon,
  className,
  delay,
}: {
  icon: React.ComponentType<{ className?: string }>;
  className: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      className={`absolute ${className}`}
    >
      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center backdrop-blur-sm">
        <Icon className="w-6 h-6 text-green-400/60" />
      </div>
    </motion.div>
  );
}

function AnimatedCounter({
  end,
  suffix,
  duration,
}: {
  end: number;
  suffix: string;
  duration: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStart(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!start) return;
    const startTime = Date.now();
    const interval = setInterval(() => {
      const progress = Math.min((Date.now() - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress >= 1) clearInterval(interval);
    }, 16);
    return () => clearInterval(interval);
  }, [start, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function Hero() {
  const navigate = useNavigate();

  const scrollToPackages = () => {
    const el = document.getElementById("packages");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const startFreeTrial = () => {
    navigate("/order?package=Free%20Trial");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 pt-16">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#0D1F11_0%,_#0A0A0A_60%)]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-500/[0.04] rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-green-600/[0.03] rounded-full blur-[96px]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Floating decorative icons */}
      <FloatingIcon icon={Music} className="top-[18%] left-[8%] hidden lg:block" delay={0.3} />
      <FloatingIcon icon={Play} className="top-[28%] right-[10%] hidden lg:block" delay={0.5} />
      <FloatingIcon icon={Radio} className="bottom-[30%] left-[14%] hidden lg:block" delay={0.7} />
      <FloatingIcon icon={Headphones} className="bottom-[22%] right-[12%] hidden lg:block" delay={0.9} />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] text-gray-300 text-sm mb-8"
        >
          <Music className="w-4 h-4 text-green-400" />
          <span className="text-green-400 font-medium">100% Monetized</span> — Earn royalties on every stream
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
        >
          Spotify Royalty Calculator
          <br />
          <span className="text-green-400">+ Get More Streams</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-4 leading-relaxed"
        >
          Free <span className="text-white font-medium">Spotify stream calculator</span> — calculate your Spotify earnings, revenue &amp; pay per stream instantly. Then boost your streams with real monetized campaigns powered by <span className="text-white font-medium">Spotify ads</span>. Increase your monthly listeners, followers &amp; income.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-wrap items-center justify-center gap-2 text-sm text-gray-500 mb-10"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.05]">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> USA
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.05]">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Canada
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.05]">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> UK
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.05]">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> EU
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.05]">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> NZ & more
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
        >
          <button
            onClick={startFreeTrial}
            className="group px-8 py-4 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-semibold transition-all duration-200 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <Gift className="w-5 h-5" />
            Start Free Trial
          </button>
          <button
            onClick={scrollToPackages}
            className="group px-8 py-4 rounded-xl bg-green-500 hover:bg-green-400 text-[#0A0A0A] font-semibold transition-all duration-200 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            View Packages
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </motion.div>

        {/* Free Trial Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm">
            <Gift className="w-4 h-4" />
            <span><strong className="text-purple-400">1,000+ free streams</strong> — No credit card required</span>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-2xl mx-auto px-4"
        >
          {[
            { value: 50000000, suffix: "+", label: "Streams Delivered", duration: 2 },
            { value: 2400, suffix: "+", label: "Artists Helped", duration: 1.8 },
            { value: 99, suffix: "%", label: "Client Retention", duration: 1.5 },
          ].map((stat) => (
            <div key={stat.label} className="text-center flex flex-col items-center">
              <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-tight leading-tight break-words max-w-[100px] sm:max-w-none">
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  duration={stat.duration}
                />
              </div>
              <div className="text-gray-500 text-[10px] sm:text-xs md:text-sm mt-1 leading-tight">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
