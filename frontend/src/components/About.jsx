import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Target, Users, Building2, Shield, Heart, Zap, Mail } from 'lucide-react';
import ChatbotWidget from './ChatbotWidget';

const About = () => {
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
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              About CivicBot
            </h1>
            <p className="text-xl text-stone-600 leading-relaxed">
              Building the bridge between residents and councils, one conversation at a time.
            </p>
          </div>

          {/* Mission Section */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#8B5CF6] flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="font-display text-3xl font-bold text-stone-900">Our Mission</h2>
            </div>
            <p className="text-lg text-stone-600 leading-relaxed mb-4">
              CivicBot exists to transform the relationship between local communities and their councils. 
              We believe that effective civic engagement shouldn't require navigating complex bureaucracy 
              or waiting weeks for responses.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed">
              Our mission is to turn local frustration into local progress by creating a seamless, 
              intelligent platform where residents' voices are heard and councils can respond with clarity and efficiency.
            </p>
          </section>

          {/* The Problem */}
          <section className="mb-16 bg-stone-50 border border-stone-200 rounded-2xl p-8">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">The Problem We're Solving</h2>
            <div className="space-y-4 text-stone-600">
              <p className="leading-relaxed">
                <strong className="text-stone-900">For Residents:</strong> Reporting issues feels like shouting into the void. 
                PDFs, phone calls, and email chains lead nowhere. You never know if your concern was received, 
                who's handling it, or when it might be resolved.
              </p>
              <p className="leading-relaxed">
                <strong className="text-stone-900">For Councils:</strong> Thousands of unstructured emails, calls, 
                and complaints flood in daily. Important issues get lost in noise. There's no efficient way to 
                prioritize, track, or communicate progress back to constituents.
              </p>
            </div>
          </section>

          {/* Our Solution */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-bold text-stone-900 mb-8">How CivicBot Works</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {/* For Residents */}
              <div className="bg-white border border-stone-200 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-8 h-8 text-[#8B5CF6]" />
                  <h3 className="font-display text-xl font-bold text-stone-900">For Residents</h3>
                </div>
                <ul className="space-y-3 text-stone-600">
                  <li className="flex items-start gap-2">
                    <Zap className="w-5 h-5 text-[#8B5CF6] mt-0.5 shrink-0" />
                    <span>Report issues in plain English using voice or text</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-5 h-5 text-[#8B5CF6] mt-0.5 shrink-0" />
                    <span>Track progress in real-time like tracking a package</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-5 h-5 text-[#8B5CF6] mt-0.5 shrink-0" />
                    <span>Receive updates automatically when status changes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-5 h-5 text-[#8B5CF6] mt-0.5 shrink-0" />
                    <span>Vote on priorities for your neighbourhood</span>
                  </li>
                </ul>
              </div>

              {/* For Councils */}
              <div className="bg-[#8B5CF6] text-white rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="w-8 h-8" />
                  <h3 className="font-display text-xl font-bold">For Councils</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Zap className="w-5 h-5 text-[#E9D5FF] mt-0.5 shrink-0" />
                    <span>Auto-organized feedback by ward, topic, and urgency</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-5 h-5 text-[#E9D5FF] mt-0.5 shrink-0" />
                    <span>Live heatmap showing real community concerns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-5 h-5 text-[#E9D5FF] mt-0.5 shrink-0" />
                    <span>Respond to multiple residents with one update</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-5 h-5 text-[#E9D5FF] mt-0.5 shrink-0" />
                    <span>Demonstrate responsiveness with clear metrics</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Core Values */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-bold text-stone-900 mb-8 text-center">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#E9D5FF] flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-[#8B5CF6]" />
                </div>
                <h3 className="font-display text-lg font-bold text-stone-900 mb-2">Privacy First</h3>
                <p className="text-sm text-stone-600">
                  Your data is yours. We never sell information and use encryption to protect all communications.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#E9D5FF] flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-[#8B5CF6]" />
                </div>
                <h3 className="font-display text-lg font-bold text-stone-900 mb-2">Built with Councils</h3>
                <p className="text-sm text-stone-600">
                  Not built at councils, but with them. We partner with local governments to ensure the platform serves both sides.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#E9D5FF] flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-[#8B5CF6]" />
                </div>
                <h3 className="font-display text-lg font-bold text-stone-900 mb-2">Open to Every Ward</h3>
                <p className="text-sm text-stone-600">
                  CivicBot is launching ward by ward based on postcodes, ensuring quality rollout to every community.
                </p>
              </div>
            </div>
          </section>

          {/* Launch Approach */}
          <section className="mb-16 bg-stone-50 border border-stone-200 rounded-2xl p-8">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">Our Launch Approach</h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              We're not launching everywhere at once. CivicBot is opening ward by ward based on postcodes, 
              ensuring we can deliver excellent service and gather feedback before expanding.
            </p>
            <p className="text-stone-600 leading-relaxed">
              Early members on our waitlist will help shape features, language, and priorities. 
              When we launch in your area, you'll hear from a real person—not a launch funnel.
            </p>
          </section>

          {/* Contact */}
          <section className="text-center">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-4">Get in Touch</h2>
            <p className="text-stone-600 mb-6">
              Have questions about CivicBot? Want to learn more about bringing it to your area?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:info@civicbot.co.uk"
                className="inline-flex items-center gap-2 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white px-8 py-4 rounded-full font-medium transition-colors"
              >
                <Mail className="w-5 h-5" />
                Email us
              </a>
              <a
                href="https://www.instagram.com/civic.bot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white border-2 border-[#8B5CF6] text-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-white px-8 py-4 rounded-full font-medium transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/company/civicbot-ltd/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white border-2 border-[#8B5CF6] text-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-white px-8 py-4 rounded-full font-medium transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
            </div>
          </section>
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

export default About;