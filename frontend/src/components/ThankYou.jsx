import React from 'react';
import { CheckCircle, Mail, MapPin, Building2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import ChatbotWidget from './ChatbotWidget';

const ThankYou = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get council info from navigation state
  const councilName = location.state?.councilName || null;
  const councilArea = location.state?.councilArea || null;
  const postcode = location.state?.postcode || null;

  return (
    <div className="min-h-screen bg-white font-body flex items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img 
            src="/civicbot-logo.jpeg" 
            alt="CivicBot Logo" 
            className="h-16 w-auto"
          />
        </div>

        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-[#8B5CF6] flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
        </div>

        {/* Thank You Message */}
        <h1 className="font-display text-4xl sm:text-5xl tracking-tight font-bold text-stone-900 mb-6">
          Thank you for joining the waitlist!
        </h1>

        <p className="text-xl text-stone-600 leading-relaxed mb-4">
          Once we will be in your area, we'll be in touch with you.
        </p>

        <p className="text-lg text-stone-500 mb-8">
          We're launching ward by ward, and you'll be among the first to know when CivicBot arrives in your neighbourhood.
        </p>

        {/* Council Information */}
        {councilName && (
          <div className="bg-white border border-stone-200 rounded-2xl p-6 mb-8 max-w-md mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#8B5CF6] flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="text-xs uppercase tracking-wider font-bold text-stone-500">Your Council Area</p>
                <p className="text-lg font-bold text-stone-900">{councilName}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-left">
              <MapPin className="w-5 h-5 text-[#8B5CF6] mt-0.5" />
              <div>
                <p className="text-sm text-stone-700 font-medium">{councilArea}</p>
                <p className="text-sm text-stone-500">Postcode: {postcode}</p>
              </div>
            </div>
          </div>
        )}

        {/* Contact Info */}
        <div className="bg-white border border-stone-200 rounded-2xl p-6 mb-8 inline-block">
          <div className="flex items-center gap-3 text-stone-700 mb-4">
            <Mail className="w-5 h-5 text-[#8B5CF6]" />
            <div className="text-left">
              <p className="text-xs uppercase tracking-wider font-bold text-stone-500 mb-1">Got questions?</p>
              <a href="mailto:info@civicbot.co.uk" className="text-[#8B5CF6] font-medium hover:underline">
                info@civicbot.co.uk
              </a>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 pt-4 border-t border-stone-200">
            <a
              href="https://www.instagram.com/civicbot_uk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#8B5CF6] hover:text-[#7C3AED] font-medium transition-colors"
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
              className="flex items-center gap-2 text-[#8B5CF6] hover:text-[#7C3AED] font-medium transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
          </div>
        </div>

        {/* Back Button */}
        <div>
          <button
            onClick={() => navigate('/')}
            className="text-stone-600 hover:text-stone-900 font-medium transition-colors"
          >
            ← Back to home
          </button>
        </div>
      </div>
      
      {/* Chatbot Widget */}
      <ChatbotWidget />
    </div>
  );
};

export default ThankYou;