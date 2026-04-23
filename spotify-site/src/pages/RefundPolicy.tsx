import LegalLayout from "../components/LegalLayout";
import { AlertTriangle, CheckCircle, XCircle, Clock, Mail } from "lucide-react";

export default function RefundPolicy() {
  return (
    <LegalLayout title="Refund Policy" lastUpdated="January 2025">
      {/* Important Notice Banner */}
      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6 mb-10">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-yellow-400 mb-2">Important Refund Information</h3>
            <p className="text-yellow-200/90 leading-relaxed">
              <strong>Refunds are ONLY eligible before your campaign starts.</strong> Once we launch your Spotify advertising campaign, we cannot process refunds as ad spend has already been committed to Spotify's platform.
            </p>
          </div>
        </div>
      </div>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">Overview</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          At StreamsBoost, we want you to be completely satisfied with our services. This Refund Policy explains when and how you can request a refund for your Spotify promotion campaign.
        </p>
        <p className="text-gray-300 leading-relaxed">
          Please read this policy carefully before making a purchase, as refund eligibility depends on your campaign status.
        </p>
      </section>

      {/* Refund Eligibility Visual */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-6">Refund Eligibility</h2>
        
        <div className="grid gap-4 md:grid-cols-2">
          {/* Eligible */}
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <h3 className="text-lg font-semibold text-green-400">Eligible for Refund</h3>
            </div>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>Campaign has <strong className="text-white">not yet started</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>Request made within <strong className="text-white">24 hours</strong> of purchase</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>No Spotify ads have been <strong className="text-white">launched</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>Campaign is still in <strong className="text-white">review/setup</strong> phase</span>
              </li>
            </ul>
          </div>

          {/* Not Eligible */}
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <XCircle className="w-6 h-6 text-red-500" />
              <h3 className="text-lg font-semibold text-red-400">NOT Eligible for Refund</h3>
            </div>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">✗</span>
                <span>Campaign ads have <strong className="text-white">already launched</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">✗</span>
                <span>Streams have <strong className="text-white">started delivering</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">✗</span>
                <span>Ad spend has been <strong className="text-white">committed to Spotify</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">✗</span>
                <span>Campaign is <strong className="text-white">in progress or completed</strong></span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">Why Can't We Refund After Campaign Starts?</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Once your campaign begins, we commit advertising spend directly to Spotify's advertising platform to run your promotions. This includes:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
          <li>Paying Spotify for ad placements targeting your selected regions</li>
          <li>Setting up audience targeting for USA, Canada, UK, EU, NZ, and more</li>
          <li>Committing budget for the full campaign duration</li>
          <li>Allocating resources for campaign monitoring and optimization</li>
        </ul>
        <p className="text-gray-300 leading-relaxed mt-4">
          Once funds are committed to Spotify's ad platform, they cannot be recovered. This is why we cannot offer refunds after your campaign launches.
        </p>
      </section>

      {/* Timeline Visual */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-6">Campaign Timeline & Refund Window</h2>
        
        <div className="relative">
          {/* Timeline */}
          <div className="border-l-2 border-[#2A2A2A] ml-4 pl-8 space-y-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="absolute -left-10 w-5 h-5 bg-green-500 rounded-full border-4 border-[#0A0A0A]" />
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-semibold">Order Placed</span>
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded">REFUND ELIGIBLE</span>
                </div>
                <p className="text-gray-300 text-sm">You can request a full refund at this stage.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="absolute -left-10 w-5 h-5 bg-green-500 rounded-full border-4 border-[#0A0A0A]" />
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-semibold">Under Review (24-48 hrs)</span>
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded">REFUND ELIGIBLE</span>
                </div>
                <p className="text-gray-300 text-sm">Campaign is being reviewed. Refunds still available.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="absolute -left-10 w-5 h-5 bg-red-500 rounded-full border-4 border-[#0A0A0A]" />
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-red-400" />
                  <span className="text-red-400 font-semibold">Campaign Launched</span>
                  <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded">NO REFUND</span>
                </div>
                <p className="text-gray-300 text-sm">Ads are live on Spotify. Refunds are no longer available.</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div className="absolute -left-10 w-5 h-5 bg-red-500 rounded-full border-4 border-[#0A0A0A]" />
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-red-400" />
                  <span className="text-red-400 font-semibold">Streams Delivering</span>
                  <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded">NO REFUND</span>
                </div>
                <p className="text-gray-300 text-sm">Monetized streams are being delivered to your track.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">How to Request a Refund</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          If your campaign has <strong className="text-white">not yet started</strong>, you can request a refund by:
        </p>
        <ol className="list-decimal list-inside text-gray-300 space-y-3 ml-4">
          <li>Sending an email to <span className="text-green-400">support@streamsboost.com</span></li>
          <li>Include your order confirmation/email and Spotify track link</li>
          <li>State that you wish to cancel and request a refund</li>
          <li>We will verify your campaign status and process eligible refunds within 5-7 business days</li>
        </ol>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">Partial Refunds</h2>
        <p className="text-gray-300 leading-relaxed">
          We do not offer partial refunds for campaigns that have started. Once ads are running, the full campaign will be delivered as purchased. If you experience any issues with stream delivery, please contact support and we will work to resolve the issue or provide campaign credit where appropriate.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">Campaign Issues & Disputes</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          If you experience issues with your campaign (such as significant under-delivery), please contact us before filing a payment dispute. We are committed to customer satisfaction and will work with you to:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
          <li>Investigate any delivery issues</li>
          <li>Extend your campaign if needed</li>
          <li>Provide additional streams to meet your package guarantee</li>
          <li>Offer credit toward future campaigns</li>
        </ul>
      </section>

      {/* Contact Box */}
      <section className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-6">
        <div className="flex items-start gap-4">
          <Mail className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Questions About Refunds?</h3>
            <p className="text-gray-300 leading-relaxed mb-3">
              If you have questions about your eligibility for a refund or need to check your campaign status, contact our support team.
            </p>
            <p className="text-green-400 font-medium">support@streamsboost.com</p>
          </div>
        </div>
      </section>
    </LegalLayout>
  );
}
