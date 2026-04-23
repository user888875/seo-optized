import LegalLayout from "../components/LegalLayout";

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="January 2025">
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">1. Introduction</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Welcome to StreamsBoost ("we," "our," or "us"). We are committed to protecting your privacy and personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Spotify promotion services.
        </p>
        <p className="text-gray-300 leading-relaxed">
          By using our services, you agree to the collection and use of information in accordance with this policy.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">2. Information We Collect</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          We collect information that you provide directly to us when using our services:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
          <li><strong className="text-white">Contact Information:</strong> Email address for communication about your campaigns</li>
          <li><strong className="text-white">Spotify Track Links:</strong> URLs to the tracks you want to promote</li>
          <li><strong className="text-white">Genre Information:</strong> Music genre for campaign targeting optimization</li>
          <li><strong className="text-white">Campaign Selection:</strong> Your chosen promotion package</li>
          <li><strong className="text-white">Payment Information:</strong> Processed securely through Stripe or PayPal (we do not store payment card details)</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">3. How We Use Your Information</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          We use the collected information for the following purposes:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
          <li>To execute and deliver your Spotify promotion campaigns</li>
          <li>To set up Spotify ads targeting your selected regions (USA, Canada, UK, EU, NZ, etc.)</li>
          <li>To communicate with you about campaign status and progress</li>
          <li>To process payments and send receipts</li>
          <li>To provide customer support</li>
          <li>To improve our services and optimize campaign performance</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">4. Information Security</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
        </p>
        <p className="text-gray-300 leading-relaxed">
          <strong className="text-white">Important:</strong> We never ask for your Spotify login credentials or password. Our promotion services work through Spotify's official advertising platform and do not require access to your account.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">5. Third-Party Services</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          We use trusted third-party services to operate our business:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
          <li><strong className="text-white">Spotify Ads Platform:</strong> For running your promotion campaigns</li>
          <li><strong className="text-white">Stripe:</strong> For secure payment processing</li>
          <li><strong className="text-white">PayPal:</strong> For alternative payment processing</li>
          <li><strong className="text-white">Netlify:</strong> For form submission handling</li>
        </ul>
        <p className="text-gray-300 leading-relaxed mt-4">
          Each third-party service has their own privacy policy governing the use of your information.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">6. Data Retention</h2>
        <p className="text-gray-300 leading-relaxed">
          We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law. Campaign data is typically retained for 12 months after campaign completion for support and record-keeping purposes.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">7. Your Rights</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Depending on your location, you may have the following rights regarding your personal data:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
          <li>Right to access your personal information</li>
          <li>Right to correct inaccurate data</li>
          <li>Right to request deletion of your data</li>
          <li>Right to withdraw consent</li>
          <li>Right to data portability</li>
        </ul>
        <p className="text-gray-300 leading-relaxed mt-4">
          To exercise any of these rights, please contact us at <span className="text-green-400">support@streamsboost.com</span>.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">8. Cookies and Tracking</h2>
        <p className="text-gray-300 leading-relaxed">
          Our website may use cookies and similar tracking technologies to improve user experience and analyze site traffic. You can control cookie preferences through your browser settings.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">9. Children's Privacy</h2>
        <p className="text-gray-300 leading-relaxed">
          Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have collected information from a minor, please contact us immediately.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">10. Changes to This Policy</h2>
        <p className="text-gray-300 leading-relaxed">
          We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. We encourage you to review this Privacy Policy periodically.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-4">11. Contact Us</h2>
        <p className="text-gray-300 leading-relaxed">
          If you have any questions about this Privacy Policy, please contact us at:
        </p>
        <p className="text-green-400 mt-2">support@streamsboost.com</p>
      </section>
    </LegalLayout>
  );
}
