import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { SITE_SETTING_FALLBACKS, fetchSiteSettings, trackLinkClick } from '../api';

const EARNING_PATHS = [
  {
    title: 'AI microtasks',
    text: 'Train AI models and review data from your phone.'
  },
  {
    title: 'Freelance work',
    text: 'Typing, writing and translation for paying clients.'
  },
  {
    title: 'Reselling',
    text: 'Promote products on WhatsApp and earn commission.'
  },
  {
    title: 'Paid surveys',
    text: 'Share opinions with legitimate research panels.'
  }
];

const CHANNEL_NOTES = [
  'Practical earning ideas that actually pay',
  'Step-by-step setup for each side hustle',
  'Honest pay expectations, not inflated promises',
  'Scam alerts that protect your money',
  'New opportunities shared first'
];

export default function LandingPage() {
  const [settings, setSettings] = useState(SITE_SETTING_FALLBACKS);

  useEffect(() => {
    let active = true;
    fetchSiteSettings().then((data) => {
      if (active) setSettings(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const whatsappUrl = settings.whatsapp_channel_url;

  return (
    <div className="bg-[#F4F5F1] text-[#10201A]">
      {/* Hero */}
      <section className="border-b border-[#10201A]/10">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 pt-12 pb-14 sm:pt-20 sm:pb-20">
          <h1 className="font-display text-[clamp(2.8rem,8vw,6rem)] leading-[0.98] tracking-[-0.03em] max-w-4xl">
            {settings.landing_heading}
          </h1>

          <div className="mt-9 grid gap-10 md:grid-cols-12 md:gap-12 md:items-start">
            <div className="md:col-span-6">
              <p className="text-[15px] leading-7 text-[#44534B] max-w-md">
                {settings.landing_description}
              </p>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLinkClick({ placement: 'hero', targetUrl: whatsappUrl })}
                  className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#0B4A32] px-5 py-3 text-sm font-semibold text-[#F4F5F1] transition-colors duration-200 hover:bg-[#083826] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B4A32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F5F1]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Join the WhatsApp channel
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              <p className="mt-4 text-[13px] text-[#5C6B63]">
                Free to join. No fees. No income promises.
              </p>
            </div>

            <div className="md:col-span-6">
              <p className="mb-3 text-[13px] text-[#5C6B63]">Where people usually start</p>
              <ul className="border-t border-[#10201A]/15">
                {EARNING_PATHS.map((path) => (
                  <li key={path.title}>
                    <Link
                      to="/deals"
                      className="group flex items-center justify-between gap-4 border-b border-[#10201A]/15 py-3.5"
                    >
                      <span>
                        <span className="block text-[15px] font-semibold text-[#10201A] group-hover:text-[#0B4A32] transition-colors duration-200">
                          {path.title}
                        </span>
                        <span className="mt-0.5 block text-[13px] leading-5 text-[#5C6B63]">
                          {path.text}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5C6B63] transition-colors duration-200 group-hover:text-[#0B4A32]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What the channel covers */}
      <section className="mx-auto max-w-5xl px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <h2 className="font-display text-3xl leading-tight tracking-[-0.02em] sm:text-4xl">
              What you get on WhatsApp
            </h2>
            <p className="mt-3 max-w-xs text-[15px] leading-7 text-[#5C6B63]">
              One free channel. Clear guidance, no noise.
            </p>
          </div>

          <div className="md:col-span-8">
            <ul className="border-y border-[#10201A]/10">
              {CHANNEL_NOTES.map((note) => (
                <li
                  key={note}
                  className="border-b border-[#10201A]/10 py-4 text-[15px] leading-7 text-[#26352E] last:border-b-0"
                >
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#0B4A32] text-[#F4F5F1]">
        <div className="mx-auto grid max-w-5xl gap-8 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-12 md:items-end md:gap-12">
          <div className="md:col-span-7">
            <h2 className="font-display text-3xl leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              One free channel. New ways to earn, every week.
            </h2>
          </div>

          <div className="md:col-span-5">
            <p className="text-[15px] leading-7 text-[#D9E4DD]">
              Join other Kenyans getting practical guides, honest pay expectations and
              scam alerts on WhatsApp.
            </p>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackLinkClick({ placement: 'closing-band', targetUrl: whatsappUrl })}
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#F4F5F1] px-5 py-3 text-sm font-semibold text-[#0B4A32] transition-colors duration-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F5F1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B4A32]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Join the channel
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-5xl px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid gap-4 md:grid-cols-12 md:gap-12">
          <p className="text-[13px] text-[#5C6B63] md:col-span-3">About PesaDeals</p>
          <p className="max-w-2xl text-[15px] leading-7 text-[#26352E] md:col-span-9">
            PesaDeals is an independent guide for Kenyans who want to earn online. We
            explain the work, the pay and the risks before you sign up anywhere. We do not
            sell courses or promise income.
          </p>
        </div>
      </section>
    </div>
  );
}
