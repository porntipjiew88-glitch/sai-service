import { AccountProfile, Order, Product, Quotation, Transaction } from '../types';

export const COMPANY_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCItg9Y6CKL1XiHhnG9EF-OA7LxKWyn-qa5NqpWTe3rZ9nfjbg5Ln7rT72jDJewNZIkcWFKQ9DU9QMAfXg-8AkZOIJErM5KAPnpi8dPxEZBPqF5DYN8bZLSI7xw7BN27IUi6yT_nkomBRoGmVap6n_8isIUkm-V9MSrtgUKqrM57SBPasfdry07Z0ibOhb3BnSyi2SsesqTVZpAC6n45XVJbB28nmQxoZN_mQBJ9tRSUN60N51UvKC66GMO';

export function getLastNDates(n: number): string[] {
  const dates: string[] = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
}

const last7 = getLastNDates(7);

export const SEED_TRANSACTIONS: Transaction[] = [
  { id: 'tx-1', type: 'income', desc: 'T-เนื้ออกเดี่ยว 5KG/ถุง (40 ถุง) - ร้านข้าวมันไก่เจ๊พร', amount: 14800, date: last7[6] },
  { id: 'tx-2', type: 'expense', desc: 'ค่าน้ำแข็งและค่าขนส่งรอบเช้า', amount: 2450, date: last7[6] },
  { id: 'tx-3', type: 'income', desc: 'T-ปีกกลาง 5KG/ถุง (20 ถุง) - ตลาดเพชรสยาม 3', amount: 12300, date: last7[5] },
  { id: 'tx-4', type: 'expense', desc: 'ซื้อถุงแพ็คและบรรจุภัณฑ์', amount: 3100, date: last7[4] },
  { id: 'tx-5', type: 'income', desc: 'ไก่ย่างเขาสวนกวาง (หมักหนีบไม้) 150 ตัว', amount: 16500, date: last7[3] },
  { id: 'tx-6', type: 'income', desc: 'T-น่องติดสะโพก 5KG/ถุง (30 ถุง) - ครัวบางใหญ่', amount: 13050, date: last7[2] },
  { id: 'tx-7', type: 'expense', desc: 'ค่าวัตถุดิบไก่สดเข้าคลัง', amount: 18200, date: last7[1] },
  { id: 'tx-8', type: 'income', desc: 'T-สันใน 5KG/ถุง (25 ถุง) - Marsi Hotel', amount: 11125, date: last7[0] },
];

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    sku: 'KNK-BR05',
    nameTh: 'T-เนื้ออกเดี่ยว 5KG/ถุง',
    nameEn: 'Chicken Breast Fillet 5KG/Bag',
    nameMm: 'ကြက်ရင်ပုံသား 5KG/ထုပ်',
    category: 'fresh_5kg',
    unitTh: 'ถุง',
    unitEn: 'bag',
    unitMm: 'ထုပ်',
    price: 370,
    stockNoteTh: 'แพ็คแช่เย็น 5 กก. (฿74/กก.)',
    stockNoteEn: 'Chilled 5kg pack (฿74/kg)',
    stockNoteMm: 'အအေးခန်း 5kg ထုပ် (฿74/kg)',
    image: '/src/assets/images/chicken_breast_pack_1796281796654.jpg',
  },
  {
    id: 'prod-2',
    sku: 'KNK-MW05',
    nameTh: 'T-ปีกกลาง 5KG/ถุง',
    nameEn: 'Chicken Mid-Wing 5KG/Bag',
    nameMm: 'ကြက်တောင်ပံအလယ် 5KG/ထုပ်',
    category: 'fresh_5kg',
    unitTh: 'ถุง',
    unitEn: 'bag',
    unitMm: 'ထုပ်',
    price: 615,
    stockNoteTh: 'แพ็คคัดไซส์ 5 กก. (฿123/กก.)',
    stockNoteEn: 'Graded 5kg pack (฿123/kg)',
    stockNoteMm: 'အရွယ်တူ 5kg ထုပ် (฿123/kg)',
    image: '/src/assets/images/chicken_mid_wing_1796281797223.jpg',
  },
  {
    id: 'prod-3',
    sku: 'KNK-KSK1',
    nameTh: 'ไก่ย่างเขาสวนกวาง (หมักหนีบไม้)',
    nameEn: 'Khao Suan Kwang Grilled Chicken (Skewered)',
    nameMm: 'ခေါက်ဆွမ်ကွမ် ကြက်ကင် (တုတ်ထိုးပြီး)',
    category: 'marinated',
    unitTh: 'ตัว',
    unitEn: 'bird',
    unitMm: 'ကောင်',
    price: 110,
    stockNoteTh: 'หมักสูตรต้นตำรับพร้อมหนีบไม้',
    stockNoteEn: 'Signature marinade, bamboo skewered',
    stockNoteMm: 'မူလအရသာနှပ်ပြီး တုတ်ထိုးအသင့်',
    image: '/src/assets/images/khao_suan_kwang_chicken_1796281797975.jpg',
  },
  {
    id: 'prod-4',
    sku: 'KNK-LQ05',
    nameTh: 'T-น่องติดสะโพก 5KG/ถุง',
    nameEn: 'Chicken Leg Quarter 5KG/Bag',
    nameMm: 'ကြက်ပေါင်တစ်ခြမ်း 5KG/ထုပ်',
    category: 'fresh_5kg',
    unitTh: 'ถุง',
    unitEn: 'bag',
    unitMm: 'ထုပ်',
    price: 435,
    stockNoteTh: 'แพ็ค 5 กก. เหมาะร้านข้าวมันไก่/ทอด',
    stockNoteEn: '5kg pack, ideal for rice & fry shops',
    stockNoteMm: 'ကြက်ဆီထမင်း/ကြက်ကြော်ဆိုင်သုံး 5kg',
    image: '/src/assets/images/chicken_leg_quarter_1796281797834.jpg',
  },
  {
    id: 'prod-5',
    sku: 'KNK-TD05',
    nameTh: 'T-สันใน 5KG/ถุง',
    nameEn: 'Chicken Tenderloin 5KG/Bag',
    nameMm: 'ကြက်အတွင်းသား 5KG/ထုပ်',
    category: 'fresh_5kg',
    unitTh: 'ถุง',
    unitEn: 'bag',
    unitMm: 'ထုပ်',
    price: 445,
    stockNoteTh: 'นุ่ม ไร้ไขมัน แพ็ค 5 กก. (฿89/กก.)',
    stockNoteEn: 'Lean tenderloin 5kg pack (฿89/kg)',
    stockNoteMm: 'အဆီလွတ် နူးညံ့သား 5kg ထုပ်',
    image: '/src/assets/images/chicken_tenderloin_1796281797819.jpg',
  },
  {
    id: 'prod-6',
    sku: 'KNK-TH05',
    nameTh: 'T-สะโพกติดหนัง 5KG/ถุง',
    nameEn: 'Chicken Thigh Skin-On 5KG/Bag',
    nameMm: 'ကြက်ပေါင်သား အရေခွံပါ 5KG/ထုပ်',
    category: 'fresh_5kg',
    unitTh: 'ถุง',
    unitEn: 'bag',
    unitMm: 'ထုပ်',
    price: 410,
    stockNoteTh: 'แพ็ค 5 กก. ชิ้นสม่ำเสมอ',
    stockNoteEn: 'Uniform cuts 5kg pack (฿82/kg)',
    stockNoteMm: 'အရွယ်တူညီ 5kg ထုပ်',
    visualKind: 'thigh',
  },
  {
    id: 'prod-7',
    sku: 'KNK-MR05',
    nameTh: 'ไก่หมักงาขาวพร้อมทอด 5KG/ถุง',
    nameEn: 'Sesame Marinated Chicken 5KG/Bag',
    nameMm: 'နှမ်းဖြူနှပ်ကြက်သား 5KG/ထုပ်',
    category: 'marinated',
    unitTh: 'ถุง',
    unitEn: 'bag',
    unitMm: 'ထုပ်',
    price: 495,
    stockNoteTh: 'พร้อมทอดทันที ไม่ต้องปรุงเพิ่ม',
    stockNoteEn: 'Ready-to-fry seasoned 5kg bag',
    stockNoteMm: 'ကြော်ရန်အသင့် 5kg ထုပ်',
    image: '/src/assets/images/sesame_marinated_chicken_1796281798550.jpg',
  },
  {
    id: 'prod-8',
    sku: 'KNK-BN10',
    nameTh: 'T-โครงไก่สดคัดพิเศษ 10KG/ถุง',
    nameEn: 'Fresh Chicken Carcass Bulk 10KG/Bag',
    nameMm: 'ကြက်ရိုးလတ်ဆတ် 10KG/ထုပ်',
    category: 'wholesale',
    unitTh: 'ถุง',
    unitEn: 'bag',
    unitMm: 'ထုပ်',
    price: 290,
    stockNoteTh: 'สำหรับต้มน้ำซุป แพ็คใหญ่ 10 กก.',
    stockNoteEn: 'Stockpot grade 10kg bulk bag',
    stockNoteMm: 'ဟင်းရည်တည်ရန် 10kg ထုပ်ကြီး',
    visualKind: 'carcass',
  },
];

export const SEED_ORDERS: Order[] = [
  {
    id: 'ord-1',
    orderNumber: 'ORD-2612-04',
    customerName: 'ร้านข้าวมันไก่เจ๊พร',
    customerPhone: '081-442-8819',
    deliveryDate: last7[6],
    status: 'paid',
    items: [
      { productId: 'prod-1', name: 'T-เนื้ออกเดี่ยว 5KG/ถุง', unit: 'ถุง', qty: 40, unitPrice: 370 },
    ],
    total: 14800,
    notes: 'ส่งรอบเช้า 06:00 น. พร้อมน้ำแข็ง',
    recordedInLedger: true,
    createdAt: last7[6],
  },
  {
    id: 'ord-2',
    orderNumber: 'ORD-2612-03',
    customerName: 'ตลาดเพชรสยาม 3',
    customerPhone: '089-720-1154',
    deliveryDate: last7[5],
    status: 'paid',
    items: [
      { productId: 'prod-2', name: 'T-ปีกกลาง 5KG/ถุง', unit: 'ถุง', qty: 20, unitPrice: 615 },
    ],
    total: 12300,
    notes: 'ลงแผง B12',
    recordedInLedger: true,
    createdAt: last7[5],
  },
  {
    id: 'ord-3',
    orderNumber: 'ORD-2612-05',
    customerName: 'Marsi Hotel Kitchen',
    customerPhone: '02-884-9910',
    deliveryDate: last7[6],
    status: 'preparing',
    items: [
      { productId: 'prod-5', name: 'T-สันใน 5KG/ถุง', unit: 'ถุง', qty: 15, unitPrice: 445 },
      { productId: 'prod-2', name: 'T-ปีกกลาง 5KG/ถุง', unit: 'ถุง', qty: 10, unitPrice: 615 },
    ],
    total: 12825,
    notes: 'ขอใบส่งของพร้อมบิลกำกับภาษี',
    recordedInLedger: false,
    createdAt: last7[6],
  },
  {
    id: 'ord-4',
    orderNumber: 'ORD-2612-06',
    customerName: 'ครัวบางใหญ่',
    customerPhone: '086-315-7740',
    deliveryDate: last7[6],
    status: 'pending',
    items: [
      { productId: 'prod-4', name: 'T-น่องติดสะโพก 5KG/ถุง', unit: 'ถุง', qty: 20, unitPrice: 435 },
      { productId: 'prod-3', name: 'ไก่ย่างเขาสวนกวาง (หมักหนีบไม้)', unit: 'ตัว', qty: 50, unitPrice: 110 },
    ],
    total: 14200,
    notes: 'โทรแจ้งก่อนเข้าส่ง 30 นาที',
    recordedInLedger: false,
    createdAt: last7[6],
  },
];

export const SEED_QUOTES: Quotation[] = [
  {
    id: 'qt-1',
    quoteNumber: 'QT-2026-018',
    date: last7[6],
    validUntil: getFutureDate(14),
    customerName: 'Marsi Hotel & Banquet',
    customerContact: 'ฝ่ายจัดซื้อ โทร 02-884-9910',
    customerAddress: '88 ถ.บรมราชชนนี เขตตลิ่งชัน กรุงเทพฯ 10170',
    paymentTerms: 'เครดิต 15 วัน / โอนชำระเข้าบัญชีบริษัท',
    includeVat: false,
    discount: 0,
    notes: 'สินค้าเนื้อไก่สดได้รับการยกเว้น VAT ตามกฎหมาย ราคานี้รวมค่าจัดส่งห้องเย็นในเขตกรุงเทพฯ และปริมณฑล',
    items: [
      { id: 'qi-1', description: 'T-สันใน 5KG/ถุง', qty: 25, unit: 'ถุง', unitPrice: 445 },
      { id: 'qi-2', description: 'T-เนื้ออกเดี่ยว 5KG/ถุง', qty: 20, unit: 'ถุง', unitPrice: 370 },
      { id: 'qi-3', description: 'T-ปีกกลาง 5KG/ถุง', qty: 10, unit: 'ถุง', unitPrice: 615 },
    ],
    updatedAt: last7[6],
  },
];

export const DEFAULT_PROFILE: AccountProfile = {
  displayName: 'sai-sale-advice',
  email: 'sai-sale-advice@kainamchok.co.th',
  companyNameTh: 'บริษัท ไก่นำโชค จำกัด',
  companyNameEn: 'Kai Nam Chok Co., Ltd.',
  companyPhone: '02-415-8890 / 081-992-4455',
  companyAddress: '119/4 ถ.กาญจนาภิเษก แขวงบางแค เขตบางแค กรุงเทพฯ 10160',
  taxId: '0105564098211',
  theme: 'light',
};

function getFutureDate(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}
