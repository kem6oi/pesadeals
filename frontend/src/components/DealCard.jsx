import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Share2 } from 'lucide-react';

export default function DealCard({ deal, onDirectClaim }) {
  const shareOnWhatsApp = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const shareUrl = `https://pesadeals.duckdns.org/r/${deal.slug}?utm_source=whatsapp_share`;
    const text = encodeURIComponent(
      `Check out this tip: "${deal.title}". Details: ${shareUrl}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <article className="flex flex-col justify-between rounded-lg border border-[#10201A]/10 bg-white p-5 transition-colors duration-200 hover:border-[#0B4A32]/40">
      <div>
        <div className="mb-2 flex items-baseline justify-between gap-3 text-[13px]">
          <span className="capitalize text-[#5C6B63]">{deal.category}</span>
          <span className="font-semibold tabular-nums text-[#0B4A32]">{deal.payout_range}</span>
        </div>

        <Link to={`/deal/${deal.slug}`} className="block">
          <h2 className="text-base font-bold leading-snug text-[#10201A] transition-colors duration-200 hover:text-[#0B4A32]">
            {deal.title}
          </h2>
        </Link>

        <p className="mt-1.5 text-[13px] leading-6 text-[#44534B]">{deal.summary}</p>

        <p className="mt-3 text-[13px] text-[#5C6B63]">
          {deal.payment_method} <span aria-hidden="true">·</span>{' '}
          {deal.difficulty || 'Easy'}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#10201A]/10 pt-3">
        <div className="flex items-center gap-1">
          <Link
            to={`/deal/${deal.slug}`}
            className="rounded-md py-1.5 pr-2 text-[13px] font-semibold text-[#44534B] transition-colors duration-200 hover:text-[#0B4A32]"
          >
            How it works
          </Link>
          <button
            onClick={shareOnWhatsApp}
            className="rounded-md p-1.5 text-[#8A958F] transition-colors duration-200 hover:text-[#0B4A32]"
            title="Share on WhatsApp"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>

        <button
          onClick={() => onDirectClaim(deal)}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#0B4A32] px-4 py-2 text-[13px] font-semibold text-[#F4F5F1] transition-colors duration-200 hover:bg-[#083826]"
        >
          <span>Start deal</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
