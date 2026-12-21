import React, { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Mail,
  Minus,
  Plus,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { formatCurrency } from '../data/kitchenData';

export interface EnquiryItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface EnquirySectionProps {
  items: EnquiryItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearItems: () => void;
}

interface SubmittedReceipt {
  reference: string;
  customerName: string;
  customerEmail: string;
  notes: string;
  items: EnquiryItem[];
  subtotal: number;
  mailtoHref: string;
}

const KITCHEN_EMAIL = 'craveclub.lowerparel@gmail.com';

export const EnquirySection: React.FC<EnquirySectionProps> = ({
  items,
  onUpdateQty,
  onRemoveItem,
  onClearItems,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(KITCHEN_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your name so our kitchen knows who to reply to.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (items.length === 0 && !notes.trim()) {
      setErrorMsg('Add at least one dish or include a note about what you are craving.');
      return;
    }

    setErrorMsg('');
    const refNumber = `CC-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const itemLines =
      items.length > 0
        ? items
            .map(
              (item) =>
                `- ${item.quantity}x ${item.name} (${formatCurrency(
                  item.price * item.quantity
                )})`
            )
            .join('\n')
        : '- Custom enquiry (see notes below)';

    const subject = encodeURIComponent(
      `Order Enquiry ${refNumber} — ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Hi The Crave Club,\n\nI'd like to enquire about the following order:\n\n${itemLines}\n\nEstimated Subtotal: ${formatCurrency(
        subtotal
      )}\n\nName: ${trimmedName}\nReply Email: ${trimmedEmail}\nDelivery Area & Notes: ${
        notes.trim() || 'None provided'
      }\n\nReference: ${refNumber}`
    );

    setReceipt({
      reference: refNumber,
      customerName: trimmedName,
      customerEmail: trimmedEmail,
      notes: notes.trim(),
      items: items.map((item) => ({ ...item })),
      subtotal,
      mailtoHref: `mailto:${KITCHEN_EMAIL}?subject=${subject}&body=${body}`,
    });
  };

  const handleStartNew = () => {
    setReceipt(null);
    setName('');
    setEmail('');
    setNotes('');
    onClearItems();
  };

  return (
    <section
      id="enquiry"
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 scroll-mt-20"
    >
      <div id="contact" className="flex flex-col gap-10 scroll-mt-20">
        <div className="text-center flex flex-col items-center gap-3">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-brand-navy leading-tight text-balance"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Send an Order Enquiry
          </h2>
          <p className="text-sm sm:text-base text-ink-muted max-w-2xl leading-relaxed text-pretty">
            Pick dishes from our menu above or tell us what you&apos;re craving. Our kitchen team confirms availability, prep time, and delivery details directly via email.
          </p>
        </div>

        <div className="rounded-3xl bg-surface-card border border-outline-soft/80 p-6 sm:p-8 lg:p-10 shadow-xs flex flex-col gap-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pb-6 border-b border-outline-soft/70">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-brand-navy shrink-0 mt-0.5" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-ink-muted">Direct Order Email</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <a
                    href={`mailto:${KITCHEN_EMAIL}`}
                    className="text-sm sm:text-base font-bold text-brand-navy hover:underline truncate"
                  >
                    {KITCHEN_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy order email address"
                    className="inline-flex items-center justify-center w-7 h-7 rounded-full hover:bg-surface-container text-ink-muted hover:text-brand-navy transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-brand-navy" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-brand-navy shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-ink-muted">Kitchen Hours</p>
                <p className="text-sm sm:text-base font-bold text-brand-navy mt-0.5">
                  Mon–Thu 11:00 AM – 11:30 PM · Fri–Sun 11:00 AM – 1:00 AM
                </p>
              </div>
            </div>
          </div>

          {receipt ? (
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl bg-surface-container p-5 sm:p-6 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p
                    className="text-xl font-bold text-brand-navy"
                    style={{ fontFamily: 'var(--font-headline)' }}
                  >
                    Enquiry Ready for {receipt.customerName}
                  </p>
                  <span
                    className="text-xs font-bold text-brand-navy tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    Ref {receipt.reference}
                  </span>
                </div>
                <p className="text-sm text-ink-primary/90 leading-relaxed">
                  Our kitchen replies to <span className="font-semibold">{receipt.customerEmail}</span> within 15 minutes during service hours. You can also launch your email app below with the full itemized draft pre-filled.
                </p>

                {receipt.items.length > 0 && (
                  <div className="border-t border-outline-soft/70 pt-3 mt-1 flex flex-col gap-1.5">
                    {receipt.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between text-sm gap-3"
                      >
                        <span className="text-ink-primary">
                          {item.quantity} × {item.name}
                        </span>
                        <span
                          className="font-bold text-brand-navy tabular-nums shrink-0"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between text-sm font-bold text-brand-navy border-t border-outline-soft/70 pt-2 mt-1">
                      <span>Estimated Subtotal</span>
                      <span
                        className="tabular-nums"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {formatCurrency(receipt.subtotal)}
                      </span>
                    </div>
                  </div>
                )}

                {receipt.notes && (
                  <p className="text-xs sm:text-sm text-ink-muted pt-1">
                    <span className="font-semibold text-brand-navy">Notes:</span> {receipt.notes}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={receipt.mailtoHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-gold text-brand-navy text-sm font-bold shadow-xs hover:bg-gold-hover transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </a>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-surface-low text-brand-navy border border-outline-soft text-sm font-bold hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Edit Enquiry
                </button>
                <button
                  type="button"
                  onClick={handleStartNew}
                  className="text-sm font-semibold text-ink-muted hover:text-brand-navy underline-offset-4 hover:underline ml-auto cursor-pointer"
                >
                  Start New Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs sm:text-[13px] font-bold text-brand-navy">
                    Selected Dishes for Enquiry
                  </span>
                  {items.length > 0 && (
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs sm:text-sm font-bold text-brand-navy tabular-nums"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        Est. {formatCurrency(subtotal)}
                      </span>
                      <button
                        type="button"
                        onClick={onClearItems}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted hover:text-brand-red transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Clear</span>
                      </button>
                    </div>
                  )}
                </div>

                {items.length === 0 ? (
                  <p className="text-sm text-ink-muted rounded-xl bg-surface-low px-4 py-3 border border-outline-soft/60">
                    No dishes selected yet. Pick items from the{' '}
                    <a href="#menu" className="font-semibold text-brand-navy underline underline-offset-4">
                      menu above
                    </a>{' '}
                    or describe your order in the notes below.
                  </p>
                ) : (
                  <div className="flex flex-wrap items-center gap-2.5">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="inline-flex items-center gap-2 pl-3.5 pr-2 py-1.5 rounded-full bg-surface-container text-brand-navy border border-outline-soft/80"
                      >
                        <span className="text-xs sm:text-[13px] font-semibold">
                          {item.name}
                        </span>
                        <span
                          className="text-xs text-ink-muted tabular-nums"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {formatCurrency(item.price)}
                        </span>
                        <div className="inline-flex items-center gap-0.5 pl-1 border-l border-outline-soft/70">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-surface-high text-brand-navy cursor-pointer"
                          >
                            <Minus className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <span className="text-xs font-bold tabular-nums w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-surface-high text-brand-navy cursor-pointer"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => onRemoveItem(item.id)}
                          className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-surface-high text-brand-navy cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs sm:text-[13px] font-bold text-brand-navy">
                    Your Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border border-outline-soft bg-surface-card px-4 py-2.5 text-sm sm:text-base text-ink-primary placeholder:text-ink-muted/70 focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-gold"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs sm:text-[13px] font-bold text-brand-navy">
                    Email Address
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="w-4 h-4 text-ink-muted absolute left-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      required
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full rounded-xl border border-outline-soft bg-surface-card pl-10 pr-4 py-2.5 text-sm sm:text-base text-ink-primary placeholder:text-ink-muted/70 focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-gold"
                    />
                  </div>
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs sm:text-[13px] font-bold text-brand-navy">
                  Delivery Area &amp; Notes
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Neighborhood, preferred delivery window, or dietary notes..."
                  className="w-full rounded-xl border border-outline-soft bg-surface-card px-4 py-2.5 text-sm sm:text-base text-ink-primary placeholder:text-ink-muted/70 focus:outline-none focus:border-brand-navy focus:ring-2 focus:ring-brand-gold resize-y"
                />
              </label>

              {errorMsg && (
                <p
                  role="alert"
                  className="text-sm font-semibold text-brand-red"
                >
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-gold text-brand-navy text-sm sm:text-[15px] font-bold shadow-xs hover:bg-gold-hover transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Email Order Enquiry</span>
                </button>
                <p className="text-xs sm:text-sm text-ink-muted">
                  Average reply within 15 minutes during service hours.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
