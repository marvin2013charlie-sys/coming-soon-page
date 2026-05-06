import React, { useState } from 'react';
import { Mail, ArrowRight, Users, Building2, MessagesSquare } from 'lucide-react';

const LandingPage = () => {
  const [selectedRole, setSelectedRole] = useState('resident');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', { email, role: selectedRole });
    // Handle form submission
  };

  return (
    <div className="min-h-screen bg-stone-50 font-body">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-stone-50/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img 
              src="/civicbot-logo.jpeg" 
              alt="CivicBot Logo" 
              className="h-7 w-auto"
            />
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs tracking-[0.2em] uppercase font-bold text-[#8B5CF6] hidden sm:inline-block">
              Coming Soon
            </span>
            <button className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 shadow-[0_4px_14px_0_rgba(139,92,246,0.39)] hover:shadow-[0_6px_20px_rgba(139,92,246,0.30)] hover:-translate-y-0.5">
              Join the waitlist
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pb-32 grain-texture">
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
                <form onSubmit={handleSubmit} className="w-full max-w-xl">
                  {/* Role Selection */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setSelectedRole('resident')}
                      className={`text-xs tracking-wide px-4 py-2 rounded-full border transition-all ${
                        selectedRole === 'resident'
                          ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                          : 'bg-white text-stone-700 border-stone-200 hover:border-[#8B5CF6]/40'
                      }`}
                    >
                      I'm a resident
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedRole('council')}
                      className={`text-xs tracking-wide px-4 py-2 rounded-full border transition-all ${
                        selectedRole === 'council'
                          ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                          : 'bg-white text-stone-700 border-stone-200 hover:border-[#8B5CF6]/40'
                      }`}
                    >
                      I'm with a council
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedRole('curious')}
                      className={`text-xs tracking-wide px-4 py-2 rounded-full border transition-all ${
                        selectedRole === 'curious'
                          ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                          : 'bg-white text-stone-700 border-stone-200 hover:border-[#8B5CF6]/40'
                      }`}
                    >
                      Just curious
                    </button>
                  </div>
                  
                  {/* Email Input */}
                  <div className="flex flex-col sm:flex-row gap-3 items-stretch">
                    <div className="relative flex-1">
                      <Mail className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-stone-200 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#E9D5FF] rounded-full pl-12 pr-6 py-4 outline-none text-stone-900 placeholder:text-stone-400 transition-all"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full px-7 py-4 font-medium transition-all duration-300 shadow-[0_4px_14px_0_rgba(139,92,246,0.39)] hover:shadow-[0_6px_20px_rgba(139,92,246,0.30)] hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0 inline-flex items-center justify-center gap-2 whitespace-nowrap"
                    >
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
                  className="w-full h-full object-cover animate-slow-drift"
                />
                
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
              
              {/* Beta Badge */}
              <div className="absolute -top-4 -left-4 bg-white border border-stone-200 rounded-full px-4 py-2 shadow-md text-xs font-medium text-stone-700 hidden md:flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Beta opening soon
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;