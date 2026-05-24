import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Calendar, Loader2, Mail, ArrowUpRight } from 'lucide-react';
import ChatbotWidget from './ChatbotWidget';

const API = process.env.REACT_APP_BACKEND_URL;

const Insights = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${API}/api/blogs`);
        const data = res.ok ? await res.json() : [];
        if (!cancelled) setPosts(data);
      } catch {
        if (!cancelled) setPosts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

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
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          {/* Hero */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-bold text-[#8B5CF6] mb-6">
              <Sparkles className="w-4 h-4" />
              Insights · Resident updates
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-stone-900 mb-6 tracking-tighter">
              Stories &amp; updates from CivicBot
            </h1>
            <p className="text-lg md:text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed">
              Practical insights for council leaders, officers and engaged residents — case studies,
              data and what's actually working in local government.
            </p>
          </div>

          {/* Posts */}
          {loading ? (
            <div className="text-center py-24" data-testid="insights-loading">
              <Loader2 className="w-8 h-8 text-[#8B5CF6] animate-spin mx-auto mb-3" />
              <p className="text-stone-600">Loading insights…</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-16 bg-stone-50 border border-stone-200 rounded-2xl" data-testid="insights-empty">
              <p className="text-stone-700 mb-4 font-medium">Fresh stories on the way.</p>
              <p className="text-stone-500 text-sm mb-6 max-w-md mx-auto">
                We're putting the first issue together. Join the waitlist and we'll email you when it's live.
              </p>
              <button
                onClick={() => navigate('/')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full font-medium"
                data-testid="insights-empty-cta"
              >
                <Mail className="w-4 h-4" /> Join the waitlist
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {posts.map((p) => (
                <article
                  key={p.id}
                  className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:border-[#8B5CF6] hover:shadow-[0_10px_30px_-12px_rgba(139,92,246,0.25)] transition-all cursor-pointer group flex flex-col"
                  onClick={() => navigate(`/insights/${p.slug}`)}
                  data-testid={`insight-card-${p.slug}`}
                >
                  {p.cover_image_url ? (
                    <div className="aspect-[16/9] w-full overflow-hidden bg-stone-100">
                      <img
                        src={p.cover_image_url}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[16/9] w-full bg-gradient-to-br from-[#E9D5FF] to-[#F3E8FF] flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-[#8B5CF6]/40" />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs tracking-[0.18em] uppercase font-bold text-[#8B5CF6] mb-3">
                      {p.category}
                    </div>
                    <h2 className="font-display text-xl font-bold text-stone-900 mb-3 leading-snug group-hover:text-[#8B5CF6] transition-colors">
                      {p.title}
                    </h2>
                    <p className="text-sm text-stone-600 leading-relaxed mb-4 flex-1">{p.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-stone-500 pt-3 border-t border-stone-100">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        {new Date(p.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                      <span className="text-[#8B5CF6] font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                        Read <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="bg-stone-900 rounded-3xl p-10 md:p-14 text-white relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#8B5CF6] opacity-60 blur-3xl" />
            <div className="relative z-10 max-w-2xl">
              <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#E9D5FF] mb-4">
                Be the first to read
              </div>
              <h2 className="font-display text-2xl md:text-4xl font-bold leading-tight mb-4">
                Get the next issue delivered to your inbox.
              </h2>
              <p className="text-stone-300 mb-6">
                Join the waitlist — no spam, unsubscribe in one click.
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
