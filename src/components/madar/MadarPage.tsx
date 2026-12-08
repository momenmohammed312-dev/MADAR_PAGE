'use client';

import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Bot,
  Brain,
  Building2,
  Check,
  CheckCircle2,
  Cloud,
  CreditCard,
  Database,
  Download,
  ExternalLink,
  Factory,
  FileArchive,
  FileSpreadsheet,
  GraduationCap,
  HardDriveDownload,
  HeartPulse,
  Layers,
  Lock,
  MessageCircle,
  Monitor,
  Network,
  NotebookPen,
  PackageSearch,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import { MADAR_DOWNLOADS, WHATSAPP_URL, type Locale } from '@/lib/site';
import { ArrowIcon } from '@/components/BrandSvgs';
import { ContactForm } from '@/components/ContactForm';
import { useTheme } from '@/components/Providers';
import { EASE, Reveal, WordReveal } from '@/components/MotionPrimitives';
import {
  MadarModuleIntro,
  MadarModulesConnect,
  MadarOrderFlow,
  MadarStatsBand,
} from './MadarAnimations';

interface ModuleItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  desc: string;
  imgLight: string;
  imgDark: string;
  stats: Array<{ label: string; value: string }>;
  features: string[];
}

export function MadarPage({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const sectors = ar
    ? [
        {
          id: 'education',
          label: 'الحضانات والمدارس والجامعات',
          icon: GraduationCap,
          parties: 'الطالب (متلقي الخدمة) ⇄ ولي الأمر (الدافع)',
          template: 'قالب التعليم (template_education)',
          highlights: [
            'باقات الرسوم والأقساط (اشتراك شهري / ترم / سنة / باص / كتب)',
            'خصم الإخوة والمنح الدراسية يترحل أوتوماتيك لحساب الخصومات',
            'توزيع الإيراد المؤجل تلقائيًا على 9–12 شهر بدل الأرباح الوهمية',
            'حافظة شيكات أولياء الأمور وتذكيرات ذكية بمواعيد الأقساط',
          ],
        },
        {
          id: 'healthcare',
          label: 'المستشفيات والعيادات',
          icon: HeartPulse,
          parties: 'المريض (متلقي الخدمة) ⇄ شركة التأمين / الدافع',
          template: 'قالب الرعاية الصحية (template_healthcare)',
          highlights: [
            'فوترة الكشوفات والعمليات والجلسات كخدمات بدون تعقيد مخزون',
            'فصل حصة المريض عن مطالبة شركة التأمين (طرف ثالث دافع)',
            'ربط الاستقبال والمعمل والحسابات عبر سيرفر محلي (LAN)',
            'حساب ربحية كل عيادة أو طبيب أو مركز تكلفة بدقة',
          ],
        },
        {
          id: 'manufacturing',
          label: 'المصانع وخطوط الإنتاج (BOM)',
          icon: Factory,
          parties: 'المورد ← خامات ← خط الإنتاج ← تاجر الجملة',
          template: 'قالب التصنيع والإنتاج',
          highlights: [
            'أوامر تشغيل ووصفات التصنيع (BOM) وتكلفة كل مرحلة إنتاج',
            'متابعة المخزون بمتغيراته (ألوان، مقاسات، خامات) وحساب الهالك',
            'تسعير وتكلفة المنتج النهائي لحظة بلحظة في دفتر الأستاذ العام',
            'حضور وانصراف العمال بأجهزة ZKTeco وترحيل الرواتب',
          ],
        },
        {
          id: 'distribution',
          label: 'المخازن وشركات التوزيع',
          icon: Truck,
          parties: 'المخزن الرئيسي ← المناديب والفروع ← التجار',
          template: 'قالب التوزيع والجملة',
          highlights: [
            'جرد لحظي لعدة مخازن وفروع مع تحويلات وموافقات دقيقة',
            'إدارة كشوف حسابات العملاء وسقوف الائتمان والتحصيلات',
            'تتبع الشيكات الآجلة (تحت التحصيل / محصل / مرتد / مظهّر لمورد)',
            'توافق كامل مع الفاتورة الإلكترونية المصرية (ETA) وطابور الأوفلاين',
          ],
        },
        {
          id: 'retail',
          label: 'التجارة والتجزئة وPOS',
          icon: Store,
          parties: 'نقطة البيع (الكاشير) ← الخزينة والبنك ← GL',
          template: 'قالب التجزئة ونقاط البيع',
          highlights: [
            'شاشة كاشير سريعة بالباركود وتعمل أوفلاين 100% بدون انقطاع',
            'مرتجعات جزئية وكاملة وإغلاق يومية ووردية منضبط',
            'إدارة العهد النقدية والمصروفات وتنبيهات قرب نفاد الأصناف',
            'ربط مباشر مع المحاسبة الاحترافية وتقارير الأرباح اليومية',
          ],
        },
        {
          id: 'legal_contracting',
          label: 'المحاماة والمقاولات والخدمات',
          icon: Scale,
          parties: 'الموكل / المشروع / القضية ← دفعات وإنجاز',
          template: 'قالب الخدمات والمشاريع (template_services)',
          highlights: [
            'حساب ربحية كل قضية أو عقد مقاولات أو مشروع على حدة',
            'تتبع الدفعات والمستخلصات والأتعاب بدون مخزون سلعي',
            'إقفال شهري وسنوي ومراكز تكلفة متعددة لكل مشروع',
            'تقارير مالية وقانونية جاهزة للمحاسب القانوني',
          ],
        },
      ]
    : [
        {
          id: 'education',
          label: 'Nurseries, Schools & Universities',
          icon: GraduationCap,
          parties: 'Student (Recipient) ⇄ Guardian (Payer)',
          template: 'Education Template (template_education)',
          highlights: [
            'Tuition plans, monthly/term installments, bus, books & activity fees',
            'Automatic sibling discounts & scholarships posted cleanly to ledger',
            'Auto deferred revenue recognition spread across 9–12 academic months',
            'Guardian cheque portfolio & in-app smart installment reminders',
          ],
        },
        {
          id: 'healthcare',
          label: 'Hospitals & Clinics',
          icon: HeartPulse,
          parties: 'Patient (Recipient) ⇄ Insurance Provider (Payer)',
          template: 'Healthcare Template (template_healthcare)',
          highlights: [
            'Service-based billing for visits, labs, and procedures without stock lock-in',
            'Third-party payer split between patient co-pay and insurance claims',
            'Multi-station LAN server connecting reception, cashier, and finance',
            'Per-department and per-clinic cost center profitability tracking',
          ],
        },
        {
          id: 'manufacturing',
          label: 'Factories & Manufacturing (BOM)',
          icon: Factory,
          parties: 'Suppliers ← Raw Materials ← Line BOM ← Distributors',
          template: 'Manufacturing & BOM Template',
          highlights: [
            'Multi-stage production orders & Bill of Materials (BOM) costing',
            'Variant inventory tracking (sizes, colors, batches) & waste control',
            'Live unit cost rollup posted straight into the General Ledger',
            'ZKTeco biometric attendance & automated payroll journal posting',
          ],
        },
        {
          id: 'distribution',
          label: 'Warehouses & Distribution',
          icon: Truck,
          parties: 'Central Warehouse ← Branches & Reps ← Merchants',
          template: 'Distribution & Wholesale Template',
          highlights: [
            'Multi-warehouse live stock, transfers, and credit limit enforcement',
            'Customer & supplier sub-ledgers with aging receivable tracking',
            'Full cheque lifecycle (under collection, cleared, bounced, endorsed)',
            'Built-in Egyptian ETA e-invoicing with resilient offline queue',
          ],
        },
        {
          id: 'retail',
          label: 'Retail & High-Speed POS',
          icon: Store,
          parties: 'Counter POS ← Cashbox & Bank ← General Ledger',
          template: 'Retail & POS Template',
          highlights: [
            '100% offline-capable barcode POS with instant receipt printing',
            'Partial returns, shift closing, and cash drawer reconciliation',
            'Petty cash custody tracking and predictive low-stock alerts',
            'Silent real-time double-entry GL posting behind every sale',
          ],
        },
        {
          id: 'legal_contracting',
          label: 'Law Firms, Contracting & Services',
          icon: Scale,
          parties: 'Client / Case / Project ← Milestones & Retainers',
          template: 'Services & Projects Template (template_services)',
          highlights: [
            'True profitability per legal case, construction contract, or project',
            'Milestone billing, retainers, and recurring service invoicing',
            'Multi-branch cost centers with flexible fiscal years & period locking',
            'Audit-ready trial balance, income statement, and balance sheet',
          ],
        },
      ];

  const [activeSectorId, setActiveSectorId] = useState(sectors[0].id);
  const activeSector = sectors.find((s) => s.id === activeSectorId) || sectors[0];

  // AI Advisor & Data Analysis 3-Beat State
  const [aiBeat, setAiBeat] = useState<0 | 1 | 2>(2);
  const aiBeats = ar
    ? [
        {
          tag: '1. AI عادي',
          title: 'الـ AI العادي مبيعرفش حاجة عن شغلك',
          desc: 'تسأله عن عملائك أو مخزنك أو عُهد المناديب، يرد عليك بكلام عام. لأنه مفيش قدامه بياناتك الحقيقية.',
        },
        {
          tag: '2. المشكلة',
          title: 'بياناتك متفرقة في أكتر من مكان',
          desc: 'إكسيل، واتساب، كراسة، وبرنامج حسابات منفصل. مفيش حد شايفهم كلهم مع بعض عشان يحلل الصورة الكاملة.',
        },
        {
          tag: '3. مدار AI وتحليل البيانات',
          title: 'مدار بيشوف كل شغلك ويقولك تعمل إيه',
          desc: 'لأن كل الوحدات في قاعدة بيانات واحدة، المستشار الذكي ومحرك تحليل البيانات بيراقبوا المخزن والعملاء والموردين والعهد والتدفقات النقدية لحظيًا.',
        },
      ]
    : [
        {
          tag: '1. Regular AI',
          title: 'Regular AI knows nothing about your business',
          desc: 'Ask about your customers, stock, or open custodies and you get generic advice — it has none of your actual numbers.',
        },
        {
          tag: '2. The Problem',
          title: 'Your data lives in too many disconnected places',
          desc: 'Spreadsheets, WhatsApp messages, paper logs, and a separate accounting tool. Nothing sees everything together.',
        },
        {
          tag: '3. MADAR AI & Data Analysis',
          title: 'MADAR sees all of it and tells you what to do next',
          desc: 'Every module shares one unified database, so the Smart Advisor and analytics engine monitor stock, receivables, suppliers, custodies, and cashflow continuously.',
        },
      ];

  const aiAlerts = ar
    ? [
        {
          icon: PackageSearch,
          color: '#dc2626',
          title: '46 صنف قرّب يخلص',
          desc: 'يحسب سرعة البيع اليومية ويقترح كمية التوريد المناسبة قبل توقف المبيعات.',
        },
        {
          icon: Users,
          color: '#d97706',
          title: '65 عميل كسروا وتيرة الشراء',
          desc: 'يكتشف العملاء المنتظمين اللي توقفوا فجأة عشان تتابع معاهم وتسترجعهم.',
        },
        {
          icon: AlertTriangle,
          color: '#dc2626',
          title: '2 موردين متأخرين أكتر من 15 يوم',
          desc: 'تنبيه مبكر قبل ما تتأثر مواعيد التوريد أو شروط الائتمان.',
        },
        {
          icon: ShieldAlert,
          color: '#7c3aed',
          title: 'عهدة مفتوحة من 41 يوم',
          desc: 'عهدة مندوب لسه متسوّتش بالخزينة أو بمستندات مصروفات معتمدة.',
        },
      ]
    : [
        {
          icon: PackageSearch,
          color: '#dc2626',
          title: '46 items running low',
          desc: 'Computes daily sales velocity and recommends exact reorder quantities.',
        },
        {
          icon: Users,
          color: '#d97706',
          title: '65 customers broke their buying pattern',
          desc: 'Flags regular buyers who suddenly stopped ordering so you can follow up.',
        },
        {
          icon: AlertTriangle,
          color: '#dc2626',
          title: '2 suppliers overdue by 15+ days',
          desc: 'Early supply warning before vendor relationships or stock are impacted.',
        },
        {
          icon: ShieldAlert,
          color: '#7c3aed',
          title: 'Custody open for 41 days',
          desc: 'Flags an unsettled representative cash advance waiting for reconciliation.',
        },
      ];

  // Vertically Stacked Modules (centered nicely inside Band 8)
  const modules: ModuleItem[] = ar
    ? [
        {
          id: 'customers',
          badge: 'العملاء والمديونيات',
          title: 'إدارة العملاء، الديون وكشوفات الحساب',
          subtitle: 'متابعة تفصيلية لمديونيات العملاء وسقوف الائتمان',
          desc: 'كشف حساب موحد لكل عميل يربط فواتير البيع بالدفعات النقدية والآجلة والشيكات. تحديد سقوف الائتمان، إصدار إشعارات الخصم والإضافة، وإرسال كشف الحساب بنقرة زر.',
          imgLight: '/madar/vid_customers_light.jpg',
          imgDark: '/madar/vid_customers_dark.jpg',
          stats: [
            { label: 'إجمالي العملاء', value: '233 عميل' },
            { label: 'الديون المستحقة', value: '5,347,422 ج.م' },
            { label: 'عملاء عليهم حساب', value: '65 عميل نشط' },
          ],
          features: [
            'كشف حساب تفصيلي ومختصر بمديونيات كل عميل أو طالب أو مريض',
            'تحديد حد ائتماني أقصى لكل عميل لمنع تجاوز السقف',
            'تسجيل تحصيلات نقدية وجزئية وربطها بالفواتير تلقائياً',
            'بحث فوري بالاسم، الكود، أو رقم الهاتف مع فلترة النشطين',
          ],
        },
        {
          id: 'manufacturing',
          badge: 'التصنيع والإنتاج',
          title: 'أوامر التصنيع وخامات العملاء (BOM)',
          subtitle: 'إدارة خطوط الإنتاج، وصفات التصنيع، وتشغيل للغير',
          desc: 'منظومة صناعية متكاملة لإدارة وصفات المنتجات وتكاليف الخامات، ومتابعة نسب إنجاز الأوامر في مراحل التصنيع والتجهيز والتعبئة، مع دعم استلام خامات العملاء (CMR).',
          imgLight: '/madar/vid_manufacturing_light.jpg',
          imgDark: '/madar/vid_manufacturing_dark.jpg',
          stats: [
            { label: 'أوامر مكتملة', value: '10 أوامر' },
            { label: 'تشغيل للغير', value: '5 أذونات خامات' },
            { label: 'حساب الهالك', value: 'آلي بنسبة 100%' },
          ],
          features: [
            'إنشاء وصفات المنتجات (BOM) وحساب تكلفة الخامات بدقة',
            'تتبع مراحل الإنتاج خطوة بخطوة مع نسب الإنجاز',
            'أذونات استلام خامات العملاء لتشغيل الغير (CMR)',
            'تصدير تقارير التصنيع وتكاليف التشغيل إلى PDF احترافي',
          ],
        },
        {
          id: 'hr',
          badge: 'الموظفين والمرتبات',
          title: 'شؤون الموظفين، أجهزة البصمة والمرتبات',
          subtitle: 'حضور يومي ذكي، ربط أجهزة البصمة ZKTeco، والسلف المعلقة',
          desc: 'إدارة الموارد البشرية المتكاملة مع الربط التلقائي بأجهزة البصمة. تسجيل الحضور والانصراف، حساب التأخيرات والغياب، صرف السلف، واحتساب صافي المرتبات والبدلات مع ترحيل تلقائي للـ GL.',
          imgLight: '/madar/vid_hr_staff_light.jpg',
          imgDark: '/madar/vid_hr_staff_light.jpg',
          stats: [
            { label: 'مسير المرتبات', value: '23,213 ج.م' },
            { label: 'سلف معلقة', value: '363 ج.م' },
            { label: 'أجهزة البصمة', value: 'ربط مباشر LAN' },
          ],
          features: [
            'ربط مباشر مع أجهزة البصمة الحيوية وسحب السجلات آلياً',
            'حساب دقيق لخصومات التأخير وساعات العمل الإضافية',
            'إدارة طلبات الإجازات والأذونات الرسمية',
            'كشف مسير الرواتب المعتمد مع خصم السلف والعهد آلياً',
          ],
        },
        {
          id: 'custody',
          badge: 'العهد المالية',
          title: 'حوكمة العهد المالية والمصروفات',
          subtitle: 'إدارة دقيقة للعهد النقدية المصروفة للموظفين والمناديب',
          desc: 'نظام رقابي صارم لإدارة العهد النقدية للمناديب ومشرفي المشتريات. تتبع إجمالي المبالغ المصروفة، تسجيل فواتير المصاريف التي يقدمها الموظف، واسترداد المتبقي بالخزينة.',
          imgLight: '/madar/vid_custody_light.jpg',
          imgDark: '/madar/vid_custody_light.jpg',
          stats: [
            { label: 'إجمالي المصروف كعهدة', value: '10,000 ج.م' },
            { label: 'المتبقي بالخارج', value: '9,000 ج.م' },
            { label: 'حالات العهد', value: 'مفتوحة / مسواة / ملغاة' },
          ],
          features: [
            'إصدار إذن صرف عهدة نقدية للموظف مع تحديد الهدف',
            'تسجيل بنود المصاريف المرفقة بفواتير معتمدة',
            'تسوية العهدة بنقرة واحدة وإرجاع الفائض للدرج',
            'تنبيهات استباقية بالعهد المعلقة لفترات زمنية طويلة',
          ],
        },
        {
          id: 'reports',
          badge: 'مركز التقارير وتحليل البيانات',
          title: 'مركز التقارير المتخصصة والتدفقات المالية',
          subtitle: '9 تقارير محاسبية تفصيلية مع رسوم بيانية وتصدير فوري',
          desc: 'لوحة تحليل بيانات تضم تقرير المبيعات اليومية، فواتير المشتريات، كشف المصروفات، سرعة دوران الأصناف، الأرصدة الموحدة، ومنحنيات الأرباح والتدفقات النقدية مقابل الاستحقاق.',
          imgLight: '/madar/vid_reports_hub_light.jpg',
          imgDark: '/madar/vid_reports_hub_light.jpg',
          stats: [
            { label: 'إجمالي المبيعات', value: '248,442 ج.م' },
            { label: 'صافي هامش الربح', value: '246,992 ج.م' },
            { label: 'التقارير المتخصصة', value: '9 مراكز تحليل' },
          ],
          features: [
            'منحنى التدفقات المالية (المبيعات VS المشتريات VS صافي الأرباح)',
            'رسم بياني لتوزيع المبيعات حسب الفئات وأداء الفروع ومراكز التكلفة',
            'تقرير التدفق النقدي والآجل ومعدل التحصيل الفعلي',
            'تصدير فوري لكافة التقارير إلى جداول Excel / CSV و PDF',
          ],
        },
      ]
    : [
        {
          id: 'customers',
          badge: 'Customers & Receivables',
          title: 'Customers, Credit & Unified Ledgers',
          subtitle: 'Track 233+ customer debts, payment limits & statements',
          desc: 'Unified statement for each client syncing sales invoices with cash, credit installments, and cheques. Set credit limits, credit notes, and export one-click PDF statements.',
          imgLight: '/madar/vid_customers_light.jpg',
          imgDark: '/madar/vid_customers_dark.jpg',
          stats: [
            { label: 'Total Clients', value: '233 Accounts' },
            { label: 'Receivables', value: '5,347,422 EGP' },
            { label: 'Active Balances', value: '65 Clients' },
          ],
          features: [
            'Detailed and summarized statement for each client, student, or patient ledger',
            'Configurable maximum credit ceiling to prevent over-extension',
            'Partial and full cash collection logged against specific invoices',
            'Instant multi-field search by code, name, or phone number',
          ],
        },
        {
          id: 'manufacturing',
          badge: 'Manufacturing & BOM',
          title: 'Manufacturing Orders & Recipe Management',
          subtitle: 'Line tracking, BOM recipes & third-party tolling (CMR)',
          desc: 'Full industrial workflow: bill of materials (BOM), stage progress tracking, raw material cost calculation, and third-party customer material receiving (CMR).',
          imgLight: '/madar/vid_manufacturing_light.jpg',
          imgDark: '/madar/vid_manufacturing_dark.jpg',
          stats: [
            { label: 'Completed Orders', value: '10 Orders' },
            { label: 'Customer Tolling', value: '5 CMR Receipts' },
            { label: 'Scrap & Waste', value: '100% Automated' },
          ],
          features: [
            'Bill of Materials (BOM) creation with automated raw cost calculation',
            'Stage-by-stage line tracking with visual completion bars',
            'Customer Material Receiving (CMR) for toll manufacturing',
            'Professional PDF export for manufacturing costs & yield',
          ],
        },
        {
          id: 'hr',
          badge: 'HR & Biometrics',
          title: 'HR, Biometrics Integration & Payroll',
          subtitle: 'Biometric time clocks (ZKTeco), loan deductions & payroll processing',
          desc: 'Integrated HR with seamless biometric clock connectivity. Track daily clock-ins, lateness, leaves, staff advances, and compute net salary sheets with automated GL posting.',
          imgLight: '/madar/vid_hr_staff_light.jpg',
          imgDark: '/madar/vid_hr_staff_light.jpg',
          stats: [
            { label: 'Total Payroll', value: '23,213 EGP' },
            { label: 'Open Advances', value: '363 EGP' },
            { label: 'Biometric Clocks', value: 'Direct LAN Sync' },
          ],
          features: [
            'Direct LAN sync with biometric fingerprint & face devices',
            'Automated penalty deductions and overtime bonuses',
            'Leave and permission tracking with approval history',
            'Approved payroll sheets automatically deducting salary advances',
          ],
        },
        {
          id: 'custody',
          badge: 'Cash Custodies',
          title: 'Financial Custodies & Cash Advances',
          subtitle: 'Strict accounting for staff advances & expense liquidation',
          desc: 'Rigorous financial governance for cash advances given to representatives. Track disbursed amounts, liquidate validated expense receipts, and refund leftovers.',
          imgLight: '/madar/vid_custody_light.jpg',
          imgDark: '/madar/vid_custody_light.jpg',
          stats: [
            { label: 'Disbursed Advance', value: '10,000 EGP' },
            { label: 'Pending Liquidation', value: '9,000 EGP' },
            { label: 'Advance Status', value: 'Open / Cleared / Cancelled' },
          ],
          features: [
            'Issue documented custody vouchers with declared purposes',
            'Attach operational expense receipts against open custodies',
            'One-click balance settlement returning unspent cash to drawer',
            'Proactive AI alerts on aging unliquidated custodies',
          ],
        },
        {
          id: 'reports',
          badge: 'Data Analysis & Reports',
          title: 'Specialized Reports & Financial Insights',
          subtitle: '9 in-depth analytical & financial hubs with charts & instant export',
          desc: 'Interactive data analysis hub featuring daily sales, vendor purchases, operational expenses, item velocity, unified balances, and cash-flow vs. accrual curves.',
          imgLight: '/madar/vid_reports_hub_light.jpg',
          imgDark: '/madar/vid_reports_hub_light.jpg',
          stats: [
            { label: 'Total Sales', value: '248,442 EGP' },
            { label: 'Estimated Margin', value: '246,992 EGP' },
            { label: 'Specialized Hubs', value: '9 Deep Reports' },
          ],
          features: [
            'Visual cash-flow curves (Sales vs Purchases vs Net Margins)',
            'Product category sales distribution & branch performance charts',
            'Cash vs deferred collection ratios with velocity metrics',
            'Instant export of any statement to Excel/CSV and PDF formats',
          ],
        },
      ];

  // Modal for full screenshot inspection
  const [modalMod, setModalMod] = useState<ModuleItem | null>(null);
  const modalRef = useRef<HTMLDialogElement | null>(null);
  const openModuleModal = (m: ModuleItem) => {
    setModalMod(m);
    const dlg = modalRef.current;
    if (dlg && typeof dlg.showModal === 'function' && !dlg.open) {
      dlg.showModal();
    }
  };
  const closeModuleModal = () => {
    const dlg = modalRef.current;
    if (dlg && typeof dlg.close === 'function' && dlg.open) {
      dlg.close();
    }
    setModalMod(null);
  };

  const differentiators = ar
    ? [
        {
          icon: CreditCard,
          title: 'دورة حياة الشيكات كاملة',
          desc: 'تتبع لحظي للشيكات الآجلة: قبض، دفع، تحت التحصيل، محصل، مرتد، أو مظهّر لمورد — بدون جداول إكسل خارجية.',
        },
        {
          icon: WifiOff,
          title: 'أوفلاين 100% + طابور ETA',
          desc: 'الكاشير والاستقبال يبيعان ويطبعان بدون إنترنت، وطابور الفاتورة الإلكترونية يرفع أوتوماتيك فور عودة الشبكة.',
        },
        {
          icon: Brain,
          title: 'محقق «ليه الرقم ده؟» بشرح عربي',
          desc: 'اضغط على أي رقم في التقرير المالي يفتحلك الحساب ← القيد ← المستند الأصلي بجملة عربية واضحة تشرح مصدر الرقم.',
        },
        {
          icon: FileSpreadsheet,
          title: 'إيراد مؤجل آلي + ربحية العقود',
          desc: 'يوزع رسوم السنة الدراسية أو العقد على 9–12 شهرًا تلقائيًا، ويحسب صافي ربحية كل فصل أو مشروع أو قضية.',
        },
        {
          icon: Layers,
          title: 'العرض المزدوج (نقدي vs استحقاق)',
          desc: 'لوحة تعرض الرقمين جنبًا إلى جنب: حققنا ربحًا محاسبيًا X، ودخل الخزينة والبنك فعليًا Y.',
        },
        {
          icon: ShieldAlert,
          title: 'رقابة مالية ذكية ضد التلاعب',
          desc: 'يربط سجل القيود والـ Audit Log بمحرك التحليل الذكي لاكتشاف الفواتير الملغاة المتكررة أو الخصومات غير الاعتيادية.',
        },
        {
          icon: Sparkles,
          title: 'تذكيرات الأقساط وكشوف الحساب داخل التطبيق',
          desc: 'تنبيهات استباقية بالأقساط المتأخرة والتدفق النقدي المتوقع داخل التطبيق وترتبط مباشرة بفتح كشف الحساب والتحصيل.',
        },
      ]
    : [
        {
          icon: CreditCard,
          title: 'Full Cheque Lifecycle',
          desc: 'Track post-dated cheques end to end: received, issued, under collection, cleared, bounced, or endorsed to suppliers.',
        },
        {
          icon: WifiOff,
          title: '100% Offline-First + ETA Queue',
          desc: 'POS and reception operate without internet; e-invoices queue locally and sync automatically to ETA once reconnected.',
        },
        {
          icon: Brain,
          title: '"Why This Number?" Arabic Drill-Down',
          desc: 'Click any figure in P&L or Balance Sheet to trace Report → Account → Journal Entry → Source Voucher in plain language.',
        },
        {
          icon: FileSpreadsheet,
          title: 'Auto Deferred Revenue & Contract Profit',
          desc: 'Automatically amortizes annual tuition/contracts across 9–12 months and computes true profit per class, case, or project.',
        },
        {
          icon: Layers,
          title: 'Dual Cash vs. Accrual View',
          desc: 'See both numbers side by side: accrued profit X alongside actual cash collected in bank and safe Y.',
        },
        {
          icon: ShieldAlert,
          title: 'Smart Anti-Fraud Financial Control',
          desc: 'Links immutable journal audit logs with Smart Analytics to flag repeated voids, unusual discounts, or register gaps.',
        },
        {
          icon: Sparkles,
          title: 'In-App Installment & Cashflow Alerts',
          desc: 'Proactive reminders for overdue student/client installments and projected cash inflows linked straight to collection.',
        },
      ];

  const heroImg = isDark ? '/madar/live_01_dashboard_dark.png' : '/madar/vid_dashboard_light.jpg';
  const advisorImg = isDark ? '/madar/vid_smart_advisor_dark.jpg' : '/madar/vid_smart_advisor_light.jpg';

  return (
    <main id="main-content">
      {/* =====================================================================
          BAND 1 — HERO (--bg)
          ===================================================================== */}
      <section id="hero" className="pt-10 sm:pt-14 pb-16 sm:pb-24" style={{ background: 'var(--bg)' }}>
        <div className="wrap grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
          <div>
            <Reveal delay={0.02}>
              <div
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs font-bold mb-5"
                style={{
                  background: 'color-mix(in srgb, var(--blue) 12%, var(--surface))',
                  borderColor: 'color-mix(in srgb, var(--blue) 35%, var(--line))',
                  color: 'var(--blue)',
                }}
              >
                <span>MADAR ERP</span>
                <span style={{ color: 'var(--muted)' }}>•</span>
                <span style={{ color: 'var(--ink)' }}>{ar ? 'إدارة · تشغيل · نمو' : 'Manage · Operate · Grow'}</span>
              </div>
            </Reveal>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.22] tracking-tight">
              <WordReveal
                immediate
                as="span"
                text={ar ? 'أدر كل شغلك من مكان واحد —' : 'Run Your Entire Organization —'}
                className="block"
              />
              <WordReveal
                immediate
                as="span"
                delay={0.22}
                text={ar ? 'أيًا كان نشاطك أو حجم مؤسستك.' : 'Built for Every Industry & Scale.'}
                className="block mt-1"
                style={{ color: 'var(--blue)' }}
              />
            </h1>

            <Reveal delay={0.25}>
              <p className="mt-5 text-base sm:text-lg leading-relaxed max-w-2xl" style={{ color: 'var(--sec)' }}>
                {ar
                  ? 'المنظومة المحاسبية والتشغيلية الشاملة (Universal Accounting ERP): نواة دفتر أستاذ عام صامتة بدقة القروش، قوالب جاهزة للمدارس والمستشفيات والمصانع والتجارة، مستشار ذكي وتحليل بيانات لحظي، ضرائب قابلة للتعطيل بضغطة، أوفلاين 100% وسيرفر محلي LAN.'
                  : 'Universal Accounting & Operations ERP: a silent integer-precision Core GL Engine, ready templates for schools, hospitals, factories, and retail, real-time Smart AI Advisor & data analysis, toggleable tax engine, 100% offline-first + local LAN multi-user.'}
              </p>
            </Reveal>

            <Reveal delay={0.34}>
              <div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3.5">
                <a href="#downloads" className="mo2-btn mo2-btn-blue">
                  <span>{ar ? 'حمّل النسخة أو اطلب تجربة' : 'Download & Request Trial'}</span>
                  <ArrowIcon />
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mo2-btn mo2-btn-alt">
                  <span>{ar ? 'تواصل مباشر واتساب' : 'Chat on WhatsApp'}</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Live Themed Screenshot with Spring Entrance */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
            whileHover={{ y: -4, transition: { duration: 0.25, ease: EASE } }}
            className="rounded-2xl border overflow-hidden shadow-2xl"
            style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
          >
            <div
              className="flex items-center justify-between px-4 py-2.5 border-b text-xs"
              style={{ borderColor: 'var(--line)', color: 'var(--sec)' }}
            >
              <span className="font-semibold">
                {ar ? 'واجهة مدار الحقيقية —' : 'Live MADAR UI —'}{' '}
                <span style={{ color: 'var(--blue)' }}>
                  {isDark ? (ar ? 'الوضع الداكن' : 'Dark Mode') : ar ? 'الوضع الفاتح' : 'Light Mode'}
                </span>
              </span>
              <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
                {ar ? 'بدّل الثيم من الشريط العلوي ↗' : 'Switch theme in top bar ↗'}
              </span>
            </div>
            <img
              src={heroImg}
              alt={ar ? 'شاشة لوحة تحكم مدار ERP' : 'MADAR ERP Executive Dashboard'}
              className="w-full h-auto block object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          BAND 2 — SCROLL-LINKED MODULE INTRO (--surface)
          ===================================================================== */}
      <MadarModuleIntro ar={ar} />

      {/* =====================================================================
          BAND 3 — INTERACTIVE 4-STAGE ORDER FLOW (--bg)
          ===================================================================== */}
      <MadarOrderFlow ar={ar} />

      {/* =====================================================================
          BAND 4 — CONNECTED ARCHITECTURE RADIAL HUB (--surface)
          ===================================================================== */}
      <MadarModulesConnect ar={ar} />

      {/* =====================================================================
          BAND 5 — AI ADVISOR & DATA ANALYSIS (--bg)
          ===================================================================== */}
      <section
        id="ai-advisor"
        className="border-t py-16 sm:py-24"
        style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
      >
        <div className="wrap">
          <Reveal>
            <div
              className="rounded-3xl border p-6 sm:p-10"
              style={{
                background: 'var(--surface)',
                borderColor: 'color-mix(in srgb, #7c3aed 35%, var(--line))',
              }}
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#a78bfa' }}>
                    <Sparkles className="w-4 h-4" />
                    <span>{ar ? 'المستشار الذكي وتحليل البيانات' : 'Smart AI Advisor & Data Analysis'}</span>
                  </div>
                  <WordReveal
                    as="h2"
                    text={ar ? 'بياناتك بتشتغل معاك.. مش مجرد أرقام متخزنة' : 'Your Data Works For You — Real-Time Predictive Intelligence'}
                    className="text-2xl sm:text-4xl font-bold tracking-tight"
                  />
                </div>

                {/* Interactive 3-Beat Selector */}
                <div className="flex flex-wrap gap-2">
                  {aiBeats.map((b, i) => {
                    const active = aiBeat === i;
                    return (
                      <button
                        key={b.tag}
                        type="button"
                        onClick={() => setAiBeat(i as 0 | 1 | 2)}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold border transition-all"
                        style={{
                          background: active ? '#7c3aed' : 'var(--bg)',
                          borderColor: active ? '#7c3aed' : 'var(--line)',
                          color: active ? '#ffffff' : 'var(--sec)',
                        }}
                      >
                        {b.tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 items-center">
                <div className="space-y-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={aiBeats[aiBeat].tag}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="space-y-3"
                    >
                      <span className="text-xs font-bold" style={{ color: '#a78bfa' }}>
                        {aiBeats[aiBeat].tag}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold leading-snug">{aiBeats[aiBeat].title}</h3>
                      <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--sec)' }}>
                        {aiBeats[aiBeat].desc}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Data Analysis Capabilities Stack */}
                  <div className="pt-3 space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--blue)' }}>
                      {ar ? 'تحليل البيانات داخل مدار يشمل:' : 'Built-in Data Analysis Includes:'}
                    </div>
                    {(ar
                      ? [
                          'تحليل سرعة دوران الأصناف والتنبؤ بموعد نفاد المخزون قبل حدوثه',
                          'رصد تراجع وتيرة شراء العملاء وأعمار الديون وسقوف الائتمان',
                          'تحليل الربحية الصافية (نقدي مقابل استحقاق) والتدفق النقدي المتوقع',
                          'رقابة ذكية على سجل القيود لاكتشاف الخصومات أو الفواتير الملغاة غير الاعتيادية',
                        ]
                      : [
                          'Item sales velocity & predictive stockout reorder forecasting',
                          'Customer churn pattern detection & receivables aging analysis',
                          'Net margin curves (Cash vs. Accrual) & cashflow projections',
                          'Automated audit-log anomaly detection for voids & unusual discounts',
                        ]
                    ).map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm" style={{ color: 'var(--sec)' }}>
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--emerald)' }} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Animated Beat Visual */}
                <div className="rounded-2xl border p-5 sm:p-6 min-h-[280px] flex flex-col justify-center" style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}>
                  <AnimatePresence mode="wait">
                    {aiBeat === 0 && (
                      <motion.div
                        key="beat-0"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="space-y-4"
                      >
                        <div
                          className="ms-auto max-w-[85%] rounded-2xl p-4 text-sm font-medium border"
                          style={{
                            background: 'color-mix(in srgb, var(--blue) 12%, var(--surface))',
                            borderColor: 'color-mix(in srgb, var(--blue) 30%, var(--line))',
                          }}
                        >
                          {ar ? 'مين العملاء اللي اتأخروا في السداد عندي؟' : 'Which of my customers are late paying?'}
                        </div>
                        <div className="flex gap-3 items-start">
                          <span
                            className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 border"
                            style={{ background: 'var(--surface)', borderColor: 'var(--line)', color: 'var(--muted)' }}
                          >
                            <Bot className="w-5 h-5" />
                          </span>
                          <div
                            className="rounded-2xl p-4 text-sm leading-relaxed border"
                            style={{ background: 'var(--surface)', borderColor: 'var(--line)', color: 'var(--sec)' }}
                          >
                            {ar
                              ? 'معنديش وصول لبيانات شركتك. ممكن تلصق الأرقام هنا يدويًا وأنا أساعدك.'
                              : 'I have no access to your company data. You could paste the numbers manually here and I can help.'}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {aiBeat === 1 && (
                      <motion.div
                        key="beat-1"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="grid grid-cols-2 gap-3"
                      >
                        {[
                          { icon: FileSpreadsheet, label: 'Excel', floatDelay: 0 },
                          { icon: MessageCircle, label: ar ? 'واتساب' : 'WhatsApp', floatDelay: 0.4 },
                          { icon: NotebookPen, label: ar ? 'دفتر ورقي' : 'Paper Ledger', floatDelay: 0.8 },
                          { icon: Monitor, label: ar ? 'برنامج حسابات منفصل' : 'Separate App', floatDelay: 1.2 },
                        ].map((s) => (
                          <motion.div
                            key={s.label}
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 3.4, delay: s.floatDelay, repeat: Infinity, ease: 'easeInOut' }}
                            className="flex items-center gap-3 p-4 rounded-xl border text-sm font-semibold"
                            style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                          >
                            <s.icon className="w-5 h-5 shrink-0" style={{ color: 'var(--blue)' }} />
                            <span>{s.label}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}

                    {aiBeat === 2 && (
                      <motion.div
                        key="beat-2"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="space-y-3"
                      >
                        {aiAlerts.map((a, idx) => (
                          <motion.div
                            key={a.title}
                            initial={{ opacity: 0, x: ar ? -12 : 12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.35, delay: idx * 0.08, ease: EASE }}
                            className="flex items-start gap-3 p-3.5 rounded-xl border"
                            style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                          >
                            <span
                              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                              style={{ background: `${a.color}20`, color: a.color }}
                            >
                              <a.icon className="w-4 h-4" />
                            </span>
                            <div>
                              <div className="text-sm font-bold">{a.title}</div>
                              <div className="text-xs mt-0.5" style={{ color: 'var(--sec)' }}>
                                {a.desc}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Real Smart Advisor Screenshot */}
              <div className="mt-8 rounded-2xl border overflow-hidden" style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}>
                <div className="px-4 py-2.5 border-b flex items-center justify-between text-xs" style={{ borderColor: 'var(--line)', color: 'var(--sec)' }}>
                  <span className="font-semibold">{ar ? 'شاشة المستشار الذكي وتحليل البيانات الحقيقية' : 'Live MADAR Smart Advisor & Analytics Screen'}</span>
                  <span style={{ color: '#a78bfa' }}>{isDark ? 'Dark Mode' : 'Light Mode'}</span>
                </div>
                <img
                  src={advisorImg}
                  alt={ar ? 'المستشار الذكي وتحليل البيانات في مدار' : 'MADAR Smart Advisor Screen'}
                  className="w-full h-auto block max-h-[540px] object-contain mx-auto"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          BAND 6 — MADAR PHILOSOPHY — BUILT TO KEEP RUNNING (--surface)
          ===================================================================== */}
      <section
        id="philosophy"
        className="border-t py-16 sm:py-24"
        style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
      >
        <div className="wrap">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--blue)' }}>
              {ar ? 'فلسفة مدار' : 'The MADAR Philosophy'}
            </div>
            <WordReveal
              as="h2"
              text={ar ? 'اتبنى عشان يشتغل من غير توقف' : 'Built to Keep Running — Zero Downtime'}
              className="text-2xl sm:text-4xl font-bold tracking-tight"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* 01 Offline */}
            <Reveal delay={0.04}>
              <div
                className="h-full rounded-2xl border p-6 sm:p-8 flex flex-col justify-between gap-6"
                style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{ background: 'color-mix(in srgb, var(--blue) 14%, transparent)', color: 'var(--blue)' }}
                    >
                      <WifiOff className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-mono font-bold" style={{ color: 'var(--blue)' }}>
                      01
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{ar ? 'شغال من غير إنترنت 100%' : 'Works Without Internet'}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--sec)' }}>
                    {ar
                      ? 'الفواتير والطباعة والمخزن بيكملوا حتى لو النت قطع. الكاشير والاستقبال مبيقفوش لحظة.'
                      : 'Invoices, thermal printing, and stock keep running when the internet drops. Your counter never stops.'}
                  </p>
                </div>
                <div className="space-y-2">
                  {[1041, 1042, 1043].map((num, idx) => (
                    <div
                      key={num}
                      className="flex items-center justify-between px-4 py-2.5 rounded-xl border text-xs font-semibold"
                      style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                    >
                      <span>{ar ? `فاتورة #${num}` : `Invoice #${num}`}</span>
                      <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--emerald)' }}>
                        <motion.span
                          className="w-2 h-2 rounded-full inline-block"
                          style={{ background: 'var(--emerald)' }}
                          animate={{ opacity: [1, 0.35, 1] }}
                          transition={{ duration: 1.8, delay: idx * 0.35, repeat: Infinity }}
                        />
                        {ar ? 'اتحفظت محليًا' : 'Saved locally'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* 02 Single Database */}
            <Reveal delay={0.1}>
              <div
                className="h-full rounded-2xl border p-6 sm:p-8 flex flex-col justify-between gap-6"
                style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="w-11 h-11 rounded-xl flex items-center justify-center relative"
                      style={{ background: 'color-mix(in srgb, var(--emerald) 14%, transparent)', color: 'var(--emerald)' }}
                    >
                      <Database className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-mono font-bold" style={{ color: 'var(--emerald)' }}>
                      02
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{ar ? 'بيانات متكاملة على قاعدة واحدة' : 'One Connected Dataset'}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--sec)' }}>
                    {ar
                      ? 'كل الوحدات على قاعدة بيانات واحدة على جهازك أو سيرفر LAN المحلي. أي رقم يتسجل بيتحدّث في الحسابات والمخازن فورًا.'
                      : 'Every module shares one local or LAN database. One entry updates stock, cashbox, and the general ledger instantly.'}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold">
                  {(ar ? ['المبيعات والفواتير', 'المخزون والتصنيع', 'دفتر الأستاذ GL', 'الموظفين والرواتب'] : ['Sales & POS', 'Stock & BOM', 'Core GL Ledger', 'HR & Payroll']).map(
                    (tag, idx) => (
                      <div
                        key={tag}
                        className="px-3.5 py-2.5 rounded-xl border flex items-center gap-2"
                        style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                      >
                        <motion.span
                          className="w-2 h-2 rounded-full"
                          style={{ background: 'var(--emerald)' }}
                          animate={{ scale: [1, 1.45, 1] }}
                          transition={{ duration: 2, delay: idx * 0.4, repeat: Infinity }}
                        />
                        <span>{tag}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </Reveal>

            {/* 03 Backup & Restore */}
            <Reveal delay={0.14}>
              <div
                className="h-full rounded-2xl border p-6 sm:p-8 flex flex-col justify-between gap-6"
                style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{ background: 'color-mix(in srgb, var(--gold) 16%, transparent)', color: 'var(--gold)' }}
                    >
                      <HardDriveDownload className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-mono font-bold" style={{ color: 'var(--gold)' }}>
                      03
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{ar ? 'نسخ احتياطي واستعادة بضغطة' : 'One-Click Backup & Restore'}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--sec)' }}>
                    {ar
                      ? 'خد نسخة احتياطية مشفرة محليًا أو سحابيًا بضغطة واحدة، واسترجع كامل بياناتك على أي جهاز جديد في دقائق.'
                      : 'Take a local or cloud backup in one click and restore your entire business database on any machine anytime.'}
                  </p>
                </div>
                <div className="p-4 rounded-xl border space-y-3" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
                  <div className="flex items-center justify-between">
                    <FileArchive className="w-5 h-5" style={{ color: 'var(--blue)' }} />
                    <span className="text-[11px] font-bold" style={{ color: 'var(--sec)' }}>
                      {ar ? 'تشفير AES-256 تلقائي' : 'AES-256 Encrypted Sync'}
                    </span>
                    <Cloud className="w-5 h-5" style={{ color: 'var(--emerald)' }} />
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--line)' }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: 'linear-gradient(90deg, var(--blue), var(--emerald))' }}
                      animate={{ width: ['15%', '100%', '15%'] }}
                      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* 04 Phone Integration */}
            <Reveal delay={0.18}>
              <div
                className="h-full rounded-2xl border p-6 sm:p-8 flex flex-col justify-between gap-6"
                style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{ background: 'color-mix(in srgb, #7c3aed 16%, transparent)', color: '#a78bfa' }}
                    >
                      <Smartphone className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-mono font-bold" style={{ color: '#a78bfa' }}>
                      04
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{ar ? 'تكامل كامل مع التليفون' : 'Seamless Phone Integration'}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--sec)' }}>
                    {ar
                      ? 'التليفون بيكمل شغل الكمبيوتر: فواتير المندوب في الميدان، مسح باركود بالكاميرا، ومتابعة أرقام شغلك لحظة بلحظة من أي مكان.'
                      : 'Your phone extends your desktop: field invoices, camera barcode scanning, and live executive metrics in your pocket.'}
                  </p>
                </div>
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center justify-between px-4 py-3 rounded-xl border text-xs font-semibold"
                  style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                >
                  <span>{ar ? 'مبيعات اليوم المباشرة' : 'Live Sales Today'}</span>
                  <span className="text-base font-extrabold tabular-nums" style={{ color: 'var(--blue)' }}>
                    18,450
                  </span>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 7 — CROSS-PLATFORM: WINDOWS & ANDROID (--bg)
          ===================================================================== */}
      <section
        id="platforms"
        className="border-t py-16 sm:py-24"
        style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
      >
        <div className="wrap">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--blue)' }}>
              {ar ? 'على أي جهاز' : 'On Every Device'}
            </div>
            <WordReveal
              as="h2"
              text={ar ? 'كمبيوتر في المحل، وتليفون في إيدك' : 'A Computer at the Counter, a Phone in Your Hand'}
              className="text-2xl sm:text-4xl font-bold tracking-tight"
            />
          </div>

          <div className="space-y-8">
            {/* Windows */}
            <Reveal>
              <div
                className="rounded-3xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 items-center"
                style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3">{ar ? 'مدار على الويندوز' : 'MADAR for Windows'}</h3>
                  <p className="text-sm sm:text-base leading-relaxed mb-5" style={{ color: 'var(--sec)' }}>
                    {ar
                      ? 'للكاشير والاستقبال والمحاسب والإدارة. سريع على الكيبورد وشاشات اللمس مع دعم كامل للشبكة المحلية (LAN).'
                      : 'Built for cashiers, reception, accountants, and management. Fast on keyboard & touch with local LAN multi-user sync.'}
                  </p>
                  <ul className="space-y-2.5 mb-7 text-sm">
                    {(ar
                      ? [
                          'طابعات حرارية 80mm و58mm',
                          'اختصارات كيبورد لإنهاء الفاتورة في ثوانٍ',
                          'قارئ باركود ودُرج نقدية وأجهزة بصمة ZKTeco',
                          'يعمل على Windows 10 / 11 (64-bit)',
                        ]
                      : [
                          '80mm and 58mm thermal receipt printers',
                          'Keyboard shortcuts to close invoices in seconds',
                          'Barcode scanner, cash drawer & ZKTeco biometrics',
                          'Windows 10 / 11 (64-bit)',
                        ]
                    ).map((item) => (
                      <li key={item} className="flex items-start gap-2.5" style={{ color: 'var(--sec)' }}>
                        <Check className="w-4 h-4 shrink-0 mt-1" style={{ color: 'var(--emerald)' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={MADAR_DOWNLOADS.windows.trial7Days}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mo2-btn mo2-btn-blue"
                    >
                      <Download className="w-4 h-4" />
                      <span>{ar ? 'حمّل للويندوز — تجربة 7 أيام' : 'Download Windows (7-Day Trial)'}</span>
                    </a>
                    <a
                      href={MADAR_DOWNLOADS.windows.standard}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mo2-btn mo2-btn-alt"
                    >
                      <ShieldCheck className="w-4 h-4" style={{ color: 'var(--emerald)' }} />
                      <span>{ar ? 'النسخة الكاملة للويندوز' : 'Windows Full Edition'}</span>
                    </a>
                  </div>
                </div>
                <div className="rounded-2xl border overflow-hidden" style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}>
                  <img
                    src={heroImg}
                    alt={ar ? 'نسخة مدار للويندوز' : 'MADAR for Windows'}
                    className="w-full h-auto block object-cover"
                  />
                </div>
              </div>
            </Reveal>

            {/* Android */}
            <Reveal delay={0.08}>
              <div
                className="rounded-3xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 items-center"
                style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <div className="flex justify-center">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-[260px] rounded-[38px] p-3 border shadow-2xl"
                    style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
                  >
                    <div className="rounded-[28px] p-4 space-y-3 border" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span>{ar ? 'مدار موبايل' : 'MADAR Mobile'}</span>
                        <span className="w-2 h-2 rounded-full" style={{ background: 'var(--emerald)' }} />
                      </div>
                      <div className="rounded-xl p-3.5 text-white" style={{ background: 'var(--blue)' }}>
                        <div className="text-[11px] opacity-85">{ar ? 'مبيعات النهارده' : 'Sales today'}</div>
                        <div className="text-2xl font-black tabular-nums mt-0.5">18,450</div>
                      </div>
                      {(ar ? ['فاتورة جديدة', 'مسح باركود', 'العملاء والأقساط', 'المخزن'] : ['New invoice', 'Scan barcode', 'Customers & Dues', 'Inventory']).map(
                        (row) => (
                          <div
                            key={row}
                            className="flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-semibold"
                            style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
                          >
                            <span>{row}</span>
                            <span style={{ color: 'var(--blue)' }}>›</span>
                          </div>
                        ),
                      )}
                    </div>
                  </motion.div>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3">{ar ? 'مدار على الأندرويد' : 'MADAR for Android'}</h3>
                  <p className="text-sm sm:text-base leading-relaxed mb-5" style={{ color: 'var(--sec)' }}>
                    {ar
                      ? 'للمندوب والمالك ومدير الفرع. فواتير في الميدان، متابعة التحصيل، وأرقام شغلك في جيبك طول الوقت.'
                      : 'Built for field reps, branch managers, and owners. Invoices on the road and live numbers in your pocket.'}
                  </p>
                  <ul className="space-y-2.5 mb-7 text-sm">
                    {(ar
                      ? [
                          'مسح باركود المنتجات مباشرة بكاميرا التليفون',
                          'طباعة فورية على طابعات البلوتوث الحرارية',
                          'يدعم الوضع الفاتح والوضع الداكن لراحة العين',
                        ]
                      : [
                          'Scan product barcodes directly with the phone camera',
                          'Instant printing to Bluetooth thermal printers',
                          'Full Light and Dark modes',
                        ]
                    ).map((item) => (
                      <li key={item} className="flex items-start gap-2.5" style={{ color: 'var(--sec)' }}>
                        <Check className="w-4 h-4 shrink-0 mt-1" style={{ color: 'var(--emerald)' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={MADAR_DOWNLOADS.android.trial7Days}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mo2-btn mo2-btn-blue"
                    >
                      <Download className="w-4 h-4" />
                      <span>{ar ? 'حمّل للأندرويد APK — تجربة 7 أيام' : 'Download Android APK (7-Day Trial)'}</span>
                    </a>
                    <a
                      href={MADAR_DOWNLOADS.android.standard}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mo2-btn mo2-btn-alt"
                    >
                      <ShieldCheck className="w-4 h-4" style={{ color: 'var(--emerald)' }} />
                      <span>{ar ? 'النسخة الكاملة للأندرويد' : 'Android Full APK'}</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 8 — CENTERED VERTICAL STACKED MODULES SHOWCASE (--surface)
          ===================================================================== */}
      <section
        id="modules"
        className="border-t py-16 sm:py-24"
        style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
      >
        <div className="wrap">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--blue)' }}>
              {ar ? 'منظومة واحدة شاملة' : 'Integrated Modules'}
            </div>
            <WordReveal
              as="h2"
              text={ar ? 'وحدات مترابطة تغطي كافة مسارات عملك — وحدة تلو الأخرى' : 'Every Core Module — Stacked Clearly From Operations to Finance'}
              className="text-2xl sm:text-4xl font-bold tracking-tight"
            />
            <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--sec)' }}>
              {ar
                ? 'كل وحدة بتتكامل تلقائياً مع دفتر الأستاذ العام والمخازن والخزينة في نفس اللحظة — واضغط على أي شاشة لتكبيرها.'
                : 'Every module syncs seamlessly with GL, stock, and cashboxes in real time — click any screen to inspect full details.'}
            </p>
          </div>

          {/* Stacked Vertically & Centered */}
          <div className="max-w-5xl mx-auto space-y-10">
            {modules.map((m, idx) => (
              <Reveal key={m.id} delay={idx * 0.04}>
                <article
                  className="rounded-3xl border p-6 sm:p-10 space-y-7"
                  style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
                >
                  {/* Centered Top Block: Badge, Title, Description */}
                  <div className="text-center flex flex-col items-center max-w-3xl mx-auto space-y-3">
                    <span
                      className="inline-block text-xs font-bold px-3.5 py-1 rounded-full border"
                      style={{
                        background: 'color-mix(in srgb, var(--blue) 12%, var(--surface))',
                        borderColor: 'color-mix(in srgb, var(--blue) 35%, var(--line))',
                        color: 'var(--blue)',
                      }}
                    >
                      {m.badge}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold">{m.title}</h3>
                    <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--sec)' }}>
                      {m.desc}
                    </p>
                  </div>

                  {/* Centered Stacked Vertical Stats */}
                  <div className="max-w-2xl mx-auto w-full space-y-2.5">
                    {m.stats.map((st) => (
                      <div
                        key={st.label}
                        className="flex items-center justify-between gap-4 px-5 py-3.5 rounded-xl border text-xs sm:text-sm"
                        style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                      >
                        <span style={{ color: 'var(--sec)' }}>{st.label}</span>
                        <strong className="font-bold">{st.value}</strong>
                      </div>
                    ))}
                  </div>

                  {/* Centered Stacked Features */}
                  <ul className="max-w-2xl mx-auto w-full space-y-2.5">
                    {m.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--sec)' }}>
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-1" style={{ color: 'var(--emerald)' }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Centered Screenshot Button Directly Below */}
                  <button
                    type="button"
                    onClick={() => openModuleModal(m)}
                    className="group relative block max-w-4xl mx-auto w-full rounded-2xl overflow-hidden border text-start transition-shadow hover:shadow-2xl"
                    style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
                  >
                    <img
                      src={isDark ? m.imgDark : m.imgLight}
                      alt={m.title}
                      className="w-full h-auto max-h-[540px] object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <div
                      className="p-3.5 border-t flex items-center justify-between text-xs"
                      style={{ borderColor: 'var(--line)', color: 'var(--sec)', background: 'var(--bg)' }}
                    >
                      <span className="font-semibold">{m.subtitle}</span>
                      <span className="inline-flex items-center gap-1.5 font-bold" style={{ color: 'var(--blue)' }}>
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{ar ? 'تكبير الشاشة والتفاصيل' : 'Inspect Full Screenshot'}</span>
                      </span>
                    </div>
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 9 — UNIVERSAL ACCOUNTING CORE + 6 TARGET SECTORS (--bg)
          ===================================================================== */}
      <section
        id="accounting"
        className="border-t py-16 sm:py-24"
        style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
      >
        <div className="wrap space-y-16">
          {/* Universal GL Blueprint */}
          <div>
            <div className="max-w-3xl mb-10">
              <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--blue)' }}>
                {ar ? 'المعمارية المحاسبية المعتمدة' : 'Universal Accounting Blueprint'}
              </div>
              <WordReveal
                as="h2"
                text={ar ? 'نواة محاسبية قانونية صامتة — تعمل بدقة القروش/الهللات' : 'Silent Core GL Engine — Built for Legal Audit Precision'}
                className="text-2xl sm:text-4xl font-bold tracking-tight"
              />
            </div>

            {/* Golden Equation Banner */}
            <Reveal>
              <div
                className="rounded-2xl border p-5 sm:p-7 mb-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-semibold text-center"
                style={{
                  background: 'color-mix(in srgb, var(--blue) 8%, var(--surface))',
                  borderColor: 'color-mix(in srgb, var(--blue) 30%, var(--line))',
                }}
              >
                <span>{ar ? 'مستند تشغيلي (فاتورة / قسط / تصنيع)' : 'Operational Voucher'}</span>
                <span style={{ color: 'var(--blue)' }}>→</span>
                <span>{ar ? 'محرك ترحيل صامت (PostingEngine)' : 'Silent PostingEngine'}</span>
                <span style={{ color: 'var(--blue)' }}>→</span>
                <span>{ar ? 'قيد يومية متوازن في دفتر الأستاذ العام (GL)' : 'Balanced Immutable GL Entry'}</span>
                <span style={{ color: 'var(--blue)' }}>→</span>
                <span>{ar ? 'ميزان مراجعة وقوائم مالية موحدة' : 'Audit-Ready Financial Statements'}</span>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: Database,
                  title: ar ? 'دفتر أستاذ عام صامت (SSOT)' : 'Immutable Core GL Engine',
                  desc: ar
                    ? 'تخزين المبالغ بأرقام صحيحة (قروش/هللات) بدون أخطاء تقريب، وقيود غير قابلة للتعديل (التصحيح بعكس قيد فقط)، مع سنة مالية مرنة وإقفال شهري وسنوي آلي.'
                    : 'Integer minor-unit storage (no float drift), immutable posted entries corrected only via reversal, flexible fiscal years, and automated period closing.',
                },
                {
                  icon: Building2,
                  title: ar ? 'أطراف وفوترة موحدة' : 'Universal Parties & Billing',
                  desc: ar
                    ? 'فصل ذكي بين متلقي الخدمة (طالب / مريض / قضية) والجهة الدافعة (ولي أمر / شركة تأمين) مع دعم خطط الأقساط والمنح والخدمات بدون مخزون.'
                    : 'Separates service recipient (student/patient/case) from payer (guardian/insurer), supporting installment plans, grants, and service billing.',
                },
                {
                  icon: Lock,
                  title: ar ? 'محرك ضرائب قابل للتعطيل' : 'Toggleable Tax & ETA Engine',
                  desc: ar
                    ? 'ضبط كامل لضريبة القيمة المضافة 14% والخصم والتحصيل وإقرار شهري وطابور ETA — ويمكن تعطيله بضغطة واحدة للأنشطة غير الخاضعة للضرائب.'
                    : 'Line-level VAT 14%, WHT, monthly tax return, and ETA queue (ZATCA-ready) — or disabled in one click for tax-exempt businesses.',
                },
                {
                  icon: Network,
                  title: ar ? 'تشغيل هجين وباقات مرنة' : 'Hybrid LAN & Modular Tiers',
                  desc: ar
                    ? 'يبدأ من جهاز واحد (SQLite) أو سيرفر محلي LAN لعدة موظفين في الاستقبال والخزينة والمحاسبة، مع باقات تفتح لك الوحدات التي تحتاجها فقط.'
                    : 'Runs single-machine SQLite or multi-user local LAN server across reception, cashier, and finance, with modular LicenseEntitlement tiers.',
                },
              ].map((card, idx) => {
                const Icon = card.icon;
                return (
                  <Reveal key={card.title} delay={idx * 0.06}>
                    <div
                      className="h-full rounded-2xl border p-6 flex flex-col gap-3"
                      style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                    >
                      <span
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: 'color-mix(in srgb, var(--blue) 14%, transparent)', color: 'var(--blue)' }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <h3 className="text-base font-bold">{card.title}</h3>
                      <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: 'var(--sec)' }}>
                        {card.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* 6 Target Sectors Selector */}
          <div id="sectors" className="pt-8 border-t" style={{ borderColor: 'var(--line)' }}>
            <div className="max-w-3xl mb-10">
              <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--blue)' }}>
                {ar ? 'أيًا كان نشاطك' : 'Universal Verticals'}
              </div>
              <WordReveal
                as="h3"
                text={ar ? 'نظام واحد يتكيّف مع نشاطك — من المدرسة والمستشفى للمصنع والشركة' : 'One Core System — Tailored Templates for Every Sector'}
                className="text-2xl sm:text-3xl font-bold tracking-tight"
              />
              <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--sec)' }}>
                {ar
                  ? 'المحاسبة واحدة في كل العالم؛ الفرق فقط في قالب النشاط. عند التشغيل الأول يختار العميل مجاله لتتجهز شجرة الحسابات ومسميات الأطراف وفواتير الخدمة أو المخزون تلقائيًا.'
                  : 'Accounting rules are universal — only the industry template changes. Pick your sector on first launch to seed your chart of accounts, party roles, and billing flow automatically.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-5 items-start">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {sectors.map((sec) => {
                  const Icon = sec.icon;
                  const active = sec.id === activeSectorId;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setActiveSectorId(sec.id)}
                      className="relative flex items-center gap-3 p-4 rounded-xl border text-start transition-colors"
                      style={{
                        background: active ? 'color-mix(in srgb, var(--blue) 12%, var(--surface))' : 'var(--surface)',
                        borderColor: active ? 'var(--blue)' : 'var(--line)',
                      }}
                    >
                      <span
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{
                          background: active ? 'var(--blue)' : 'var(--surface-2)',
                          color: active ? '#ffffff' : 'var(--blue)',
                        }}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-semibold text-sm flex-1">{sec.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSector.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="rounded-2xl border p-6 sm:p-8"
                  style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b" style={{ borderColor: 'var(--line)' }}>
                    <div>
                      <div className="text-xs font-semibold mb-1" style={{ color: 'var(--blue)' }}>
                        {activeSector.template}
                      </div>
                      <h4 className="text-xl sm:text-2xl font-bold">{activeSector.label}</h4>
                    </div>
                    <span
                      className="text-xs font-medium px-3 py-1.5 rounded-full border"
                      style={{ background: 'var(--bg)', borderColor: 'var(--line)', color: 'var(--sec)' }}
                    >
                      {activeSector.parties}
                    </span>
                  </div>

                  <ul className="mt-6 grid gap-3.5">
                    {activeSector.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: 'var(--sec)' }}>
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-1" style={{ color: 'var(--emerald)' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className="mt-6 pt-5 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
                    style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
                  >
                    <span>
                      {ar
                        ? '+ يدعم أيضًا: الجيم، مراكز التدريب، الوكالات، والمجموعات متعددة الشركات'
                        : '+ Also supports: Gyms, Training Centers, Agencies & Multi-Company Groups'}
                    </span>
                    <a href="#downloads" className="font-semibold inline-flex items-center gap-1" style={{ color: 'var(--blue)' }}>
                      <span>{ar ? 'اطلب القالب لنشاطك' : 'Request for your sector'}</span>
                      <ArrowIcon />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 10 — 7 COMPETITIVE DIFFERENTIATORS (--surface)
          ===================================================================== */}
      <section
        id="advantages"
        className="border-t py-16 sm:py-24"
        style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
      >
        <div className="wrap">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--blue)' }}>
              {ar ? 'نقاط التميز التنافسي الـ 7' : '7 Competitive Differentiators'}
            </div>
            <WordReveal
              as="h2"
              text={ar ? 'مصمم ليحل ما تفشل فيه البرامج التقليدية والأنظمة السحابية' : 'Engineered to Solve What Legacy & Cloud ERPs Miss'}
              className="text-2xl sm:text-4xl font-bold tracking-tight"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {differentiators.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(idx % 3) * 0.06} className={idx === 6 ? 'md:col-span-2 lg:col-span-3' : ''}>
                  <div className="h-full rounded-2xl border p-6" style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}>
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: 'color-mix(in srgb, var(--blue) 14%, transparent)', color: 'var(--blue)' }}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3 className="text-base font-bold">{item.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--sec)' }}>
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 11 — ANIMATED STATS BAND (--bg)
          ===================================================================== */}
      <MadarStatsBand ar={ar} />

      {/* =====================================================================
          BAND 12 — DOWNLOADS & TRIAL REQUEST (--surface)
          ===================================================================== */}
      <section
        id="downloads"
        className="border-t py-16 sm:py-24"
        style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
      >
        <div className="wrap">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span
              className="inline-block text-xs font-bold px-3 py-1 rounded-full border mb-4"
              style={{
                background: 'color-mix(in srgb, var(--blue) 12%, var(--bg))',
                borderColor: 'color-mix(in srgb, var(--blue) 35%, transparent)',
                color: 'var(--blue)',
              }}
            >
              {ar ? 'تحميل وتفعيل النسخ' : 'Download & Activation'}
            </span>
            <WordReveal
              as="h2"
              text={ar ? 'اختر نسخة مدار المناسبة للويندوز أو الأندرويد' : 'Choose Your MADAR Edition for Windows & Android'}
              className="text-2xl sm:text-4xl font-bold tracking-tight"
            />
            <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--sec)' }}>
              {ar
                ? 'نسخ رسمية خفيفة وسريعة التثبيت — جرّبها مجانًا لمدة 7 أيام أو اطلب التفعيل الكامل مع الدعم والتدريب المباشر.'
                : 'Official, fast-install desktop and mobile builds — start with a 7-day trial or activate the full production license.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-8">
            {/* Trial Edition Card */}
            <Reveal delay={0.04}>
              <div
                className="h-full rounded-3xl border p-6 sm:p-8 flex flex-col justify-between gap-6"
                style={{ background: 'var(--bg)', borderColor: 'color-mix(in srgb, var(--blue) 45%, var(--line))' }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--blue)' }}>
                      {ar ? 'نسخة التجربة المجانية (7 أيام)' : '7-Day Free Trial Edition'}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full border" style={{ borderColor: 'var(--line)', color: 'var(--sec)' }}>
                      Windows &amp; Android
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">
                    {ar ? 'إصدار التجربة الكامل للمؤسسات والأنشطة' : 'MADAR Trial Package (Desktop + Mobile)'}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed mb-5" style={{ color: 'var(--sec)' }}>
                    {ar
                      ? 'يتضمن جميع وحدات النظام المحاسبي والتشغيلي + المستشار الذكي + قوالب الأنشطة لتجربتها عمليًا داخل مكان عملك.'
                      : 'Includes all core accounting & operational modules, Smart AI Advisor, and sector templates for hands-on testing.'}
                  </p>
                  <div className="space-y-2.5 border-y py-4" style={{ borderColor: 'var(--line)' }}>
                    {(ar
                      ? [
                          'متوافق مع Windows 10 / 11 (64-bit) وتليفونات Android',
                          'يعمل أوفلاين 100% على جهازك بدون إعدادات معقدة',
                          'مساعدة مجانية في اختيار قالب نشاطك وتشغيله',
                        ]
                      : [
                          'Compatible with Windows 10 / 11 (64-bit) & Android devices',
                          '100% offline local operation with zero complex setup',
                          'Complimentary onboarding to select your sector template',
                        ]
                    ).map((pt) => (
                      <div key={pt} className="flex items-center gap-2 text-xs font-medium">
                        <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--blue)' }} />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={MADAR_DOWNLOADS.windows.trial7Days}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mo2-btn mo2-btn-blue w-full text-xs sm:text-sm"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>{ar ? 'تحميل نسخة الويندوز (7 أيام مجانًا)' : 'Download Windows Trial (7 Days)'}</span>
                    </a>
                    <a
                      href={MADAR_DOWNLOADS.android.trial7Days}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mo2-btn mo2-btn-alt w-full text-xs sm:text-sm"
                    >
                      <Smartphone className="w-4 h-4 shrink-0" style={{ color: 'var(--blue)' }} />
                      <span>{ar ? 'تحميل نسخة الأندرويد APK (7 أيام)' : 'Download Android Trial (APK)'}</span>
                    </a>
                  </div>
                  <p className="text-[11px] text-center" style={{ color: 'var(--muted)' }}>
                    {ar ? 'روابط Google Drive الرسمية — الإصدار' : 'Official Google Drive installers — Release'}{' '}
                    <span className="font-mono font-semibold">{MADAR_DOWNLOADS.version}</span>
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Full Production Edition Card */}
            <Reveal delay={0.1}>
              <div
                className="h-full rounded-3xl border p-6 sm:p-8 flex flex-col justify-between gap-6"
                style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--emerald)' }}>
                      {ar ? 'النسخة الكاملة المعتمدة' : 'Official Full Production Edition'}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full border" style={{ borderColor: 'var(--line)', color: 'var(--sec)' }}>
                      Single / LAN Multi-User
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">
                    {ar ? 'إصدار مدار الدائم (Full Edition)' : 'MADAR Full Production Build'}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed mb-5" style={{ color: 'var(--sec)' }}>
                    {ar
                      ? 'للشركات والمدارس والعيادات والمصانع الراغبة في التثبيت الإنتاجي الكامل وتفعيل الترخيص الدائم مع الدعم الفني.'
                      : 'For registered organizations deploying the full production instance with perpetual activation and direct support.'}
                  </p>
                  <div className="space-y-2.5 border-y py-4" style={{ borderColor: 'var(--line)' }}>
                    {(ar
                      ? [
                          'ترخيص دائم مع قاعدة بيانات محلية غير محدودة + سيرفر LAN',
                          'دعم فني وتدريب مباشر لفريق المحاسبة والكاشير والاستقبال',
                          'تحديثات أمنية واستقرار دورية + نسخ احتياطي سحابي مشفر',
                          'تخصيص الفواتير والشعار والهوية التجارية وقالب النشاط بالكامل',
                        ]
                      : [
                          'Perpetual license with unlimited local database & LAN server',
                          'Direct staff onboarding for finance, cashier & reception',
                          'Periodic stability updates & encrypted cloud backups',
                          'Custom receipt branding, thermal layouts & sector templates',
                        ]
                    ).map((pt) => (
                      <div key={pt} className="flex items-center gap-2 text-xs font-medium">
                        <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--emerald)' }} />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={MADAR_DOWNLOADS.windows.standard}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mo2-btn mo2-btn-blue w-full text-xs sm:text-sm"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>{ar ? 'تحميل النسخة الكاملة للويندوز' : 'Download Windows Full Edition'}</span>
                    </a>
                    <a
                      href={MADAR_DOWNLOADS.android.standard}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mo2-btn mo2-btn-alt w-full text-xs sm:text-sm"
                    >
                      <Smartphone className="w-4 h-4 shrink-0" style={{ color: 'var(--emerald)' }} />
                      <span>{ar ? 'تحميل النسخة الكاملة للأندرويد (APK)' : 'Download Android Full Edition (APK)'}</span>
                    </a>
                  </div>
                  <div className="flex items-center justify-center gap-3 text-[11px]" style={{ color: 'var(--muted)' }}>
                    <span>{ar ? 'كافة حزم التثبيت موقعة ومفحوصة تمامًا' : 'All installers are clean & verified'}</span>
                    <span>•</span>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-4"
                      style={{ color: 'var(--emerald)' }}
                    >
                      {ar ? 'تفعيل الترخيص عبر واتساب ↗' : 'Activate License via WhatsApp ↗'}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.14}>
            <div
              id="madar-contact-form"
              className="w-full max-w-4xl mx-auto rounded-3xl border p-6 sm:p-10 flex flex-col items-center text-center"
              style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
            >
              <h3 className="text-xl sm:text-3xl font-bold tracking-tight">
                {ar ? 'اطلب روابط تحميل الويندوز والأندرويد أو عرض سعر مخصص' : 'Request Windows & Android Installers or Custom Quote'}
              </h3>
              <p className="mt-2.5 text-sm max-w-xl leading-relaxed" style={{ color: 'var(--sec)' }}>
                {ar
                  ? 'اكتب اسم مؤسستك ونوع النشاط (مدرسة، عيادة، مصنع، شركة تجارية...) وعدد الأجهزة وسنبعتلك الروابط والتفعيل فورًا.'
                  : 'Share your organization name, sector, and device count — we will send your trial installers and onboarding right away.'}
              </p>

              <div className="mt-7 w-full flex justify-center">
                <ContactForm locale={locale} defaultProduct="MADAR ERP" accent="blue" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FULLSCREEN MODULE SCREENSHOT MODAL */}
      <dialog
        ref={modalRef}
        className="cs-modal !max-w-4xl !p-0 overflow-hidden"
        onClick={(e) => {
          if (e.target === modalRef.current) closeModuleModal();
        }}
      >
        {modalMod && (
          <div>
            <div className="flex items-center justify-between gap-4 p-4 sm:p-5 border-b" style={{ borderColor: 'var(--line)' }}>
              <div>
                <div className="text-xs font-bold" style={{ color: 'var(--blue)' }}>
                  {modalMod.badge}
                </div>
                <h4 className="text-base sm:text-lg font-bold">{modalMod.title}</h4>
              </div>
              <button
                type="button"
                onClick={closeModuleModal}
                aria-label={ar ? 'إغلاق' : 'Close'}
                className="w-9 h-9 rounded-xl border flex items-center justify-center"
                style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-4" style={{ background: 'var(--bg)' }}>
              <img
                src={isDark ? modalMod.imgDark : modalMod.imgLight}
                alt={modalMod.title}
                className="w-full h-auto max-h-[65vh] object-contain mx-auto rounded-xl border"
                style={{ borderColor: 'var(--line)' }}
              />
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--sec)' }}>
                {modalMod.desc}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </main>
  );
}
