import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, CheckCircle2, ShieldAlert, Share2, Info } from 'lucide-react';
import { fetchDealBySlug, trackAndOpenDeal } from '../api';

export default function DealDetailPage() {
  const { slug } = useParams();
  const [deal, setDeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const loadDeal = async () => {
      setLoading(true);
      const data = await fetchDealBySlug(slug);
      setDeal(data);
      setLoading(false);
    };
    loadDeal();
  }, [slug]);

  const handleClaim = () => {
    if (deal) {
      trackAndOpenDeal(deal);
    }
  };

  const handleWhatsAppShare = () => {
    if (!deal) return;
    const shareUrl = `https://pesadeals.duckdns.org/r/${deal.slug}?utm_source=whatsapp_share`;
    const text = encodeURIComponent(
      `Check out this tip: "${deal.title}". Guide here: ${shareUrl}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="mb-6 h-5 w-24 animate-pulse rounded bg-[#10201A]/10" />
        <div className="mb-4 h-48 animate-pulse rounded-lg border border-[#10201A]/10 bg-white" />
        <div className="h-64 animate-pulse rounded-lg border border-[#10201A]/10 bg-white" />
      </div>
    );
  }

  if (!deal) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="mb-2 text-xl font-semibold text-[#10201A]">Tip not found</h1>
        <p className="mb-6 text-[13px] text-[#5C6B63]">This guide may have been updated or moved.</p>
        <Link
          to="/deals"
          className="inline-flex items-center gap-2 rounded-md bg-[#0B4A32] px-4 py-2.5 text-[13px] font-semibold text-[#F4F5F1] transition-colors duration-200 hover:bg-[#083826]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to earning tips</span>
        </Link>
      </div>
    );
  }

  const platformName = deal.title.split('—')[0].trim();

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:py-8">
      <div className="mb-5 flex items-center justify-between gap-2">
        <Link
          to="/deals"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5C6B63] transition-colors duration-200 hover:text-[#0B4A32]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Earning tips</span>
        </Link>

        <button
          onClick={handleWhatsAppShare}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#10201A]/10 bg-white px-3 py-1.5 text-[13px] font-semibold text-[#44534B] transition-colors duration-200 hover:text-[#0B4A32]"
          title="Share on WhatsApp"
        >
          <Share2 className="h-3.5 w-3.5" />
          <span>Share</span>
        </button>
      </div>

      <article className="rounded-lg border border-[#10201A]/10 bg-white p-5 sm:p-7">
        <div className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[13px]">
          <span className="capitalize text-[#5C6B63]">{deal.category}</span>
          {deal.badge && (
            <span className="font-semibold text-[#0B4A32]">{deal.badge}</span>
          )}
        </div>

        <h1 className="font-display text-3xl leading-[1.05] tracking-[-0.02em] text-[#10201A] sm:text-4xl">
          {deal.title}
        </h1>

        <div className="mt-4 flex items-start gap-2 border-l-2 border-[#B7791F] pl-3 text-[13px] leading-6 text-[#6B4E16]">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            We are not affiliated with {platformName} or its owners. This is an independent
            educational guide.
          </span>
        </div>

        <p className="mt-5 text-[15px] leading-7 text-[#44534B]">{deal.summary}</p>

        <div className="mt-5 grid grid-cols-2 gap-6 border-y border-[#10201A]/10 py-4">
          <div>
            <span className="mb-1 block text-[13px] text-[#5C6B63]">Reported earnings</span>
            <span className="text-[15px] font-semibold tabular-nums text-[#10201A]">
              {deal.payout_range}
            </span>
          </div>
          <div>
            <span className="mb-1 block text-[13px] text-[#5C6B63]">Payout method</span>
            <span className="text-[15px] font-semibold text-[#0B4A32]">
              {deal.payment_method}
            </span>
          </div>
        </div>

        {deal.description && (
          <section className="mt-6">
            <h2 className="mb-2 text-[13px] font-semibold text-[#5C6B63]">Full guide</h2>
            <p className="text-[15px] leading-7 text-[#26352E]">{deal.description}</p>
          </section>
        )}

        {deal.requirements && deal.requirements.length > 0 && (
          <section className="mt-6">
            <h2 className="mb-2 text-[13px] font-semibold text-[#5C6B63]">Requirements</h2>
            <div className="space-y-2">
              {deal.requirements.map((req, i) => (
                <div key={i} className="flex items-start gap-2.5 text-[15px] leading-7 text-[#26352E]">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0B4A32]" />
                  <span>{req}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {deal.steps && deal.steps.length > 0 && (
          <section className="mt-6">
            <h2 className="mb-2 text-[13px] font-semibold text-[#5C6B63]">How to get started</h2>
            <ol className="space-y-2">
              {deal.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] leading-7 text-[#26352E]">
                  <span className="w-4 shrink-0 text-[13px] font-semibold tabular-nums text-[#8A958F]">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        <div className="mt-6 flex items-start gap-2.5 border-l-2 border-[#B7791F] pl-3 text-[13px] leading-6 text-[#6B4E16]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            All tips are free to explore. Never send money or pay registration fees for online
            work.
          </p>
        </div>

        <div className="mt-6">
          <button
            onClick={handleClaim}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0B4A32] px-6 py-3.5 text-sm font-semibold text-[#F4F5F1] transition-colors duration-200 hover:bg-[#083826]"
          >
            <span>Visit {platformName}</span>
            <ExternalLink className="h-4 w-4" />
          </button>
          <p className="mt-2 text-center text-[13px] text-[#5C6B63]">
            Opens the external website in a new window.
          </p>
        </div>
      </article>

      <div className="mt-8 border-t border-[#10201A]/10 pt-6">
        <p className="text-[15px] leading-7 text-[#26352E]">
          Want more ways to earn online in Kenya? Browse the full directory of tips.
        </p>
        <Link
          to="/deals"
          className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B4A32] underline underline-offset-4"
        >
          Explore all earning tips
          <ArrowLeft className="h-3.5 w-3.5 rotate-180" />
        </Link>
      </div>
    </div>
  );
}
