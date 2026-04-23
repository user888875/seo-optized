import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, Lock, Clock, Headphones, DollarSign, Globe2 } from "lucide-react";

const trustItems = [
  {
    icon: DollarSign,
    title: "100% Monetized Streams",
    description:
      "Every stream we deliver generates real royalty revenue. Earn money back on your campaign through Spotify's monetization program.",
  },
  {
    icon: Globe2,
    title: "Premium Global Targeting",
    description:
      "Your music reaches real listeners in high-value markets: USA, Canada, UK, EU, NZ & Australia through targeted Spotify advertising.",
  },
  {
    icon: Shield,
    title: "Safe Promotion Methods",
    description:
      "We use only white-hat promotion techniques approved by platform guidelines. Your account safety is our top priority.",
  },
  {
    icon: Lock,
    title: "No Password Required",
    description:
      "We only need your track link. No login credentials, no account access. Your Spotify account stays entirely in your control.",
  },
  {
    icon: Clock,
    title: "Gradual Delivery",
    description:
      "Streams are delivered at a natural pace to maintain authentic engagement patterns. No sudden spikes that raise red flags.",
  },
  {
    icon: Headphones,
    title: "Support Available",
    description:
      "Our team is ready to help you every step of the way. Get answers to your questions and campaign updates when you need them.",
  },
];

export default function TrustSection() {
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
    <section id="trust" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-[#0D0D0D] opacity-50" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-6">
            <DollarSign className="w-4 h-4" />
            Monetized & Safe
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Why Artists <span className="text-green-400">Trust Us</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Fully monetized streams from real Spotify ads. Earn royalties while you grow your audience safely.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-2xl border border-[#2A2A2A] bg-[#141414]/50 p-6 hover:border-green-500/30 hover:bg-[#1A1A1A] transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0 group-hover:bg-green-500/20 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-1.5">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
