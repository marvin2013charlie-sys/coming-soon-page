import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Plus, Pencil, Trash2, RefreshCw, ExternalLink,
  LogOut, AlertCircle, Eye, EyeOff, Image as ImageIcon, X, Loader2, Users,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../context/AuthContext';

const API = process.env.REACT_APP_BACKEND_URL;
const CATEGORIES = ['Council Innovation', 'Civic Data', 'Resident Voice', 'Updates'];

const emptyForm = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  cover_image_url: '',
  category: 'Updates',
  published: true,
};

const BlogAdmin = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null); // null = no form open, 'new' or blog id
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API}/api/admin/blogs`, { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to load blogs');
      const data = await res.json();
      setBlogs(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const startNew = () => {
    setForm(emptyForm);
    setEditing('new');
    setShowPreview(false);
  };

  const startEdit = (blog) => {
    setForm({
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      content: blog.content,
      cover_image_url: blog.cover_image_url || '',
      category: blog.category,
      published: blog.published,
    });
    setEditing(blog.id);
    setShowPreview(false);
  };

  const cancelEdit = () => {
    setEditing(null);
    setForm(emptyForm);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        slug: form.slug.trim() || undefined,
        cover_image_url: form.cover_image_url.trim() || null,
      };
      const url = editing === 'new'
        ? `${API}/api/admin/blogs`
        : `${API}/api/admin/blogs/${editing}`;
      const method = editing === 'new' ? 'POST' : 'PUT';
      const res = await fetch(url, {
        method,
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(typeof data.detail === 'string' ? data.detail : 'Save failed');
      await fetchBlogs();
      cancelEdit();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (blog) => {
    if (!window.confirm(`Delete blog post "${blog.title}"? This cannot be undone.`)) return;
    try {
      const res = await fetch(`${API}/api/admin/blogs/${blog.id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Delete failed');
      await fetchBlogs();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-stone-50 font-body" data-testid="blog-admin-page">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/civicbot-logo.jpeg"
              alt="CivicBot Logo"
              className="h-12 w-auto cursor-pointer"
              onClick={() => navigate('/')}
            />
            <div>
              <h1 className="font-display text-xl font-bold text-stone-900">Blog Manager</h1>
              <p className="text-sm text-stone-500">Insights · Resident updates</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/admin')}
              className="hidden sm:inline-flex items-center gap-2 text-sm text-stone-600 hover:text-[#8B5CF6] font-medium transition-colors"
              data-testid="blog-admin-to-waitlist-btn"
            >
              <Users className="w-4 h-4" /> Waitlist
            </button>
            <span className="hidden md:inline text-xs text-stone-500">{user?.email}</span>
            <button
              onClick={handleLogout}
              data-testid="blog-admin-logout-btn"
              className="flex items-center gap-2 px-4 py-2 bg-white border border-stone-200 rounded-full text-sm font-medium text-stone-700 hover:bg-stone-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="pt-28 pb-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Action bar */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-stone-900">All blog posts</h2>
              <p className="text-sm text-stone-500">Published posts appear on /insights</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={fetchBlogs}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-stone-200 rounded-full hover:bg-stone-50 transition-colors text-sm font-medium text-stone-700"
                data-testid="blog-admin-refresh-btn"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                onClick={startNew}
                className="flex items-center gap-2 px-4 py-2 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full text-sm font-medium"
                data-testid="blog-admin-new-btn"
              >
                <Plus className="w-4 h-4" />
                New post
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-6 flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700" data-testid="blog-admin-error">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Editor */}
          {editing && (
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-stone-200 rounded-2xl p-6 md:p-8 mb-8 shadow-sm"
              data-testid="blog-admin-form"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-xl font-bold text-stone-900">
                  {editing === 'new' ? 'New post' : 'Edit post'}
                </h3>
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="text-stone-400 hover:text-stone-700"
                  data-testid="blog-admin-cancel-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="block md:col-span-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-600">Title</span>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="mt-1.5 w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-xl px-4 py-2.5 outline-none transition-all"
                    placeholder="A descriptive blog title"
                    data-testid="blog-form-title"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-600">Slug (optional)</span>
                  <input
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="mt-1.5 w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-xl px-4 py-2.5 outline-none transition-all font-mono text-sm"
                    placeholder="auto-generated-from-title"
                    data-testid="blog-form-slug"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-600">Category</span>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-1.5 w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-xl px-4 py-2.5 outline-none transition-all"
                    data-testid="blog-form-category"
                  >
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </label>

                <label className="block md:col-span-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-600 flex items-center gap-1">
                    <ImageIcon className="w-3 h-3" /> Cover image URL (optional)
                  </span>
                  <input
                    type="url"
                    value={form.cover_image_url}
                    onChange={(e) => setForm({ ...form, cover_image_url: e.target.value })}
                    className="mt-1.5 w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-xl px-4 py-2.5 outline-none transition-all font-mono text-sm"
                    placeholder="https://images.unsplash.com/..."
                    data-testid="blog-form-cover"
                  />
                  {form.cover_image_url && (
                    <img
                      src={form.cover_image_url}
                      alt="Cover preview"
                      className="mt-3 w-full max-h-48 object-cover rounded-xl border border-stone-200"
                    />
                  )}
                </label>

                <label className="block md:col-span-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-600">Excerpt (shown on cards)</span>
                  <textarea
                    required
                    value={form.excerpt}
                    onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                    rows={2}
                    maxLength={400}
                    className="mt-1.5 w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-xl px-4 py-2.5 outline-none transition-all resize-none"
                    placeholder="A short summary residents will see on the Insights page"
                    data-testid="blog-form-excerpt"
                  />
                  <span className="text-xs text-stone-400">{form.excerpt.length}/400</span>
                </label>

                <div className="md:col-span-2">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-600">
                      Content (Markdown supported)
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowPreview(!showPreview)}
                      className="text-xs text-[#8B5CF6] hover:underline flex items-center gap-1"
                      data-testid="blog-form-toggle-preview"
                    >
                      {showPreview ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                      {showPreview ? 'Hide preview' : 'Show preview'}
                    </button>
                  </div>
                  <div className={`grid ${showPreview ? 'md:grid-cols-2 gap-4' : 'grid-cols-1'}`}>
                    <textarea
                      required
                      value={form.content}
                      onChange={(e) => setForm({ ...form, content: e.target.value })}
                      rows={14}
                      className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-xl px-4 py-3 outline-none transition-all font-mono text-sm"
                      placeholder={"# Heading\n\nUse **bold**, *italic*, lists, [links](https://example.com), images:\n\n![alt](https://example.com/image.jpg)"}
                      data-testid="blog-form-content"
                    />
                    {showPreview && (
                      <div className="border border-stone-200 rounded-xl p-4 prose prose-sm max-w-none bg-stone-50 overflow-auto" style={{ maxHeight: '420px' }}>
                        <ReactMarkdown>{form.content || '*Nothing to preview yet*'}</ReactMarkdown>
                      </div>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-stone-400">
                    Tip: use # / ## for headings, **bold**, *italic*, - for lists, [text](url) for links.
                  </p>
                </div>

                <label className="md:col-span-2 flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => setForm({ ...form, published: e.target.checked })}
                    className="w-4 h-4 accent-[#8B5CF6]"
                    data-testid="blog-form-published"
                  />
                  <span className="text-sm text-stone-700">
                    Published (visible on /insights)
                  </span>
                </label>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="px-5 py-2.5 bg-white border border-stone-200 rounded-full text-sm font-medium text-stone-700 hover:bg-stone-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  data-testid="blog-form-save-btn"
                  className="px-6 py-2.5 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full text-sm font-medium transition-colors disabled:opacity-60 inline-flex items-center gap-2"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {saving ? 'Saving…' : (editing === 'new' ? 'Publish post' : 'Save changes')}
                </button>
              </div>
            </form>
          )}

          {/* Blog list */}
          {loading ? (
            <div className="bg-white border border-stone-200 rounded-2xl p-12 text-center">
              <Loader2 className="w-8 h-8 text-[#8B5CF6] animate-spin mx-auto mb-3" />
              <p className="text-stone-600">Loading blog posts…</p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="bg-white border border-stone-200 rounded-2xl p-12 text-center" data-testid="blog-admin-empty">
              <p className="text-stone-600 mb-4">No blog posts yet — create your first one.</p>
              <button
                onClick={startNew}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full text-sm font-medium"
              >
                <Plus className="w-4 h-4" /> Create first post
              </button>
            </div>
          ) : (
            <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden" data-testid="blog-admin-list">
              <table className="w-full">
                <thead className="bg-stone-50 border-b border-stone-200">
                  <tr>
                    <th className="text-left px-6 py-3 text-xs font-bold text-stone-600 uppercase tracking-wider">Title</th>
                    <th className="text-left px-6 py-3 text-xs font-bold text-stone-600 uppercase tracking-wider">Category</th>
                    <th className="text-left px-6 py-3 text-xs font-bold text-stone-600 uppercase tracking-wider">Status</th>
                    <th className="text-left px-6 py-3 text-xs font-bold text-stone-600 uppercase tracking-wider">Updated</th>
                    <th className="text-right px-6 py-3 text-xs font-bold text-stone-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {blogs.map((b) => (
                    <tr key={b.id} className="hover:bg-stone-50 transition-colors" data-testid={`blog-row-${b.slug}`}>
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-stone-900">{b.title}</p>
                        <p className="text-xs text-stone-500 font-mono">/{b.slug}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-[#E9D5FF] text-[#7C3AED]">
                          {b.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {b.published ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700">
                            <Eye className="w-3 h-3" /> Published
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-500">
                            <EyeOff className="w-3 h-3" /> Draft
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-stone-600">
                        {new Date(b.updated_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {b.published && (
                            <a
                              href={`/insights/${b.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-full hover:bg-stone-100 text-stone-500 hover:text-[#8B5CF6] transition-colors"
                              title="View public page"
                              data-testid={`blog-view-${b.slug}`}
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                          <button
                            onClick={() => startEdit(b)}
                            className="p-2 rounded-full hover:bg-stone-100 text-stone-500 hover:text-[#8B5CF6] transition-colors"
                            title="Edit"
                            data-testid={`blog-edit-${b.slug}`}
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(b)}
                            className="p-2 rounded-full hover:bg-red-50 text-stone-500 hover:text-red-600 transition-colors"
                            title="Delete"
                            data-testid={`blog-delete-${b.slug}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogAdmin;
