import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import DealsPage from './pages/DealsPage';
import DealDetailPage from './pages/DealDetailPage';
import AdminPage from './pages/AdminPage';
import LoginPage from './pages/LoginPage';
import LegalPage from './pages/LegalPage';
import WhatsAppIcon from './components/WhatsAppIcon';
import { isMetaTraffic, fetchSiteSettings } from './api';

export default function App() {
  const metaSafeActive = isMetaTraffic();
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    let active = true;
    fetchSiteSettings().then((settings) => {
      if (active) setWhatsappUrl(settings.whatsapp_channel_url || '');
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
        <Navbar isMetaMode={metaSafeActive} />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/deals" element={<DealsPage />} />
            <Route path="/deal/:slug" element={<DealDetailPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/legal/:type" element={<LegalPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        {/* Global Footer */}
        <footer className="mt-auto border-t border-slate-200 bg-white px-4 py-6 text-center text-xs text-slate-500">
          <div className="max-w-2xl mx-auto space-y-3">
            <p className="text-[11px] text-slate-500 leading-relaxed max-w-xl mx-auto">
              <strong className="text-slate-800">Non-Affiliation Notice:</strong> PesaDeals Kenya is not affiliated, associated, authorized, endorsed by, or in any way officially connected with any platform, company, or third-party service mentioned on this site. We do not represent any platform; we simply share independent tips, educational guides, and hustle ideas for Kenyans. Never pay any money to start online tasks.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600 pt-2 border-t border-slate-100">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#128C4A] hover:text-[#008744] transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  WhatsApp Channel
                </a>
              )}
              <Link to="/deals" className="hover:text-[#008744] transition-colors">
                Earning Tips
              </Link>
              <Link to="/legal/disclaimer" className="hover:text-[#008744] transition-colors">
                Non-Affiliation & Disclaimer
              </Link>
              <Link to="/legal/privacy" className="hover:text-[#008744] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/legal/terms" className="hover:text-[#008744] transition-colors">
                Terms of Service
              </Link>
              <Link to="/legal/contact" className="hover:text-[#008744] transition-colors">
                Contact Us
              </Link>
            </div>

            <p className="text-[10px] text-slate-400 pt-1">
              © {new Date().getFullYear()} PesaDeals Kenya. Independent educational tips and community resources.
            </p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
