import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { COMBO_OFFERS, formatCurrency, type ComboOffer } from '../data/kitchenData';

interface OffersSectionProps {
  onAddCombo: (combo: ComboOffer) => void;
}

export const OffersSection: React.FC<OffersSectionProps> = ({ onAddCombo }) => {
  const [claimedId, setClaimedId] = useState<string | null>(null);

  const handleClaim = (combo: ComboOffer) => {
    onAddCombo(combo);
    setClaimedId(combo.id);
    window.setTimeout(() => {
      setClaimedId((curr) => (curr === combo.id ? null : curr));
    }, 1100);
  };

  return (
    <section id="offers" className="bg-brand-navy text-brand-cream py-16 lg:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-brand-cream leading-tight text-balance"
              style={{ fontFamily: 'var(--font-headline)' }}
            >
              Offers &amp; Combos Built to Share
            </h2>
            <p className="text-sm sm:text-base text-brand-cream/85 max-w-xl leading-relaxed">
              Bundle your favorites for game nights, office lunches, or weekend cravings.
            </p>
          </div>
          <a
            href="#enquiry"
            className="text-sm sm:text-[15px] font-bold text-brand-gold hover:underline underline-offset-4 inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
          >
            <span>Enquire About Group Combos</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {COMBO_OFFERS.map((combo) => {
            const isClaimed = claimedId === combo.id;
            return (
              <article
                key={combo.id}
                className="h-full rounded-3xl bg-surface-card text-ink-primary p-7 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-xs font-bold tracking-wide uppercase ${
                        combo.labelTone === 'red' ? 'text-brand-red' : 'text-[#7E5700]'
                      }`}
                    >
                      {combo.label}
                    </span>
                    <span
                      className="text-base font-bold text-brand-navy tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {formatCurrency(combo.price)}
                    </span>
                  </div>
                  <h3
                    className="text-2xl font-bold text-brand-navy leading-snug"
                    style={{ fontFamily: 'var(--font-headline)' }}
                  >
                    {combo.name}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {combo.description}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => handleClaim(combo)}
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm sm:text-[15px] font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy ${
                      isClaimed
                        ? 'bg-brand-navy text-white'
                        : 'bg-brand-gold text-brand-navy hover:bg-gold-hover'
                    }`}
                  >
                    {isClaimed ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Added to Enquiry</span>
                      </>
                    ) : (
                      <span>Claim Combo in Enquiry</span>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
