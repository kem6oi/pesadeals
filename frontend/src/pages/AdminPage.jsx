import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  ListOrdered,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  Copy,
  Check,
  RefreshCw,
  LogOut,
  ArrowLeft,
  ShieldCheck,
  Smartphone,
  Globe,
  Search,
  Settings2,
  Save
} from 'lucide-react';
import LoginPage from './LoginPage';
import Logo from '../components/Logo';
import { API_BASE, saveSiteSettings } from '../api';

const inputClass =
  'w-full rounded-md border border-[#10201A]/10 bg-white px-3.5 py-2.5 text-[15px] text-[#10201A] placeholder-[#8A958F] transition-colors duration-200 focus:border-[#0B4A32] focus:outline-none';
const labelClass = 'mb-1.5 block text-[13px] font-semibold text-[#26352E]';

const WHATSAPP_PLACEMENT_LABELS = {
  navbar: 'Navbar',
  hero: 'Landing hero',
  'closing-band': 'Closing band',
  footer: 'Footer',
  legal: 'Legal pages'
};

export default function AdminPage() {
  const [token, setToken] = useState(
    localStorage.getItem('pesadeals_admin_token') || localStorage.getItem('pesadeals_admin_key') || ''
  );
  const [username, setUsername] = useState(localStorage.getItem('pesadeals_admin_user') || 'admin');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);

  // Dashboard state
  const [tab, setTab] = useState('analytics'); // 'analytics' | 'deals' | 'form' | 'settings'
  const [loading, setLoading] = useState(false);
  const [analytics, setAnalytics] = useState(null);
  const [deals, setDeals] = useState([]);
  const [editingDeal, setEditingDeal] = useState(null);
  const [copiedSlug, setCopiedSlug] = useState(null);
  const [dealSearch, setDealSearch] = useState('');
  const [settingsForm, setSettingsForm] = useState({
    whatsapp_channel_url: '',
    landing_heading: '',
    landing_description: ''
  });
  const [settingsStatus, setSettingsStatus] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'microtasks',
    payout_range: 'Ksh 1,500 – 4,500 / day',
    payment_method: 'Direct M-Pesa',
    badge: 'Verified',
    summary: '',
    description: '',
    affiliate_url: '',
    is_meta_safe: true,
    is_featured: false,
    status: 'active',
    requirements: 'Smartphone or Laptop\nSafaricom M-Pesa account\nGood internet connection',
    steps: 'Visit official website\nComplete onboarding test\nStart tasks and withdraw earnings'
  });

  const authHeaders = {
    Authorization: `Bearer ${token}`,
    'X-Admin-Key': token,
    'Content-Type': 'application/json'
  };

  const verifyAuth = async (tokenToCheck) => {
    if (!tokenToCheck) {
      setIsAuthenticated(false);
      setChecking(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/admin/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${tokenToCheck}`,
          'X-Admin-Key': tokenToCheck
        },
        body: JSON.stringify({ token: tokenToCheck })
      });

      if (res.ok) {
        const data = await res.json();
        setIsAuthenticated(true);
        if (data.username) setUsername(data.username);
        loadDashboardData(tokenToCheck);
      } else {
        setIsAuthenticated(false);
        localStorage.removeItem('pesadeals_admin_token');
        localStorage.removeItem('pesadeals_admin_key');
      }
    } catch (e) {
      console.error(e);
      setIsAuthenticated(false);
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    verifyAuth(token);
  }, []);

  const loadDashboardData = async (activeToken) => {
    setLoading(true);
    const headers = {
      Authorization: `Bearer ${activeToken || token}`,
      'X-Admin-Key': activeToken || token
    };

    try {
      const [resAnalytics, resDeals, resSettings] = await Promise.all([
        fetch(`${API_BASE}/api/admin/analytics`, { headers }),
        fetch(`${API_BASE}/api/admin/deals`, { headers }),
        fetch(`${API_BASE}/api/settings`)
      ]);

      if (resAnalytics.ok) setAnalytics(await resAnalytics.json());
      if (resDeals.ok) {
        const data = await resDeals.json();
        setDeals(data.deals || []);
      }
      if (resSettings.ok) {
        const data = await resSettings.json();
        const site = data.settings || {};
        setSettingsForm({
          whatsapp_channel_url: site.whatsapp_channel_url || '',
          landing_heading: site.landing_heading || '',
          landing_description: site.landing_description || ''
        });
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSuccess = (newToken, newUsername) => {
    setToken(newToken);
    setUsername(newUsername);
    setIsAuthenticated(true);
    loadDashboardData(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('pesadeals_admin_token');
    localStorage.removeItem('pesadeals_admin_key');
    localStorage.removeItem('pesadeals_admin_user');
    setToken('');
    setIsAuthenticated(false);
  };

  const copyTrackingLink = (slug) => {
    const url = `https://pesadeals.pages.dev/deal/${slug}?utm_source=meta&utm_campaign=ad_campaign_1`;
    navigator.clipboard.writeText(url);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  const handleToggleMetaSafe = async (deal) => {
    try {
      await fetch(`${API_BASE}/api/admin/deals/${deal.id}`, {
        method: 'PUT',
        headers: authHeaders,
        body: JSON.stringify({ is_meta_safe: !deal.is_meta_safe })
      });
      loadDashboardData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleStatus = async (deal) => {
    try {
      await fetch(`${API_BASE}/api/admin/deals/${deal.id}`, {
        method: 'PUT',
        headers: authHeaders,
        body: JSON.stringify({ status: deal.status === 'active' ? 'paused' : 'active' })
      });
      loadDashboardData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}" permanently?`)) return;
    try {
      await fetch(`${API_BASE}/api/admin/deals/${id}`, {
        method: 'DELETE',
        headers: authHeaders
      });
      loadDashboardData();
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (deal) => {
    setEditingDeal(deal);
    setFormData({
      title: deal.title || '',
      slug: deal.slug || '',
      category: deal.category || 'microtasks',
      payout_range: deal.payout_range || '',
      payment_method: deal.payment_method || 'Direct M-Pesa',
      badge: deal.badge || '',
      summary: deal.summary || '',
      description: deal.description || '',
      affiliate_url: deal.affiliate_url || '',
      is_meta_safe: Boolean(deal.is_meta_safe),
      is_featured: Boolean(deal.is_featured),
      status: deal.status || 'active',
      requirements: (deal.requirements || []).join('\n'),
      steps: (deal.steps || []).join('\n')
    });
    setTab('form');
    window.scrollTo({ top: 0 });
  };

  const resetForm = () => {
    setEditingDeal(null);
    setFormData({
      title: '',
      slug: '',
      category: 'microtasks',
      payout_range: 'Ksh 1,500 – 4,500 / day',
      payment_method: 'Direct M-Pesa',
      badge: 'Verified',
      summary: '',
      description: '',
      affiliate_url: '',
      is_meta_safe: true,
      is_featured: false,
      status: 'active',
      requirements: 'Smartphone or Laptop\nSafaricom M-Pesa account\nGood internet connection',
      steps: 'Visit official website\nComplete onboarding test\nStart tasks and withdraw earnings'
    });
  };

  const handleSaveDeal = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      ...formData,
      requirements: formData.requirements.split('\n').filter(Boolean),
      steps: formData.steps.split('\n').filter(Boolean),
      is_meta_safe: Boolean(formData.is_meta_safe),
      is_featured: Boolean(formData.is_featured)
    };

    try {
      const url = editingDeal
        ? `${API_BASE}/api/admin/deals/${editingDeal.id}`
        : `${API_BASE}/api/admin/deals`;
      const method = editingDeal ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: authHeaders,
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        resetForm();
        setTab('deals');
        loadDashboardData();
      } else {
        const errData = await res.json();
        alert('Failed to save deal: ' + (errData.error || 'Server error'));
      }
    } catch (err) {
      console.error(err);
      alert('Error connecting to server.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSettingsStatus('');

    try {
      const saved = await saveSiteSettings(token, settingsForm);
      setSettingsForm((prev) => ({ ...prev, ...(saved || {}) }));
      setSettingsStatus('Landing page settings saved.');
    } catch (err) {
      alert(err.message || 'Failed to save landing page settings.');
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center text-[13px] text-[#5C6B63]">
        <RefreshCw className="mx-auto mb-2 h-5 w-5 animate-spin text-[#0B4A32]" />
        <span>Loading admin console...</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  const filteredDeals = deals.filter(
    (d) =>
      d.title.toLowerCase().includes(dealSearch.toLowerCase()) ||
      d.category.toLowerCase().includes(dealSearch.toLowerCase()) ||
      (d.slug && d.slug.toLowerCase().includes(dealSearch.toLowerCase()))
  );

  const metaSafeCount = deals.filter((d) => d.is_meta_safe && d.status === 'active').length;
  const gatedCount = deals.filter((d) => !d.is_meta_safe && d.status === 'active').length;

  const tabs = [
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'deals', label: `Deals (${deals.length})`, icon: ListOrdered },
    { id: 'form', label: editingDeal ? 'Edit deal' : 'Add deal', icon: Plus },
    { id: 'settings', label: 'Landing page', icon: Settings2 }
  ];

  const stats = analytics
    ? [
        {
          label: 'Total clicks',
          value: analytics.summary.totalClicks,
          detail: 'All-time redirects'
        },
        {
          label: 'Unique visitors',
          value: analytics.summary.uniqueVisitors,
          detail: 'Across all links'
        },
        {
          label: 'Clicks today',
          value: analytics.summary.todayClicks,
          detail: 'Last 24 hours'
        },
        {
          label: 'Listings',
          value: deals.length,
          detail: `${metaSafeCount} Meta-safe, ${gatedCount} gated`
        }
      ]
    : [];

  const pageMeta = {
    analytics: {
      title: 'Overview',
      subtitle: 'Click tracking, deal catalog and landing page settings.'
    },
    deals: {
      title: 'Deals',
      subtitle: 'Everything currently published on the public feed.'
    },
    form: {
      title: editingDeal ? 'Edit deal' : 'New deal',
      subtitle: 'Changes appear immediately on the public site and tracking links.'
    },
    settings: {
      title: 'Landing page',
      subtitle: 'Copy and link settings for the public home page.'
    }
  }[tab];

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-8 sm:pb-10">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#10201A]/10 pb-5">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/"
            className="flex h-9 w-9 items-center justify-center rounded-md text-[#5C6B63] transition-colors duration-200 hover:bg-[#10201A]/5 hover:text-[#10201A]"
            title="Back to site"
            aria-label="Back to site"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <Logo size={24} />
          <span className="hidden h-5 w-px bg-[#10201A]/15 sm:block" />
          <div className="hidden sm:block">
            <p className="text-[13px] font-semibold text-[#10201A]">Admin console</p>
            <p className="text-[13px] text-[#5C6B63]">Signed in as {username}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => loadDashboardData()}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#10201A]/10 bg-white px-3 py-2 text-[13px] font-semibold text-[#44534B] transition-colors duration-200 hover:text-[#10201A]"
            title="Refresh data"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <button
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#10201A]/10 bg-white px-3 py-2 text-[13px] font-semibold text-[#44534B] transition-colors duration-200 hover:text-rose-600"
            title="Sign out"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>

      {/* Page title */}
      <div className="mt-7">
        <h1 className="font-display text-3xl leading-none tracking-[-0.02em] text-[#10201A] sm:text-4xl">
          {pageMeta.title}
        </h1>
        <p className="mt-2 text-[13px] text-[#5C6B63]">{pageMeta.subtitle}</p>
      </div>

      {/* Tabs */}
      <div className="no-scrollbar mt-8 flex items-center gap-5 overflow-x-auto border-b border-[#10201A]/10 sm:gap-6">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => {
              if (id === 'form') resetForm();
              if (id === 'settings') setSettingsStatus('');
              setTab(id);
              window.scrollTo({ top: 0 });
            }}
            className={`-mb-px inline-flex shrink-0 items-center gap-2 border-b-2 pb-3 pt-1 text-[13px] font-semibold transition-colors duration-200 ${
              tab === id
                ? 'border-[#0B4A32] text-[#10201A]'
                : 'border-transparent text-[#5C6B63] hover:text-[#10201A]'
            }`}
          >
            <Icon className="hidden h-4 w-4 sm:block" />
            {label}
          </button>
        ))}
      </div>

      {/* TAB: ANALYTICS */}
      {tab === 'analytics' && analytics && (
        <div className="space-y-10 pt-8">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[#10201A]/10 bg-[#10201A]/10 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-[#F4F5F1] p-4">
                <p className="text-[13px] text-[#5C6B63]">{stat.label}</p>
                <p className="mt-1 text-2xl font-semibold tabular-nums text-[#10201A]">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[13px] text-[#8A958F]">{stat.detail}</p>
              </div>
            ))}
          </div>

          <section>
            <h2 className="text-[15px] font-semibold text-[#10201A]">Top performing deals</h2>
            <p className="mt-0.5 text-[13px] text-[#5C6B63]">
              Click volume and unique visitors per link.
            </p>

            {/* Mobile */}
            <div className="mt-4 divide-y divide-[#10201A]/10 border-y border-[#10201A]/10 sm:hidden">
              {analytics.topDeals.map((d, index) => (
                <div key={d.id} className="py-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[13px] capitalize text-[#5C6B63]">
                        {index + 1}. {d.category}
                      </p>
                      <Link
                        to={`/deal/${d.slug || d.id}`}
                        className="mt-0.5 block truncate text-[15px] font-semibold text-[#10201A] hover:text-[#0B4A32]"
                      >
                        {d.title}
                      </Link>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-[15px] font-semibold tabular-nums text-[#0B4A32]">
                        {d.tracked_clicks}
                      </p>
                      <p className="text-[13px] tabular-nums text-[#5C6B63]">
                        {d.unique_users} unique
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => copyTrackingLink(d.slug || d.id)}
                    className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#44534B] hover:text-[#0B4A32]"
                  >
                    {copiedSlug === (d.slug || d.id) ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy ad link
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>

            {/* Desktop */}
            <div className="mt-4 hidden overflow-x-auto sm:block">
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b border-[#10201A]/10 text-[#5C6B63]">
                    <th className="pb-2.5 pl-1 font-medium">Deal</th>
                    <th className="pb-2.5 font-medium">Category</th>
                    <th className="pb-2.5 text-right font-medium">Clicks</th>
                    <th className="pb-2.5 text-right font-medium">Unique</th>
                    <th className="pb-2.5 text-right font-medium">Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#10201A]/10">
                  {analytics.topDeals.map((d) => (
                    <tr key={d.id}>
                      <td className="py-3 pl-1">
                        <Link
                          to={`/deal/${d.slug || d.id}`}
                          className="font-semibold text-[#10201A] hover:text-[#0B4A32]"
                        >
                          {d.title}
                        </Link>
                      </td>
                      <td className="py-3 capitalize text-[#5C6B63]">{d.category}</td>
                      <td className="py-3 text-right font-semibold tabular-nums text-[#0B4A32]">
                        {d.tracked_clicks}
                      </td>
                      <td className="py-3 text-right tabular-nums text-[#44534B]">
                        {d.unique_users}
                      </td>
                      <td className="py-3 pr-1 text-right">
                        <button
                          onClick={() => copyTrackingLink(d.slug || d.id)}
                          className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#44534B] hover:text-[#0B4A32]"
                          title="Copy tracking URL for Meta ads"
                        >
                          {copiedSlug === (d.slug || d.id) ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* WhatsApp channel clicks */}
          {analytics.whatsapp && (
            <section>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-[15px] font-semibold text-[#10201A]">WhatsApp channel</h2>
                  <p className="mt-0.5 text-[13px] text-[#5C6B63]">
                    Clicks on the channel link, by placement.
                  </p>
                </div>
                {analytics.whatsapp.lastClickAt && (
                  <p className="text-[13px] tabular-nums text-[#8A958F]">
                    Last click {analytics.whatsapp.lastClickAt}
                  </p>
                )}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-[#10201A]/10 bg-[#10201A]/10">
                {[
                  { label: 'Total clicks', value: analytics.whatsapp.totalClicks },
                  { label: 'Today', value: analytics.whatsapp.todayClicks },
                  { label: 'Unique visitors', value: analytics.whatsapp.uniqueVisitors }
                ].map((stat) => (
                  <div key={stat.label} className="bg-[#F4F5F1] p-4">
                    <p className="text-[13px] text-[#5C6B63]">{stat.label}</p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums text-[#10201A]">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 max-w-md space-y-3">
                {analytics.whatsapp.placements.length === 0 ? (
                  <p className="text-[13px] text-[#8A958F]">No WhatsApp clicks tracked yet.</p>
                ) : (
                  analytics.whatsapp.placements.map((p) => {
                    const total = analytics.whatsapp.totalClicks || 1;
                    const pct = Math.round((p.clicks / total) * 100);
                    return (
                      <div key={p.placement}>
                        <div className="flex items-baseline justify-between gap-3 text-[13px]">
                          <span className="font-semibold text-[#26352E]">
                            {WHATSAPP_PLACEMENT_LABELS[p.placement] || p.placement}
                          </span>
                          <span className="tabular-nums text-[#5C6B63]">
                            <span className="font-semibold text-[#10201A]">{p.clicks}</span> ({pct}%)
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#10201A]/10">
                          <div
                            className="h-full rounded-full bg-[#0B4A32]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </section>
          )}

          {/* Traffic and devices */}
          <section className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-[15px] font-semibold text-[#10201A]">Traffic sources</h2>
              <p className="mt-0.5 text-[13px] text-[#5C6B63]">
                Attributed from UTM tags and referrers.
              </p>

              <div className="mt-4 space-y-4">
                {analytics.trafficSources.length === 0 ? (
                  <p className="text-[13px] text-[#8A958F]">No traffic sources logged yet.</p>
                ) : (
                  analytics.trafficSources.map((s, index) => {
                    const total = analytics.summary.totalClicks || 1;
                    const pct = Math.round((s.clicks / total) * 100);
                    return (
                      <div key={index}>
                        <div className="flex items-baseline justify-between gap-3 text-[13px]">
                          <span className="font-semibold capitalize text-[#26352E]">
                            {s.source_channel === 'meta'
                              ? 'Meta ads (Facebook & Instagram)'
                              : s.source_channel}
                          </span>
                          <span className="tabular-nums text-[#5C6B63]">
                            <span className="font-semibold text-[#10201A]">{s.clicks}</span> ({pct}%)
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#10201A]/10">
                          <div
                            className="h-full rounded-full bg-[#0B4A32]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <div>
              <h2 className="text-[15px] font-semibold text-[#10201A]">Devices used</h2>
              <p className="mt-0.5 text-[13px] text-[#5C6B63]">Mobile versus desktop visitors.</p>

              <div className="mt-4 space-y-4">
                {analytics.devices.length === 0 ? (
                  <p className="text-[13px] text-[#8A958F]">No device data logged yet.</p>
                ) : (
                  analytics.devices.map((dev, index) => {
                    const total = analytics.summary.totalClicks || 1;
                    const pct = Math.round((dev.clicks / total) * 100);
                    return (
                      <div key={index}>
                        <div className="flex items-baseline justify-between gap-3 text-[13px]">
                          <span className="inline-flex items-center gap-1.5 font-semibold capitalize text-[#26352E]">
                            {dev.device_type === 'mobile' ? (
                              <Smartphone className="h-3.5 w-3.5 text-[#0B4A32]" />
                            ) : (
                              <Globe className="h-3.5 w-3.5 text-[#8A958F]" />
                            )}
                            {dev.device_type}
                          </span>
                          <span className="tabular-nums text-[#5C6B63]">
                            <span className="font-semibold text-[#10201A]">{dev.clicks}</span> ({pct}%)
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#10201A]/10">
                          <div
                            className="h-full rounded-full bg-[#5C6B63]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </section>

          {/* Recent activity */}
          <section>
            <h2 className="text-[15px] font-semibold text-[#10201A]">Recent activity</h2>
            <p className="mt-0.5 text-[13px] text-[#5C6B63]">
              Latest 50 tracked redirects.
            </p>

            {/* Mobile */}
            <div className="mt-4 divide-y divide-[#10201A]/10 border-y border-[#10201A]/10 sm:hidden">
              {analytics.recentClicks.length === 0 ? (
                <p className="py-4 text-center text-[13px] text-[#8A958F]">No clicks tracked yet.</p>
              ) : (
                analytics.recentClicks.map((c) => (
                  <div key={c.id} className="py-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="truncate text-[15px] font-semibold text-[#10201A]">
                        {c.deal_name || `Deal #${c.deal_id}`}
                      </p>
                      <p className="shrink-0 text-[13px] text-[#5C6B63]">
                        {c.utm_source || 'direct'}
                      </p>
                    </div>
                    <p className="mt-0.5 text-[13px] capitalize text-[#5C6B63]">
                      {c.device_type} · {c.browser}
                    </p>
                    <p className="mt-0.5 text-[12px] tabular-nums text-[#8A958F]">
                      {c.created_at}
                      {c.utm_campaign ? ` · ${c.utm_campaign}` : ''}
                    </p>
                  </div>
                ))
              )}
            </div>

            {/* Desktop */}
            <div className="mt-4 hidden overflow-x-auto text-[13px] sm:block">
              <table className="w-full whitespace-nowrap text-left">
                <thead>
                  <tr className="border-b border-[#10201A]/10 text-[#5C6B63]">
                    <th className="pb-2.5 font-medium">Timestamp</th>
                    <th className="pb-2.5 font-medium">Deal</th>
                    <th className="pb-2.5 font-medium">Source</th>
                    <th className="pb-2.5 font-medium">Device</th>
                    <th className="pb-2.5 font-medium">IP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#10201A]/10">
                  {analytics.recentClicks.map((c) => (
                    <tr key={c.id}>
                      <td className="py-2.5 font-mono text-[12px] tabular-nums text-[#5C6B63]">
                        {c.created_at}
                      </td>
                      <td className="py-2.5 font-semibold text-[#10201A]">
                        {c.deal_name || `Deal #${c.deal_id}`}
                      </td>
                      <td className="py-2.5">
                        <span className="font-semibold text-[#0B4A32]">
                          {c.utm_source || 'direct'}
                        </span>
                        {c.utm_campaign && (
                          <span className="ml-1 text-[12px] text-[#8A958F]">({c.utm_campaign})</span>
                        )}
                      </td>
                      <td className="py-2.5 capitalize text-[#44534B]">
                        {c.device_type} · {c.browser}
                      </td>
                      <td className="py-2.5 font-mono text-[12px] text-[#8A958F]">{c.ip_address}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB: DEALS */}
      {tab === 'deals' && (
        <div className="pt-8">
          <div className="flex items-start gap-2.5 border-l-2 border-[#B7791F] pl-3 text-[13px] leading-6 text-[#6B4E16]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              <strong className="font-semibold">Meta ads strategy.</strong> Copy the ad link for a
              compliant guide page such as{' '}
              <code className="rounded bg-[#10201A]/5 px-1 text-[12px]">/deal/taskarena?utm_source=meta</code>.
              Meta reviews that clean page while real visitors can browse the full catalog.
            </p>
          </div>

          <div className="relative mt-5 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A958F]" />
            <input
              type="text"
              placeholder="Search deals by title, category or slug"
              value={dealSearch}
              onChange={(e) => setDealSearch(e.target.value)}
              className={`${inputClass} py-2.5 pl-9 pr-3 text-[13px]`}
            />
          </div>

          <div className="mt-4 divide-y divide-[#10201A]/10 border-y border-[#10201A]/10">
            {filteredDeals.map((d) => (
              <div key={d.id} className="py-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2 text-[13px] text-[#5C6B63]">
                      <span className="capitalize">{d.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold tabular-nums text-[#0B4A32]">
                        {d.payout_range}
                      </span>
                    </div>
                    <h3 className="mt-1 text-[15px] font-semibold text-[#10201A]">{d.title}</h3>
                    <p className="mt-1 line-clamp-2 text-[13px] leading-6 text-[#5C6B63]">
                      {d.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => handleToggleStatus(d)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#10201A]/10 bg-white px-2.5 py-1.5 text-[13px] font-semibold text-[#44534B] transition-colors duration-200 hover:text-[#10201A]"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          d.status === 'active' ? 'bg-[#0B4A32]' : 'bg-[#B7791F]'
                        }`}
                      />
                      {d.status === 'active' ? 'Active' : 'Paused'}
                    </button>

                    <button
                      onClick={() => handleToggleMetaSafe(d)}
                      className="rounded-md border border-[#10201A]/10 bg-white px-2.5 py-1.5 text-[13px] font-semibold text-[#44534B] transition-colors duration-200 hover:text-[#10201A]"
                    >
                      {d.is_meta_safe ? 'Meta safe' : 'Hidden from Meta'}
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#5C6B63]">
                  <div className="flex items-center gap-4">
                    <span>
                      Clicks{' '}
                      <strong className="font-semibold tabular-nums text-[#10201A]">
                        {d.click_count || 0}
                      </strong>
                    </span>
                    <a
                      href={d.affiliate_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#44534B] transition-colors duration-200 hover:text-[#0B4A32]"
                    >
                      Open link
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => copyTrackingLink(d.slug || d.id)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#10201A]/10 bg-white px-2.5 py-1.5 font-semibold text-[#44534B] transition-colors duration-200 hover:text-[#0B4A32]"
                    >
                      {copiedSlug === (d.slug || d.id) ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy ad link
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => startEdit(d)}
                      className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 font-semibold text-[#44534B] transition-colors duration-200 hover:text-[#0B4A32]"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(d.id, d.title)}
                      className="rounded-md p-1.5 text-[#8A958F] transition-colors duration-200 hover:text-rose-600"
                      aria-label={`Delete ${d.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredDeals.length === 0 && (
              <p className="py-8 text-center text-[13px] text-[#8A958F]">
                No deals match your search.
              </p>
            )}
          </div>
        </div>
      )}

      {/* TAB: FORM */}
      {tab === 'form' && (
        <div className="pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[13px] text-[#5C6B63]">Fields marked * are required.</p>
            {editingDeal && (
              <button
                onClick={resetForm}
                className="text-[13px] font-semibold text-[#0B4A32] underline underline-offset-4"
              >
                Start a new deal instead
              </button>
            )}
          </div>

          <form onSubmit={handleSaveDeal} className="mt-4 space-y-5 rounded-lg border border-[#10201A]/10 bg-white p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Deal title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. TaskArena, train AI models"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>URL slug</label>
                <input
                  type="text"
                  placeholder="e.g. taskarena"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className={inputClass}
                >
                  <option value="microtasks">Microtasks & AI</option>
                  <option value="finance">Loans & Credit</option>
                  <option value="dating">Chat & Social</option>
                  <option value="betting">Cashback & Promos</option>
                  <option value="freelance">Writing & Typing</option>
                  <option value="affiliate">E-commerce & Reselling</option>
                  <option value="surveys">Paid Surveys</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Earning potential *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ksh 1,500 – 4,500 / day"
                  value={formData.payout_range}
                  onChange={(e) => setFormData({ ...formData, payout_range: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Payout method</label>
                <input
                  type="text"
                  placeholder="e.g. Direct M-Pesa"
                  value={formData.payment_method}
                  onChange={(e) => setFormData({ ...formData, payment_method: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Target destination URL *</label>
              <input
                type="url"
                required
                placeholder="https://example.com"
                value={formData.affiliate_url}
                onChange={(e) => setFormData({ ...formData, affiliate_url: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Short card summary</label>
              <textarea
                rows={2}
                placeholder="Brief summary visible on the deals feed"
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Full guide description</label>
              <textarea
                rows={3}
                placeholder="Detailed guide for the deal page"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Requirements (one per line)</label>
                <textarea
                  rows={3}
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Steps to join (one per line)</label>
                <textarea
                  rows={3}
                  value={formData.steps}
                  onChange={(e) => setFormData({ ...formData, steps: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <label className="flex cursor-pointer items-start justify-between gap-4 rounded-md border border-[#10201A]/10 bg-[#F8FAF8] p-4">
              <span>
                <span className="block text-[13px] font-semibold text-[#10201A]">
                  Meta ads review safe
                </span>
                <span className="mt-0.5 block text-[13px] leading-5 text-[#5C6B63]">
                  Enable for safe work and survey deals. Disable for sensitive categories so Meta
                  bots and ad traffic never see them.
                </span>
              </span>
              <input
                type="checkbox"
                checked={formData.is_meta_safe}
                onChange={(e) => setFormData({ ...formData, is_meta_safe: e.target.checked })}
                className="mt-0.5 h-5 w-5 shrink-0 rounded border-[#10201A]/20 accent-[#0B4A32] focus:ring-[#0B4A32]"
              />
            </label>

            <div className="flex items-center justify-end gap-2 border-t border-[#10201A]/10 pt-4">
              <button
                type="button"
                onClick={() => setTab('deals')}
                className="rounded-md px-4 py-2.5 text-[13px] font-semibold text-[#5C6B63] transition-colors duration-200 hover:text-[#10201A]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-md bg-[#0B4A32] px-5 py-2.5 text-[13px] font-semibold text-[#F4F5F1] transition-colors duration-200 hover:bg-[#083826] disabled:opacity-60"
              >
                {loading ? 'Saving...' : editingDeal ? 'Save changes' : 'Publish deal'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB: LANDING PAGE SETTINGS */}
      {tab === 'settings' && (
        <div className="max-w-2xl pt-8">
          <p className="text-[13px] leading-6 text-[#5C6B63]">
            These values control the home page hero and the WhatsApp buttons. Leave a field empty
            to fall back to the defaults in <code className="text-[12px]">backend/.env</code>.
          </p>

          <form onSubmit={handleSaveSettings} className="mt-5 space-y-5">
            <div>
              <label className={labelClass}>WhatsApp channel URL</label>
              <input
                type="url"
                placeholder="https://whatsapp.com/channel/..."
                value={settingsForm.whatsapp_channel_url}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, whatsapp_channel_url: e.target.value })
                }
                className={inputClass}
              />
              <p className="mt-1 text-[13px] text-[#5C6B63]">Must start with https://.</p>
            </div>

            <div>
              <label className={labelClass}>Landing headline</label>
              <input
                type="text"
                maxLength={160}
                placeholder="We equip you with real ways to earn online."
                value={settingsForm.landing_heading}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, landing_heading: e.target.value })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Landing description</label>
              <textarea
                rows={5}
                maxLength={800}
                value={settingsForm.landing_description}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, landing_description: e.target.value })
                }
                className={inputClass}
              />
              <p className="mt-1 text-[13px] text-[#5C6B63]">
                Shown under the headline. Describe how PesaDeals helps people earn online.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-[#10201A]/10 pt-4">
              <button
                type="button"
                onClick={() => loadDashboardData()}
                className="rounded-md px-4 py-2.5 text-[13px] font-semibold text-[#5C6B63] transition-colors duration-200 hover:text-[#10201A]"
              >
                Reset
              </button>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-md bg-[#0B4A32] px-5 py-2.5 text-[13px] font-semibold text-[#F4F5F1] transition-colors duration-200 hover:bg-[#083826] disabled:opacity-60"
              >
                <Save className="h-3.5 w-3.5" />
                {loading ? 'Saving...' : 'Save changes'}
              </button>
            </div>

            {settingsStatus && (
              <p className="text-[13px] font-semibold text-[#0B4A32]">{settingsStatus}</p>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
