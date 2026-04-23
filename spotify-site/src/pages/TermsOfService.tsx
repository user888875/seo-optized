import LegalLayout from "../components/LegalLayout";

export default function TermsOfService() {
  return (
    <LegalLayout title="Terms of Service" lastUpdated="January 2025">
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          By accessing or using StreamsBoost's Spotify promotion services ("Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Services.
        </p>
        <p className="text-gray-300 leading-relaxed">
          We reserve the right to modify these Terms at any time. Continued use of our Services after any changes constitutes your acceptance of the new Terms.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">2. Description of Services</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          StreamsBoost provides Spotify promotion services through official Spotify advertising campaigns. Our services include:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
          <li>Running Spotify ad campaigns to promote your music</li>
          <li>Targeting listeners in premium markets (USA, Canada, UK, EU, NZ, and more)</li>
          <li>Delivering monetized streams that generate royalties for artists</li>
          <li>Providing campaign progress updates and support</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">3. Eligibility</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          To use our Services, you must:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
          <li>Be at least 18 years old</li>
          <li>Have the legal right to promote the music you submit</li>
          <li>Own or have authorization to promote the Spotify tracks submitted</li>
          <li>Have a valid payment method</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">4. Campaign Process</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          When you purchase a campaign:
        </p>
        <ol className="list-decimal list-inside text-gray-300 space-y-2 ml-4">
          <li>You submit your Spotify track link and campaign details</li>
          <li>You complete payment via Stripe or PayPal</li>
          <li>We review and set up your Spotify ad campaign (typically within 24-48 hours)</li>
          <li>Your campaign launches with ads targeting your selected regions</li>
          <li>Streams are delivered gradually according to your package timeline</li>
        </ol>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">5. Delivery Timelines</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Estimated delivery times for each package:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
          <li><strong className="text-white">Starter Campaign (10,000 streams):</strong> 7-14 days</li>
          <li><strong className="text-white">Growth Campaign (50,000 streams):</strong> 14-20 days</li>
          <li><strong className="text-white">Pro Campaign (250,000+ streams):</strong> 30-45 days</li>
        </ul>
        <p className="text-gray-300 leading-relaxed mt-4">
          Delivery times are estimates and may vary based on ad performance, market conditions, and Spotify's platform. We strive to meet these timelines but cannot guarantee exact delivery dates.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">6. Monetization and Royalties</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          All streams delivered through our campaigns are:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
          <li>100% monetized and royalty-generating</li>
          <li>From real Spotify users who encounter your ads</li>
          <li>Compliant with Spotify's platform guidelines</li>
        </ul>
        <p className="text-gray-300 leading-relaxed mt-4">
          Royalty payouts are processed through your distributor (DistroKid, TuneCore, CD Baby, etc.) according to their standard payment schedules. We do not handle royalty payments directly.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">7. Prohibited Content</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          We reserve the right to refuse or cancel campaigns for content that:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
          <li>Infringes on copyrights or intellectual property rights</li>
          <li>Contains hate speech, violence, or illegal content</li>
          <li>Violates Spotify's content policies</li>
          <li>Is not the original work of the submitting artist</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">8. Account Security</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-green-400">Important:</strong> We will NEVER ask for your Spotify login credentials or password.
        </p>
        <p className="text-gray-300 leading-relaxed">
          Our services operate through Spotify's official advertising platform and do not require access to your Spotify account. If anyone claiming to represent StreamsBoost asks for your password, it is a scam.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">9. Payment Terms</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          All payments are processed securely through Stripe or PayPal. Prices are listed in USD and are subject to change. Payment must be completed before campaign setup begins.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">10. Limitation of Liability</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          StreamsBoost provides promotion services on an "as is" basis. We are not liable for:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
          <li>Fluctuations in stream counts due to Spotify's algorithms or policies</li>
          <li>Changes to Spotify's platform that may affect campaign delivery</li>
          <li>Third-party actions beyond our control</li>
          <li>Indirect, incidental, or consequential damages</li>
        </ul>
        <p className="text-gray-300 leading-relaxed mt-4">
          Our maximum liability is limited to the amount paid for the specific campaign in question.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">11. Intellectual Property</h2>
        <p className="text-gray-300 leading-relaxed">
          You retain all rights to your music. By using our Services, you grant us a limited license to use your track information solely for the purpose of running your promotion campaign.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">12. Governing Law</h2>
        <p className="text-gray-300 leading-relaxed">
          These Terms shall be governed by and construed in accordance with applicable laws. Any disputes arising from these Terms or our Services shall be resolved through binding arbitration.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-4">13. Contact Us</h2>
        <p className="text-gray-300 leading-relaxed">
          For questions about these Terms of Service, please contact us at:
        </p>
        <p className="text-green-400 mt-2">support@streamsboost.com</p>
      </section>
    </LegalLayout>
  );
}
