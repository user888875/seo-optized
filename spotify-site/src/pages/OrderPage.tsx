import { useEffect, useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Zap, AlertCircle, Gift } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const packages = [
  {
    name: "Free Trial",
    streams: "1,000-1,200",
    price: "FREE",
    roi: null,
    targeting: "US, Canada, UK, EU",
    isFree: true,
  },
  {
    name: "Starter Campaign",
    streams: "10,000",
    price: "$49",
    roi: "~$30-50",
    targeting: "US, Canada, UK, EU",
    isFree: false,
  },
  {
    name: "Growth Campaign",
    streams: "50,000",
    price: "$149",
    roi: "~$150-250",
    targeting: "US, Canada, UK, EU, NZ",
    isFree: false,
  },
  {
    name: "Viral Campaign",
    streams: "100,000",
    price: "$349",
    roi: "~$300-500",
    targeting: "US, Canada, UK, EU, NZ & more",
    isFree: false,
  },
  {
    name: "Pro Campaign",
    streams: "250,000+",
    price: "$599",
    roi: "~$750-1250",
    targeting: "Global Premium Markets",
    isFree: false,
  },
];

const genres = [
  "Pop",
  "Hip-Hop / Rap",
  "Electronic / EDM",
  "Rock",
  "R&B / Soul",
  "Indie / Alternative",
  "Country",
  "Latin",
  "Jazz",
  "Classical",
  "Other",
];

export default function OrderPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const selectedPackage = searchParams.get("package") || "";

  const [formData, setFormData] = useState({
    email: "",
    trackLink: "",
    genre: "",
    campaignPackage: selectedPackage,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (selectedPackage) {
      setFormData((prev) => ({ ...prev, campaignPackage: selectedPackage }));
    }
  }, [selectedPackage]);

  const selectedPkg = packages.find((pkg) => pkg.name === formData.campaignPackage);

  const cardBg = "bg-[#141414]";
  const inputBg = "bg-[#1A1A1A]";
  const borderStyle = "border-[#2A2A2A]";

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <Navbar />

      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto mb-8">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
              selectedPkg?.isFree
                ? "bg-purple-500/10 border border-purple-500/20 text-purple-400"
                : "bg-green-500/10 border border-green-500/20 text-green-400"
            } text-sm font-medium mb-6`}
          >
            {selectedPkg?.isFree ? <Gift className="w-4 h-4" /> : <Zap className="w-4 h-4" />}
            {selectedPkg?.isFree ? "Free Trial" : "Start Your Campaign"}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            {selectedPkg?.isFree
              ? "Start Your Free Trial"
              : selectedPkg
                ? "Your Campaign Details"
                : "Order Your Campaign"}
          </h1>

          {selectedPkg ? (
            <div className="space-y-3">
              <div className="text-gray-400 text-lg">
                <span className="text-white font-semibold">{selectedPkg.name}</span>
                {" — "}
                <span
                  className={`font-semibold ${selectedPkg.isFree ? "text-purple-400" : "text-green-400"}`}
                >
                  {selectedPkg.price}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ${
                    selectedPkg.isFree
                      ? "bg-purple-500/10 border border-purple-500/20 text-purple-400"
                      : "bg-green-500/10 border border-green-500/20 text-green-400"
                  }`}
                >
                  {selectedPkg.streams} Monetized Streams
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-400">
                  Targeting: {selectedPkg.targeting}
                </span>

                {selectedPkg.roi && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-400">
                    ROI: {selectedPkg.roi}
                  </span>
                )}

                {selectedPkg.isFree && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    No Credit Card Required
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-500 max-w-md mx-auto pt-2">
                {selectedPkg.isFree
                  ? "Try our service risk-free. Submit your track details and we’ll review your free trial request."
                  : "Submit your details and we’ll email your invoice. Delivery begins after payment is received."
                }
              </p>
            </div>
          ) : (
            <p className="text-gray-400 mt-4">
              Choose a package and submit your track details. All campaigns deliver monetized streams from premium Spotify ad markets.
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className={`${cardBg} rounded-2xl border ${borderStyle} p-6 md:p-10`}>
            <form
              name="campaign-form"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              action="/order-success.html"
              className="space-y-6"
            >
              <input type="hidden" name="form-name" value="campaign-form" />
              <input type="hidden" name="bot-field" />

              <div>
                <label htmlFor="artist-email" className="block text-sm font-medium text-gray-300 mb-2">
                  Artist Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  id="artist-email"
                  name="Artist Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="your@email.com"
                  className={`w-full px-4 py-3.5 rounded-xl ${inputBg} border ${borderStyle} text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all text-sm`}
                />
              </div>

              <div>
                <label htmlFor="spotify-track-link" className="block text-sm font-medium text-gray-300 mb-2">
                  Spotify Track Link <span className="text-red-400">*</span>
                </label>
                <input
                  type="url"
                  id="spotify-track-link"
                  name="Spotify Track Link"
                  required
                  value={formData.trackLink}
                  onChange={(e) => setFormData((prev) => ({ ...prev, trackLink: e.target.value }))}
                  placeholder="https://open.spotify.com/track/..."
                  className={`w-full px-4 py-3.5 rounded-xl ${inputBg} border ${borderStyle} text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all text-sm`}
                />
              </div>

              <div>
                <label htmlFor="genre" className="block text-sm font-medium text-gray-300 mb-2">
                  Genre <span className="text-red-400">*</span>
                </label>
                <select
                  id="genre"
                  name="Genre"
                  required
                  value={formData.genre}
                  onChange={(e) => setFormData((prev) => ({ ...prev, genre: e.target.value }))}
                  className={`w-full px-4 py-3.5 rounded-xl ${inputBg} border ${borderStyle} text-white focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all text-sm appearance-none cursor-pointer`}
                >
                  <option value="">Select your genre</option>
                  {genres.map((genre) => (
                    <option key={genre} value={genre}>
                      {genre}
                    </option>
                  ))}
                </select>
              </div>

              {selectedPackage ? (
                <div>
                  <label htmlFor="campaign-package" className="block text-sm font-medium text-gray-300 mb-2">
                    Campaign Package
                  </label>
                  <input
                    type="text"
                    id="campaign-package"
                    name="Campaign Package"
                    readOnly
                    value={formData.campaignPackage}
                    className={`w-full px-4 py-3.5 rounded-xl ${inputBg} border ${borderStyle} text-gray-300 focus:outline-none text-sm`}
                  />
                </div>
              ) : (
                <div>
                  <label htmlFor="campaign-package" className="block text-sm font-medium text-gray-300 mb-2">
                    Campaign Package <span className="text-red-400">*</span>
                  </label>
                  <select
                    id="campaign-package"
                    name="Campaign Package"
                    required
                    value={formData.campaignPackage}
                    onChange={(e) => setFormData((prev) => ({ ...prev, campaignPackage: e.target.value }))}
                    className={`w-full px-4 py-3.5 rounded-xl ${inputBg} border ${borderStyle} text-white focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all text-sm appearance-none cursor-pointer`}
                  >
                    <option value="">Select a package</option>
                    {packages.map((pkg) => (
                      <option key={pkg.name} value={pkg.name}>
                        {pkg.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="pt-8 border-t border-[#2A2A2A]">
                <p className="text-center text-sm text-gray-500 mb-6">
                  {selectedPkg?.isFree
                    ? "No credit card required. We’ll review your free trial request and contact you by email."
                    : "After you submit, we’ll email your invoice. Delivery starts after payment is received."
                  }
                </p>

                <button
                  type="submit"
                  className={`w-full px-6 py-4 font-semibold rounded-xl transition-all duration-200 ${
                    selectedPkg?.isFree
                      ? "bg-purple-500 hover:bg-purple-400 text-white"
                      : "bg-green-500 hover:bg-green-400 text-[#0A0A0A]"
                  }`}
                >
                  Submit
                </button>

                <div className="mt-6 p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-xl">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="text-yellow-400 font-medium mb-1">Refund Policy</p>
                      <p className="text-gray-400">
                        Refunds are only available <strong className="text-white">before your campaign starts</strong>. Once we launch your Spotify ads, refunds cannot be processed as ad spend has been committed.{" "}
                        <Link to="/refunds" className="text-green-400 hover:text-green-300 underline">
                          View full refund policy
                        </Link>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
