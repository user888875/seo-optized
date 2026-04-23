import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import MonetizedStreams from "../components/MonetizedStreams";
import Pricing from "../components/Pricing";
import TrustSection from "../components/TrustSection";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";

export default function LandingPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <Navbar />
      <Hero />
      <HowItWorks />
      <MonetizedStreams />
      <Pricing />
      <TrustSection />
      {/* SEO Content Block */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-white">
            Spotify Royalty Calculator &amp; Stream Growth Tools for Independent Artists
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-400 text-sm leading-relaxed">
            <div>
              <h3 className="text-base font-semibold text-white mb-3">Calculate Your Spotify Earnings</h3>
              <p className="mb-3">
                Use our free <strong className="text-gray-300">Spotify royalty calculator</strong> above to <strong className="text-gray-300">calculate Spotify royalties</strong> instantly. Whether you need a <strong className="text-gray-300">Spotify revenue calculator</strong>, <strong className="text-gray-300">Spotify earnings calculator</strong>, or a <strong className="text-gray-300">Spotify stream to money calculator</strong> — our tool covers it all. Enter your stream count, choose your per-stream rate, and get an instant estimate of your <strong className="text-gray-300">Spotify income</strong>.
              </p>
              <p>
                <strong className="text-gray-300">How many streams to make money on Spotify?</strong> You earn from stream #1. At $0.004 per stream: 1K streams = $4 · 10K streams = $40 · 100K streams = $400 · 1M streams = $4,000. Our <strong className="text-gray-300">Spotify money calculator</strong> gives you the full picture.
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-white mb-3">How to Get More Streams &amp; Listeners on Spotify</h3>
              <p className="mb-3">
                Wondering <strong className="text-gray-300">how to get more streams on Spotify</strong>, <strong className="text-gray-300">how to increase Spotify streams</strong>, or <strong className="text-gray-300">how to get more monthly listeners on Spotify</strong>? StreamsBoost runs official Spotify ad campaigns targeting real listeners in premium markets — the most effective and safest way to grow.
              </p>
              <p>
                Our campaigns help you <strong className="text-gray-300">get more Spotify plays</strong>, <strong className="text-gray-300">get more followers on Spotify</strong>, and <strong className="text-gray-300">increase Spotify followers</strong> — all while earning royalties on every stream delivered. Real listeners. 100% monetized. No bots.
              </p>
            </div>
          </div>
        </div>
      </section>
      <FAQ />
      <Footer />
    </div>
  );
}
