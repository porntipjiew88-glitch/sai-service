import { useMemo, useState } from 'react';
import { TranslationDict } from '../i18n';
import { Order, OrderStatus } from '../types';
import { formatTHB } from '../utils/storage';

interface OrdersViewProps {
  dict: TranslationDict;
  orders: Order[];
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
  onMarkPaidAndRecord: (orderId: string) => void;
  onCreateQuoteFromOrder: (order: Order) => void;
}

export function OrdersView({
  dict,
  orders,
  onUpdateStatus,
  onMarkPaidAndRecord,
  onCreateQuoteFromOrder,
}: OrdersViewProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusLabel = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return dict.statusPending;
      case 'preparing':
        return dict.statusPreparing;
      case 'delivered':
        return dict.statusDelivered;
      case 'paid':
        return dict.statusPaid;
    }
  };

  const getStatusTextColor = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return 'text-amber-700 dark:text-amber-400';
      case 'preparing':
        return 'text-light-tertiary dark:text-dark-tertiary';
      case 'delivered':
        return 'text-light-primary dark:text-dark-primary';
      case 'paid':
        return 'text-income dark:text-emerald-400';
    }
  };

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((o) => {
      const matchStatus = statusFilter === 'all' || o.status === statusFilter;
      const matchSearch =
        !q ||
        o.customerName.toLowerCase().includes(q) ||
        o.orderNumber.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [orders, statusFilter, searchQuery]);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-headline text-[22px] sm:text-2xl font-bold text-light-on-surface dark:text-dark-on-surface">
          {dict.ordersTitle}
        </h2>
        <p className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {dict.ordersSubtitle}
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-light-surface-container dark:bg-dark-surface-container-high"
          role="group"
          aria-label="Order status filter"
        >
          {(
            [
              { id: 'all', label: dict.statusAll },
              { id: 'pending', label: dict.statusPending },
              { id: 'preparing', label: dict.statusPreparing },
              { id: 'delivered', label: dict.statusDelivered },
              { id: 'paid', label: dict.statusPaid },
            ] as const
          ).map((s) => {
            const active = statusFilter === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStatusFilter(s.id)}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg font-label text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-light-primary text-light-on-primary shadow-sm'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {s.label}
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

      {/* Order Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredOrders.length === 0 ? (
          <div className="md:col-span-2 bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-8 text-center font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {dict.noOrders}
          </div>
        ) : (
          filteredOrders.map((order) => (
            <article
              key={order.id}
              className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-3"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {order.orderNumber}
                      </span>
                      <span aria-hidden="true" className="text-light-outline dark:text-dark-outline">
                        ·
                      </span>
                      <span className={`font-label font-semibold ${getStatusTextColor(order.status)}`}>
                        {getStatusLabel(order.status)}
                      </span>
                      {order.recordedInLedger && (
                        <>
                          <span aria-hidden="true" className="text-light-outline dark:text-dark-outline">
                            ·
                          </span>
                          <span className="font-label text-income dark:text-emerald-400">
                            {dict.recordedIncomeTag}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface mt-0.5">
                      {order.customerName}
                    </h3>
                    <p className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {order.deliveryDate}
                      {order.customerPhone ? ` · ${order.customerPhone}` : ''}
                    </p>
                  </div>
                  <p className="font-mono text-lg font-bold text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                    {formatTHB(order.total)}
                  </p>
                </div>

                {/* Line Items Summary */}
                <div className="border-t border-b border-light-surface-container dark:border-dark-outline-variant py-2 flex flex-col gap-1">
                  {order.items.map((item, i) => (
                    <div key={`${order.id}-item-${i}`} className="flex items-center justify-between text-xs gap-2">
                      <span className="text-light-on-surface dark:text-dark-on-surface truncate">
                        {item.name}
                      </span>
                      <span className="font-mono text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0 tabular-nums">
                        {item.qty} {item.unit} × {formatTHB(item.unitPrice)}
                      </span>
                    </div>
                  ))}
                </div>

                {order.notes && (
                  <p className="font-body text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {order.notes}
                  </p>
                )}
              </div>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {order.status === 'pending' && (
                  <button
                    type="button"
                    onClick={() => onUpdateStatus(order.id, 'preparing')}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-light-secondary-container text-light-on-secondary-container font-label text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                  >
                    {dict.markPreparing}
                  </button>
                )}
                {order.status === 'preparing' && (
                  <button
                    type="button"
                    onClick={() => onUpdateStatus(order.id, 'delivered')}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-light-primary text-light-on-primary font-label text-xs font-semibold hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {dict.markDelivered}
                  </button>
                )}
                {order.status !== 'paid' && (
                  <button
                    type="button"
                    onClick={() => onMarkPaidAndRecord(order.id)}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-income text-on-income font-label text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                  >
                    {dict.markPaidAndRecord}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onCreateQuoteFromOrder(order)}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary font-label text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {dict.createQuoteFromOrder}
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
