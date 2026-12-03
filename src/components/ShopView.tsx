import React, { useMemo, useState } from 'react';
import { TranslationDict } from '../i18n';
import { CartItem, LangCode, OrderItem, Product, ProductCategory } from '../types';
import { formatTHB, todayISO } from '../utils/storage';

interface ShopViewProps {
  lang: LangCode;
  dict: TranslationDict;
  products: Product[];
  cart: CartItem[];
  onUpdateCart: (productId: string, qty: number) => void;
  onClearCart: () => void;
  onCreateOrder: (payload: {
    customerName: string;
    customerPhone: string;
    deliveryDate: string;
    notes: string;
    items: OrderItem[];
    total: number;
  }) => void;
  onDraftQuotation: (customerName: string, items: OrderItem[]) => void;
}

function ProductMedia({ product, alt }: { product: Product; alt: string }) {
  const [imgError, setImgError] = useState(false);

  if (product.image && !imgError) {
    return (
      <div className="relative w-full aspect-[4/3] bg-light-surface-container-low dark:bg-dark-surface-container-high overflow-hidden border-b border-light-outline-variant/60 dark:border-dark-outline-variant">
        <img
          src={product.image}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const isCarcass = product.visualKind === 'carcass';

  return (
    <div
      aria-label={alt}
      className="relative w-full aspect-[4/3] bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-container-high dark:from-dark-surface-container-low dark:via-dark-surface-container dark:to-dark-surface-container-high overflow-hidden border-b border-light-outline-variant/60 dark:border-dark-outline-variant flex items-center justify-center p-4"
    >
      <svg
        viewBox="0 0 200 140"
        className="w-full h-full max-w-[180px]"
        role="img"
        aria-label={alt}
      >
        <rect
          x="18"
          y="22"
          width="164"
          height="96"
          rx="14"
          className="fill-light-surface-container-lowest dark:fill-dark-surface-container-lowest stroke-light-outline-variant dark:stroke-dark-outline-variant"
          strokeWidth="2"
        />
        <rect
          x="28"
          y="32"
          width="144"
          height="76"
          rx="10"
          className="fill-light-surface-container-low dark:fill-dark-surface-container-high"
        />
        {isCarcass ? (
          <g className="stroke-light-primary dark:stroke-dark-primary fill-none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M62 72c0-18 17-30 38-30s38 12 38 30c0 14-14 24-38 24S62 86 62 72z" className="fill-light-primary/10 dark:fill-dark-primary/10" />
            <path d="M100 42v54M76 58c16 6 32 6 48 0M74 74c18 6 34 6 52 0" />
          </g>
        ) : (
          <g strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M58 66c0-14 14-24 32-24 14 0 26 7 32 16l22 10c6 3 8 10 3 15-4 4-11 4-16 0l-16-9c-6 8-15 14-25 14-18 0-32-10-32-22z"
              className="fill-light-primary/15 dark:fill-dark-primary/15 stroke-light-primary dark:stroke-dark-primary"
            />
            <circle cx="144" cy="74" r="4" className="fill-brand-gold stroke-light-primary dark:stroke-dark-primary" strokeWidth="1.5" />
          </g>
        )}
        <text
          x="100"
          y="102"
          textAnchor="middle"
          fontSize="10"
          fontFamily="Red Hat Mono, monospace"
          fontWeight="600"
          className="fill-light-on-surface-variant dark:fill-dark-on-surface-variant"
        >
          {product.sku} · {isCarcass ? '10 KG' : '5 KG'}
        </text>
      </svg>
    </div>
  );
}

export function ShopView({
  lang,
  dict,
  products,
  cart,
  onUpdateCart,
  onClearCart,
  onCreateOrder,
  onDraftQuotation,
}: ShopViewProps) {
  const [category, setCategory] = useState<'all' | ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(todayISO());
  const [notes, setNotes] = useState('');

  const getProductName = (p: Product) =>
    lang === 'th' ? p.nameTh : lang === 'en' ? p.nameEn : p.nameMm;
  const getProductUnit = (p: Product) =>
    lang === 'th' ? p.unitTh : lang === 'en' ? p.unitEn : p.unitMm;
  const getStockNote = (p: Product) =>
    lang === 'th' ? p.stockNoteTh : lang === 'en' ? p.stockNoteEn : p.stockNoteMm;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const catMatch = category === 'all' || p.category === category;
      const textMatch =
        !q ||
        p.nameTh.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [products, category, searchQuery]);

  const cartDetails = useMemo(() => {
    return cart
      .map((c) => {
        const product = products.find((p) => p.id === c.productId);
        if (!product || c.qty <= 0) return null;
        return {
          product,
          qty: c.qty,
          subtotal: product.price * c.qty,
        };
      })
      .filter((x): x is { product: Product; qty: number; subtotal: number } => x !== null);
  }, [cart, products]);

  const cartTotal = useMemo(
    () => cartDetails.reduce((sum, item) => sum + item.subtotal, 0),
    [cartDetails]
  );

  const getQty = (productId: string) =>
    cart.find((c) => c.productId === productId)?.qty ?? 0;

  const buildOrderItems = (): OrderItem[] =>
    cartDetails.map((d) => ({
      productId: d.product.id,
      name: getProductName(d.product),
      unit: getProductUnit(d.product),
      qty: d.qty,
      unitPrice: d.product.price,
    }));

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartDetails.length === 0 || !customerName.trim()) return;
    onCreateOrder({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      deliveryDate: deliveryDate || todayISO(),
      notes: notes.trim(),
      items: buildOrderItems(),
      total: cartTotal,
    });
    setCustomerName('');
    setCustomerPhone('');
    setNotes('');
    onClearCart();
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-headline text-[22px] sm:text-2xl font-bold text-light-on-surface dark:text-dark-on-surface">
          {dict.shopTitle}
        </h2>
        <p className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {dict.shopSubtitle}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-light-surface-container dark:bg-dark-surface-container-high"
          role="group"
          aria-label="Product categories"
        >
          {(
            [
              { id: 'all', label: dict.catAll },
              { id: 'fresh_5kg', label: dict.catFresh },
              { id: 'marinated', label: dict.catMarinated },
              { id: 'wholesale', label: dict.catWholesale },
            ] as const
          ).map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg font-label text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-light-primary text-light-on-primary shadow-sm'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative flex-1 min-w-[200px] sm:max-w-xs">
          <span
            className="material-symbols-outlined text-[16px] text-light-outline dark:text-dark-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={dict.searchPlaceholder}
            className="w-full min-h-[40px] pl-8 pr-3 py-1.5 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-xs text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
          />
        </div>
      </div>

      {/* Main 2-column layout on desktop: Product grid + Order Cart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredProducts.map((product) => {
            const qty = getQty(product.id);
            const name = getProductName(product);
            const unit = getProductUnit(product);
            const note = getStockNote(product);

            return (
              <article
                key={product.id}
                className="group bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <ProductMedia product={product} alt={name} />
                  <div className="p-4 pb-3 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      <span className="font-mono font-medium">{product.sku}</span>
                      <span className="font-label">{unit}</span>
                    </div>
                    <h3 className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface leading-snug">
                      {name}
                    </h3>
                    <p className="font-body text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {note}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2.5 flex items-center justify-between gap-2 border-t border-light-surface-container dark:border-dark-outline-variant">
                  <div>
                    <span className="font-mono text-lg font-bold text-light-primary dark:text-dark-primary tabular-nums">
                      {formatTHB(product.price)}
                    </span>
                    <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant ml-1">
                      /{unit}
                    </span>
                  </div>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onUpdateCart(product.id, 1)}
                      className="min-h-[40px] px-3 py-1.5 rounded-xl bg-light-primary hover:bg-light-primary-container text-light-on-primary font-label text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        add_shopping_cart
                      </span>
                      <span>{dict.addToCart}</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1 bg-light-surface-container-low dark:bg-dark-surface-container-high rounded-xl p-1 border border-light-outline-variant dark:border-dark-outline-variant">
                      <button
                        type="button"
                        onClick={() => onUpdateCart(product.id, Math.max(0, qty - 1))}
                        aria-label="Decrease quantity"
                        className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">remove</span>
                      </button>
                      <input
                        type="number"
                        min="0"
                        value={qty}
                        onChange={(e) => onUpdateCart(product.id, Math.max(0, parseInt(e.target.value || '0', 10)))}
                        aria-label={`Quantity for ${name}`}
                        className="w-12 text-center font-mono text-sm font-semibold bg-transparent text-light-on-surface dark:text-dark-on-surface focus:outline-none tabular-nums"
                      />
                      <button
                        type="button"
                        onClick={() => onUpdateCart(product.id, qty + 1)}
                        aria-label="Increase quantity"
                        className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">add</span>
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Sticky Order Builder Panel */}
        <aside className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-4 shadow-sm flex flex-col gap-3 lg:sticky lg:top-20">
          <div className="flex items-center justify-between border-b border-light-surface-container dark:border-dark-outline-variant pb-2">
            <h3 className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                shopping_basket
              </span>
              <span>{dict.cartTitle}</span>
            </h3>
            <span className="font-mono text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {cartDetails.length} {dict.itemsCount}
            </span>
          </div>

          {cartDetails.length === 0 ? (
            <p className="py-6 text-center font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {dict.cartEmpty}
            </p>
          ) : (
            <>
              <div className="flex flex-col divide-y divide-light-surface-container dark:divide-dark-outline-variant max-h-60 overflow-y-auto">
                {cartDetails.map(({ product, qty, subtotal }) => (
                  <div key={product.id} className="py-2.5 flex items-center justify-between gap-2.5">
                    {product.image && (
                      <img
                        src={product.image}
                        alt={getProductName(product)}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="font-body text-sm font-medium text-light-on-surface dark:text-dark-on-surface truncate">
                        {getProductName(product)}
                      </p>
                      <p className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {qty} × {formatTHB(product.price)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-sm font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                        {formatTHB(subtotal)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateCart(product.id, 0)}
                        aria-label="Remove item"
                        className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-light-outline hover:text-expense cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">close</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
                <span className="font-title text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {dict.totalLabel}
                </span>
                <span className="font-mono text-xl font-bold text-light-primary dark:text-dark-primary tabular-nums">
                  {formatTHB(cartTotal)}
                </span>
              </div>

              <form onSubmit={handlePlaceOrder} className="flex flex-col gap-2.5 pt-2">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {dict.customerName}
                  </span>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="ร้านข้าวมันไก่เจ๊พร / Marsi Hotel"
                    className="min-h-[42px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
                  />
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {dict.customerPhone}
                    </span>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="08x-xxx-xxxx"
                      className="min-h-[42px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {dict.deliveryDate}
                    </span>
                    <input
                      type="date"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="min-h-[42px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {dict.orderNotes}
                  </span>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="min-h-[42px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <button
                    type="submit"
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-light-primary hover:bg-light-primary-container text-light-on-primary font-label text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {dict.placeOrder}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onDraftQuotation(customerName.trim() || 'ลูกค้าใหม่', buildOrderItems())
                    }
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high font-label text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {dict.sendToQuote}
                  </button>
                </div>
              </form>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
