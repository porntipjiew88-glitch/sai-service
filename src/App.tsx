import { useEffect, useState } from 'react';
import { AccountView } from './components/AccountView';
import { BrandLogo } from './components/BrandLogo';
import { OrdersView } from './components/OrdersView';
import { QuotationView } from './components/QuotationView';
import { ShopView } from './components/ShopView';
import { SummaryView } from './components/SummaryView';
import {
  DEFAULT_PROFILE,
  SEED_ORDERS,
  SEED_PRODUCTS,
  SEED_QUOTES,
  SEED_TRANSACTIONS,
} from './data/seed';
import { I18N } from './i18n';
import {
  AccountProfile,
  CartItem,
  LangCode,
  NavTab,
  Order,
  OrderItem,
  OrderStatus,
  Quotation,
  Transaction,
} from './types';
import { SafeStorage, todayISO } from './utils/storage';

const STORAGE_KEYS = {
  lang: 'knk_lang_v1',
  transactions: 'knk_transactions_v1',
  orders: 'knk_orders_v1',
  quotes: 'knk_quotes_v1',
  profile: 'knk_profile_v1',
};

function makeEmptyQuote(index: number): Quotation {
  const valid = new Date();
  valid.setDate(valid.getDate() + 14);
  return {
    id: `qt-${Date.now()}`,
    quoteNumber: `QT-2026-${String(index).padStart(3, '0')}`,
    date: todayISO(),
    validUntil: valid.toISOString().slice(0, 10),
    customerName: '',
    customerContact: '',
    customerAddress: '',
    paymentTerms: 'โอนชำระเข้าบัญชีบริษัท / เงินสด',
    includeVat: false,
    discount: 0,
    notes: 'สินค้าเนื้อไก่สดได้รับการยกเว้น VAT ตามกฎหมาย',
    items: [
      {
        id: `qi-${Date.now()}`,
        description: SEED_PRODUCTS[0].nameTh,
        qty: 10,
        unit: SEED_PRODUCTS[0].unitTh,
        unitPrice: SEED_PRODUCTS[0].price,
      },
    ],
    updatedAt: todayISO(),
  };
}

export default function App() {
  const [lang, setLang] = useState<LangCode>(() =>
    SafeStorage.get<LangCode>(STORAGE_KEYS.lang, 'th')
  );
  const [activeTab, setActiveTab] = useState<NavTab>('summary');

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = SafeStorage.get<Transaction[] | null>(STORAGE_KEYS.transactions, null);
    return saved && Array.isArray(saved) && saved.length > 0 ? saved : SEED_TRANSACTIONS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = SafeStorage.get<Order[] | null>(STORAGE_KEYS.orders, null);
    return saved && Array.isArray(saved) && saved.length > 0 ? saved : SEED_ORDERS;
  });

  const [savedQuotes, setSavedQuotes] = useState<Quotation[]>(() => {
    const saved = SafeStorage.get<Quotation[] | null>(STORAGE_KEYS.quotes, null);
    return saved && Array.isArray(saved) && saved.length > 0 ? saved : SEED_QUOTES;
  });

  const [activeQuote, setActiveQuote] = useState<Quotation>(() => savedQuotes[0] ?? makeEmptyQuote(19));

  const [profile, setProfile] = useState<AccountProfile>(() =>
    SafeStorage.get<AccountProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );

  const [cart, setCart] = useState<CartItem[]>([]);

  const dict = I18N[lang] || I18N.th;

  useEffect(() => {
    SafeStorage.set(STORAGE_KEYS.lang, lang);
    document.documentElement.lang = lang === 'mm' ? 'my' : lang;
  }, [lang]);

  useEffect(() => {
    SafeStorage.set(STORAGE_KEYS.transactions, transactions);
  }, [transactions]);

  useEffect(() => {
    SafeStorage.set(STORAGE_KEYS.orders, orders);
  }, [orders]);

  useEffect(() => {
    SafeStorage.set(STORAGE_KEYS.quotes, savedQuotes);
  }, [savedQuotes]);

  useEffect(() => {
    SafeStorage.set(STORAGE_KEYS.profile, profile);
    if (profile.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [profile]);

  const handleAddTransaction = (tx: Omit<Transaction, 'id'>) => {
    setTransactions((prev) => [{ ...tx, id: `tx-${Date.now()}` }, ...prev]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleUpdateCart = (productId: string, qty: number) => {
    setCart((prev) => {
      if (qty <= 0) return prev.filter((c) => c.productId !== productId);
      const exists = prev.some((c) => c.productId === productId);
      if (exists) return prev.map((c) => (c.productId === productId ? { ...c, qty } : c));
      return [...prev, { productId, qty }];
    });
  };

  const handleCreateOrder = (payload: {
    customerName: string;
    customerPhone: string;
    deliveryDate: string;
    notes: string;
    items: OrderItem[];
    total: number;
  }) => {
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: `ORD-${new Date().toISOString().slice(2, 4)}${new Date().toISOString().slice(5, 7)}-${String(
        orders.length + 1
      ).padStart(2, '0')}`,
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      deliveryDate: payload.deliveryDate,
      status: 'pending',
      items: payload.items,
      total: payload.total,
      notes: payload.notes,
      recordedInLedger: false,
      createdAt: todayISO(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setActiveTab('orders');
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const handleMarkPaidAndRecord = (orderId: string) => {
    const target = orders.find((o) => o.id === orderId);
    if (!target) return;

    if (!target.recordedInLedger) {
      const summary = target.items.map((i) => `${i.name} (${i.qty} ${i.unit})`).join(', ');
      handleAddTransaction({
        type: 'income',
        desc: `${summary} - ${target.customerName}`,
        amount: target.total,
        date: todayISO(),
        orderId: target.id,
      });
    }

    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: 'paid', recordedInLedger: true } : o
      )
    );
  };

  const handleDraftQuotationFromItems = (
    customerName: string,
    items: OrderItem[],
    customerContact = ''
  ) => {
    const valid = new Date();
    valid.setDate(valid.getDate() + 14);
    const quote: Quotation = {
      id: `qt-${Date.now()}`,
      quoteNumber: `QT-2026-${String(savedQuotes.length + 19).padStart(3, '0')}`,
      date: todayISO(),
      validUntil: valid.toISOString().slice(0, 10),
      customerName,
      customerContact,
      customerAddress: '',
      paymentTerms: 'โอนชำระเข้าบัญชีบริษัท / เครดิต 15 วัน',
      includeVat: false,
      discount: 0,
      notes: 'สินค้าเนื้อไก่สดได้รับการยกเว้น VAT ตามกฎหมาย',
      items: items.map((i, idx) => ({
        id: `qi-${Date.now()}-${idx}`,
        description: i.name,
        qty: i.qty,
        unit: i.unit,
        unitPrice: i.unitPrice,
      })),
      updatedAt: todayISO(),
    };
    setActiveQuote(quote);
    setActiveTab('quotes');
  };

  const handleSaveQuote = (quote: Quotation) => {
    setSavedQuotes((prev) => {
      const exists = prev.some((q) => q.id === quote.id);
      if (exists) return prev.map((q) => (q.id === quote.id ? quote : q));
      return [quote, ...prev];
    });
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      profile,
      transactions,
      orders,
      quotes: savedQuotes,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kainamchok-backup-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText);
      if (Array.isArray(parsed.transactions)) setTransactions(parsed.transactions);
      if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
      if (Array.isArray(parsed.quotes)) setSavedQuotes(parsed.quotes);
      if (parsed.profile && typeof parsed.profile === 'object') {
        setProfile({ ...DEFAULT_PROFILE, ...parsed.profile });
      }
      return true;
    } catch {
      return false;
    }
  };

  const handleResetDemo = () => {
    setTransactions(SEED_TRANSACTIONS);
    setOrders(SEED_ORDERS);
    setSavedQuotes(SEED_QUOTES);
    setActiveQuote(SEED_QUOTES[0]);
    setProfile(DEFAULT_PROFILE);
    setCart([]);
  };

  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);
  const pendingOrdersCount = orders.filter((o) => o.status !== 'paid').length;

  const navItems: { id: NavTab; label: string; icon: string; count?: number }[] = [
    { id: 'summary', label: dict.navSummary, icon: 'bar_chart' },
    { id: 'shop', label: dict.navProducts, icon: 'shopping_basket', count: cartCount },
    { id: 'orders', label: dict.navOrders, icon: 'receipt_long', count: pendingOrdersCount },
    { id: 'quotes', label: dict.navQuotation, icon: 'description' },
    { id: 'account', label: dict.navAccount, icon: 'account_circle' },
  ];

  return (
    <div className="min-h-screen flex flex-col max-w-5xl mx-auto bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface pb-20 transition-colors duration-150">
      {/* Shared Brand Header */}
      <header className="no-print sticky top-0 z-30 bg-light-primary text-light-on-primary shadow-sm border-b-4 border-brand-gold">
        <div className="px-4 py-2 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('summary')}
            className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
          >
            <BrandLogo className="w-9 h-9 rounded-full object-cover border-2 border-brand-gold shrink-0" />
            <div className="min-w-0">
              <h1 className="font-title text-sm sm:text-base font-bold text-light-on-primary truncate leading-tight">
                {dict.companyName}
              </h1>
              <p className="font-label text-[11px] font-medium text-light-on-primary-container/90 truncate leading-tight">
                {dict.headerSubtitle}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Language Switcher: TH / EN / MM */}
            <div
              className="flex items-center bg-light-primary rounded-full p-0.5 border border-brand-gold/60"
              role="group"
              aria-label="Language Switcher"
            >
              {(
                [
                  { code: 'th', label: 'ไทย' },
                  { code: 'en', label: 'EN' },
                  { code: 'mm', label: 'မြန်မာ' },
                ] as const
              ).map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    className={`min-h-[30px] px-2 py-0.5 rounded-full font-label text-[11px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-light-secondary-container text-light-on-secondary-container'
                        : 'text-light-on-primary hover:bg-light-primary-container'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Account Status Button */}
            <button
              type="button"
              onClick={() => setActiveTab('account')}
              aria-label="Account & Settings"
              className="min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-[11px] font-semibold hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                cloud_done
              </span>
              <span className="hidden sm:inline max-w-[120px] truncate">{profile.displayName}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 py-4">
        {activeTab === 'summary' && (
          <SummaryView
            dict={dict}
            displayName={profile.displayName}
            transactions={transactions}
            onAddTransaction={handleAddTransaction}
            onDeleteTransaction={handleDeleteTransaction}
          />
        )}

        {activeTab === 'shop' && (
          <ShopView
            lang={lang}
            dict={dict}
            products={SEED_PRODUCTS}
            cart={cart}
            onUpdateCart={handleUpdateCart}
            onClearCart={() => setCart([])}
            onCreateOrder={handleCreateOrder}
            onDraftQuotation={(customerName, items) =>
              handleDraftQuotationFromItems(customerName, items)
            }
          />
        )}

        {activeTab === 'orders' && (
          <OrdersView
            dict={dict}
            orders={orders}
            onUpdateStatus={handleUpdateOrderStatus}
            onMarkPaidAndRecord={handleMarkPaidAndRecord}
            onCreateQuoteFromOrder={(order) =>
              handleDraftQuotationFromItems(order.customerName, order.items, order.customerPhone)
            }
          />
        )}

        {activeTab === 'quotes' && (
          <QuotationView
            lang={lang}
            dict={dict}
            profile={profile}
            products={SEED_PRODUCTS}
            activeQuote={activeQuote}
            savedQuotes={savedQuotes}
            onChangeActiveQuote={setActiveQuote}
            onSaveQuote={handleSaveQuote}
            onLoadQuote={setActiveQuote}
            onNewQuote={() => setActiveQuote(makeEmptyQuote(savedQuotes.length + 19))}
          />
        )}

        {activeTab === 'account' && (
          <AccountView
            lang={lang}
            onChangeLang={setLang}
            dict={dict}
            profile={profile}
            onSaveProfile={setProfile}
            onExportJson={handleExportJson}
            onImportJson={handleImportJson}
            onResetDemo={handleResetDemo}
          />
        )}
      </main>

      {/* Shared 5-Tab Bottom Navigation Bar */}
      <nav
        className="no-print fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-t border-light-outline-variant dark:border-dark-outline-variant shadow-sm"
        aria-label="Main Navigation"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-5 h-14">
          {navItems.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'text-light-primary dark:text-dark-primary border-t-2 border-light-primary dark:border-dark-primary bg-light-surface-container-low dark:bg-dark-surface-container'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
                }`}
              >
                <div className="relative inline-flex items-center justify-center">
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      active ? 'material-symbols-filled' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {tab.icon}
                  </span>
                  {typeof tab.count === 'number' && tab.count > 0 && (
                    <span className="ml-0.5 font-mono text-[10px] font-bold text-light-primary dark:text-dark-secondary tabular-nums">
                      ({tab.count})
                    </span>
                  )}
                </div>
                <span className="font-label text-[11px] font-semibold leading-none whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
