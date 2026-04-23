import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Are the streams monetized? Will I earn royalties?",
    answer:
      "Yes! Every stream we deliver is 100% monetized. You will earn royalty revenue on every play just like any other organic stream. The more streams you receive, the more you earn. Many artists see a return on investment (ROI) that helps offset or exceed their campaign cost.",
  },
  {
    question: "Where do the streams come from?",
    answer:
      "All streams come from targeted Spotify advertising campaigns. We promote your music through official Spotify ad platforms to real listeners in premium markets including USA, Canada, UK, EU countries, New Zealand, and Australia. No bots, no fake accounts — just genuine listeners discovering your music.",
  },
  {
    question: "Are streams safe for my Spotify account?",
    answer:
      "Yes. We deliver streams through safe, white-hat promotion methods that comply with platform guidelines. No bots, no fake accounts, and no artificial engagement. All streams come from real, active Spotify users discovering your music through legitimate advertising channels.",
  },
  {
    question: "When does delivery start after ordering?",
    answer:
      "After your order is confirmed, we review and set up your campaign within 24-48 hours. Once approved, your Spotify ads launch and streams begin delivering. Delivery timelines: Starter (7-14 days), Growth (14-20 days), Pro (30-45 days). You'll receive updates on your campaign progress.",
  },
  {
    question: "Do I need to share my Spotify login credentials?",
    answer:
      "Absolutely not. We only need your Spotify track link (the public URL to your song on Spotify). Your account credentials remain private and secure. We never ask for passwords or any form of account access.",
  },
  {
    question: "How many streams do I need to make money on Spotify?",
    answer:
      "You start earning from your very first stream. At Spotify's average rate of $0.004 per stream, you earn roughly $4 per 1,000 streams, $40 per 10,000 streams, and $400 per 100,000 streams. To make $1,000/month, you'd need approximately 250,000 streams per month. Use our free Spotify royalty calculator above to estimate your earnings based on your stream count.",
  },
  {
    question: "How do I get more streams on Spotify and increase monthly listeners?",
    answer:
      "The most effective ways to get more Spotify streams and increase monthly listeners are: (1) Run targeted Spotify ad campaigns in premium markets like USA, UK, and Canada — this is what StreamsBoost specializes in; (2) Submit to editorial playlists via Spotify for Artists; (3) Promote consistently on TikTok and Instagram; (4) Release music every 4-6 weeks to stay active in the algorithm; (5) Collaborate with artists in your genre. StreamsBoost delivers 100% monetized streams through official Spotify ads, helping you increase streams, listeners, and followers simultaneously.",
  },
  {
    question: "How do I get more followers on Spotify?",
    answer:
      "To increase Spotify followers: ask fans to follow you in every social media post and email, include a follow CTA in your Spotify for Artists bio, create pre-save campaigns before every release (pre-saves convert to follows), run Spotify ad campaigns that expose your artist profile to new listeners, and release consistently so the algorithm pushes your music to more people. Our campaigns target real listeners who are more likely to follow artists they discover.",
  },
  {
    question: "How do I get more plays and listens on Spotify?",
    answer:
      "Getting more plays on Spotify requires a multi-channel approach: use Spotify's ad platform to target listeners in your genre, pitch to playlists (both editorial and independent curators), share your music on TikTok and Instagram Reels with your track playing, build a pre-save campaign before releases, and use a professional promotion service like StreamsBoost to deliver guaranteed streams from real listeners in premium markets.",
  },
  {
    question: "Can I promote multiple tracks at once?",
    answer:
      "Yes, you can purchase multiple campaigns for different tracks simultaneously. Each campaign is tracked independently. For bulk orders with 5+ tracks, contact us for custom pricing and packages.",
  },
  {
    question: "What happens if my stream count doesn't reach the guaranteed amount?",
    answer:
      "We offer a retention guarantee on all campaigns. If your campaign falls short of the target within the delivery window, we will top up the remaining streams at no extra cost. Your results are our priority.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "Refunds are only available BEFORE your campaign starts. Once we launch your Spotify advertising campaign, we cannot process refunds as ad spend has already been committed to Spotify's platform. If your campaign hasn't started yet, contact us within 24 hours of purchase to request a full refund. See our Refund Policy page for complete details.",
  },
];

function FAQItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <button
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between gap-4 px-6 py-5 text-left rounded-xl transition-all duration-200 ${
          open
            ? "bg-[#1A1A1A] border border-[#2A2A2A]"
            : "bg-[#141414]/50 border border-[#2A2A2A] hover:bg-[#1A1A1A]/50"
        }`}
      >
        <span className="text-sm sm:text-base font-medium pr-4">{faq.question}</span>
        <ChevronDown
          className={`w-5 h-5 text-gray-500 shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 py-4 text-gray-400 text-sm leading-relaxed border-b border-l border-r border-[#2A2A2A] rounded-b-xl -mt-px">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="faq" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {isVisible && (
          <>
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-medium mb-6">
                <HelpCircle className="w-4 h-4" />
                Got Questions?
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
                Frequently <span className="text-green-400">Asked</span> Questions
              </h2>
              <p className="text-gray-400 text-lg">
                Everything you need to know about Spotify royalties, how to calculate Spotify earnings, and how to get more streams, followers &amp; listeners on Spotify.
              </p>
            </motion.div>

            {/* FAQ Items */}
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <FAQItem key={index} faq={faq} index={index} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
