import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { fetchSiteSettings, trackLinkClick } from '../api';

export default function LegalPage() {
  const { type } = useParams();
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
    <div className="mx-auto max-w-2xl px-4 py-6 sm:py-8">
      <div className="mb-5">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5C6B63] transition-colors duration-200 hover:text-[#0B4A32]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Home</span>
        </Link>
      </div>

      <article className="rounded-lg border border-[#10201A]/10 bg-white p-5 sm:p-7">
        <h1 className="font-display text-2xl leading-tight tracking-[-0.02em] text-[#10201A] sm:text-3xl">
          {type === 'disclaimer' && 'Non-affiliation and earnings disclaimer'}
          {type === 'privacy' && 'Privacy policy'}
          {type === 'terms' && 'Terms of service'}
          {type === 'contact' && 'Support and contact'}
        </h1>

        <div className="mt-5 space-y-4 text-[15px] leading-7 text-[#44534B]">
          {type === 'disclaimer' && (
            <>
              <div className="flex items-start gap-2.5 border-l-2 border-[#B7791F] pl-3 text-[13px] leading-6 text-[#6B4E16]">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  PesaDeals Kenya is an independent informational and educational blog. We are not
                  affiliated with, endorsed by or representing any platform or company featured on
                  this website.
                </p>
              </div>

              <p>
                <strong className="font-semibold text-[#10201A]">1. Strict non-affiliation.</strong>{' '}
                All product names, logos, brands and trademarks displayed on this site are the
                property of their respective trademark holders. The use of these names does not
                imply any affiliation, sponsorship or official endorsement.
              </p>
              <p>
                <strong className="font-semibold text-[#10201A]">2. We only share tips.</strong>{' '}
                Content published on PesaDeals Kenya is compiled solely for informational,
                educational and discussion purposes. We are not an employer, broker, agent or
                financial institution.
              </p>
              <p>
                <strong className="font-semibold text-[#10201A]">3. No income guarantees.</strong>{' '}
                Any stated earnings ranges reflect reported estimations. Individual results depend
                completely on personal skill, dedication, internet access and third-party task
                availability.
              </p>
              <p>
                <strong className="font-semibold text-[#10201A]">4. Free information.</strong> We
                do not charge fees or ask for payments. Never send money to anyone promising online
                employment.
              </p>
            </>
          )}

          {type === 'privacy' && (
            <>
              <p>
                We respect your privacy. PesaDeals Kenya collects basic diagnostic metrics such as
                device type and link click counts solely to verify that link destinations are
                active and working.
              </p>
              <p>We do not sell, rent or share personal visitor data with third parties.</p>
            </>
          )}

          {type === 'terms' && (
            <p>
              By accessing PesaDeals Kenya, you acknowledge that all content represents independent
              opinions and tips. Users are solely responsible for conducting their own due diligence
              before signing up on any third-party external service.
            </p>
          )}

          {type === 'contact' && (
            <>
              <p>Have a question or want to report an outdated tip?</p>
              <p className="font-semibold text-[#10201A]">support@pesadeals.duckdns.org</p>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLinkClick({ placement: 'legal', targetUrl: whatsappUrl })}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0B4A32] px-4 py-2.5 text-[13px] font-semibold text-[#F4F5F1] transition-colors duration-200 hover:bg-[#083826]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Follow our WhatsApp channel
                </a>
              )}
              <p className="text-[#5C6B63]">Nairobi, Kenya</p>
            </>
          )}
        </div>
      </article>
    </div>
  );
}
