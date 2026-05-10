import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Scale, FileText, Shield, Mail } from 'lucide-react';
import ChatbotWidget from './ChatbotWidget';

const TermsAndConditions = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-body">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img 
              src="/civicbot-logo.jpeg" 
              alt="CivicBot Logo" 
              className="h-16 w-auto cursor-pointer"
              onClick={() => navigate('/')}
            />
          </div>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-stone-600 hover:text-stone-900 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#E9D5FF] mb-6">
              <Scale className="w-8 h-8 text-[#8B5CF6]" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-stone-900 mb-4">
              Terms and Conditions
            </h1>
            <p className="text-stone-600">
              Last updated: May 10, 2026
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-12">
            <p className="text-stone-600 leading-relaxed">
              Welcome to CivicBot. By accessing or using our platform, you agree to be bound by these Terms and Conditions. 
              Please read them carefully before using our services.
            </p>
          </section>

          {/* Section 1 */}
          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="text-[#8B5CF6]">1.</span> Acceptance of Terms
            </h2>
            <div className="space-y-3 text-stone-600 leading-relaxed">
              <p>
                By accessing and using CivicBot's services, you acknowledge that you have read, understood, 
                and agree to be bound by these Terms and Conditions and our Privacy Policy.
              </p>
              <p>
                If you do not agree to these terms, you must not use our services.
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="text-[#8B5CF6]">2.</span> Description of Service
            </h2>
            <div className="space-y-3 text-stone-600 leading-relaxed">
              <p>
                CivicBot is a platform that facilitates communication between residents and local councils. 
                Our service allows residents to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Report local issues and concerns</li>
                <li>Track the status of reported issues</li>
                <li>Receive updates from local councils</li>
                <li>Participate in community feedback and voting</li>
              </ul>
              <p>
                CivicBot is currently in pre-launch phase. Services are being rolled out ward by ward based on postcode areas.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="text-[#8B5CF6]">3.</span> User Accounts and Waitlist
            </h2>
            <div className="space-y-3 text-stone-600 leading-relaxed">
              <p>
                <strong className="text-stone-900">Waitlist Registration:</strong> By joining our waitlist, you provide your email address 
                and role (resident, council member, or interested party). You consent to receive communications about CivicBot's launch in your area.
              </p>
              <p>
                <strong className="text-stone-900">Accuracy:</strong> You agree to provide accurate, current information during registration.
              </p>
              <p>
                <strong className="text-stone-900">Unsubscribe:</strong> You may unsubscribe from waitlist communications at any time using 
                the unsubscribe link in our emails or by contacting info@civicbot.co.uk
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="text-[#8B5CF6]">4.</span> User Conduct
            </h2>
            <div className="space-y-3 text-stone-600 leading-relaxed">
              <p>When using CivicBot, you agree to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use the service only for lawful purposes</li>
                <li>Not impersonate others or provide false information</li>
                <li>Not use the platform to harass, abuse, or threaten others</li>
                <li>Not attempt to gain unauthorized access to our systems</li>
                <li>Not transmit malicious code or spam</li>
                <li>Respect the privacy and rights of other users</li>
              </ul>
            </div>
          </section>

          {/* Section 5 */}
          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="text-[#8B5CF6]">5.</span> Privacy and Data Protection
            </h2>
            <div className="space-y-3 text-stone-600 leading-relaxed">
              <p>
                <strong className="text-stone-900">Data Collection:</strong> We collect and process personal information as described in our Privacy Policy.
              </p>
              <p>
                <strong className="text-stone-900">Security:</strong> We implement appropriate technical and organizational measures to protect your data.
              </p>
              <p>
                <strong className="text-stone-900">Data Sharing:</strong> We do not sell your personal information. Data shared with councils is done so 
                to facilitate service delivery and issue resolution.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="text-[#8B5CF6]">6.</span> Intellectual Property
            </h2>
            <div className="space-y-3 text-stone-600 leading-relaxed">
              <p>
                All content, features, and functionality of CivicBot, including but not limited to text, graphics, logos, 
                and software, are owned by CivicBot and protected by copyright, trademark, and other intellectual property laws.
              </p>
              <p>
                You may not reproduce, distribute, modify, or create derivative works without our explicit written permission.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="text-[#8B5CF6]">7.</span> Limitation of Liability
            </h2>
            <div className="space-y-3 text-stone-600 leading-relaxed">
              <p>
                CivicBot provides a platform for communication but does not guarantee issue resolution. 
                We are not responsible for:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Actions or inactions of local councils</li>
                <li>Delays in issue resolution</li>
                <li>Service interruptions or technical issues</li>
                <li>Third-party content or links</li>
              </ul>
              <p>
                To the maximum extent permitted by law, CivicBot shall not be liable for any indirect, incidental, 
                special, consequential, or punitive damages.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="text-[#8B5CF6]">8.</span> Service Availability
            </h2>
            <div className="space-y-3 text-stone-600 leading-relaxed">
              <p>
                We strive to maintain service availability but do not guarantee uninterrupted or error-free operation. 
                We reserve the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Modify, suspend, or discontinue services with or without notice</li>
                <li>Perform maintenance that may temporarily affect availability</li>
                <li>Limit access to certain features or areas</li>
              </ul>
            </div>
          </section>

          {/* Section 9 */}
          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="text-[#8B5CF6]">9.</span> Termination
            </h2>
            <div className="space-y-3 text-stone-600 leading-relaxed">
              <p>
                We may terminate or suspend your access to CivicBot immediately, without prior notice, for conduct that 
                we believe violates these Terms or is harmful to other users, us, or third parties.
              </p>
              <p>
                You may discontinue use of our services at any time.
              </p>
            </div>
          </section>

          {/* Section 10 */}
          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="text-[#8B5CF6]">10.</span> Changes to Terms
            </h2>
            <div className="space-y-3 text-stone-600 leading-relaxed">
              <p>
                We reserve the right to modify these Terms at any time. Material changes will be communicated via:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Email notification to registered users</li>
                <li>Notice on our website</li>
                <li>In-app notification (when available)</li>
              </ul>
              <p>
                Your continued use of CivicBot after changes constitutes acceptance of the modified Terms.
              </p>
            </div>
          </section>

          {/* Section 11 */}
          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="text-[#8B5CF6]">11.</span> Governing Law
            </h2>
            <div className="space-y-3 text-stone-600 leading-relaxed">
              <p>
                These Terms shall be governed by and construed in accordance with the laws of England and Wales, 
                without regard to its conflict of law provisions.
              </p>
            </div>
          </section>

          {/* Section 12 */}
          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="text-[#8B5CF6]">12.</span> Contact Information
            </h2>
            <div className="space-y-3 text-stone-600 leading-relaxed">
              <p>If you have questions about these Terms and Conditions, please contact us:</p>
              <div className="bg-stone-50 border border-stone-200 rounded-xl p-6 mt-4">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-[#8B5CF6] mt-1" />
                  <div>
                    <p className="font-medium text-stone-900 mb-1">Email</p>
                    <a href="mailto:info@civicbot.co.uk" className="text-[#8B5CF6] hover:underline">
                      info@civicbot.co.uk
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Acceptance Notice */}
          <div className="bg-[#E9D5FF] border border-[#8B5CF6] rounded-xl p-6 text-center">
            <FileText className="w-8 h-8 text-[#8B5CF6] mx-auto mb-3" />
            <p className="text-stone-900 font-medium mb-2">
              By using CivicBot, you acknowledge that you have read and agree to these Terms and Conditions.
            </p>
            <p className="text-sm text-stone-600">
              Last updated: May 10, 2026
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-stone-200 py-8">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <p className="text-sm text-stone-500">
            © 2026 CivicBot. Building bridges between residents and councils.
          </p>
        </div>
      </footer>

      {/* Chatbot Widget */}
      <ChatbotWidget />
    </div>
  );
};

export default TermsAndConditions;