export type LangCode = 'th' | 'en' | 'mm';

export type NavTab = 'summary' | 'shop' | 'orders' | 'quotes' | 'account';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  desc: string;
  amount: number;
  date: string; // YYYY-MM-DD
  orderId?: string;
}

export type ProductCategory = 'fresh_5kg' | 'marinated' | 'wholesale';

export interface Product {
  id: string;
  sku: string;
  nameTh: string;
  nameEn: string;
  nameMm: string;
  category: ProductCategory;
  unitTh: string;
  unitEn: string;
  unitMm: string;
  price: number;
  stockNoteTh: string;
  stockNoteEn: string;
  stockNoteMm: string;
  image?: string;
  visualKind?: 'thigh' | 'carcass';
}

export interface CartItem {
  productId: string;
  qty: number;
}

export type OrderStatus = 'pending' | 'preparing' | 'delivered' | 'paid';

export interface OrderItem {
  productId: string;
  name: string;
  unit: string;
  qty: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryDate: string;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  notes: string;
  recordedInLedger: boolean;
  createdAt: string;
}

export interface QuoteLineItem {
  id: string;
  description: string;
  qty: number;
  unit: string;
  unitPrice: number;
}

export interface Quotation {
  id: string;
  quoteNumber: string;
  date: string;
  validUntil: string;
  customerName: string;
  customerContact: string;
  customerAddress: string;
  paymentTerms: string;
  includeVat: boolean;
  discount: number;
  notes: string;
  items: QuoteLineItem[];
  updatedAt: string;
}

export interface AccountProfile {
  displayName: string;
  email: string;
  companyNameTh: string;
  companyNameEn: string;
  companyPhone: string;
  companyAddress: string;
  taxId: string;
  theme: 'light' | 'dark';
}
