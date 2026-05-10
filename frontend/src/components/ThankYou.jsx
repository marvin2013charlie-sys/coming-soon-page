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
          <div className="flex items-center gap-3 text-stone-700">
            <Mail className="w-5 h-5 text-[#8B5CF6]" />
            <div className="text-left">
              <p className="text-xs uppercase tracking-wider font-bold text-stone-500 mb-1">Got questions?</p>
              <a href="mailto:info@civicbot.co.uk" className="text-[#8B5CF6] font-medium hover:underline">
                info@civicbot.co.uk
              </a>
            </div>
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