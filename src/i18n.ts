import { LangCode } from './types';

export interface TranslationDict {
  companyName: string;
  headerSubtitle: string;
  pageTitle: string;
  syncLocal: string;
  btnQuickAdd: string;
  kpiNet: string;
  kpiIncome: string;
  kpiExpense: string;
  formTitle: string;
  typeIncome: string;
  typeExpense: string;
  lblDesc: string;
  placeholderDesc: string;
  lblAmount: string;
  lblDate: string;
  btnSaveTx: string;
  chartTitle: string;
  chartSubtitle: string;
  legendIncome: string;
  legendExpense: string;
  recentTitle: string;
  filterAll: string;
  filterIncome: string;
  filterExpense: string;
  navSummary: string;
  navProducts: string;
  navOrders: string;
  navQuotation: string;
  navAccount: string;
  emptyList: string;
  badgeIncome: string;
  badgeExpense: string;
  searchPlaceholder: string;
  // Shop
  shopTitle: string;
  shopSubtitle: string;
  catAll: string;
  catFresh: string;
  catMarinated: string;
  catWholesale: string;
  addToCart: string;
  cartTitle: string;
  cartEmpty: string;
  customerName: string;
  customerPhone: string;
  deliveryDate: string;
  orderNotes: string;
  placeOrder: string;
  sendToQuote: string;
  itemsCount: string;
  totalLabel: string;
  // Orders
  ordersTitle: string;
  ordersSubtitle: string;
  statusAll: string;
  statusPending: string;
  statusPreparing: string;
  statusDelivered: string;
  statusPaid: string;
  markPreparing: string;
  markDelivered: string;
  markPaidAndRecord: string;
  recordedIncomeTag: string;
  createQuoteFromOrder: string;
  noOrders: string;
  // Quotation
  quoteTitle: string;
  quoteSubtitle: string;
  quoteNumber: string;
  quoteDate: string;
  quoteValidUntil: string;
  customerAddress: string;
  paymentTerms: string;
  includeVat: string;
  discountLabel: string;
  addCatalogItem: string;
  addCustomRow: string;
  itemDescription: string;
  itemQty: string;
  itemUnit: string;
  itemUnitPrice: string;
  subtotalLabel: string;
  vatLabel: string;
  grandTotalLabel: string;
  saveQuote: string;
  printQuote: string;
  savedQuotesTitle: string;
  loadQuote: string;
  newQuote: string;
  quoteDocumentTitle: string;
  preparedBy: string;
  customerSignature: string;
  // Account
  accountTitle: string;
  accountSubtitle: string;
  profileSection: string;
  displayNameLabel: string;
  emailLabel: string;
  companyPhoneLabel: string;
  companyAddressLabel: string;
  taxIdLabel: string;
  saveProfile: string;
  appearanceSection: string;
  lightMode: string;
  darkMode: string;
  dataBackupSection: string;
  exportBackup: string;
  importBackup: string;
  resetDemo: string;
  savedNotice: string;
}

export const I18N: Record<LangCode, TranslationDict> = {
  th: {
    companyName: 'บจก. ไก่นำโชค',
    headerSubtitle: 'บันทึกรายรับ-รายจ่าย & เสนอราคา',
    pageTitle: 'สรุปรายรับ-รายจ่าย',
    syncLocal: 'บันทึกในเครื่อง + บัญชี sai-sale-advice',
    btnQuickAdd: 'บันทึกรายการ',
    kpiNet: 'กำไรสุทธิ (ยอดคงเหลือ)',
    kpiIncome: 'รายรับรวม',
    kpiExpense: 'รายจ่ายรวม',
    formTitle: 'บันทึกรายรับ-รายจ่ายด่วน',
    typeIncome: 'รายรับ (Income)',
    typeExpense: 'รายจ่าย (Expense)',
    lblDesc: 'รายละเอียด / ชื่อลูกค้า',
    placeholderDesc: 'เช่น ขายเนื้ออกไก่ 20 ถุง - ร้านเจ๊พร',
    lblAmount: 'จำนวนเงิน (บาท)',
    lblDate: 'วันที่',
    btnSaveTx: 'บันทึกรายการลงสมุดบัญชี',
    chartTitle: 'กราฟแท่งสรุปรายรับ-รายจ่าย (7 วันล่าสุด)',
    chartSubtitle: 'เปรียบเทียบรายรับและรายจ่ายย้อนหลัง 7 วัน',
    legendIncome: 'รายรับ',
    legendExpense: 'รายจ่าย',
    recentTitle: 'รายการล่าสุด',
    filterAll: 'ทั้งหมด',
    filterIncome: 'รายรับ',
    filterExpense: 'รายจ่าย',
    navSummary: 'สรุปยอด',
    navProducts: 'เลือกซื้อ',
    navOrders: 'ออเดอร์',
    navQuotation: 'เสนอราคา',
    navAccount: 'บัญชี',
    emptyList: 'ยังไม่มีรายการในหมวดนี้',
    badgeIncome: 'รายรับ',
    badgeExpense: 'รายจ่าย',
    searchPlaceholder: 'ค้นหารายการ...',
    shopTitle: 'แคตตาล็อกสินค้า & สั่งซื้อ',
    shopSubtitle: 'เลือกสินค้าไก่สดและไก่หมักเพื่อสร้างออเดอร์หรือใบเสนอราคา',
    catAll: 'ทั้งหมด',
    catFresh: 'ชิ้นส่วนสด 5KG',
    catMarinated: 'ไก่หมัก/ย่าง',
    catWholesale: 'แพ็คใหญ่ 10KG',
    addToCart: 'เพิ่มลงตะกร้า',
    cartTitle: 'ตะกร้าสั่งซื้อ',
    cartEmpty: 'ยังไม่มีสินค้าในตะกร้า เลือกสินค้าจากรายการด้านซ้าย',
    customerName: 'ชื่อลูกค้า / ร้านค้า',
    customerPhone: 'เบอร์โทรศัพท์',
    deliveryDate: 'วันที่จัดส่ง',
    orderNotes: 'หมายเหตุการจัดส่ง',
    placeOrder: 'ยืนยันสร้างออเดอร์',
    sendToQuote: 'นำไปทำใบเสนอราคา',
    itemsCount: 'รายการ',
    totalLabel: 'ยอดรวม',
    ordersTitle: 'จัดการออเดอร์ลูกค้า',
    ordersSubtitle: 'ติดตามสถานะจัดส่งและบันทึกยอดรับชำระเข้ารายรับ',
    statusAll: 'ทั้งหมด',
    statusPending: 'รอดำเนินการ',
    statusPreparing: 'กำลังจัดเตรียม',
    statusDelivered: 'จัดส่งแล้ว',
    statusPaid: 'ชำระเงินแล้ว',
    markPreparing: 'เริ่มจัดเตรียม',
    markDelivered: 'จัดส่งสำเร็จ',
    markPaidAndRecord: 'รับชำระ & ลงรายรับ',
    recordedIncomeTag: 'ลงบัญชีรายรับแล้ว',
    createQuoteFromOrder: 'ออกใบเสนอราคา',
    noOrders: 'ไม่พบออเดอร์ในสถานะนี้',
    quoteTitle: 'สร้างใบเสนอราคา (Quotation)',
    quoteSubtitle: 'จัดทำใบเสนอราคาสำหรับโรงแรม ร้านอาหาร และลูกค้าขายส่ง',
    quoteNumber: 'เลขที่ใบเสนอราคา',
    quoteDate: 'วันที่ออกเอกสาร',
    quoteValidUntil: 'ยืนราคาถึงวันที่',
    customerAddress: 'ที่อยู่ / รายละเอียดลูกค้า',
    paymentTerms: 'เงื่อนไขการชำระเงิน',
    includeVat: 'รวมภาษีมูลค่าเพิ่ม 7%',
    discountLabel: 'ส่วนลด (บาท)',
    addCatalogItem: 'เพิ่มจากสินค้าในคลัง',
    addCustomRow: 'เพิ่มรายการใหม่',
    itemDescription: 'รายการสินค้า',
    itemQty: 'จำนวน',
    itemUnit: 'หน่วย',
    itemUnitPrice: 'ราคา/หน่วย',
    subtotalLabel: 'รวมเป็นเงิน',
    vatLabel: 'ภาษีมูลค่าเพิ่ม 7%',
    grandTotalLabel: 'ยอดรวมสุทธิ',
    saveQuote: 'บันทึกใบเสนอราคา',
    printQuote: 'พิมพ์ / บันทึก PDF',
    savedQuotesTitle: 'ประวัติใบเสนอราคาที่บันทึกไว้',
    loadQuote: 'เปิดแก้ไข',
    newQuote: 'สร้างฉบับใหม่',
    quoteDocumentTitle: 'ใบเสนอราคา / QUOTATION',
    preparedBy: 'ผู้เสนอราคา (บจก. ไก่นำโชค)',
    customerSignature: 'ผู้อนุมัติสั่งซื้อ (ลูกค้า)',
    accountTitle: 'บัญชีร้านค้าและการตั้งค่า',
    accountSubtitle: 'จัดการข้อมูลบริษัท การแสดงผล และการสำรองข้อมูลในเครื่อง',
    profileSection: 'ข้อมูลบริษัทและผู้ใช้งาน',
    displayNameLabel: 'ชื่อผู้ดูแล / ฝ่ายขาย',
    emailLabel: 'อีเมลบัญชี',
    companyPhoneLabel: 'เบอร์โทรบริษัท',
    companyAddressLabel: 'ที่อยู่บริษัท (แสดงในใบเสนอราคา)',
    taxIdLabel: 'เลขประจำตัวผู้เสียภาษี',
    saveProfile: 'บันทึกข้อมูลบัญชี',
    appearanceSection: 'ธีมการแสดงผล',
    lightMode: 'โหมดสว่าง (ค่าเริ่มต้น)',
    darkMode: 'โหมดมืด',
    dataBackupSection: 'สำรองและกู้คืนข้อมูล',
    exportBackup: 'ส่งออกข้อมูล (JSON)',
    importBackup: 'นำเข้าข้อมูล (JSON)',
    resetDemo: 'รีเซ็ตข้อมูลตัวอย่าง',
    savedNotice: 'บันทึกเรียบร้อยแล้ว',
  },
  en: {
    companyName: 'Kai Nam Chok Co., Ltd.',
    headerSubtitle: 'Income, Expense & Quotation',
    pageTitle: 'Income & Expense Summary',
    syncLocal: 'Saved locally · Account sai-sale-advice',
    btnQuickAdd: 'Add Entry',
    kpiNet: 'Net Profit (Balance)',
    kpiIncome: 'Total Income',
    kpiExpense: 'Total Expense',
    formTitle: 'Quick Income / Expense Entry',
    typeIncome: 'Income',
    typeExpense: 'Expense',
    lblDesc: 'Description / Customer',
    placeholderDesc: 'e.g. Chicken Breast 20 bags - Jae Porn Shop',
    lblAmount: 'Amount (THB)',
    lblDate: 'Date',
    btnSaveTx: 'Save to Ledger',
    chartTitle: '7-Day Income vs Expense Chart',
    chartSubtitle: 'Daily comparison over the last 7 days',
    legendIncome: 'Income',
    legendExpense: 'Expense',
    recentTitle: 'Recent Transactions',
    filterAll: 'All',
    filterIncome: 'Income',
    filterExpense: 'Expense',
    navSummary: 'Summary',
    navProducts: 'Shop',
    navOrders: 'Orders',
    navQuotation: 'Quotes',
    navAccount: 'Account',
    emptyList: 'No transactions in this filter',
    badgeIncome: 'Income',
    badgeExpense: 'Expense',
    searchPlaceholder: 'Search entries...',
    shopTitle: 'Product Catalog & Order',
    shopSubtitle: 'Select fresh cuts or marinated poultry to create an order or quote',
    catAll: 'All',
    catFresh: 'Fresh Cuts 5KG',
    catMarinated: 'Marinated',
    catWholesale: 'Bulk 10KG',
    addToCart: 'Add to Cart',
    cartTitle: 'Order Cart',
    cartEmpty: 'Your cart is empty. Select products to build an order.',
    customerName: 'Customer / Business Name',
    customerPhone: 'Phone Number',
    deliveryDate: 'Delivery Date',
    orderNotes: 'Delivery Notes',
    placeOrder: 'Create Order',
    sendToQuote: 'Draft Quotation',
    itemsCount: 'items',
    totalLabel: 'Total',
    ordersTitle: 'Customer Orders',
    ordersSubtitle: 'Track fulfillment and record paid orders directly into income',
    statusAll: 'All',
    statusPending: 'Pending',
    statusPreparing: 'Preparing',
    statusDelivered: 'Delivered',
    statusPaid: 'Paid',
    markPreparing: 'Start Preparing',
    markDelivered: 'Mark Delivered',
    markPaidAndRecord: 'Mark Paid & Log Income',
    recordedIncomeTag: 'Logged in Ledger',
    createQuoteFromOrder: 'Create Quote',
    noOrders: 'No orders in this status',
    quoteTitle: 'Quotation Builder',
    quoteSubtitle: 'Generate clean wholesale quotations for hotels, kitchens, and markets',
    quoteNumber: 'Quote No.',
    quoteDate: 'Issue Date',
    quoteValidUntil: 'Valid Until',
    customerAddress: 'Customer Address / Details',
    paymentTerms: 'Payment Terms',
    includeVat: 'Include 7% VAT',
    discountLabel: 'Discount (THB)',
    addCatalogItem: 'Add from Catalog',
    addCustomRow: 'Add Line Item',
    itemDescription: 'Item Description',
    itemQty: 'Qty',
    itemUnit: 'Unit',
    itemUnitPrice: 'Unit Price',
    subtotalLabel: 'Subtotal',
    vatLabel: 'VAT (7%)',
    grandTotalLabel: 'Grand Total',
    saveQuote: 'Save Quotation',
    printQuote: 'Print / Save PDF',
    savedQuotesTitle: 'Saved Quotations',
    loadQuote: 'Open',
    newQuote: 'New Quote',
    quoteDocumentTitle: 'QUOTATION',
    preparedBy: 'Prepared By (Kai Nam Chok Co., Ltd.)',
    customerSignature: 'Accepted By (Customer)',
    accountTitle: 'Account & Workspace Settings',
    accountSubtitle: 'Manage company details, display theme, and local data backup',
    profileSection: 'Company & Profile Details',
    displayNameLabel: 'User / Sales Rep',
    emailLabel: 'Account Email',
    companyPhoneLabel: 'Company Phone',
    companyAddressLabel: 'Company Address (on Quotes)',
    taxIdLabel: 'Tax ID',
    saveProfile: 'Save Profile',
    appearanceSection: 'Appearance',
    lightMode: 'Light Mode (Default)',
    darkMode: 'Dark Mode',
    dataBackupSection: 'Data Backup & Restore',
    exportBackup: 'Export JSON Backup',
    importBackup: 'Import JSON Backup',
    resetDemo: 'Reset Sample Data',
    savedNotice: 'Saved successfully',
  },
  mm: {
    companyName: 'Kai Nam Chok Co., Ltd.',
    headerSubtitle: 'ဝင်ငွေ/ထွက်ငွေ နှင့် ဈေးနှုန်းလွှာ',
    pageTitle: 'ဝင်ငွေနှင့် ထွက်ငွေ အကျဉ်းချုပ်',
    syncLocal: 'စက်ထဲတွင်သိမ်းပြီး · sai-sale-advice',
    btnQuickAdd: 'စာရင်းသွင်းရန်',
    kpiNet: 'အသားတင်အမြတ် (လက်ကျန်)',
    kpiIncome: 'စုစုပေါင်း ဝင်ငွေ',
    kpiExpense: 'စုစုပေါင်း ထွက်ငွေ',
    formTitle: 'ဝင်ငွေ/ထွက်ငွေ အမြန်ထည့်ရန်',
    typeIncome: 'ဝင်ငွေ (Income)',
    typeExpense: 'ထွက်ငွေ (Expense)',
    lblDesc: 'အကြောင်းအရာ / ဖောက်သည်အမည်',
    placeholderDesc: 'ဥပမာ - ကြက်ရင်ပုံသား ၂၀ ထုပ်',
    lblAmount: 'ငွေပမာဏ (ဘတ်)',
    lblDate: 'ရက်စွဲ',
    btnSaveTx: 'သိမ်းဆည်းမည်',
    chartTitle: 'နောက်ဆုံး ၇ ရက် ဝင်ငွေ/ထွက်ငွေ ဇယား',
    chartSubtitle: '၇ ရက်အတွင်း နေ့စဉ် နှိုင်းယှဉ်ချက်',
    legendIncome: 'ဝင်ငွေ',
    legendExpense: 'ထွက်ငွေ',
    recentTitle: 'နောက်ဆုံးစာရင်းများ',
    filterAll: 'အားလုံး',
    filterIncome: 'ဝင်ငွေ',
    filterExpense: 'ထွက်ငွေ',
    navSummary: 'အကျဉ်းချုပ်',
    navProducts: 'ဝယ်ယူရန်',
    navOrders: 'အော်ဒါ',
    navQuotation: 'ဈေးနှုန်းလွှာ',
    navAccount: 'အကောင့်',
    emptyList: 'စာရင်းမရှိသေးပါ',
    badgeIncome: 'ဝင်ငွေ',
    badgeExpense: 'ထွက်ငွေ',
    searchPlaceholder: 'စာရင်းရှာဖွေရန်...',
    shopTitle: 'ကုန်ပစ္စည်းစာရင်းနှင့် မှာယူရန်',
    shopSubtitle: 'အော်ဒါတင်ရန် သို့မဟုတ် ဈေးနှုန်းလွှာပြုလုပ်ရန် ပစ္စည်းရွေးချယ်ပါ',
    catAll: 'အားလုံး',
    catFresh: 'လတ်ဆတ် 5KG',
    catMarinated: 'အသင့်စား/ကင်',
    catWholesale: 'လက္ကား 10KG',
    addToCart: 'ခြင်းထဲထည့်မည်',
    cartTitle: 'မှာယူမည့်ခြင်းတောင်း',
    cartEmpty: 'ပစ္စည်းမရှိသေးပါ။ ဘယ်ဘက်မှ ရွေးချယ်ပါ။',
    customerName: 'ဖောက်သည် / ဆိုင်အမည်',
    customerPhone: 'ဖုန်းနံပါတ်',
    deliveryDate: 'ပို့ဆောင်မည့်ရက်',
    orderNotes: 'မှတ်ချက်',
    placeOrder: 'အော်ဒါတင်မည်',
    sendToQuote: 'ဈေးနှုန်းလွှာလုပ်မည်',
    itemsCount: 'မျိုး',
    totalLabel: 'စုစုပေါင်း',
    ordersTitle: 'ဖောက်သည် အော်ဒါများ',
    ordersSubtitle: 'ပို့ဆောင်မှုနှင့် ငွေပေးချေမှုများကို စီမံခန့်ခွဲပါ',
    statusAll: 'အားလုံး',
    statusPending: 'စောင့်ဆိုင်းဆဲ',
    statusPreparing: 'ပြင်ဆင်နေသည်',
    statusDelivered: 'ပို့ဆောင်ပြီး',
    statusPaid: 'ငွေချေပြီး',
    markPreparing: 'စတင်ပြင်ဆင်မည်',
    markDelivered: 'ပို့ဆောင်ပြီးပြီ',
    markPaidAndRecord: 'ငွေလက်ခံ & ဝင်ငွေသွင်း',
    recordedIncomeTag: 'ဝင်ငွေစာရင်းသွင်းပြီး',
    createQuoteFromOrder: 'ဈေးနှုန်းလွှာထုတ်ရန်',
    noOrders: 'အော်ဒါမရှိသေးပါ',
    quoteTitle: 'ဈေးနှုန်းလွှာ (Quotation)',
    quoteSubtitle: 'ဟိုတယ်နှင့် စားသောက်ဆိုင်များအတွက် ဈေးနှုန်းလွှာပြုလုပ်ပါ',
    quoteNumber: 'ဈေးနှုန်းလွှာအမှတ်',
    quoteDate: 'ရက်စွဲ',
    quoteValidUntil: 'သက်တမ်းကုန်ဆုံးရက်',
    customerAddress: 'ဖောက်သည်လိပ်စာ',
    paymentTerms: 'ငွေပေးချေမှုစည်းကမ်း',
    includeVat: 'VAT 7% ထည့်သွင်းမည်',
    discountLabel: 'လျှော့ဈေး (ဘတ်)',
    addCatalogItem: 'စာရင်းထဲမှထည့်ရန်',
    addCustomRow: 'အသစ်ထည့်ရန်',
    itemDescription: 'ပစ္စည်းအမည်',
    itemQty: 'အရေအတွက်',
    itemUnit: 'ယူနစ်',
    itemUnitPrice: 'တစ်ခုဈေး',
    subtotalLabel: 'စုစုပေါင်း',
    vatLabel: 'VAT (7%)',
    grandTotalLabel: 'စုစုပေါင်းကျသင့်ငွေ',
    saveQuote: 'သိမ်းဆည်းမည်',
    printQuote: 'ပရင့်ထုတ်မည် / PDF',
    savedQuotesTitle: 'သိမ်းဆည်းထားသော ဈေးနှုန်းလွှာများ',
    loadQuote: 'ဖွင့်ကြည့်ရန်',
    newQuote: 'အသစ်ပြုလုပ်မည်',
    quoteDocumentTitle: 'QUOTATION / ဈေးနှုန်းလွှာ',
    preparedBy: 'Kai Nam Chok Co., Ltd.',
    customerSignature: 'ဖောက်သည်လက်မှတ်',
    accountTitle: 'အကောင့်နှင့် ဆက်တင်များ',
    accountSubtitle: 'ကုမ္ပဏီအချက်အလက်နှင့် ဒေတာအရန်သိမ်းဆည်းမှု',
    profileSection: 'ကုမ္ပဏီနှင့် အသုံးပြုသူအချက်အလက်',
    displayNameLabel: 'အမည်',
    emailLabel: 'အီးမေးလ်',
    companyPhoneLabel: 'ဖုန်းနံပါတ်',
    companyAddressLabel: 'ကုမ္ပဏီလိပ်စာ',
    taxIdLabel: 'အခွန်အမှတ်',
    saveProfile: 'သိမ်းဆည်းမည်',
    appearanceSection: 'အရောင်အပြင်အဆင်',
    lightMode: 'အလင်း (Default)',
    darkMode: 'အမှောင်',
    dataBackupSection: 'ဒေတာအရန်သိမ်းခြင်း',
    exportBackup: 'JSON ထုတ်ယူရန်',
    importBackup: 'JSON ပြန်ထည့်ရန်',
    resetDemo: 'နမူနာဒေတာပြန်စရန်',
    savedNotice: 'သိမ်းဆည်းပြီးပါပြီ',
  },
};
