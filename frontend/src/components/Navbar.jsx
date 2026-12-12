import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';
import { fetchSiteSettings, trackLinkClick } from '../api';

export default function Navbar({ isMetaMode }) {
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
    <header className="sticky top-0 z-30 border-b border-[#10201A]/10 bg-[#F4F5F1]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8">
        <Link to="/" className="flex shrink-0 items-center">
          <Logo size={28} />
        </Link>

        <nav className="flex items-center gap-3 sm:gap-6">
          {isMetaMode && (
            <span className="hidden text-[13px] font-medium text-[#0B4A32] md:inline">
              Verified guides
            </span>
          )}

          <Link
            to="/deals"
            className="hidden text-[13px] font-semibold text-[#44534B] transition-colors duration-200 hover:text-[#0B4A32] min-[420px]:inline"
          >
            Earning tips
          </Link>

          <Link
            to="/legal/contact"
            className="hidden text-[13px] font-semibold text-[#44534B] transition-colors duration-200 hover:text-[#0B4A32] sm:inline"
          >
            Contact
          </Link>

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackLinkClick({ placement: 'navbar', targetUrl: whatsappUrl })}
              className="inline-flex items-center gap-2 rounded-md bg-[#0B4A32] px-3.5 py-2 text-[13px] font-semibold text-[#F4F5F1] transition-colors duration-200 hover:bg-[#083826]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Join WhatsApp</span>
              <ArrowUpRight className="hidden h-3.5 w-3.5 sm:block" />
            </a>
          )}

          <Link
            to="/admin"
            className="flex h-9 w-9 items-center justify-center rounded-md text-[#5C6B63] transition-colors duration-200 hover:bg-[#10201A]/5 hover:text-[#10201A]"
            title="Admin login"
          >
            <Lock className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
