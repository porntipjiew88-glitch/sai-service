import React, { useMemo, useState } from 'react';
import { getLastNDates } from '../data/seed';
import { TranslationDict } from '../i18n';
import { Transaction, TransactionType } from '../types';
import { formatTHB, todayISO } from '../utils/storage';

interface SummaryViewProps {
  dict: TranslationDict;
  displayName: string;
  transactions: Transaction[];
  onAddTransaction: (tx: Omit<Transaction, 'id'>) => void;
  onDeleteTransaction: (id: string) => void;
}

export function SummaryView({
  dict,
  displayName,
  transactions,
  onAddTransaction,
  onDeleteTransaction,
}: SummaryViewProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [formType, setFormType] = useState<TransactionType>('income');
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(todayISO());
  const [filter, setFilter] = useState<'all' | TransactionType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  const { totalIncome, totalExpense, netBalance } = useMemo(() => {
    let inc = 0;
    let exp = 0;
    for (const t of transactions) {
      if (t.type === 'income') inc += Number(t.amount);
      else exp += Number(t.amount);
    }
    return { totalIncome: inc, totalExpense: exp, netBalance: inc - exp };
  }, [transactions]);

  const dayStats = useMemo(() => {
    const days = getLastNDates(7);
    return days.map((d) => {
      let inc = 0;
      let exp = 0;
      for (const t of transactions) {
        if (t.date === d) {
          if (t.type === 'income') inc += Number(t.amount);
          else exp += Number(t.amount);
        }
      }
      return {
        date: d,
        label: `${d.slice(8, 10)}/${d.slice(5, 7)}`,
        inc,
        exp,
      };
    });
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return transactions.filter((t) => {
      const matchesType = filter === 'all' || t.type === filter;
      const matchesSearch = !q || t.desc.toLowerCase().includes(q) || t.date.includes(q);
      return matchesType && matchesSearch;
    });
  }, [transactions, filter, searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!desc.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) return;
    onAddTransaction({
      type: formType,
      desc: desc.trim(),
      amount: numericAmount,
      date: date || todayISO(),
    });
    setDesc('');
    setAmount('');
    setFormOpen(false);
  };

  // Chart dimensions
  const maxVal = Math.max(1000, ...dayStats.map((s) => Math.max(s.inc, s.exp)));
  const chartH = 140;
  const colW = 56;
  const totalW = dayStats.length * colW + 24;
  const activeHoverDay = dayStats.find((d) => d.date === hoveredDay) || null;

  return (
    <div className="flex flex-col gap-4">
      {/* Page Title + Quick Add Trigger */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="font-headline text-[22px] sm:text-2xl leading-tight font-bold text-light-on-surface dark:text-dark-on-surface">
            {dict.pageTitle}
          </h2>
          <p className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
            {dict.syncLocal.replace('sai-sale-advice', displayName || 'sai-sale-advice')}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFormOpen((prev) => !prev)}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-light-primary hover:bg-light-primary-container text-light-on-primary font-label text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            {formOpen ? 'expand_less' : 'add_circle'}
          </span>
          <span>{dict.btnQuickAdd}</span>
        </button>
      </div>

      {/* KPI Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3" aria-label="Financial Summary">
        <article className="bg-light-primary text-light-on-primary rounded-2xl p-4 shadow-sm flex flex-col gap-1 border-b-4 border-brand-gold">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-xs font-semibold text-light-on-primary-container/95">
              {dict.kpiNet}
            </span>
            <span className="material-symbols-outlined text-[20px] text-brand-gold" aria-hidden="true">
              account_balance_wallet
            </span>
          </div>
          <p className="font-display text-[28px] leading-9 font-bold tabular-nums">
            {formatTHB(netBalance)}
          </p>
        </article>

        <div className="grid grid-cols-2 sm:col-span-2 gap-3">
          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-4 shadow-sm flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {dict.kpiIncome}
              </span>
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-income-container text-income">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  trending_up
                </span>
              </span>
            </div>
            <p className="font-headline text-[22px] leading-7 font-bold text-income dark:text-emerald-400 tabular-nums">
              {formatTHB(totalIncome)}
            </p>
          </article>

          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-4 shadow-sm flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {dict.kpiExpense}
              </span>
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-expense-container text-expense">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  trending_down
                </span>
              </span>
            </div>
            <p className="font-headline text-[22px] leading-7 font-bold text-expense dark:text-rose-400 tabular-nums">
              {formatTHB(totalExpense)}
            </p>
          </article>
        </div>
      </section>

      {/* Collapsible Quick Add Form */}
      {formOpen && (
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-primary dark:border-dark-primary rounded-2xl p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
              {dict.formTitle}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              aria-label="Close form"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex gap-2 sm:col-span-2">
              <button
                type="button"
                onClick={() => setFormType('income')}
                className={`flex-1 min-h-[44px] py-2 rounded-xl font-label text-sm font-semibold border transition-colors duration-150 cursor-pointer ${
                  formType === 'income'
                    ? 'border-income bg-income text-on-income'
                    : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                {dict.typeIncome}
              </button>
              <button
                type="button"
                onClick={() => setFormType('expense')}
                className={`flex-1 min-h-[44px] py-2 rounded-xl font-label text-sm font-semibold border transition-colors duration-150 cursor-pointer ${
                  formType === 'expense'
                    ? 'border-expense bg-expense text-on-expense'
                    : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                {dict.typeExpense}
              </button>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.lblDesc}
              </span>
              <input
                type="text"
                required
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder={dict.placeholderDesc}
                className="min-h-[44px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 font-body text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.lblAmount}
              </span>
              <input
                type="number"
                step="0.01"
                min="1"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="min-h-[44px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 font-mono text-sm font-semibold tabular-nums text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.lblDate}
              </span>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="min-h-[44px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 font-body text-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full min-h-[44px] py-2 px-4 rounded-xl bg-light-primary hover:bg-light-primary-container text-light-on-primary font-label text-sm font-semibold transition-colors duration-150 cursor-pointer"
              >
                {dict.btnSaveTx}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* 7-Day Income vs Expense Bar Chart */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-4 shadow-sm flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
              {dict.chartTitle}
            </h3>
            <p className="font-label text-[11px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {activeHoverDay
                ? `${activeHoverDay.date} · ${dict.legendIncome}: ${formatTHB(activeHoverDay.inc)} · ${dict.legendExpense}: ${formatTHB(activeHoverDay.exp)}`
                : dict.chartSubtitle}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              <span className="w-3 h-3 rounded-sm bg-income inline-block" />
              <span>{dict.legendIncome}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              <span className="w-3 h-3 rounded-sm bg-expense inline-block" />
              <span>{dict.legendExpense}</span>
            </span>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${totalW} ${chartH + 44}`}
            className="w-full h-auto min-w-[320px]"
            role="img"
            aria-label={dict.chartTitle}
          >
            <line
              x1="8"
              y1={chartH + 16}
              x2={totalW - 8}
              y2={chartH + 16}
              className="stroke-light-outline-variant dark:stroke-dark-outline-variant"
              strokeWidth="1"
            />
            <line
              x1="8"
              y1={Math.round(chartH / 2) + 16}
              x2={totalW - 8}
              y2={Math.round(chartH / 2) + 16}
              className="stroke-light-surface-container dark:stroke-dark-surface-variant"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            {dayStats.map((s, idx) => {
              const xBase = 18 + idx * colW;
              const incH = s.inc > 0 ? Math.max(4, Math.round((s.inc / maxVal) * chartH)) : 2;
              const expH = s.exp > 0 ? Math.max(4, Math.round((s.exp / maxVal) * chartH)) : 2;
              const incY = chartH - incH + 16;
              const expY = chartH - expH + 16;
              const isHovered = hoveredDay === s.date;

              return (
                <g
                  key={s.date}
                  onMouseEnter={() => setHoveredDay(s.date)}
                  onMouseLeave={() => setHoveredDay(null)}
                  onClick={() => setHoveredDay(isHovered ? null : s.date)}
                  className="cursor-pointer"
                >
                  <rect
                    x={xBase - 6}
                    y={8}
                    width={46}
                    height={chartH + 30}
                    rx="6"
                    fill={isHovered ? 'rgba(161, 0, 12, 0.06)' : 'transparent'}
                  />
                  <rect
                    x={xBase}
                    y={incY}
                    width="15"
                    height={incH}
                    rx="3"
                    fill="#15803D"
                  />
                  <rect
                    x={xBase + 18}
                    y={expY}
                    width="15"
                    height={expH}
                    rx="3"
                    fill="#B91C1C"
                  />
                  <text
                    x={xBase + 16}
                    y={chartH + 34}
                    textAnchor="middle"
                    fontSize="11"
                    fontFamily="Red Hat Mono, monospace"
                    className="fill-light-on-surface-variant dark:fill-dark-on-surface-variant"
                  >
                    {s.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </section>

      {/* Recent Transactions Ledger */}
      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
            {dict.recentTitle}
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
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
                className="min-h-[40px] w-44 sm:w-52 pl-8 pr-3 py-1.5 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-xs text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
              />
            </div>

            <div
              className="flex items-center gap-1 p-1 rounded-xl bg-light-surface-container dark:bg-dark-surface-container-high"
              role="group"
              aria-label="Filter transactions"
            >
              {(['all', 'income', 'expense'] as const).map((f) => {
                const active = filter === f;
                const label =
                  f === 'all' ? dict.filterAll : f === 'income' ? dict.filterIncome : dict.filterExpense;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    className={`min-h-[34px] px-3 py-1 rounded-lg font-label text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {filteredTransactions.length === 0 ? (
            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-6 text-center font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {dict.emptyList}
            </div>
          ) : (
            filteredTransactions.map((t) => {
              const isInc = t.type === 'income';
              const sign = isInc ? '+' : '-';
              const typeLabel = isInc ? dict.badgeIncome : dict.badgeExpense;
              return (
                <article
                  key={t.id}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-xl px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                    <div className="flex items-center gap-2 text-xs">
                      <span
                        className={`font-label font-semibold ${
                          isInc
                            ? 'text-income dark:text-emerald-400'
                            : 'text-expense dark:text-rose-400'
                        }`}
                      >
                        {typeLabel}
                      </span>
                      <span aria-hidden="true" className="text-light-outline dark:text-dark-outline">
                        ·
                      </span>
                      <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {t.date}
                      </span>
                    </div>
                    <p className="font-body text-sm font-medium text-light-on-surface dark:text-dark-on-surface truncate">
                      {t.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`font-mono text-base font-semibold tabular-nums ${
                        isInc
                          ? 'text-income dark:text-emerald-400'
                          : 'text-expense dark:text-rose-400'
                      }`}
                    >
                      {sign}
                      {formatTHB(t.amount)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onDeleteTransaction(t.id)}
                      aria-label={`Delete ${t.desc}`}
                      className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-light-outline dark:text-dark-outline hover:text-expense hover:bg-expense-container/40 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
