import React, { useEffect, useMemo } from 'react';
import { ArrowRight, Minus, Plus, Trash2, X } from 'lucide-react';
import { formatCurrency } from '../data/kitchenData';
import type { EnquiryItem } from './EnquirySection';

interface EnquiryDrawerProps {
  open: boolean;
  items: EnquiryItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearItems: () => void;
}

export const EnquiryDrawer: React.FC<EnquiryDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearItems,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-brand-navy/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-drawer-title"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-surface-canvas text-ink-primary shadow-2xl flex flex-col justify-between border-l border-outline-soft"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-outline-soft/70 flex items-center justify-between gap-4 bg-surface-card">
          <div>
            <h2
              id="enquiry-drawer-title"
              className="text-xl font-bold text-brand-navy"
              style={{ fontFamily: 'var(--font-headline)' }}
            >
              Order Enquiry List
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Review dishes before emailing our kitchen
            </p>
          </div>
          <button
            type="button"
            aria-label="Close enquiry drawer"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-low text-brand-navy hover:bg-surface-container transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-12">
              <p className="text-base font-bold text-brand-navy">
                Your enquiry list is empty
              </p>
              <p className="text-sm text-ink-muted max-w-xs">
                Browse the menu or combos to add dishes to your email enquiry.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="mt-2 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-navy text-white text-sm font-bold hover:bg-navy-hover transition-colors"
              >
                <span>Browse Menu</span>
              </a>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-surface-card border border-outline-soft/70 p-4 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-brand-navy truncate">
                    {item.name}
                  </p>
                  <p
                    className="text-xs text-ink-muted tabular-nums mt-0.5"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {formatCurrency(item.price)} each
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="inline-flex items-center rounded-full bg-surface-low border border-outline-soft/70 p-0.5">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="inline-flex items-center justify-center w-7 h-7 rounded-full hover:bg-surface-container text-brand-navy cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span className="text-xs font-bold tabular-nums w-6 text-center text-brand-navy">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="inline-flex items-center justify-center w-7 h-7 rounded-full hover:bg-surface-container text-brand-navy cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => onRemoveItem(item.id)}
                    className="inline-flex items-center justify-center w-7 h-7 rounded-full text-ink-muted hover:text-brand-red hover:bg-surface-low transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="px-6 py-5 border-t border-outline-soft/70 bg-surface-card flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-ink-muted font-medium">Estimated Subtotal</span>
            <span
              className="text-lg font-bold text-brand-navy tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {formatCurrency(subtotal)}
            </span>
          </div>
          <a
            href="#enquiry"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-gold text-brand-navy text-sm font-bold shadow-xs hover:bg-gold-hover transition-colors"
          >
            <span>Proceed to Email Enquiry</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearItems}
              className="text-xs font-semibold text-ink-muted hover:text-brand-red transition-colors self-center cursor-pointer pt-0.5"
            >
              Clear all items
            </button>
          )}
        </div>
      </aside>
    </div>
  );
};
