import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  BrainCircuit,
  PenLine,
  Store,
  ClipboardList,
  Wallet,
  Users
} from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { SITE_SETTING_FALLBACKS, fetchSiteSettings } from '../api';

const EARNING_PATHS = [
  {
    icon: BrainCircuit,
    title: 'AI microtasks',
    text: 'Train AI models, tag data and review content from your phone.'
  },
  {
    icon: PenLine,
    title: 'Freelance & writing',
    text: 'Turn typing, translation and writing skills into repeat clients.'
  },
  {
    icon: Store,
    title: 'Reselling & affiliate',
    text: 'Promote products on WhatsApp and social media for commission.'
  },
  {
    icon: ClipboardList,
    title: 'Paid surveys',
    text: 'Share opinions with legitimate research panels that pay.'
  }
];

const CHANNEL_BENEFITS = [
  'Practical online earning ideas that actually pay',
  'Step-by-step setup for each side hustle',
  'Honest pay expectations — no inflated promises',
  'Scam alerts and tips to protect your money',
  'New verified opportunities shared first on WhatsApp'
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
    <div className="bg-[#F8FAFC]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#00602f] via-[#008744] to-[#00a859] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl"
        />

        <div className="relative max-w-2xl mx-auto px-5 pt-10 pb-12 sm:pt-14 sm:pb-16 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[11px] font-bold tracking-wide text-emerald-50">
            <Sparkles className="w-3.5 h-3.5" />
            Free community for Kenyans
          </span>

          <h1 className="mt-5 text-[1.85rem] leading-[1.15] sm:text-4xl font-extrabold tracking-tight">
            {settings.landing_heading}
          </h1>

          <p className="mt-4 text-[13px] sm:text-[15px] leading-relaxed text-emerald-50/90 max-w-xl mx-auto">
            {settings.landing_description}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-extrabold text-[#06381f] shadow-lg shadow-black/10 hover:bg-[#1ebe5b] active:scale-95 transition-all"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Join our WhatsApp channel</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            )}

            <Link
              to="/deals"
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-all active:scale-95 ${
                whatsappUrl
                  ? 'bg-white/10 border border-white/25 text-white hover:bg-white/20'
                  : 'bg-white text-[#00602f] hover:bg-emerald-50'
              }`}
            >
              <span>Browse earning tips</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="mt-4 text-[11px] font-medium text-emerald-100/80">
            100% free • No registration fees • Income depends on your effort
          </p>
        </div>
      </section>

      {/* Trust strip */}
      <section className="max-w-2xl mx-auto px-4 -mt-6 relative z-10">
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            { icon: BadgeCheck, label: 'Verified opportunities' },
            { icon: BookOpenCheck, label: 'Step-by-step guides' },
            { icon: ShieldAlert, label: 'Scam warnings' }
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-white px-2 py-3 text-center shadow-sm"
            >
              <Icon className="mx-auto mb-1.5 h-5 w-5 text-[#008744]" />
              <p className="text-[10px] sm:text-[11px] font-bold leading-tight text-slate-700">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Earning paths */}
      <section className="max-w-2xl mx-auto px-4 pt-8">
        <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
          Ways we help you earn online
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Start with the path that matches your phone, skills and free time.
        </p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {EARNING_PATHS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#008744]/10">
                <Icon className="h-4 w-4 text-[#008744]" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">{title}</h3>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What you get */}
      <section className="max-w-2xl mx-auto px-4 pt-9">
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-5 sm:p-6">
          <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
            What you get in the channel
          </h2>
          <p className="mt-1 text-xs text-emerald-900/70">
            One free WhatsApp channel. No spam, no paywalls.
          </p>

          <ul className="mt-4 space-y-2.5">
            {CHANNEL_BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5 text-xs text-slate-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008744]" />
                <span className="leading-relaxed">{benefit}</span>
              </li>
            ))}
          </ul>

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-extrabold text-[#06381f] shadow-sm hover:bg-[#1ebe5b] active:scale-95 transition-all"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Join the free channel
            </a>
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-2xl mx-auto px-4 pt-9">
        <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
          How it works
        </h2>
        <div className="mt-4 space-y-3">
          {[
            {
              icon: Users,
              title: 'Join the WhatsApp channel',
              text: 'Tap the button and follow the channel — it is completely free.'
            },
            {
              icon: BookOpenCheck,
              title: 'Pick a way to earn',
              text: 'Read the honest breakdown of pay, requirements and effort.'
            },
            {
              icon: Wallet,
              title: 'Follow the setup steps',
              text: 'Use the guide to sign up safely and start with your first task.'
            }
          ].map(({ icon: Icon, title, text }, index) => (
            <div
              key={title}
              className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#008744] text-xs font-black text-white">
                {index + 1}
              </div>
              <div className="min-w-0">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                  <Icon className="h-4 w-4 text-[#008744]" />
                  {title}
                </h3>
                <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-2xl mx-auto px-4 py-10">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-6 text-center text-white shadow-lg">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#008744]/40 blur-3xl"
          />
          <div className="relative">
            <h2 className="text-xl font-extrabold tracking-tight">
              Ready to start earning online?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-slate-300">
              Join other Kenyans getting practical earning tips every week — free on WhatsApp.
            </p>

            <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-2.5">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-extrabold text-[#06381f] hover:bg-[#1ebe5b] active:scale-95 transition-all"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  Join WhatsApp channel
                </a>
              )}
              <Link
                to="/deals"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition-all"
              >
                Explore earning tips
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <p className="mt-4 text-[10px] leading-relaxed text-slate-400">
              PesaDeals is an independent educational community. We are not affiliated with any
              platform we mention, we never charge for access, and we do not guarantee income.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
