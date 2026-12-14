import { useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import { ImageViewer, type Screenshot } from './MagnavoltGallery';
import { useLanguage } from '../context/LanguageContext';

const screenshots: Screenshot[] = [
  {
    file: 'website-home',
    src: '/projects/careerbridges/website-home.png',
    width: 1440,
    height: 1000,
    en: 'Public website — homepage',
    ar: 'الموقع العام — الصفحة الرئيسية',
    altEn:
      'CareerBridges public homepage with regional package selector, transparent service overview, and account entry links.',
    altAr:
      'الصفحة الرئيسية العامة لموقع CareerBridges مع محدد الباقات الإقليمية ونظرة عامة على الخدمة وروابط الدخول.',
  },
  {
    file: 'admin-overview',
    src: '/projects/careerbridges/admin-overview.png',
    width: 2160,
    height: 3732,
    en: 'Administration dashboard — overview · Demo data',
    ar: 'لوحة تحكم الإدارة — النظرة العامة · بيانات تجريبية',
    altEn:
      'CareerBridges overall administration dashboard showing financial collections, package distribution, queue counts, and operational timeline using synthetic demo data.',
    altAr:
      'لوحة تحكم الإدارة الشاملة في CareerBridges تعرض التحصيلات المالية وتوزيع الباقات وحالات الطلبات والجدول الزمني ببيانات تجريبية.',
  },
  {
    file: 'customer-dashboard',
    src: '/projects/careerbridges/customer-dashboard.png',
    width: 2160,
    height: 2801,
    en: 'Customer account & order dashboard · Demo data',
    ar: 'لوحة حساب العميل والطلبات · بيانات تجريبية',
    altEn:
      'CareerBridges customer dashboard with package summary, milestone progress, and CV review feedback using synthetic demo data.',
    altAr:
      'لوحة تحكم العميل في CareerBridges مع ملخص الباقة ومراحل التقدم وملاحظات المراجعة ببيانات تجريبية.',
  },
  {
    file: 'customer-cv-intake',
    src: '/projects/careerbridges/customer-cv-intake.png',
    width: 2160,
    height: 3299,
    en: 'CV upload & job preferences intake · Demo data',
    ar: 'رفع السيرة الذاتية وتفضيلات الوظائف · بيانات تجريبية',
    altEn:
      'CareerBridges post-purchase intake form for verified CV uploads and target job roles and preferred regions using synthetic demo data.',
    altAr:
      'نموذج ما بعد الشراء في CareerBridges لرفع السيرة الذاتية الموثقة وتحديد الوظائف والمناطق المستهدفة ببيانات تجريبية.',
  },
];

export function CareerBridgesGallery() {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const [selected, setSelected] = useState<Screenshot | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeViewer = useRef(() => setSelected(null)).current;

  return (
    <section
      aria-labelledby="careerbridges-gallery-title"
      className="space-y-5 py-6 border-t border-[#363636]/15"
    >
      <div className="space-y-3">
        <h4 id="careerbridges-gallery-title" className="text-xl sm:text-2xl font-semibold">
          {ar ? 'داخل منصة CareerBridges' : 'Inside the CareerBridges Platform'}
        </h4>
        <p className="text-sm leading-relaxed">
          {ar
            ? 'تعرض هذه اللقطات الصفحة الرئيسية العامة وبوابة العملاء ولوحة الإدارة الشاملة لمتابعة الطلبات والعمليات.'
            : 'These views show the public homepage, the post-purchase customer portal, and the overall administrative dashboard used to coordinate operations.'}
        </p>
        <p className="text-sm font-semibold text-[#1b6a4a]">
          {ar
            ? 'لقطات بوابة العملاء ولوحة الإدارة معروضة ببيانات تجريبية اصطناعية. المسارات الإدارية الداخلية مقصورة على الموظفين المصرح لهم.'
            : 'Customer portal and administrative dashboard screenshots are shown with synthetic demo data. Internal admin routes are restricted to authorized staff roles.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
        {screenshots.map((shot) => (
          <figure
            key={shot.file}
            className="min-w-0 overflow-hidden rounded-2xl border border-[#363636]/20 bg-white/50"
          >
            <button
              type="button"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setSelected(shot);
              }}
              aria-haspopup="dialog"
              aria-label={`${ar ? 'تكبير' : 'Enlarge'}: ${ar ? shot.ar : shot.en}`}
              className="block w-full cursor-zoom-in focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#248a61]"
            >
              <div className="aspect-[16/11] w-full overflow-hidden bg-white">
                <img
                  src={shot.src}
                  width={shot.width}
                  height={shot.height}
                  alt={ar ? shot.altAr : shot.altEn}
                  loading="lazy"
                  decoding="async"
                  className="block w-full h-full object-cover object-top"
                />
              </div>
              <span className="flex items-center justify-end gap-2 px-4 py-2 text-xs font-semibold text-[#1b6a4a]">
                <Expand size={16} aria-hidden="true" />
                {ar ? 'تكبير الصورة' : 'Enlarge image'}
              </span>
            </button>
            <figcaption className="px-4 pb-4 text-sm font-semibold leading-relaxed">
              {ar ? shot.ar : shot.en}
            </figcaption>
          </figure>
        ))}
      </div>

      {selected && (
        <ImageViewer shot={selected} ar={ar} trigger={triggerRef.current} onClose={closeViewer} />
      )}
    </section>
  );
}
