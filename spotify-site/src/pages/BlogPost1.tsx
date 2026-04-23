import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Calculator, DollarSign, TrendingUp, Globe, Music } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function BlogPost1() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <Navbar />
      <main className="pt-28 pb-20 px-4">
        <article className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/blog" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 mb-8 text-sm">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>

            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> January 10, 2025</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 8 min read</span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight font-['Space_Grotesk']">
              Spotify Royalty Calculator: How Much Does Spotify Pay Per Stream in 2025?
            </h1>

            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              If you're an independent artist wondering how much money your Spotify streams are worth, you're not alone. Understanding <strong className="text-white">Spotify royalties</strong> and using a <strong className="text-white">Spotify royalty calculator</strong> is essential for planning your music career and income. In this complete guide, we break down exactly how Spotify calculates royalties, what the average pay per stream is, and how you can use our free <strong className="text-white">Spotify calculator</strong> to estimate your earnings.
            </p>

            <div className="p-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 mb-10">
              <div className="flex items-center gap-2 mb-3">
                <Calculator className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-emerald-400">Try Our Free Spotify Calculator</h3>
              </div>
              <p className="text-gray-300 text-sm mb-3">Calculate your Spotify earnings instantly — no signup required.</p>
              <a href="/#calculator" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-500 text-black font-semibold text-sm hover:bg-emerald-400 transition-colors">
                Open Spotify Royalty Calculator <TrendingUp className="w-4 h-4" />
              </a>
            </div>

            {/* Section 1 */}
            <h2 className="text-2xl font-bold mb-4 mt-10 font-['Space_Grotesk']" id="how-much-spotify-pays">
              How Much Does Spotify Pay Per Stream?
            </h2>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Spotify pays between <strong className="text-emerald-400">$0.003 and $0.005 per stream</strong> on average. The exact amount varies based on several factors, but most artists report an average of about <strong className="text-white">$0.004 per stream</strong>. This means:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {[
                { streams: '1,000', earnings: '$3 - $5', icon: Music },
                { streams: '10,000', earnings: '$30 - $50', icon: DollarSign },
                { streams: '100,000', earnings: '$300 - $500', icon: TrendingUp },
              ].map(({ streams, earnings, icon: Icon }) => (
                <div key={streams} className="p-4 rounded-xl border border-white/10 bg-white/[0.03] text-center">
                  <Icon className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
                  <div className="text-lg font-bold">{streams}</div>
                  <div className="text-xs text-gray-500">streams</div>
                  <div className="text-emerald-400 font-bold mt-1">{earnings}</div>
                </div>
              ))}
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              These numbers are estimates. You can get a more precise calculation using our <strong className="text-white">Spotify stream calculator</strong> which lets you input your exact stream count and choose between conservative, average, and optimistic pay rates.
            </p>

            {/* Section 2 */}
            <h2 className="text-2xl font-bold mb-4 mt-10 font-['Space_Grotesk']" id="how-royalties-calculated">
              How Are Spotify Royalties Calculated?
            </h2>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Spotify doesn't use a fixed per-stream rate. Instead, they use a <strong className="text-white">pro-rata payment model</strong>. Here's how it works:
            </p>
            <ol className="space-y-4 mb-6">
              {[
                { title: 'Total Revenue Pool', desc: 'Spotify collects all revenue from Premium subscriptions and ad-supported listening each month.' },
                { title: 'Rights Holder Share', desc: 'Approximately 70% of this revenue goes to rights holders (artists, labels, distributors).' },
                { title: 'Stream Share', desc: 'Your payment is calculated based on your total streams as a percentage of ALL streams on Spotify that month.' },
                { title: 'Distribution', desc: 'Your distributor (DistroKid, TuneCore, CD Baby, etc.) takes their cut, and the rest goes to you.' },
              ].map((item, i) => (
                <li key={i} className="flex gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm">{i + 1}</span>
                  <div>
                    <h4 className="font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Section 3 */}
            <h2 className="text-2xl font-bold mb-4 mt-10 font-['Space_Grotesk']" id="factors-affecting-pay">
              Factors That Affect How Much Spotify Pays You
            </h2>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Not all streams are created equal. Several factors determine how much money each stream is worth:
            </p>
            <div className="space-y-4 mb-6">
              {[
                { title: 'Listener Location', desc: 'Streams from USA, UK, Canada, and EU countries pay significantly more than streams from developing countries. A stream from the US can be worth 3-5x more than a stream from India or Southeast Asia.', icon: Globe },
                { title: 'Free vs. Premium Listeners', desc: 'Spotify Premium subscribers generate about 2x more revenue per stream than free-tier listeners who hear ads.', icon: DollarSign },
                { title: 'Monthly Revenue Pool', desc: "Spotify's total monthly revenue fluctuates. Holiday months (November-December) tend to see higher payouts due to increased ad spending.", icon: TrendingUp },
                { title: 'Your Distribution Deal', desc: 'Services like DistroKid, TuneCore, and CD Baby take different cuts. Some charge flat fees while others take a percentage of your royalties.', icon: Music },
              ].map(({ title, desc, icon: Icon }) => (
                <div key={title} className="flex gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                  <Icon className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white mb-1">{title}</h4>
                    <p className="text-gray-400 text-sm">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Section 4 */}
            <h2 className="text-2xl font-bold mb-4 mt-10 font-['Space_Grotesk']" id="spotify-revenue-table">
              Spotify Revenue Calculator: Earnings by Stream Count
            </h2>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Here's a comprehensive <strong className="text-white">Spotify money calculator</strong> table showing estimated earnings at different stream levels:
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Streams</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Low ($0.003)</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">Average ($0.004)</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium">High ($0.005)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['1,000', '$3', '$4', '$5'],
                    ['5,000', '$15', '$20', '$25'],
                    ['10,000', '$30', '$40', '$50'],
                    ['25,000', '$75', '$100', '$125'],
                    ['50,000', '$150', '$200', '$250'],
                    ['100,000', '$300', '$400', '$500'],
                    ['250,000', '$750', '$1,000', '$1,250'],
                    ['500,000', '$1,500', '$2,000', '$2,500'],
                    ['1,000,000', '$3,000', '$4,000', '$5,000'],
                  ].map(([streams, low, avg, high]) => (
                    <tr key={streams} className="border-b border-white/5 hover:bg-white/[0.02]">
                      <td className="py-3 px-4 font-medium text-white">{streams}</td>
                      <td className="py-3 px-4 text-gray-400">{low}</td>
                      <td className="py-3 px-4 text-emerald-400 font-medium">{avg}</td>
                      <td className="py-3 px-4 text-gray-400">{high}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              <em>Want an exact estimate for your stream count? Use our free <a href="/#calculator" className="text-emerald-400 underline hover:text-emerald-300">Spotify earnings calculator</a> — just enter your streams and see your projected income instantly.</em>
            </p>

            {/* Section 5 */}
            <h2 className="text-2xl font-bold mb-4 mt-10 font-['Space_Grotesk']" id="how-many-streams-to-make-money">
              How Many Streams Do You Need to Make Money on Spotify?
            </h2>
            <p className="text-gray-300 mb-4 leading-relaxed">
              This is one of the most common questions artists ask. Here's the reality based on the average <strong className="text-white">Spotify pay rate</strong> of $0.004 per stream:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {[
                { goal: '$100/month', streams: '25,000 streams/month' },
                { goal: '$500/month', streams: '125,000 streams/month' },
                { goal: '$1,000/month', streams: '250,000 streams/month' },
                { goal: '$5,000/month', streams: '1,250,000 streams/month' },
              ].map(({ goal, streams }) => (
                <div key={goal} className="p-4 rounded-xl border border-white/10 bg-white/[0.03] text-center">
                  <div className="text-emerald-400 font-bold text-xl mb-1">{goal}</div>
                  <div className="text-gray-400 text-sm">≈ {streams}</div>
                </div>
              ))}
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              While these numbers may seem high, remember that with the right promotion strategy and consistent releases, growing your streams is achievable. Many independent artists use <strong className="text-white">Spotify ad campaigns</strong> to accelerate their growth and start earning royalties from day one.
            </p>

            {/* Section 6 */}
            <h2 className="text-2xl font-bold mb-4 mt-10 font-['Space_Grotesk']" id="maximize-earnings">
              How to Maximize Your Spotify Earnings
            </h2>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Here are proven strategies to increase your <strong className="text-white">Spotify revenue</strong>:
            </p>
            <ul className="space-y-3 mb-6">
              {[
                'Target premium markets (USA, UK, Canada, EU, New Zealand) — streams from these countries pay the highest royalties',
                'Use Spotify ad campaigns to reach real, engaged listeners who will stream your music repeatedly',
                'Release music consistently to maintain and grow your monthly listeners',
                'Get placed on editorial and algorithmic playlists for organic discovery',
                'Promote your Spotify profile across social media platforms',
                'Collaborate with other artists in your genre to cross-promote',
                'Use a professional promotion service like StreamsBoost for 100% monetized streams',
              ].map((tip, i) => (
                <li key={i} className="flex gap-3 text-gray-300">
                  <span className="text-emerald-400 mt-1">✓</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="p-8 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 to-green-500/5 mt-12 text-center">
              <h3 className="text-2xl font-bold mb-3 font-['Space_Grotesk']">
                Ready to Grow Your Spotify Streams?
              </h3>
              <p className="text-gray-300 mb-6">
                Start earning more royalties with real, monetized streams from premium markets. Use our Spotify royalty calculator to estimate your earnings, then launch a campaign.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/#calculator" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-black font-bold hover:bg-emerald-400 transition-colors">
                  <Calculator className="w-4 h-4" /> Use Free Calculator
                </a>
                <a href="/#packages" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-emerald-500/50 text-emerald-400 font-bold hover:bg-emerald-500/10 transition-colors">
                  View Campaign Packages
                </a>
              </div>
            </div>

            {/* Related Posts */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <h3 className="text-lg font-bold mb-4">Related Articles</h3>
              <div className="space-y-3">
                <Link to="/blog/how-to-get-more-streams-on-spotify" className="block p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:border-emerald-500/30 transition-colors">
                  <span className="text-emerald-400 font-medium">→ How to Get More Streams on Spotify: 12 Proven Strategies</span>
                </Link>
                <Link to="/blog/how-to-increase-spotify-monthly-listeners" className="block p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:border-emerald-500/30 transition-colors">
                  <span className="text-emerald-400 font-medium">→ How to Increase Spotify Monthly Listeners & Followers</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
