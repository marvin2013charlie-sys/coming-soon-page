import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Newspaper, TrendingUp, Building2, Mail } from 'lucide-react';
import ChatbotWidget from './ChatbotWidget';

const previews = [
  {
    badge: 'Council Innovation',
    icon: Building2,
    title: 'How three UK councils cut response times by 60%',
    excerpt: 'Inside the workflows, automations and culture changes that turned 14-day SLAs into 3-day ones.',
  },
  {
    badge: 'Civic Data',
    icon: TrendingUp,
    title: 'The five issues residents report most — and why they stall',
    excerpt: 'Potholes, planning, bins, anti-social behaviour, and licensing. We map where the chain breaks.',
  },
  {
    badge: 'Resident Voice',
    icon: Newspaper,
    title: 'What residents actually want from their council in 2026',
    excerpt: 'Survey insights from 1,200 UK residents on transparency, speed and being heard.',
  },
];

const Insights = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-body" data-testid="insights-page">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <img
            src="/civicbot-logo.jpeg"
            alt="CivicBot Logo"
            className="h-16 w-auto cursor-pointer"
            onClick={() => navigate('/')}
            data-testid="insights-logo"
          />
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-stone-600 hover:text-stone-900 font-medium transition-colors"
            data-testid="insights-back-home-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </div>
      </header>

      <div className="pt-32 pb-24">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          {/* Hero */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-bold text-[#8B5CF6] mb-6">
              <Sparkles className="w-4 h-4" />
              Insights · Coming soon
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-stone-900 mb-6 tracking-tighter">
              Stories &amp; updates from UK councils
            </h1>
            <p className="text-lg md:text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed">
              We're building a hub of practical insights for council leaders, officers and engaged
              residents — case studies, data, and what's actually working in local government.
            </p>
          </div>

          {/* Preview Cards */}
          <h2 className="font-display text-2xl font-bold text-stone-900 mb-6">A preview of what's coming</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {previews.map((p, idx) => {
              const Icon = p.icon;
              return (
                <article
                  key={idx}
                  className="bg-white border border-stone-200 rounded-2xl p-6 hover:border-[#8B5CF6] hover:shadow-[0_10px_30px_-12px_rgba(139,92,246,0.25)] transition-all"
                  data-testid={`insight-preview-${idx}`}
                >
                  <div className="w-12 h-12 rounded-xl bg-[#E9D5FF] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-[#8B5CF6]" />
                  </div>
                  <div className="text-xs tracking-[0.18em] uppercase font-bold text-[#8B5CF6] mb-2">
                    {p.badge}
                  </div>
                  <h3 className="font-display text-lg font-bold text-stone-900 mb-3 leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{p.excerpt}</p>
                  <p className="mt-4 text-xs text-stone-400 italic">Publishing soon</p>
                </article>
              );
            })}
          </div>

          {/* CTA */}
          <div className="bg-stone-900 rounded-3xl p-10 md:p-14 text-white relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#8B5CF6] opacity-60 blur-3xl" />
            <div className="relative z-10 max-w-2xl">
              <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#E9D5FF] mb-4">
                Be the first to read
              </div>
              <h2 className="font-display text-2xl md:text-4xl font-bold leading-tight mb-4">
                Get insights delivered to your inbox when we launch.
              </h2>
              <p className="text-stone-300 mb-6">
                Join the waitlist — we'll send you the first issue, no spam, unsubscribe in one click.
              </p>
              <button
                onClick={() => navigate('/')}
                data-testid="insights-cta-join-waitlist"
                className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full px-7 py-4 font-medium transition-all duration-300 shadow-[0_4px_14px_0_rgba(139,92,246,0.39)] hover:shadow-[0_6px_20px_rgba(139,92,246,0.30)] hover:-translate-y-0.5 inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Join the waitlist
              </button>
            </div>
          </div>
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

export default Insights;
