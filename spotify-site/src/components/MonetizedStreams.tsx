import { motion } from 'framer-motion';
import { DollarSign, Globe2, Target, TrendingUp, Music } from 'lucide-react';
import StreamsCalculator from './StreamsCalculator';

const regions = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'NZ', name: 'New Zealand', flag: '🇳🇿' },
  { code: 'EU', name: 'European Union', flag: '🇪🇺' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
];

export default function MonetizedStreams() {
  return (
    <section id="monetized" className="py-24 px-4 bg-gradient-to-b from-[#0A0A0A] via-[#0D1117] to-[#0A0A0A] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#1DB954]/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#1DB954]/10 border border-[#1DB954]/30 rounded-full px-4 py-2 mb-6">
            <DollarSign className="w-4 h-4 text-[#1DB954]" />
            <span className="text-sm font-medium text-[#1DB954]">Fully Monetized Streams</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-white to-[#1DB954] bg-clip-text text-transparent">
              Earn While You Grow
            </span>
          </h2>
          <p className="text-lg md:text-xl text-[#A1A1A1] max-w-3xl mx-auto leading-relaxed">
            Every stream we deliver is <span className="text-white font-semibold">fully monetized</span> and comes from 
            <span className="text-[#1DB954] font-semibold"> real Spotify ads</span> targeting premium markets worldwide.
            The fastest way to <span className="text-white font-semibold">get more streams on Spotify</span>, increase monthly listeners, and grow your followers — while earning royalties at the same time.
          </p>
        </motion.div>

        {/* Key Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-gradient-to-br from-[#1DB954]/10 to-transparent border border-[#1DB954]/20 rounded-2xl p-8 text-center group hover:border-[#1DB954]/40 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-[#1DB954]/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <DollarSign className="w-8 h-8 text-[#1DB954]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">100% Monetized</h3>
            <p className="text-[#A1A1A1] leading-relaxed">
              Every single stream generates real royalty revenue. No fake plays, no bots — just genuine monetized engagement that counts toward your payouts.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-br from-[#1DB954]/10 to-transparent border border-[#1DB954]/20 rounded-2xl p-8 text-center group hover:border-[#1DB954]/40 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-[#1DB954]/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-8 h-8 text-[#1DB954]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Spotify Ad Campaigns</h3>
            <p className="text-[#A1A1A1] leading-relaxed">
              Your music is promoted through official Spotify advertising platforms. Real listeners discover your tracks through targeted audio and display ads.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-gradient-to-br from-[#1DB954]/10 to-transparent border border-[#1DB954]/20 rounded-2xl p-8 text-center group hover:border-[#1DB954]/40 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-[#1DB954]/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-8 h-8 text-[#1DB954]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Revenue + Growth</h3>
            <p className="text-[#A1A1A1] leading-relaxed">
              Unlike basic promotion services, you earn money back on every campaign. Watch your stream count AND your royalty balance grow simultaneously.
            </p>
          </motion.div>
        </div>

        {/* Global Targeting Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-r from-[#111111] via-[#0D1117] to-[#111111] border border-[#222222] rounded-3xl p-8 md:p-12"
        >
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Globe2 className="w-6 h-6 text-[#1DB954]" />
                <h3 className="text-2xl md:text-3xl font-bold text-white">Global Premium Targeting</h3>
              </div>
              <p className="text-[#A1A1A1] text-lg leading-relaxed mb-6">
                We target the world's most valuable music markets where listeners have high engagement rates 
                and premium subscriptions. Your music reaches real fans in countries that matter most for your career.
              </p>
              <div className="flex items-center gap-2 text-[#1DB954]">
                <Music className="w-5 h-5" />
                <span className="font-medium">Premium listeners. High-value markets. Real results.</span>
              </div>
            </div>

            {/* Region Flags Grid */}
            <div className="flex-shrink-0">
              <div className="grid grid-cols-4 gap-3">
                {regions.map((region, index) => (
                  <motion.div
                    key={region.code}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex flex-col items-center gap-1 p-3 bg-[#1A1A1A] rounded-xl border border-[#222222] hover:border-[#1DB954]/30 transition-colors"
                    title={region.name}
                  >
                    <span className="text-2xl">{region.flag}</span>
                    <span className="text-[10px] font-medium text-[#666666]">{region.code}</span>
                  </motion.div>
                ))}
              </div>
              <div className="text-center mt-3">
                <span className="text-xs text-[#666666]">+ many more markets</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Revenue Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '$0.003-$0.005', label: 'Avg. Per Stream', sublabel: 'Industry Standard' },
            { value: '100%', label: 'Monetized', sublabel: 'All Streams Count' },
            { value: '15+', label: 'Markets', sublabel: 'Global Reach' },
            { value: '$500+', label: 'Potential ROI', sublabel: 'Per 100K Streams' },
          ].map((stat, index) => (
            <div key={index} className="text-center p-4">
              <div className="text-2xl md:text-3xl font-bold text-[#1DB954] mb-1">{stat.value}</div>
              <div className="text-white font-medium text-sm">{stat.label}</div>
              <div className="text-[#666666] text-xs">{stat.sublabel}</div>
            </div>
          ))}
        </motion.div>

        {/* Spotify Streams Calculator */}
        <div id="calculator" className="mt-16 scroll-mt-24">
          <StreamsCalculator />
        </div>
      </div>
    </section>
  );
}
