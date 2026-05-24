import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import ChatbotWidget from './ChatbotWidget';

const API = process.env.REACT_APP_BACKEND_URL;

const BlogPost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API}/api/blogs/${slug}`);
        if (!res.ok) {
          if (res.status === 404) throw new Error('Post not found');
          throw new Error('Failed to load post');
        }
        const data = await res.json();
        if (!cancelled) setPost(data);
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [slug]);

  return (
    <div className="min-h-screen bg-white font-body" data-testid="blog-post-page">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <img
            src="/civicbot-logo.jpeg"
            alt="CivicBot Logo"
            className="h-16 w-auto cursor-pointer"
            onClick={() => navigate('/')}
          />
          <button
            onClick={() => navigate('/insights')}
            className="flex items-center gap-2 text-stone-600 hover:text-stone-900 font-medium transition-colors"
            data-testid="blog-back-to-insights-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            All insights
          </button>
        </div>
      </header>

      <div className="pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          {loading ? (
            <div className="text-center py-24">
              <Loader2 className="w-8 h-8 text-[#8B5CF6] animate-spin mx-auto mb-3" />
              <p className="text-stone-600">Loading…</p>
            </div>
          ) : error ? (
            <div className="text-center py-24" data-testid="blog-post-error">
              <p className="text-stone-700 mb-6">{error}</p>
              <button
                onClick={() => navigate('/insights')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full font-medium"
              >
                ← Back to all insights
              </button>
            </div>
          ) : post && (
            <article>
              <div className="mb-4">
                <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#E9D5FF] text-[#7C3AED]">
                  {post.category}
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-stone-900 tracking-tighter leading-tight mb-6" data-testid="blog-post-title">
                {post.title}
              </h1>

              <div className="flex items-center gap-5 text-sm text-stone-500 mb-8 border-b border-stone-200 pb-6">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" /> {post.author || 'CivicBot Team'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </div>

              {post.cover_image_url && (
                <img
                  src={post.cover_image_url}
                  alt={post.title}
                  className="w-full rounded-2xl mb-10 max-h-[420px] object-cover"
                  data-testid="blog-post-cover"
                />
              )}

              <div className="prose prose-stone prose-lg max-w-none" data-testid="blog-post-content">
                <ReactMarkdown>{post.content}</ReactMarkdown>
              </div>
            </article>
          )}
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

export default BlogPost;
