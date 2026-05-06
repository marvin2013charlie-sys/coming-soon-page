import React from 'react';
import { ArrowRight, Users, Building2, MessageCircle, TrendingUp } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <header className="nav-header">
        <div className="flex items-center gap-2">
          <img 
            src="/civicbot-logo.jpeg" 
            alt="CivicBot Logo" 
            className="h-8 w-auto"
          />
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-gradient min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 mb-8">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
            <span className="text-sm font-medium text-gray-700">Coming Soon</span>
          </div>
          
          <h1 className="heading-1 mb-6">
            Something incredible is coming for residents and councils
          </h1>
          
          <p className="body-large text-gray-600 max-w-2xl mx-auto mb-12">
            CivicBot is the bridge that turns local frustration into local progress. 
            Residents get a voice that's actually heard. Councils get signal instead of noise. 
            Both sides finally meet in the middle.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="btn-primary group">
              Get Early Access
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">A Bridge Between Two Worlds</h2>
            <p className="body-medium text-gray-600">Connecting residents and councils like never before</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* For Residents */}
            <div className="feature-card">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="heading-3 mb-3">For Residents</h3>
              <p className="body-medium text-gray-600 mb-4">
                Finally, a voice that's actually heard. Report issues, track progress, and see real change in your community.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <MessageCircle className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Instant communication with local councils</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Track the status of your concerns in real-time</span>
                </li>
              </ul>
            </div>

            {/* For Councils */}
            <div className="feature-card">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="heading-3 mb-3">For Councils</h3>
              <p className="body-medium text-gray-600 mb-4">
                Get signal instead of noise. Organize community feedback, prioritize actions, and demonstrate responsiveness.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Organize and prioritize resident feedback</span>
                </li>
                <li className="flex items-start gap-2">
                  <MessageCircle className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">Streamline communication with constituents</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-2 mb-6">Ready to Bridge the Gap?</h2>
          <p className="body-large text-gray-600 mb-8">
            Join the waitlist to be the first to know when CivicBot launches
          </p>
          <button className="btn-primary group">
            Notify Me When It's Ready
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-200">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-gray-500">
            © 2025 CivicBot. Building bridges between residents and councils.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;