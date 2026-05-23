import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Mail } from 'lucide-react';
import ChatbotWidget from './ChatbotWidget';

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-body" data-testid="privacy-policy-page">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <img
            src="/civicbot-logo.jpeg"
            alt="CivicBot Logo"
            className="h-16 w-auto cursor-pointer"
            onClick={() => navigate('/')}
            data-testid="privacy-logo"
          />
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-stone-600 hover:text-stone-900 font-medium transition-colors"
            data-testid="privacy-back-home-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </div>
      </header>

      <div className="pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#E9D5FF] mb-6">
              <ShieldCheck className="w-8 h-8 text-[#8B5CF6]" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-stone-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-stone-600">Last updated: 24 May 2026</p>
          </div>

          <section className="mb-10 text-stone-600 leading-relaxed space-y-4">
            <p>
              CivicBot Ltd ("CivicBot", "we", "us" or "our") is committed to protecting your privacy
              and handling your personal data in line with the UK General Data Protection Regulation
              (UK GDPR), the Data Protection Act 2018, and the Privacy and Electronic Communications
              Regulations 2003 (PECR).
            </p>
            <p>
              This Privacy Policy explains what personal data we collect, how we use it, who we share
              it with, how long we keep it, and the rights available to you. By using our website
              <a href="https://civicbot.co.uk" className="text-[#8B5CF6] hover:underline"> civicbot.co.uk</a>
              {' '}or any related services, you confirm that you have read and understood this Policy.
            </p>
            <p>
              <strong className="text-stone-900">UK data residency:</strong> Because CivicBot is built
              to serve UK local authorities, all personal data we control is stored and processed within
              the United Kingdom. We do not transfer council or resident personal data outside the UK.
              See Section 5 for the limited exceptions and safeguards that apply.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">1.</span>Data Controller
            </h2>
            <p className="text-stone-600 leading-relaxed">
              CivicBot Ltd is the data controller responsible for your personal data. You can contact
              us at <a href="mailto:info@civicbot.co.uk" className="text-[#8B5CF6] hover:underline">info@civicbot.co.uk</a> for
              any privacy-related queries, including to exercise your rights under UK data protection law.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">2.</span>Personal Data We Collect
            </h2>
            <div className="text-stone-600 leading-relaxed space-y-3">
              <p>We may collect and process the following categories of personal data:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong className="text-stone-900">Identity & contact data:</strong> email address, role indicator (resident, council, curious).</li>
                <li><strong className="text-stone-900">Location data:</strong> UK postcode you provide, and the council/area we derive from it.</li>
                <li><strong className="text-stone-900">Communications data:</strong> messages you send via our AI chatbot, support emails, and any feedback you share.</li>
                <li><strong className="text-stone-900">Technical data:</strong> IP address, browser type, device information, pages visited, and timestamps, collected automatically via standard server logs.</li>
                <li><strong className="text-stone-900">Cookies:</strong> see our <a href="/cookies" className="text-[#8B5CF6] hover:underline">Cookie Policy</a> for full details.</li>
              </ul>
              <p>
                We do not knowingly collect data from children under 13. If you believe a child has
                provided personal data, contact us and we will delete it.
              </p>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">3.</span>How and Why We Use Your Data
            </h2>
            <p className="text-stone-600 leading-relaxed mb-3">
              Under UK GDPR we must have a lawful basis to process your personal data. The lawful bases we rely on are:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-stone-600 leading-relaxed">
              <li><strong className="text-stone-900">Consent (Art. 6(1)(a) UK GDPR):</strong> when you join our waitlist, opt in to receive updates, or interact with the AI chatbot.</li>
              <li><strong className="text-stone-900">Legitimate interests (Art. 6(1)(f)):</strong> to operate, secure and improve our website and services, prevent fraud, and conduct internal analytics.</li>
              <li><strong className="text-stone-900">Legal obligation (Art. 6(1)(c)):</strong> to comply with applicable UK laws, regulator requests, and court orders.</li>
            </ul>
            <p className="text-stone-600 leading-relaxed mt-3">Specifically, we use your data to:</p>
            <ul className="list-disc pl-6 space-y-2 text-stone-600 leading-relaxed mt-2">
              <li>Add you to the CivicBot pre-launch waitlist and confirm sign-up via email.</li>
              <li>Match your postcode to your local council so we can notify you when CivicBot launches in your ward.</li>
              <li>Send transactional emails (e.g. confirmation, launch notice) via our processor ZeptoMail.</li>
              <li>Respond to your queries and improve our AI chatbot (powered by Google Gemini).</li>
              <li>Detect, prevent and respond to fraud, abuse or security incidents.</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">4.</span>Sharing Your Data
            </h2>
            <div className="text-stone-600 leading-relaxed space-y-3">
              <p>
                We do not sell your personal data. We only share it with the following categories of recipients,
                under written contracts requiring UK GDPR-equivalent safeguards. Every processor listed
                below has been selected on the basis that personal data is stored within the United Kingdom:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong className="text-stone-900">Hosting &amp; database:</strong> UK-based cloud infrastructure (data centres located in England). All production databases and backups are held within the UK.</li>
                <li><strong className="text-stone-900">Email service provider:</strong> ZeptoMail (Zoho) — configured to use UK/EU data residency for transactional email delivery.</li>
                <li><strong className="text-stone-900">Postcode lookup:</strong> postcodes.io — a UK-based, open-data service operated in the UK.</li>
                <li><strong className="text-stone-900">AI chatbot provider:</strong> Google Gemini API. The chatbot is used for general queries only and we do not send identifiable resident or council records to it. See Section 5 for the safeguards that apply.</li>
                <li><strong className="text-stone-900">Local councils:</strong> only once you actively engage with CivicBot post-launch and consent to share data to resolve a specific civic issue. Data shared with councils remains in the UK.</li>
                <li><strong className="text-stone-900">Professional advisers &amp; regulators:</strong> where legally required (e.g. ICO, HMRC, courts) within the UK.</li>
              </ul>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">5.</span>UK Data Residency &amp; International Transfers
            </h2>
            <div className="text-stone-600 leading-relaxed space-y-3">
              <p>
                <strong className="text-stone-900">UK-only by design.</strong> All personal data that
                CivicBot controls — including waitlist records, council data, resident contact details
                and case information — is stored and processed exclusively within the United Kingdom.
                Our primary databases, backups, application servers and logs are hosted in UK data
                centres.
              </p>
              <p>
                <strong className="text-stone-900">No routine overseas transfer.</strong> We do not
                routinely transfer personal data outside the UK. Where a sub-processor offers UK or
                EEA data residency, we always select the UK region. Council data is never transferred
                outside the UK.
              </p>
              <p>
                <strong className="text-stone-900">Limited exception — AI chatbot.</strong> Our
                customer-facing AI chatbot is powered by the Google Gemini API, which may process the
                content of your chat messages on infrastructure outside the UK. To mitigate this:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>The chatbot is used for general public enquiries only — we do not send council case files, resident records or personal identifiers to it.</li>
                <li>You are not required to enter personal data to use the chatbot.</li>
                <li>Any transfer relies on the UK International Data Transfer Agreement (IDTA) or the UK Addendum to the EU Standard Contractual Clauses, together with Google's published technical and organisational measures.</li>
                <li>We will replace this provider with a UK-resident alternative as soon as a commercially viable one is available, and we will update this Policy accordingly.</li>
              </ul>
              <p>
                If you would prefer not to use the AI chatbot, you can contact us directly at{' '}
                <a href="mailto:info@civicbot.co.uk" className="text-[#8B5CF6] hover:underline">info@civicbot.co.uk</a>.
              </p>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">6.</span>How Long We Keep Data
            </h2>
            <p className="text-stone-600 leading-relaxed">
              We retain waitlist data until launch in your area plus a maximum of 24 months after you
              unsubscribe or after our services close, whichever is sooner. Chatbot interactions are
              retained for up to 12 months for service improvement. Server logs are kept for up to 90
              days. We may retain anonymised data indefinitely for analytics.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">7.</span>Your Rights
            </h2>
            <p className="text-stone-600 leading-relaxed mb-3">
              Under UK GDPR and the Data Protection Act 2018 you have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-stone-600 leading-relaxed">
              <li>Access the personal data we hold about you.</li>
              <li>Request rectification of inaccurate data.</li>
              <li>Request erasure ("the right to be forgotten") where lawful.</li>
              <li>Restrict or object to processing.</li>
              <li>Receive your data in a portable format.</li>
              <li>Withdraw consent at any time (where processing is based on consent).</li>
              <li>Lodge a complaint with the Information Commissioner's Office (ICO) at
                {' '}<a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-[#8B5CF6] hover:underline">ico.org.uk</a> or on 0303 123 1113.</li>
            </ul>
            <p className="text-stone-600 leading-relaxed mt-3">
              To exercise any right, email <a href="mailto:info@civicbot.co.uk" className="text-[#8B5CF6] hover:underline">info@civicbot.co.uk</a>.
              We will respond within one month as required by UK GDPR.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">8.</span>Security
            </h2>
            <p className="text-stone-600 leading-relaxed">
              We use industry-standard technical and organisational measures including HTTPS/TLS
              encryption in transit, access controls, hashing of credentials, and encryption at rest
              for our databases. All production systems and backups are hosted in UK data centres in
              line with our UK data residency commitment (see Section 5). While no online service can
              be 100% secure, we work to minimise risk and will notify you and the ICO of a personal
              data breach in line with our statutory obligations under Articles 33–34 UK GDPR.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">9.</span>Marketing and Direct Communications
            </h2>
            <p className="text-stone-600 leading-relaxed">
              We will only send you marketing emails about CivicBot's launch progress where you have
              opted in (under PECR Reg. 22). Every email contains a one-click unsubscribe link. You can
              also email us to unsubscribe at any time.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">10.</span>Changes to This Policy
            </h2>
            <p className="text-stone-600 leading-relaxed">
              We may update this Privacy Policy from time to time. The "Last updated" date at the top
              of this page reflects the most recent revision. Material changes will be notified by
              email or a prominent notice on our website.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">11.</span>Contact
            </h2>
            <div className="bg-stone-50 border border-stone-200 rounded-xl p-6 flex items-start gap-4">
              <Mail className="w-6 h-6 text-[#8B5CF6] mt-1" />
              <div>
                <p className="font-medium text-stone-900 mb-1">CivicBot Ltd — Data Protection</p>
                <a href="mailto:info@civicbot.co.uk" className="text-[#8B5CF6] hover:underline">
                  info@civicbot.co.uk
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>

      <footer className="bg-white border-t border-stone-200 py-8">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <p className="text-sm text-stone-500">© 2026 CivicBot Ltd. All rights reserved.</p>
        </div>
      </footer>

      <ChatbotWidget />
    </div>
  );
};

export default PrivacyPolicy;
