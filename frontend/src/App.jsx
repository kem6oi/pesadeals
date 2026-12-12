import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Logo from './components/Logo';
import WhatsAppIcon from './components/WhatsAppIcon';
import LandingPage from './pages/LandingPage';
import DealsPage from './pages/DealsPage';
import DealDetailPage from './pages/DealDetailPage';
import AdminPage from './pages/AdminPage';
import LoginPage from './pages/LoginPage';
import LegalPage from './pages/LegalPage';
import { isMetaTraffic, fetchSiteSettings, trackLinkClick } from './api';

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}

function Shell() {
  const location = useLocation();
  const metaSafeActive = isMetaTraffic();
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const isAdminRoute =
    location.pathname.startsWith('/admin') || location.pathname === '/login';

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
    <div className="flex min-h-screen flex-col bg-[#F4F5F1] text-[#10201A]">
      {!isAdminRoute && <Navbar isMetaMode={metaSafeActive} />}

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

      {!isAdminRoute && (
        <footer className="border-t border-[#10201A]/10 bg-[#F4F5F1] px-5 py-10 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-7 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-sm">
                <Link to="/" className="inline-flex items-center">
                  <Logo size={24} />
                </Link>
                <p className="mt-3 text-[13px] leading-6 text-[#5C6B63]">
                  Independent earning guides for Kenyans. No affiliation, no fees.
                </p>
              </div>

              <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-semibold text-[#44534B]">
                <Link to="/deals" className="transition-colors duration-200 hover:text-[#0B4A32]">
                  Earning tips
                </Link>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackLinkClick({ placement: 'footer', targetUrl: whatsappUrl })}
                    className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[#0B4A32]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                )}
                <Link to="/legal/disclaimer" className="transition-colors duration-200 hover:text-[#0B4A32]">
                  Disclaimer
                </Link>
                <Link to="/legal/privacy" className="transition-colors duration-200 hover:text-[#0B4A32]">
                  Privacy
                </Link>
                <Link to="/legal/terms" className="transition-colors duration-200 hover:text-[#0B4A32]">
                  Terms
                </Link>
                <Link to="/legal/contact" className="transition-colors duration-200 hover:text-[#0B4A32]">
                  Contact
                </Link>
              </nav>
            </div>

            <p className="mt-8 border-t border-[#10201A]/10 pt-5 text-[13px] leading-6 text-[#5C6B63]">
              <strong className="font-semibold text-[#26352E]">Non-affiliation notice.</strong>{' '}
              PesaDeals Kenya is not affiliated with, endorsed by or connected to any platform
              mentioned on this site. We share independent tips and educational guides. Never pay
              money to start online tasks.
            </p>

            <p className="mt-3 text-[13px] text-[#5C6B63]">
              © {new Date().getFullYear()} PesaDeals Kenya
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}
