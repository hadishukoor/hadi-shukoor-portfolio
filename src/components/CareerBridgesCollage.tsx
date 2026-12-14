import { lazy, Suspense, useRef, useState } from 'react';
import type { Screenshot } from './MagnavoltGallery';
import { useLanguage } from '../context/LanguageContext';

const ImageViewer = lazy(() =>
  import('./MagnavoltGallery').then((module) => ({ default: module.ImageViewer })),
);

const websiteHomeShot: Screenshot = {
  file: 'website-home',
  src: '/projects/careerbridges/website-home.png',
  width: 1440,
  height: 1000,
  en: 'Public website',
  ar: 'الموقع العام',
  altEn:
    'CareerBridges public website homepage featuring regional package selection, service commitment, and customer onboarding controls.',
  altAr:
    'الصفحة الرئيسية العامة لموقع CareerBridges وتعرض اختيار الباقات الإقليمية والتعريف بالخدمة وأزرار البدء.',
};

const adminOverviewShot: Screenshot = {
  file: 'admin-overview',
  src: '/projects/careerbridges/admin-overview.png',
  width: 2160,
  height: 3732,
  en: 'Administration dashboard · Demo data',
  ar: 'لوحة تحكم الإدارة · بيانات تجريبية',
  altEn:
    'CareerBridges overall administration dashboard showing financial collections, package performance, operational queue counts, and activity timeline using synthetic demo data.',
  altAr:
    'لوحة تحكم الإدارة الشاملة في CareerBridges وتعرض التحصيلات المالية وأداء الباقات وإحصاءات الطلبات والجدول الزمني للعمليات ببيانات تجريبية.',
};

export function CareerBridgesCollage() {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const [selected, setSelected] = useState<Screenshot | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const close = useRef(() => setSelected(null)).current;

  return (
    <div className="space-y-3">
      <div
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start"
        aria-label={ar ? 'معاينات مشروع CareerBridges' : 'CareerBridges project previews'}
      >
        <figure className="min-w-0 overflow-hidden rounded-2xl border border-[#363636]/15 bg-white sm:col-span-2 sm:row-span-2">
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={`${ar ? 'تكبير' : 'Enlarge'}: ${ar ? websiteHomeShot.ar : websiteHomeShot.en}`}
            onClick={(event) => {
              trigger.current = event.currentTarget;
              setSelected(websiteHomeShot);
            }}
            className="block w-full cursor-zoom-in focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#248a61]"
          >
            <img
              src={websiteHomeShot.src}
              width={websiteHomeShot.width}
              height={websiteHomeShot.height}
              alt={ar ? websiteHomeShot.altAr : websiteHomeShot.altEn}
              loading="lazy"
              decoding="async"
              className="block w-full h-auto"
            />
          </button>
          <figcaption className="px-4 py-3 text-xs leading-relaxed text-[#363636]">
            {ar ? websiteHomeShot.ar : websiteHomeShot.en}
          </figcaption>
        </figure>

        <figure className="min-w-0 overflow-hidden rounded-2xl border border-[#363636]/15 bg-white">
          <div className="bg-[#032A54] flex items-center justify-center px-6 py-8 sm:py-9">
            <img
              src="/projects/careerbridges/logo-horizontal-dark.svg"
              width={452}
              height={128}
              alt={
                ar
                  ? 'الشعار الرسمي لمنصة CareerBridges باللونين الأبيض والأزرق على خلفية كحلية داكنة.'
                  : 'Official CareerBridges horizontal logo in white and blue on its brand navy surface.'
              }
              loading="lazy"
              decoding="async"
              className="block w-full max-w-[220px] h-auto select-none"
            />
          </div>
          <figcaption className="px-4 py-3 text-xs leading-relaxed text-[#363636]">
            {ar ? 'الهوية البصرية الرسمية' : 'Official brand identity'}
          </figcaption>
        </figure>

        <figure className="min-w-0 overflow-hidden rounded-2xl border border-[#363636]/15 bg-white">
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={`${ar ? 'تكبير' : 'Enlarge'}: ${ar ? adminOverviewShot.ar : adminOverviewShot.en}`}
            onClick={(event) => {
              trigger.current = event.currentTarget;
              setSelected(adminOverviewShot);
            }}
            className="block w-full cursor-zoom-in focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#248a61]"
          >
            <div className="aspect-[16/11] w-full overflow-hidden bg-white">
              <img
                src={adminOverviewShot.src}
                width={adminOverviewShot.width}
                height={adminOverviewShot.height}
                alt={ar ? adminOverviewShot.altAr : adminOverviewShot.altEn}
                loading="lazy"
                decoding="async"
                className="block w-full h-full object-cover object-top"
              />
            </div>
          </button>
          <figcaption className="px-4 py-3 text-xs leading-relaxed text-[#363636]">
            {ar ? adminOverviewShot.ar : adminOverviewShot.en}
          </figcaption>
        </figure>
      </div>

      {selected && (
        <Suspense fallback={<p role="status">{ar ? 'تحميل المعاينة…' : 'Loading preview…'}</p>}>
          <ImageViewer shot={selected} ar={ar} onClose={close} trigger={trigger.current} />
        </Suspense>
      )}
    </div>
  );
}
