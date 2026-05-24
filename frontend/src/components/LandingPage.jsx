import React, { useState } from 'react';
import { Mail, ArrowRight, Users, Building2, MessagesSquare, CircleCheck, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ChatbotWidget from './ChatbotWidget';

const LandingPage = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('resident');
  const [selectedRoleCTA, setSelectedRoleCTA] = useState('resident');
  const [email, setEmail] = useState('');
  const [emailCTA, setEmailCTA] = useState('');
  const [postcode, setPostcode] = useState('');
  const [postcodeCTA, setPostcodeCTA] = useState('');
  const [firstName, setFirstName] = useState('');
  const [firstNameCTA, setFirstNameCTA] = useState('');
  const [issue, setIssue] = useState('');
  const [issueCTA, setIssueCTA] = useState('');
  const [urgency, setUrgency] = useState('');
  const [urgencyCTA, setUrgencyCTA] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/waitlist/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          role: selectedRole,
          postcode,
          first_name: firstName || null,
          issue: selectedRole === 'resident' ? (issue || null) : null,
          urgency: selectedRole === 'resident' ? (urgency || null) : null,
        })
      });
      const data = await response.json();
      if (response.ok) {
        if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
          window.gtag('event', 'waitlist_signup', { role: selectedRole, council: data.council_name || 'unknown' });
        }
        navigate('/thank-you', {
          state: {
            councilName: data.council_name,
            councilArea: data.council_area,
            postcode: data.postcode
          }
        });
      } else {
        alert(data.detail || 'Failed to join waitlist. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Network error. Please check your connection and try again.');
    }
  };

  const handleSubmitCTA = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/waitlist/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailCTA,
          role: selectedRoleCTA,
          postcode: postcodeCTA,
          first_name: firstNameCTA || null,
          issue: selectedRoleCTA === 'resident' ? (issueCTA || null) : null,
          urgency: selectedRoleCTA === 'resident' ? (urgencyCTA || null) : null,
        })
      });
      const data = await response.json();
      if (response.ok) {
        if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
          window.gtag('event', 'waitlist_signup', { role: selectedRoleCTA, council: data.council_name || 'unknown' });
        }
        navigate('/thank-you', {
          state: {
            councilName: data.council_name,
            councilArea: data.council_area,
            postcode: data.postcode
          }
        });
      } else {
        alert(data.detail || 'Failed to join waitlist. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Network error. Please check your connection and try again.');
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 font-body">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/civicbot-logo.jpeg"
              alt="CivicBot Logo"
              className="h-16 w-auto" />

          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="/insights"
              data-testid="nav-insights-link"
              className="hidden sm:inline-block text-sm font-medium text-stone-700 hover:text-[#8B5CF6] transition-colors"
            >
              Insights
            </a>
            <span className="text-xs tracking-[0.2em] uppercase font-bold text-[#8B5CF6] hidden md:inline-block">
              Coming Soon
            </span>
            <a
              href="#waitlist-form-hero"
              className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 shadow-[0_4px_14px_0_rgba(139,92,246,0.39)] hover:shadow-[0_6px_20px_rgba(139,92,246,0.30)] hover:-translate-y-0.5">

              Join the waitlist
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pb-32 grain-texture bg-stone-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 reveal" style={{ animationDelay: '0.1s' }}>
              <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-bold text-[#8B5CF6] mb-8">
                <span className="w-6 h-px bg-[#8B5CF6]"></span>
                CivicBot · Pre-launch
              </div>
              
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-tighter font-bold text-stone-900 leading-[1.02]">
                Something{' '}
                <span className="relative inline-block">
                  <span className="relative z-10">incredible</span>
                  <span className="absolute left-0 right-0 bottom-1 h-3 bg-[#E9D5FF] -z-0 rounded-sm"></span>
                </span>{' '}
                is coming for residents and councils.
              </h1>
              
              <p className="mt-8 text-lg sm:text-xl leading-relaxed text-stone-600 max-w-2xl">
                CivicBot is the bridge that turns local frustration into local progress. 
                Residents get a voice that's actually heard. Councils get signal instead of noise. 
                Both sides finally meet in the middle.
              </p>
              
              {/* Waitlist Form */}
              <div className="mt-10">
                <form onSubmit={handleSubmit} className="w-full max-w-xl" id="waitlist-form-hero">
                  {/* Role Selection */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setSelectedRole('resident')}
                      className={`text-xs tracking-wide px-4 py-2 rounded-full border transition-all ${
                      selectedRole === 'resident' ?
                      'bg-[#8B5CF6] text-white border-[#8B5CF6]' :
                      'bg-white text-stone-700 border-stone-200 hover:border-[#8B5CF6]/40'}`
                      }>

                      I'm a resident
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedRole('council')}
                      className={`text-xs tracking-wide px-4 py-2 rounded-full border transition-all ${
                      selectedRole === 'council' ?
                      'bg-[#8B5CF6] text-white border-[#8B5CF6]' :
                      'bg-white text-stone-700 border-stone-200 hover:border-[#8B5CF6]/40'}`
                      }>

                      I'm with a council
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedRole('curious')}
                      className={`text-xs tracking-wide px-4 py-2 rounded-full border transition-all ${
                      selectedRole === 'curious' ?
                      'bg-[#8B5CF6] text-white border-[#8B5CF6]' :
                      'bg-white text-stone-700 border-stone-200 hover:border-[#8B5CF6]/40'}`
                      }>

                      Just curious
                    </button>
                  </div>
                  
                  {/* Email and Postcode Inputs */}
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-col sm:flex-row gap-3 items-stretch">
                      <div className="relative flex-1">
                        <Mail className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-stone-400" />
                        <input
                          type="email"
                          placeholder="your@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-full pl-12 pr-6 py-4 outline-none text-stone-900 placeholder:text-stone-400 transition-all"
                          required />

                      </div>
                      <div className="relative sm:w-40">
                        <input
                          type="text"
                          placeholder="Postcode"
                          value={postcode}
                          onChange={(e) => setPostcode(e.target.value.toUpperCase())}
                          className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-full px-6 py-4 outline-none text-stone-900 placeholder:text-stone-400 transition-all"
                          required
                          maxLength={8}
                        />
                      </div>
                    </div>
                    <input
                      type="text"
                      placeholder="First name (optional)"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      maxLength={80}
                      data-testid="hero-first-name-input"
                      className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-full px-6 py-4 outline-none text-stone-900 placeholder:text-stone-400 transition-all"
                    />
                    {selectedRole === 'resident' && (
                      <>
                        <textarea
                          placeholder="What local issue matters most to you? (optional)"
                          value={issue}
                          onChange={(e) => setIssue(e.target.value)}
                          maxLength={1000}
                          rows={3}
                          data-testid="hero-issue-input"
                          className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-2xl px-6 py-4 outline-none text-stone-900 placeholder:text-stone-400 transition-all resize-none"
                        />
                        <select
                          value={urgency}
                          onChange={(e) => setUrgency(e.target.value)}
                          data-testid="hero-urgency-input"
                          className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-full px-6 py-4 outline-none text-stone-900 transition-all"
                        >
                          <option value="">How urgent is this for you? (optional)</option>
                          <option value="low">Low — annoying but not pressing</option>
                          <option value="medium">Medium — needs sorting soon</option>
                          <option value="high">High — affecting daily life</option>
                        </select>
                      </>
                    )}
                    <button
                      type="submit"
                      className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full px-7 py-4 font-medium transition-all duration-300 shadow-[0_4px_14px_0_rgba(139,92,246,0.39)] hover:shadow-[0_6px_20px_rgba(139,92,246,0.30)] hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0 inline-flex items-center justify-center gap-2 whitespace-nowrap">

                      Get early access
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <p className="mt-3 text-xs text-stone-500">
                    No spam. Unsubscribe in one click. We'll only write when there's something real to share.
                  </p>
                </form>
              </div>
              
              {/* Trust Indicators */}
              <div className="mt-12 flex items-center gap-6 text-sm text-stone-500">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#8B5CF6]" />
                  <span>Built for neighbourhoods</span>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#8B5CF6]" />
                  <span>Designed with councils</span>
                </div>
              </div>
            </div>
            
            {/* Right Image */}
            <div className="lg:col-span-5 relative reveal" style={{ animationDelay: '0.3s' }}>
              <div className="relative aspect-[4/5] w-full rounded-[2rem] overflow-hidden bg-[#F3E8FF] border border-stone-200 shadow-[0_30px_60px_-30px_rgba(139,92,246,0.35)]">
                <img
                  src="https://static.prod-images.emergentagent.com/jobs/048b04ef-3522-45d2-bdad-dbf43f3ad159/images/6b574b7579a6677569417d1c8aec268eb76aabdc521baa6e67b430104c35c5d2.png"
                  alt="An abstract bridge connecting residents and councils"
                  className="w-full h-full object-cover animate-slow-drift" />

                
                {/* Overlay Card */}
                <div className="absolute bottom-5 left-5 right-5 bg-white/85 backdrop-blur-md border border-white/60 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#8B5CF6] flex items-center justify-center shrink-0">
                    <MessagesSquare className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.18em] uppercase font-bold text-[#8B5CF6]">
                      The bridge
                    </p>
                    <p className="text-sm text-stone-700 leading-snug">
                      One conversation. Two sides of City Hall.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Banner */}
      <div className="bg-[#8B5CF6] text-white py-5 overflow-hidden border-y border-[#7C3AED]">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(10)].map((_, i) =>
          <div key={i} className="flex items-center gap-6 px-6">
              <span className="text-xs tracking-[0.25em] uppercase font-medium text-[#E9D5FF]">
                Built with councils, not at them
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#E9D5FF]/50"></span>
              <span className="text-xs tracking-[0.25em] uppercase font-medium text-[#E9D5FF]">
                Open to every ward
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#E9D5FF]/50"></span>
              <span className="text-xs tracking-[0.25em] uppercase font-medium text-[#E9D5FF]">
                Privacy-first, by design
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#E9D5FF]/50"></span>
              <span className="text-xs tracking-[0.25em] uppercase font-medium text-[#E9D5FF]">
                Plain language, every time
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#E9D5FF]/50"></span>
              <span className="text-xs tracking-[0.25em] uppercase font-medium text-[#E9D5FF]">
                Real updates, no PR fluff
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#E9D5FF]/50"></span>
            </div>
          )}
        </div>
      </div>

      {/* Explainer Section */}
      <section className="py-24 md:py-32 bg-white border-y border-stone-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#8B5CF6] mb-6">
              The problem · The bridge
            </div>
            <h2 className="font-display text-3xl sm:text-5xl tracking-tight font-bold text-stone-900 leading-tight">
              Residents shout into the void.<br />
              Councils drown in noise.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-stone-600">
              A pothole stays open for months. A planning notice gets missed. A town hall meeting reaches twelve people. 
              The disconnect isn't because anyone stopped caring — it's because the wires between residents and councils 
              were never built for how we live now. CivicBot rebuilds them.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {/* For Residents Card */}
            <div className="md:col-span-6 bg-stone-100 border border-stone-300 rounded-3xl overflow-hidden flex flex-col">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="https://static.prod-images.emergentagent.com/jobs/048b04ef-3522-45d2-bdad-dbf43f3ad159/images/7995b883076a068a48581684f342ba067f900d50addd1f507ebb86662059ee80.png"
                  alt="A diverse community gathering in a park"
                  className="w-full h-full object-cover" />

              </div>
              <div className="p-8 md:p-10">
                <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-bold text-[#8B5CF6] mb-4">
                  <Users className="w-3.5 h-3.5" />
                  For residents
                </div>
                <h3 className="font-display text-2xl md:text-3xl tracking-tight font-bold text-stone-900 leading-snug">
                  Report it once. Track it like a parcel.
                </h3>
                <p className="mt-4 text-stone-600 leading-relaxed">
                  Tell CivicBot in plain English. It routes the right department, chases updates, and tells you when 
                  something actually moves. No more PDF forms. No more "we'll get back to you."
                </p>
                <ul className="mt-6 space-y-2 text-sm text-stone-700">
                  <li className="flex items-start gap-2">
                    <CircleCheck className="w-4 h-4 mt-0.5 text-[#8B5CF6] shrink-0" />
                    <span>Speak naturally — voice or text, any language</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CircleCheck className="w-4 h-4 mt-0.5 text-[#8B5CF6] shrink-0" />
                    <span>See real-time progress on local issues</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CircleCheck className="w-4 h-4 mt-0.5 text-[#8B5CF6] shrink-0" />
                    <span>Vote on what your neighbourhood needs next</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* For Councils Card */}
            <div className="md:col-span-6 bg-[#8B5CF6] text-white rounded-3xl overflow-hidden flex flex-col">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1653249257009-ada4b34e0776?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBjaXR5JTIwaGFsbHxlbnwwfHx8fDE3NzgwNjExNjR8MA&ixlib=rb-4.1.0&q=85"
                  alt="Modern city hall architecture"
                  className="w-full h-full object-cover opacity-95" />

              </div>
              <div className="p-8 md:p-10">
                <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-bold text-[#E9D5FF] mb-4">
                  <Building2 className="w-3.5 h-3.5" />
                  For councils
                </div>
                <h3 className="font-display text-2xl md:text-3xl tracking-tight font-bold leading-snug">
                  Signal, not 4,000 unread emails.
                </h3>
                <p className="mt-4 text-[#E9D5FF] leading-relaxed">
                  CivicBot clusters resident input by ward, by topic, by urgency. Your team sees what's actually 
                  happening on the ground — and responds with one click that reaches everyone affected.
                </p>
                <ul className="mt-6 space-y-2 text-sm text-white/90">
                  <li className="flex items-start gap-2">
                    <CircleCheck className="w-4 h-4 mt-0.5 text-[#E9D5FF] shrink-0" />
                    <span>Live heatmap of resident concerns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CircleCheck className="w-4 h-4 mt-0.5 text-[#E9D5FF] shrink-0" />
                    <span>Auto-summarised case files for officers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CircleCheck className="w-4 h-4 mt-0.5 text-[#E9D5FF] shrink-0" />
                    <span>Broadcast updates that don't get lost in inboxes</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bridge Card */}
          <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 bg-stone-100 border border-stone-300 rounded-3xl p-8 md:p-10">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-[#8B5CF6] flex items-center justify-center shrink-0">
                <MessagesSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#8B5CF6]">
                  The CivicBot bridge
                </p>
                <p className="font-display text-xl md:text-2xl text-stone-900 mt-1 tracking-tight font-bold">
                  One conversation that flows both ways.
                </p>
              </div>
            </div>
            <a
              href="#waitlist-form-hero"
              className="inline-flex items-center gap-2 text-[#8B5CF6] font-medium hover:gap-3 transition-all">

              Be first in line
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="bg-stone-900 rounded-[2rem] p-10 md:p-16 text-white relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#8B5CF6] opacity-60 blur-3xl"></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-7">
                <div className="text-xs tracking-[0.2em] uppercase font-bold text-[#E9D5FF] mb-5">
                  Get on the list
                </div>
                <h2 className="font-display text-3xl sm:text-5xl tracking-tight font-bold leading-tight">
                  We're opening CivicBot based on the postcode.<br />
                  Make sure yours is one of them.
                </h2>
                <p className="mt-5 text-lg text-stone-300 max-w-xl">
                  Early members shape the first version — features, language, priorities. 
                  You'll hear from a real person, not a launch funnel.
                </p>
              </div>
              
              <div className="lg:col-span-5">
                <form onSubmit={handleSubmitCTA} className="w-full max-w-xl" id="waitlist-form-cta">
                  {/* Role Selection */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setSelectedRoleCTA('resident')}
                      className={`text-xs tracking-wide px-4 py-2 rounded-full border transition-all ${
                      selectedRoleCTA === 'resident' ?
                      'bg-[#8B5CF6] text-white border-[#8B5CF6]' :
                      'bg-white text-stone-700 border-stone-200 hover:border-[#8B5CF6]/40'}`
                      }>

                      I'm a resident
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedRoleCTA('council')}
                      className={`text-xs tracking-wide px-4 py-2 rounded-full border transition-all ${
                      selectedRoleCTA === 'council' ?
                      'bg-[#8B5CF6] text-white border-[#8B5CF6]' :
                      'bg-white text-stone-700 border-stone-200 hover:border-[#8B5CF6]/40'}`
                      }>

                      I'm with a council
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedRoleCTA('curious')}
                      className={`text-xs tracking-wide px-4 py-2 rounded-full border transition-all ${
                      selectedRoleCTA === 'curious' ?
                      'bg-[#8B5CF6] text-white border-[#8B5CF6]' :
                      'bg-white text-stone-700 border-stone-200 hover:border-[#8B5CF6]/40'}`
                      }>

                      Just curious
                    </button>
                  </div>
                  
                  {/* Email and Postcode Inputs */}
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-col sm:flex-row gap-3 items-stretch">
                      <div className="relative flex-1">
                        <Mail className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-stone-400" />
                        <input
                          type="email"
                          placeholder="your@email.com"
                          value={emailCTA}
                          onChange={(e) => setEmailCTA(e.target.value)}
                          className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-full pl-12 pr-6 py-4 outline-none text-stone-900 placeholder:text-stone-400 transition-all"
                          required />

                      </div>
                      <div className="relative sm:w-40">
                        <input
                          type="text"
                          placeholder="Postcode"
                          value={postcodeCTA}
                          onChange={(e) => setPostcodeCTA(e.target.value.toUpperCase())}
                          className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-full px-6 py-4 outline-none text-stone-900 placeholder:text-stone-400 transition-all"
                          required
                          maxLength={8}
                        />
                      </div>
                    </div>
                    <input
                      type="text"
                      placeholder="First name (optional)"
                      value={firstNameCTA}
                      onChange={(e) => setFirstNameCTA(e.target.value)}
                      maxLength={80}
                      data-testid="cta-first-name-input"
                      className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-full px-6 py-4 outline-none text-stone-900 placeholder:text-stone-400 transition-all"
                    />
                    {selectedRoleCTA === 'resident' && (
                      <>
                        <textarea
                          placeholder="What local issue matters most to you? (optional)"
                          value={issueCTA}
                          onChange={(e) => setIssueCTA(e.target.value)}
                          maxLength={1000}
                          rows={3}
                          data-testid="cta-issue-input"
                          className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-2xl px-6 py-4 outline-none text-stone-900 placeholder:text-stone-400 transition-all resize-none"
                        />
                        <select
                          value={urgencyCTA}
                          onChange={(e) => setUrgencyCTA(e.target.value)}
                          data-testid="cta-urgency-input"
                          className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-full px-6 py-4 outline-none text-stone-900 transition-all"
                        >
                          <option value="">How urgent is this for you? (optional)</option>
                          <option value="low">Low — annoying but not pressing</option>
                          <option value="medium">Medium — needs sorting soon</option>
                          <option value="high">High — affecting daily life</option>
                        </select>
                      </>
                    )}
                    <button
                      type="submit"
                      className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full px-7 py-4 font-medium transition-all duration-300 shadow-[0_4px_14px_0_rgba(139,92,246,0.39)] hover:shadow-[0_6px_20px_rgba(139,92,246,0.30)] hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0 inline-flex items-center justify-center gap-2 whitespace-nowrap">

                      Get early access
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <p className="mt-3 text-xs text-stone-400">
                    No spam. Unsubscribe in one click. We'll only write when there's something real to share.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-stone-200 pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <img
                src="/civicbot-logo.jpeg"
                alt="CivicBot Logo"
                className="h-12 w-auto mb-4"
              />
              <p className="text-sm text-stone-500 leading-relaxed max-w-xs">
                Building the bridge between residents and councils — one conversation at a time.
              </p>
            </div>

            {/* Quick Links */}
            <div data-testid="footer-quick-links">
              <h4 className="text-xs tracking-[0.2em] uppercase font-bold text-[#8B5CF6] mb-5">
                Quick Links
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="/" className="text-stone-600 hover:text-[#8B5CF6] transition-colors">Home</a>
                </li>
                <li>
                  <a href="/about" className="text-stone-600 hover:text-[#8B5CF6] transition-colors">About</a>
                </li>
                <li>
                  <a href="/insights" data-testid="footer-insights-link" className="text-stone-600 hover:text-[#8B5CF6] transition-colors">Insights</a>
                </li>
                <li>
                  <a href="mailto:info@civicbot.co.uk" className="text-stone-600 hover:text-[#8B5CF6] transition-colors inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" /> Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div data-testid="footer-legal">
              <h4 className="text-xs tracking-[0.2em] uppercase font-bold text-[#8B5CF6] mb-5">
                Legal
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="/privacy" data-testid="footer-privacy-link" className="text-stone-600 hover:text-[#8B5CF6] transition-colors">Privacy Policy</a>
                </li>
                <li>
                  <a href="/terms" data-testid="footer-terms-link" className="text-stone-600 hover:text-[#8B5CF6] transition-colors">Terms &amp; Conditions</a>
                </li>
                <li>
                  <a href="/cookies" data-testid="footer-cookies-link" className="text-stone-600 hover:text-[#8B5CF6] transition-colors">Cookies Policy</a>
                </li>
              </ul>
            </div>

            {/* Follow */}
            <div data-testid="footer-follow">
              <h4 className="text-xs tracking-[0.2em] uppercase font-bold text-[#8B5CF6] mb-5">
                Follow
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="https://www.instagram.com/civic.bot"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="footer-instagram-link"
                    className="text-stone-600 hover:text-[#8B5CF6] transition-colors inline-flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/civicbot-ltd/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="footer-linkedin-link"
                    className="text-stone-600 hover:text-[#8B5CF6] transition-colors inline-flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@civicbot.co.uk"
                    className="text-stone-600 hover:text-[#8B5CF6] transition-colors inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-stone-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-stone-500">© 2026 CivicBot Ltd. Building bridges between residents and councils.</p>
            <p className="text-xs text-stone-400">Made in the UK · Hosted in the UK</p>
          </div>
        </div>
      </footer>
      
      {/* Chatbot Widget */}
      <ChatbotWidget />
    </div>);

};

export default LandingPage;