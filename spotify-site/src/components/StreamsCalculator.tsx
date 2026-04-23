import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Music, DollarSign, TrendingUp } from 'lucide-react';

export default function StreamsCalculator() {
  const [streams, setStreams] = useState<number>(10000);
  const [rate, setRate] = useState<number>(0.004);

  const minEarnings = streams * 0.003;
  const maxEarnings = streams * 0.005;
  const avgEarnings = streams * rate;

  const presets = [
    { label: '1K', value: 1000 },
    { label: '5K', value: 5000 },
    { label: '10K', value: 10000 },
    { label: '25K', value: 25000 },
    { label: '50K', value: 50000 },
    { label: '100K', value: 100000 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 rounded-2xl p-6 md:p-8 border border-gray-700/50 backdrop-blur-sm">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
            <Calculator className="w-5 h-5 text-green-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Spotify Streams & Royalty Calculator</h2>
            <p className="text-sm text-gray-400">Free Spotify calculator to estimate earnings from monetized streams</p>
          </div>
        </div>

        {/* Stream Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Number of Streams
          </label>
          
          {/* Preset Buttons */}
          <div className="flex flex-wrap gap-2 mb-4">
            {presets.map((preset) => (
              <button
                key={preset.value}
                onClick={() => setStreams(preset.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  streams === preset.value
                    ? 'bg-green-500 text-black'
                    : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Custom Input */}
          <div className="relative">
            <input
              type="number"
              value={streams}
              onChange={(e) => setStreams(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-4 text-white text-lg font-semibold focus:outline-none focus:border-green-500 transition-colors"
              placeholder="Enter custom amount"
              min="0"
            />
            <Music className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          </div>

          {/* Slider */}
          <input
            type="range"
            min="1000"
            max="500000"
            step="1000"
            value={streams}
            onChange={(e) => setStreams(parseInt(e.target.value))}
            className="w-full mt-4 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>1K</span>
            <span>500K</span>
          </div>
        </div>

        {/* Rate Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Per-Stream Rate (USD)
          </label>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setRate(0.003)}
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-all border ${
                rate === 0.003
                  ? 'bg-green-500/20 border-green-500 text-green-400'
                  : 'bg-gray-700/30 border-gray-600 text-gray-400 hover:border-gray-500'
              }`}
            >
              $0.003
              <span className="block text-xs opacity-70 mt-1">Conservative</span>
            </button>
            <button
              onClick={() => setRate(0.004)}
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-all border ${
                rate === 0.004
                  ? 'bg-green-500/20 border-green-500 text-green-400'
                  : 'bg-gray-700/30 border-gray-600 text-gray-400 hover:border-gray-500'
              }`}
            >
              $0.004
              <span className="block text-xs opacity-70 mt-1">Average</span>
            </button>
            <button
              onClick={() => setRate(0.005)}
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-all border ${
                rate === 0.005
                  ? 'bg-green-500/20 border-green-500 text-green-400'
                  : 'bg-gray-700/30 border-gray-600 text-gray-400 hover:border-gray-500'
              }`}
            >
              $0.005
              <span className="block text-xs opacity-70 mt-1">Optimistic</span>
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
          <h4 className="text-sm font-medium text-gray-400 mb-4 flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Estimated Earnings
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Minimum */}
            <div className="bg-gray-900/50 rounded-lg p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Minimum Estimate</p>
              <p className="text-2xl font-bold text-gray-300">${minEarnings.toFixed(2)}</p>
              <p className="text-xs text-gray-600 mt-1">@ $0.003/stream</p>
            </div>

            {/* Average */}
            <div className="bg-gradient-to-br from-green-500/20 to-green-600/10 rounded-lg p-4 text-center border border-green-500/30">
              <p className="text-xs text-green-400 mb-1 flex items-center justify-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Average Estimate
              </p>
              <p className="text-3xl font-bold text-green-400">${avgEarnings.toFixed(2)}</p>
              <p className="text-xs text-green-600 mt-1">@ ${rate.toFixed(3)}/stream</p>
            </div>

            {/* Maximum */}
            <div className="bg-gray-900/50 rounded-lg p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Maximum Estimate</p>
              <p className="text-2xl font-bold text-gray-300">${maxEarnings.toFixed(2)}</p>
              <p className="text-xs text-gray-600 mt-1">@ $0.005/stream</p>
            </div>
          </div>

          {/* Note */}
          <p className="text-xs text-gray-500 mt-4 text-center">
            * Actual earnings vary based on listener location, subscription type, and Spotify's current payout rates. 
            Premium markets (USA, UK, CA, NZ) typically pay higher rates.
          </p>
        </div>

        {/* SEO Content Section */}
        <div className="mt-8 pt-6 border-t border-gray-700/50">
          <h3 className="text-lg font-bold text-white mb-3 font-['Space_Grotesk']">
            How Does This Spotify Royalty Calculator Work?
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed mb-4">
            Our free <strong className="text-gray-300">Spotify royalty calculator</strong> estimates your earnings based on the number of streams and the average per-stream payout rate. To <strong className="text-gray-300">calculate Spotify royalties</strong>, simply enter your stream count and select your rate. Spotify pays artists between <strong className="text-gray-300">$0.003 and $0.005 per stream</strong>, depending on the listener's country, subscription type (free vs premium), and total revenue pool distribution.
          </p>
          <p className="text-sm text-gray-400 leading-relaxed mb-4">
            This <strong className="text-gray-300">Spotify calculator</strong> helps independent artists understand how much money their streams are worth and plan their music career income. Whether you're searching for a <strong className="text-gray-300">Spotify stream calculator</strong>, <strong className="text-gray-300">Spotify earnings calculator</strong>, <strong className="text-gray-300">Spotify revenue calculator</strong>, <strong className="text-gray-300">Spotify pay calculator</strong>, <strong className="text-gray-300">Spotify money calculator</strong>, <strong className="text-gray-300">Spotify income calculator</strong>, or a <strong className="text-gray-300">Spotify stream to money calculator</strong> — this free tool gives you instant estimates.
          </p>
          <h4 className="text-base font-bold text-white mb-2 font-['Space_Grotesk']">How Many Streams to Make Money on Spotify?</h4>
          <p className="text-sm text-gray-400 leading-relaxed mb-4">
            At $0.004 per stream average, you need roughly <strong className="text-gray-300">250 streams to earn $1</strong>, 1,000 streams to earn $4, and 250,000 streams to earn $1,000. You start getting paid from your very first stream — there is no minimum threshold for royalty accumulation (though distributors may have minimum payout thresholds).
          </p>
          <h4 className="text-base font-bold text-white mb-2 font-['Space_Grotesk']">How to Get More Streams, Listeners &amp; Followers on Spotify</h4>
          <p className="text-sm text-gray-400 leading-relaxed">
            Want to earn more from your Spotify streams? The fastest way to <strong className="text-gray-300">increase Spotify streams</strong>, <strong className="text-gray-300">get more monthly listeners on Spotify</strong>, and <strong className="text-gray-300">increase Spotify followers</strong> is through targeted ad campaigns in premium markets. Our monetized promotion campaigns deliver real streams from real listeners in the USA, UK, Canada, EU, and NZ through Spotify's official ad platform. Every stream counts toward your royalty income and helps your algorithmic rankings. <a href="/#packages" className="text-green-400 hover:text-green-300 underline">View our campaign packages</a> or read our guide on <a href="#/blog/spotify-royalty-calculator-how-much-does-spotify-pay" className="text-green-400 hover:text-green-300 underline">how to calculate Spotify royalties</a>.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
