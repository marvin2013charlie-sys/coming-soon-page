// Cookie consent banner — uses Google Consent Mode v2.
import React, { useEffect, useState } from 'react';
import { Cookie, X } from 'lucide-react';

const CONSENT_KEY = 'cb_cookie_consent_v1';

const applyConsent = (mode) => {
  // mode: 'granted' | 'denied'
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('consent', 'update', {
    ad_storage: mode,
    ad_user_data: mode,
    ad_personalization: mode,
    analytics_storage: mode,
  });
};

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (saved === 'granted' || saved === 'denied') {
        applyConsent(saved);
      } else {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handle = (mode) => {
    try {
      localStorage.setItem(CONSENT_KEY, mode);
    } catch {
      /* ignore quota errors */
    }
    applyConsent(mode);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-sm z-[100] bg-white border border-stone-200 rounded-2xl shadow-xl p-5"
      data-testid="cookie-consent-banner"
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#E9D5FF] flex items-center justify-center shrink-0">
          <Cookie className="w-5 h-5 text-[#8B5CF6]" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-display text-base font-bold text-stone-900 mb-1">We use cookies</h4>
          <p className="text-sm text-stone-600 leading-snug">
            We use essential cookies to make this site work and analytics cookies to understand how
            it's used. Read our <a href="/cookies" className="text-[#8B5CF6] hover:underline">Cookie Policy</a>.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              onClick={() => handle('granted')}
              data-testid="cookie-consent-accept"
              className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-full px-5 py-2 text-sm font-medium transition-colors flex-1"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => handle('denied')}
              data-testid="cookie-consent-decline"
              className="bg-white border border-stone-200 hover:bg-stone-50 text-stone-700 rounded-full px-5 py-2 text-sm font-medium transition-colors flex-1"
            >
              Essential only
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handle('denied')}
          aria-label="Close"
          className="text-stone-400 hover:text-stone-700 shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
