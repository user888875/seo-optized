import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Calendar, Clock } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const posts = [
  {
    slug: 'spotify-royalty-calculator-how-much-does-spotify-pay',
    title: 'Spotify Royalty Calculator: How Much Does Spotify Pay Per Stream in 2025?',
    excerpt: 'Use our free Spotify royalty calculator to calculate Spotify earnings, revenue & pay per stream. Learn how much money your streams are worth — the ultimate Spotify stream to money calculator.',
    date: 'January 10, 2025',
    readTime: '8 min read',
    tags: ['spotify royalty calculator', 'spotify pay calculator', 'calculate spotify royalties', 'spotify revenue calculator', 'spotify earnings calculator', 'spotify income calculator'],
  },
  {
    slug: 'how-to-get-more-streams-on-spotify',
    title: 'How to Get More Streams on Spotify: 12 Proven Strategies for 2025',
    excerpt: 'Discover 12 proven methods to get more streams on Spotify, increase Spotify plays, get more listens, and grow your monthly listeners. The complete guide for independent artists.',
    date: 'January 8, 2025',
    readTime: '10 min read',
    tags: ['how to get more streams on spotify', 'how to get more spotify plays', 'increase spotify streams', 'how to get more listens on spotify', 'how to get more views on spotify'],
  },
  {
    slug: 'how-to-increase-spotify-monthly-listeners',
    title: 'How to Increase Spotify Monthly Listeners & Followers in 2025',
    excerpt: 'Complete guide to getting more monthly listeners on Spotify, growing followers, and increasing your plays. Learn how to get more Spotify listeners and build a loyal fanbase.',
    date: 'January 5, 2025',
    readTime: '9 min read',
    tags: ['how to get more listeners on spotify', 'how to increase spotify followers', 'how to get more followers on spotify', 'how to get more monthly listeners on spotify'],
  },
];

export default function BlogIndex() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <Navbar />
      <main className="pt-28 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm mb-6">
              <BookOpen className="w-4 h-4" />
              StreamsBoost Blog
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-['Space_Grotesk']">
              Spotify Growth <span className="text-emerald-400">Resources</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Expert guides on Spotify royalties, stream calculators, promotion strategies, and how to grow your music career as an independent artist.
            </p>
          </motion.div>

          <div className="space-y-8">
            {posts.map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="block group p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-emerald-500/40 hover:bg-emerald-500/[0.04] transition-all duration-300"
                >
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-emerald-400 transition-colors font-['Space_Grotesk']">
                    {post.title}
                  </h2>
                  <p className="text-gray-400 mb-4 leading-relaxed">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-emerald-400 text-sm font-medium group-hover:gap-2 transition-all">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.article>
            ))}
          </div>

          {/* SEO content block */}
          <div className="mt-20 p-8 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 className="text-2xl font-bold mb-4 font-['Space_Grotesk']">About StreamsBoost Blog</h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              The StreamsBoost blog is your go-to resource for everything related to <strong className="text-white">Spotify royalties</strong>, <strong className="text-white">stream calculators</strong>, and <strong className="text-white">music promotion</strong>. Whether you're trying to figure out how much Spotify pays per stream, looking for a free Spotify royalty calculator, or searching for ways to get more streams on Spotify — we've got expert guides to help you succeed.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Our articles cover topics like: how to calculate Spotify royalties, Spotify revenue calculator tools, how to get more Spotify plays, how to increase Spotify monthly listeners, how to get more followers on Spotify, and strategies to grow your music income. All backed by real data and industry experience from helping over 400 independent artists grow their Spotify presence.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
