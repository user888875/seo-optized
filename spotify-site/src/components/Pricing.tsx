import { useNavigate } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, Zap, TrendingUp, Gift, Crown } from "lucide-react";

interface Package {
  name: string;
  streams: string;
  delivery: string;
  price: string;
  period: string;
  roi?: string;
  features: string[];
  icon: typeof Zap;
  popular: boolean;
  isFree?: boolean;
}

const packages: Package[] = [
  {
    name: "Free Trial",
    streams: "1,000-1,200",
    delivery: "7 days",
    price: "FREE",
    period: "no credit card required",
    features: [
      "1,000-1,200 monetized Spotify streams",
      "Spotify ads targeting (US/CA/UK/EU)",
      "Earn royalties on every stream",
      "Gradual, safe delivery",
      "Stream progress dashboard",
      "Email support",
      "Perfect for testing our service",
    ],
    icon: Gift,
    popular: false,
    isFree: true,
  },
  {
    name: "Starter Campaign",
    streams: "10,000",
    delivery: "7-14 days",
    price: "$49",
    period: "one-time",
    roi: "~$30-50",
    features: [
      "10,000 monetized Spotify streams",
      "Spotify ads targeting (US/CA/UK/EU)",
      "Earn royalties on every stream",
      "Gradual, safe delivery",
      "Stream progress dashboard",
      "Email support",
    ],
    icon: Zap,
    popular: false,
  },
  {
    name: "Growth Campaign",
    streams: "50,000",
    delivery: "14-20 days",
    price: "$149",
    period: "one-time",
    roi: "~$150-250",
    features: [
      "50,000 monetized Spotify streams",
      "Spotify ads targeting (US/CA/UK/EU/NZ)",
      "Earn royalties on every stream",
      "Gradual, safe delivery",
      "Stream progress dashboard",
      "Priority email support",
      "Retention guarantee",
    ],
    icon: TrendingUp,
    popular: true,
  },
  {
    name: "Viral Campaign",
    streams: "100,000",
    delivery: "20-30 days",
    price: "$349",
    period: "one-time",
    roi: "~$300-500",
    features: [
      "100,000 monetized Spotify streams",
      "Premium Spotify ads targeting",
      "USA, Canada, UK, EU, NZ & more",
      "Earn royalties on every stream",
      "Gradual, safe delivery",
      "Stream progress dashboard",
      "Priority live support",
      "Retention guarantee",
    ],
    icon: Crown,
    popular: false,
  },
  {
    name: "Pro Campaign",
    streams: "250,000+",
    delivery: "30-45 days",
    price: "$599",
    period: "one-time",
    roi: "~$750-1250",
    features: [
      "250,000+ monetized Spotify streams",
      "Premium global ad targeting",
      "Earn royalties on every stream",
      "Gradual, safe delivery",
      "Stream progress dashboard",
      "Priority live support",
      "Retention guarantee",
      "Custom scheduling",
    ],
    icon: Sparkles,
    popular: false,
  },
];

export default function Pricing() {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 },
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const handleSelectPackage = (pkgName: string) => {
    navigate(`/order?package=${encodeURIComponent(pkgName)}`);
  };

  return (
    <section id="packages" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Fully Monetized Streams
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Choose Your <span className="text-green-400">Campaign</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            All packages deliver <span className="text-white font-medium">monetized streams</span> from Spotify ads targeting USA, Canada, UK, EU, NZ & more. Earn royalties while you grow.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 lg:gap-6">
          {packages.map((pkg, index) => {
            const Icon = pkg.icon;
            return (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 40 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative rounded-2xl border ${
                  pkg.isFree
                    ? "border-purple-500/40 bg-gradient-to-b from-purple-500/10 to-[#141414] shadow-lg shadow-purple-500/5"
                    : pkg.popular
                    ? "border-green-500/40 bg-[#141414] shadow-lg shadow-green-500/5"
                    : "border-[#2A2A2A] bg-[#141414]/50"
                } p-6 flex flex-col`}
              >
                {pkg.isFree && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-purple-500 text-white text-xs font-bold text-[13px] tracking-wide">
                      <Gift className="w-3.5 h-3.5" />
                      Free Trial
                    </span>
                  </div>
                )}
                {pkg.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-green-500 text-[#0A0A0A] text-xs font-bold text-[13px] tracking-wide">
                      <Sparkles className="w-3.5 h-3.5" />
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      pkg.isFree ? "bg-purple-500/20" : pkg.popular ? "bg-green-500/20" : "bg-white/5"
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${pkg.isFree ? "text-purple-400" : pkg.popular ? "text-green-400" : "text-gray-400"}`} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold">{pkg.name}</h3>
                    <p className="text-xs text-gray-500">{pkg.streams} streams</p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-end gap-1">
                    <span className={`text-3xl font-bold tracking-tight ${pkg.isFree ? "text-purple-400" : ""}`}>{pkg.price}</span>
                  </div>
                  <span className={`text-xs ${pkg.isFree ? "text-purple-300" : "text-gray-500"}`}>{pkg.period}</span>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-400">
                    <Zap className="w-3 h-3" />
                    Delivery in {pkg.delivery}
                  </div>
                  {pkg.roi && (
                    <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                      <span className="text-[10px] font-medium text-green-400">ROI: {pkg.roi}</span>
                    </div>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-2.5 mb-6 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-gray-300 text-xs">
                      <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${pkg.isFree ? "text-purple-400" : "text-green-400"}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <button
                  onClick={() => handleSelectPackage(pkg.name)}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    pkg.isFree
                      ? "bg-purple-500 hover:bg-purple-400 text-white"
                      : pkg.popular
                      ? "bg-green-500 hover:bg-green-400 text-[#0A0A0A]"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                  }`}
                >
                  {pkg.isFree ? "Start Free Trial" : "Start Campaign"}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
