import { Mail, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Logo } from "./Logo";

export default function Footer() {
  const navigate = useNavigate();

  const scrollToSection = (id: string) => {
    navigate("/#" + id);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <footer className="border-t border-[#1A1A1A] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 mb-10">
          {/* Brand */}
          <div className="sm:col-span-2">
            <button onClick={() => navigate("/")} className="mb-4">
              <Logo />
            </button>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
              Spotify royalty calculator + real monetized stream campaigns for independent artists. Get more streams, more listeners &amp; more followers on Spotify. Real streams from targeted ads in USA, Canada, UK, EU, NZ &amp; more. Earn royalties while you grow.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-300 mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "How It Works", id: "how-it-works" },
                { label: "Spotify Calculator", id: "calculator" },
                { label: "Packages", id: "packages" },
                { label: "Trust", id: "trust" },
                { label: "FAQ", id: "faq" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-gray-500 hover:text-green-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Blog / Resources */}
          <div>
            <h4 className="text-sm font-semibold text-gray-300 mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => navigate("/blog")}
                  className="text-sm text-gray-500 hover:text-green-400 transition-colors"
                >
                  Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/blog/spotify-royalty-calculator-how-much-does-spotify-pay")}
                  className="text-sm text-gray-500 hover:text-green-400 transition-colors text-left"
                >
                  Spotify Royalty Calculator Guide
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/blog/how-to-get-more-streams-on-spotify")}
                  className="text-sm text-gray-500 hover:text-green-400 transition-colors text-left"
                >
                  How to Get More Streams
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/blog/how-to-increase-spotify-monthly-listeners")}
                  className="text-sm text-gray-500 hover:text-green-400 transition-colors text-left"
                >
                  Grow Monthly Listeners
                </button>
              </li>
            </ul>
          </div>

          {/* Contact/Legal */}
          <div>
            <h4 className="text-sm font-semibold text-gray-300 mb-4">Contact & Legal</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:support@streamsboost.com"
                  className="text-sm text-gray-500 hover:text-green-400 transition-colors flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  support@streamsboost.com
                </a>
              </li>
              <li>
                <button
                  onClick={() => navigate("/terms")}
                  className="text-sm text-gray-500 hover:text-green-400 transition-colors flex items-center gap-1.5"
                >
                  Terms of Service
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/privacy")}
                  className="text-sm text-gray-500 hover:text-green-400 transition-colors flex items-center gap-1.5"
                >
                  Privacy Policy
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/refunds")}
                  className="text-sm text-gray-500 hover:text-green-400 transition-colors flex items-center gap-1.5"
                >
                  Refund Policy
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* SEO keyword-rich footer text */}
        <div className="pt-6 mb-6 border-t border-[#1A1A1A]">
          <p className="text-gray-700 text-xs leading-relaxed max-w-4xl">
            StreamsBoost offers a free Spotify royalty calculator, Spotify streams calculator, and Spotify earnings calculator to help independent artists estimate their Spotify revenue. Calculate Spotify royalties instantly and plan your music income. We also provide real, monetized Spotify promotion campaigns using Spotify ads targeted to premium markets including the USA, Canada, UK, EU, Australia, and New Zealand. Learn how to get more streams on Spotify, how to increase Spotify monthly listeners, how to get more followers on Spotify, and how to grow your Spotify plays with our expert blog guides and professional promotion services.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#1A1A1A] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            {new Date().getFullYear()} StreamsBoost. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Spotify royalty calculator & music promotion for artists worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
