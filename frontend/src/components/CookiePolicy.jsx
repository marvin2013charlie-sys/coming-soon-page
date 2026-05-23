import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Cookie, Mail } from 'lucide-react';
import ChatbotWidget from './ChatbotWidget';

const CookiePolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-body" data-testid="cookie-policy-page">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <img
            src="/civicbot-logo.jpeg"
            alt="CivicBot Logo"
            className="h-16 w-auto cursor-pointer"
            onClick={() => navigate('/')}
            data-testid="cookies-logo"
          />
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-stone-600 hover:text-stone-900 font-medium transition-colors"
            data-testid="cookies-back-home-btn"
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
              <Cookie className="w-8 h-8 text-[#8B5CF6]" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-stone-900 mb-4">
              Cookie Policy
            </h1>
            <p className="text-stone-600">Last updated: 23 May 2026</p>
          </div>

          <section className="mb-10 text-stone-600 leading-relaxed space-y-4">
            <p>
              This Cookie Policy explains how CivicBot Ltd ("CivicBot", "we", "us" or "our") uses
              cookies and similar technologies on <a href="https://civicbot.co.uk" className="text-[#8B5CF6] hover:underline">civicbot.co.uk</a>.
              It should be read alongside our <a href="/privacy" className="text-[#8B5CF6] hover:underline">Privacy Policy</a>.
            </p>
            <p>
              Our use of cookies is governed by the Privacy and Electronic Communications Regulations
              2003 (PECR) and the UK General Data Protection Regulation (UK GDPR). We follow the
              guidance issued by the Information Commissioner's Office (ICO).
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">1.</span>What Are Cookies?
            </h2>
            <p className="text-stone-600 leading-relaxed">
              Cookies are small text files stored on your device when you visit a website. They allow
              the site to remember your actions and preferences. We also use similar technologies such
              as local storage and session storage, all of which are collectively referred to as
              "cookies" in this Policy.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">2.</span>Categories of Cookies We Use
            </h2>
            <div className="overflow-x-auto rounded-xl border border-stone-200">
              <table className="w-full text-sm">
                <thead className="bg-stone-50 text-stone-700">
                  <tr>
                    <th className="text-left px-4 py-3 font-bold">Category</th>
                    <th className="text-left px-4 py-3 font-bold">Purpose</th>
                    <th className="text-left px-4 py-3 font-bold">Lawful Basis</th>
                    <th className="text-left px-4 py-3 font-bold">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-600">
                  <tr>
                    <td className="px-4 py-3 font-medium text-stone-900">Strictly Necessary</td>
                    <td className="px-4 py-3">Maintain session state, secure form submissions, run the AI chatbot session.</td>
                    <td className="px-4 py-3">Exempt under PECR Reg. 6(4) — strictly necessary for the service requested by you.</td>
                    <td className="px-4 py-3">Session / up to 30 days</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-stone-900">Functional</td>
                    <td className="px-4 py-3">Remember your preferences (e.g. role selection, postcode entered).</td>
                    <td className="px-4 py-3">Consent</td>
                    <td className="px-4 py-3">Up to 12 months</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-stone-900">Analytics</td>
                    <td className="px-4 py-3">Help us understand site usage, traffic and performance in aggregate.</td>
                    <td className="px-4 py-3">Consent</td>
                    <td className="px-4 py-3">Up to 13 months</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-stone-900">Marketing / Targeting</td>
                    <td className="px-4 py-3">Not currently used. If we add them, we will update this table and re-prompt for consent.</td>
                    <td className="px-4 py-3">Consent</td>
                    <td className="px-4 py-3">N/A</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">3.</span>Third-Party Cookies
            </h2>
            <p className="text-stone-600 leading-relaxed mb-3">
              Some pages on our website may load content or scripts from third parties. Those parties
              may set their own cookies which we do not control. Current third parties include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-stone-600 leading-relaxed">
              <li><strong className="text-stone-900">ZeptoMail (Zoho):</strong> tracking pixels in transactional emails to confirm delivery.</li>
              <li><strong className="text-stone-900">Google Gemini API:</strong> only invoked on your message; no third-party cookies are set in your browser.</li>
            </ul>
            <p className="text-stone-600 leading-relaxed mt-3">
              We encourage you to review the cookie/privacy policies of any third-party site you visit
              via our links.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">4.</span>Your Choices &amp; How to Manage Cookies
            </h2>
            <div className="text-stone-600 leading-relaxed space-y-3">
              <p>
                When required by PECR, we will request your consent through a cookie banner before
                placing non-essential cookies. You can change your preferences at any time by clearing
                cookies via your browser, or by emailing us.
              </p>
              <p>Most browsers let you block or delete cookies. Refer to your browser's help pages:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-[#8B5CF6] hover:underline">Google Chrome</a></li>
                <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer" className="text-[#8B5CF6] hover:underline">Mozilla Firefox</a></li>
                <li><a href="https://support.apple.com/en-gb/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-[#8B5CF6] hover:underline">Apple Safari</a></li>
                <li><a href="https://support.microsoft.com/en-gb/microsoft-edge" target="_blank" rel="noopener noreferrer" className="text-[#8B5CF6] hover:underline">Microsoft Edge</a></li>
              </ul>
              <p>
                Disabling strictly necessary cookies may break parts of the site (e.g. submitting the
                waitlist form, using the chatbot).
              </p>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">5.</span>Do Not Track
            </h2>
            <p className="text-stone-600 leading-relaxed">
              Some browsers offer a "Do Not Track" (DNT) signal. There is no agreed UK standard for
              responding to DNT signals, so our website does not currently respond to them. We
              continue to honour your cookie consent choices regardless.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">6.</span>Changes to This Policy
            </h2>
            <p className="text-stone-600 leading-relaxed">
              We may update this Cookie Policy to reflect changes in technology, regulation or our
              practices. The "Last updated" date will indicate the most recent revision. Material
              changes will be brought to your attention via a banner or email notification where
              appropriate.
            </p>
          </section>

          <section className="mb-4">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">
              <span className="text-[#8B5CF6] mr-2">7.</span>Contact &amp; Complaints
            </h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              For questions about cookies or to make a complaint, contact us first. You also have the
              right to complain to the Information Commissioner's Office (ICO) — see
              {' '}<a href="https://ico.org.uk/make-a-complaint" target="_blank" rel="noopener noreferrer" className="text-[#8B5CF6] hover:underline">ico.org.uk/make-a-complaint</a>.
            </p>
            <div className="bg-stone-50 border border-stone-200 rounded-xl p-6 flex items-start gap-4">
              <Mail className="w-6 h-6 text-[#8B5CF6] mt-1" />
              <div>
                <p className="font-medium text-stone-900 mb-1">CivicBot Ltd</p>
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

export default CookiePolicy;
