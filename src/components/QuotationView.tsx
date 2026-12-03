import { useMemo, useState } from 'react';
import { TranslationDict } from '../i18n';
import { AccountProfile, LangCode, Product, Quotation, QuoteLineItem } from '../types';
import { formatTHB, todayISO } from '../utils/storage';
import { BrandLogo } from './BrandLogo';

interface QuotationViewProps {
  lang: LangCode;
  dict: TranslationDict;
  profile: AccountProfile;
  products: Product[];
  activeQuote: Quotation;
  savedQuotes: Quotation[];
  onChangeActiveQuote: (q: Quotation) => void;
  onSaveQuote: (q: Quotation) => void;
  onLoadQuote: (q: Quotation) => void;
  onNewQuote: () => void;
}

export function QuotationView({
  lang,
  dict,
  profile,
  products,
  activeQuote,
  savedQuotes,
  onChangeActiveQuote,
  onSaveQuote,
  onLoadQuote,
  onNewQuote,
}: QuotationViewProps) {
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id ?? '');
  const [saveFeedback, setSaveFeedback] = useState(false);

  const updateField = <K extends keyof Quotation>(key: K, value: Quotation[K]) => {
    onChangeActiveQuote({ ...activeQuote, [key]: value, updatedAt: todayISO() });
  };

  const updateItem = (id: string, patch: Partial<QuoteLineItem>) => {
    onChangeActiveQuote({
      ...activeQuote,
      items: activeQuote.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      updatedAt: todayISO(),
    });
  };

  const removeItem = (id: string) => {
    onChangeActiveQuote({
      ...activeQuote,
      items: activeQuote.items.filter((item) => item.id !== id),
      updatedAt: todayISO(),
    });
  };

  const addCatalogItem = () => {
    const prod = products.find((p) => p.id === selectedProductId);
    if (!prod) return;
    const description =
      lang === 'th' ? prod.nameTh : lang === 'en' ? prod.nameEn : prod.nameMm;
    const unit = lang === 'th' ? prod.unitTh : lang === 'en' ? prod.unitEn : prod.unitMm;
    onChangeActiveQuote({
      ...activeQuote,
      items: [
        ...activeQuote.items,
        {
          id: `qi-${Date.now()}`,
          description,
          qty: 10,
          unit,
          unitPrice: prod.price,
        },
      ],
      updatedAt: todayISO(),
    });
  };

  const addCustomRow = () => {
    onChangeActiveQuote({
      ...activeQuote,
      items: [
        ...activeQuote.items,
        {
          id: `qi-${Date.now()}`,
          description: '',
          qty: 1,
          unit: lang === 'th' ? 'ถุง' : 'bag',
          unitPrice: 0,
        },
      ],
      updatedAt: todayISO(),
    });
  };

  const { subtotal, vatAmount, grandTotal } = useMemo(() => {
    const rawSub = activeQuote.items.reduce(
      (sum, item) => sum + Number(item.qty || 0) * Number(item.unitPrice || 0),
      0
    );
    const afterDiscount = Math.max(0, rawSub - Number(activeQuote.discount || 0));
    const vat = activeQuote.includeVat ? afterDiscount * 0.07 : 0;
    return {
      subtotal: rawSub,
      vatAmount: vat,
      grandTotal: afterDiscount + vat,
    };
  }, [activeQuote]);

  const handleSave = () => {
    onSaveQuote(activeQuote);
    setSaveFeedback(true);
    window.setTimeout(() => setSaveFeedback(false), 2000);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="no-print flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-headline text-[22px] sm:text-2xl font-bold text-light-on-surface dark:text-dark-on-surface">
            {dict.quoteTitle}
          </h2>
          <p className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {dict.quoteSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onNewQuote}
            className="min-h-[42px] px-3 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-xs font-semibold hover:border-light-primary cursor-pointer whitespace-nowrap"
          >
            {dict.newQuote}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-light-secondary-container text-light-on-secondary-container font-label text-xs font-semibold hover:opacity-90 cursor-pointer whitespace-nowrap"
          >
            {saveFeedback ? dict.savedNotice : dict.saveQuote}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-light-primary text-light-on-primary font-label text-xs font-semibold hover:bg-light-primary-container inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              print
            </span>
            <span>{dict.printQuote}</span>
          </button>
        </div>
      </div>

      {/* Editor + Live Print Preview Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Editor Controls (hidden in print) */}
        <section className="no-print lg:col-span-6 bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-4 shadow-sm flex flex-col gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.quoteNumber}
              </span>
              <input
                type="text"
                value={activeQuote.quoteNumber}
                onChange={(e) => updateField('quoteNumber', e.target.value)}
                className="min-h-[40px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-1.5 font-mono text-xs text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.quoteDate}
              </span>
              <input
                type="date"
                value={activeQuote.date}
                onChange={(e) => updateField('date', e.target.value)}
                className="min-h-[40px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-1.5 text-xs text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.quoteValidUntil}
              </span>
              <input
                type="date"
                value={activeQuote.validUntil}
                onChange={(e) => updateField('validUntil', e.target.value)}
                className="min-h-[40px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-1.5 text-xs text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.customerName}
              </span>
              <input
                type="text"
                value={activeQuote.customerName}
                onChange={(e) => updateField('customerName', e.target.value)}
                className="min-h-[40px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-1.5 text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.customerPhone}
              </span>
              <input
                type="text"
                value={activeQuote.customerContact}
                onChange={(e) => updateField('customerContact', e.target.value)}
                className="min-h-[40px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-1.5 text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              {dict.customerAddress}
            </span>
            <input
              type="text"
              value={activeQuote.customerAddress}
              onChange={(e) => updateField('customerAddress', e.target.value)}
              className="min-h-[40px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-1.5 text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
            />
          </label>

          {/* Add from catalog bar */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-light-surface-container dark:border-dark-outline-variant">
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="flex-1 min-w-[180px] min-h-[40px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-1.5 text-xs text-light-on-surface dark:text-dark-on-surface"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {lang === 'th' ? p.nameTh : lang === 'en' ? p.nameEn : p.nameMm} ({formatTHB(p.price)})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={addCatalogItem}
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-light-primary text-light-on-primary font-label text-xs font-semibold hover:bg-light-primary-container cursor-pointer whitespace-nowrap"
            >
              + {dict.addCatalogItem}
            </button>
            <button
              type="button"
              onClick={addCustomRow}
              className="min-h-[40px] px-3 py-1.5 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-xs font-semibold hover:border-light-primary cursor-pointer whitespace-nowrap"
            >
              + {dict.addCustomRow}
            </button>
          </div>

          {/* Editable line items */}
          <div className="flex flex-col gap-2">
            {activeQuote.items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 gap-1.5 items-center bg-light-surface-container-low dark:bg-dark-surface-container-high p-2 rounded-xl"
              >
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) => updateItem(item.id, { description: e.target.value })}
                  placeholder={dict.itemDescription}
                  className="col-span-12 sm:col-span-5 min-h-[36px] rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-2.5 py-1 text-xs text-light-on-surface dark:text-dark-on-surface"
                />
                <input
                  type="number"
                  min="1"
                  value={item.qty}
                  onChange={(e) => updateItem(item.id, { qty: Math.max(1, Number(e.target.value)) })}
                  aria-label={dict.itemQty}
                  className="col-span-3 sm:col-span-2 min-h-[36px] rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-2 py-1 font-mono text-xs text-right tabular-nums text-light-on-surface dark:text-dark-on-surface"
                />
                <input
                  type="text"
                  value={item.unit}
                  onChange={(e) => updateItem(item.id, { unit: e.target.value })}
                  aria-label={dict.itemUnit}
                  className="col-span-3 sm:col-span-2 min-h-[36px] rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-2 py-1 text-xs text-center text-light-on-surface dark:text-dark-on-surface"
                />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.unitPrice}
                  onChange={(e) => updateItem(item.id, { unitPrice: Math.max(0, Number(e.target.value)) })}
                  aria-label={dict.itemUnitPrice}
                  className="col-span-4 sm:col-span-2 min-h-[36px] rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-2 py-1 font-mono text-xs text-right tabular-nums text-light-on-surface dark:text-dark-on-surface"
                />
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label="Remove line"
                  className="col-span-2 sm:col-span-1 min-h-[36px] inline-flex items-center justify-center text-light-outline hover:text-expense cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-light-surface-container dark:border-dark-outline-variant">
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.paymentTerms}
              </span>
              <input
                type="text"
                value={activeQuote.paymentTerms}
                onChange={(e) => updateField('paymentTerms', e.target.value)}
                className="min-h-[40px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-1.5 text-xs text-light-on-surface dark:text-dark-on-surface"
              />
            </label>
            <div className="flex items-end gap-3">
              <label className="flex-1 flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {dict.discountLabel}
                </span>
                <input
                  type="number"
                  min="0"
                  value={activeQuote.discount}
                  onChange={(e) => updateField('discount', Math.max(0, Number(e.target.value)))}
                  className="min-h-[40px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-1.5 font-mono text-xs text-right tabular-nums text-light-on-surface dark:text-dark-on-surface"
                />
              </label>
              <label className="min-h-[40px] inline-flex items-center gap-2 text-xs font-semibold text-light-on-surface dark:text-dark-on-surface cursor-pointer pb-1">
                <input
                  type="checkbox"
                  checked={activeQuote.includeVat}
                  onChange={(e) => updateField('includeVat', e.target.checked)}
                  className="w-4 h-4 accent-light-primary rounded"
                />
                <span>{dict.includeVat}</span>
              </label>
            </div>
          </div>
        </section>

        {/* Printable Document Preview */}
        <section className="lg:col-span-6 bg-white text-[#281715] border border-light-outline-variant rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-light-primary text-white px-5 py-4 border-b-4 border-brand-gold flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <BrandLogo className="w-11 h-11 rounded-full object-cover border-2 border-brand-gold shrink-0" />
              <div className="min-w-0">
                <p className="font-title text-base font-bold truncate">{profile.companyNameTh}</p>
                <p className="text-[11px] opacity-90 truncate">{profile.companyAddress}</p>
                <p className="text-[11px] opacity-90">
                  Tel: {profile.companyPhone} · Tax ID: {profile.taxId}
                </p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="font-display text-sm font-bold tracking-wide text-brand-gold">
                {dict.quoteDocumentTitle}
              </p>
              <p className="font-mono text-xs">{activeQuote.quoteNumber}</p>
            </div>
          </div>

          <div className="p-5 flex flex-col gap-4 text-xs">
            <div className="grid grid-cols-2 gap-3 pb-3 border-b border-[#E5BDB8]">
              <div>
                <p className="font-semibold text-[#5C403C]">{dict.customerName}</p>
                <p className="text-sm font-bold mt-0.5">{activeQuote.customerName || '—'}</p>
                {activeQuote.customerContact && <p>{activeQuote.customerContact}</p>}
                {activeQuote.customerAddress && (
                  <p className="text-[#5C403C]">{activeQuote.customerAddress}</p>
                )}
              </div>
              <div className="text-right font-mono tabular-nums">
                <p>
                  <span className="font-body text-[#5C403C]">{dict.quoteDate}: </span>
                  {activeQuote.date}
                </p>
                <p>
                  <span className="font-body text-[#5C403C]">{dict.quoteValidUntil}: </span>
                  {activeQuote.validUntil}
                </p>
                <p className="font-body mt-1 text-[#5C403C]">{activeQuote.paymentTerms}</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5BDB8] text-[#5C403C]">
                    <th className="py-2 font-semibold">#</th>
                    <th className="py-2 font-semibold">{dict.itemDescription}</th>
                    <th className="py-2 font-semibold text-right">{dict.itemQty}</th>
                    <th className="py-2 font-semibold text-right">{dict.itemUnitPrice}</th>
                    <th className="py-2 font-semibold text-right">{dict.totalLabel}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FFE9E6]">
                  {activeQuote.items.map((item, idx) => (
                    <tr key={item.id}>
                      <td className="py-2 font-mono text-[#5C403C] tabular-nums">{idx + 1}</td>
                      <td className="py-2 font-medium">{item.description || '—'}</td>
                      <td className="py-2 text-right font-mono tabular-nums">
                        {item.qty} {item.unit}
                      </td>
                      <td className="py-2 text-right font-mono tabular-nums">
                        {formatTHB(item.unitPrice)}
                      </td>
                      <td className="py-2 text-right font-mono font-semibold tabular-nums">
                        {formatTHB(item.qty * item.unitPrice)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col items-end gap-1 pt-3 border-t border-[#E5BDB8] font-mono tabular-nums">
              <div className="flex justify-between w-56">
                <span className="font-body text-[#5C403C]">{dict.subtotalLabel}</span>
                <span>{formatTHB(subtotal)}</span>
              </div>
              {activeQuote.discount > 0 && (
                <div className="flex justify-between w-56 text-expense">
                  <span className="font-body">{dict.discountLabel}</span>
                  <span>-{formatTHB(activeQuote.discount)}</span>
                </div>
              )}
              {activeQuote.includeVat && (
                <div className="flex justify-between w-56">
                  <span className="font-body text-[#5C403C]">{dict.vatLabel}</span>
                  <span>{formatTHB(vatAmount)}</span>
                </div>
              )}
              <div className="flex justify-between w-56 text-base font-bold text-light-primary pt-1 border-t border-[#E5BDB8]">
                <span className="font-body">{dict.grandTotalLabel}</span>
                <span>{formatTHB(grandTotal)}</span>
              </div>
            </div>

            {activeQuote.notes && (
              <p className="text-[11px] text-[#5C403C] bg-[#FFF8F7] p-3 rounded-xl border border-[#FFE9E6]">
                {activeQuote.notes}
              </p>
            )}

            <div className="grid grid-cols-2 gap-6 pt-6 text-center text-[11px] text-[#5C403C]">
              <div className="border-t border-[#E5BDB8] pt-2">{dict.preparedBy}</div>
              <div className="border-t border-[#E5BDB8] pt-2">{dict.customerSignature}</div>
            </div>
          </div>
        </section>
      </div>

      {/* Saved Quotations History */}
      {savedQuotes.length > 0 && (
        <section className="no-print flex flex-col gap-2">
          <h3 className="font-title text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
            {dict.savedQuotesTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {savedQuotes.map((q) => {
              const rawTotal = q.items.reduce((s, i) => s + i.qty * i.unitPrice, 0) - (q.discount || 0);
              const total = Math.max(0, rawTotal) * (q.includeVat ? 1.07 : 1);
              return (
                <article
                  key={q.id}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-3 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-light-primary dark:text-dark-primary">
                      {q.quoteNumber} · {q.date}
                    </p>
                    <p className="font-body text-sm font-medium text-light-on-surface dark:text-dark-on-surface truncate">
                      {q.customerName}
                    </p>
                    <p className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {formatTHB(total)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLoadQuote(q)}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-xs font-semibold hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {dict.loadQuote}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
