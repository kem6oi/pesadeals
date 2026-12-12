import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Info, ArrowLeft } from 'lucide-react';
import DealCard from '../components/DealCard';
import { fetchDeals, trackAndOpenDeal } from '../api';

const ALL_CATEGORIES = [
  { id: 'all', label: 'All Tips & Ideas' },
  { id: 'microtasks', label: 'Microtasks & AI' },
  { id: 'finance', label: 'Loans & Credit' },
  { id: 'dating', label: 'Chat & Social' },
  { id: 'betting', label: 'Cashback & Promos' },
  { id: 'freelance', label: 'Writing & Typing' },
  { id: 'affiliate', label: 'E-Commerce & Reselling' },
  { id: 'surveys', label: 'Paid Surveys' },
];

export default function DealsPage() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleCategories = ALL_CATEGORIES;

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchDeals(selectedCategory, searchQuery);
      setDeals(data.deals || []);
      setLoading(false);
    };

    const debounce = setTimeout(load, 150);
    return () => clearTimeout(debounce);
  }, [selectedCategory, searchQuery]);

  const handleClaim = (deal) => {
    trackAndOpenDeal(deal);
  };

  return (
    <div>
      {/* Notice */}
      <div className="border-b border-[#B7791F]/20 bg-[#FBF7EC] px-4 py-2.5 text-center">
        <p className="mx-auto flex max-w-2xl items-center justify-center gap-1.5 text-[12px] font-medium text-[#6B4E16] sm:text-[13px]">
          <Info className="h-3.5 w-3.5 shrink-0" />
          <span>We are not affiliated with any platform listed. We only share free tips and guides.</span>
        </p>
      </div>

      {/* Page intro */}
      <section className="mx-auto w-full max-w-2xl px-4 pt-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5C6B63] transition-colors duration-200 hover:text-[#0B4A32]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Home</span>
        </Link>
        <div className="mt-4 flex items-end justify-between gap-4">
          <h1 className="font-display text-3xl leading-none tracking-[-0.02em] text-[#10201A] sm:text-4xl">
            Earning tips
          </h1>
          <span className="text-[13px] text-[#5C6B63]">Free guides</span>
        </div>
        <p className="mt-2 text-[13px] leading-6 text-[#5C6B63]">
          Practical online side hustles. Join our WhatsApp channel for new tips.
        </p>
      </section>

      {/* Search & Category Filter Section */}
      <section className="mx-auto w-full max-w-2xl px-4 pb-2 pt-4">
        {/* Search Input */}
        <div className="relative mb-3">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A958F]" />
          <input
            type="text"
            placeholder="Search tips (e.g. TaskArena, typing, surveys)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-[#10201A]/10 bg-white py-2.5 pl-10 pr-4 text-[13px] text-[#10201A] placeholder-[#8A958F] transition-colors duration-200 focus:border-[#0B4A32] focus:outline-none"
          />
        </div>

        {/* Category Pills */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto py-1">
          {visibleCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] font-semibold transition-colors duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-[#0B4A32] text-[#F4F5F1]'
                  : 'border border-[#10201A]/10 bg-white text-[#5C6B63] hover:text-[#10201A]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Main Deals Feed */}
      <main className="px-4 py-2 max-w-2xl mx-auto w-full">
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="text-[13px] font-semibold text-[#44534B]">
            {loading ? 'Finding tips...' : `${deals.length} tips and ideas`}
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-3 py-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-36 animate-pulse rounded-lg border border-[#10201A]/10 bg-white" />
            ))}
          </div>
        ) : deals.length === 0 ? (
          <div className="my-4 rounded-lg border border-[#10201A]/10 bg-white p-6 py-12 text-center">
            <p className="mb-1 text-[15px] font-semibold text-[#10201A]">No tips match your search</p>
            <p className="mb-4 text-[13px] text-[#5C6B63]">Try clearing your search or picking another category.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="text-[13px] font-semibold text-[#0B4A32] underline underline-offset-4"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 pb-8">
            {deals.map((deal) => (
              <DealCard
                key={deal.id}
                deal={deal}
                onDirectClaim={handleClaim}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
