import { lazy, Suspense, useRef, useState } from 'react';
import type { Screenshot } from './MagnavoltGallery';
import { useLanguage } from '../context/LanguageContext';

const ImageViewer = lazy(() => import('./MagnavoltGallery').then(module => ({ default: module.ImageViewer })));
const previews: Screenshot[] = [
  { file: 'website-home', src: '/projects/magnavolt/website-home.jpg', width: 1440, height: 1000,
    en: 'Public website', ar: 'الموقع العام', altEn: 'MAGNAVOLT public website homepage with its technical-services introduction and navigation.', altAr: 'الصفحة الرئيسية لموقع MAGNAVOLT العام مع مقدمة الخدمات الفنية وروابط التنقل.' },
  { file: 'logo', src: '/projects/magnavolt/logo-horizontal-reverse.png', width: 1820, height: 981,
    en: 'Logo design', ar: 'تصميم الشعار', altEn: 'MAGNAVOLT horizontal logo designed by Hadi Shukoor, with white lettering and a white and gold symbol on navy.', altAr: 'شعار MAGNAVOLT الأفقي من تصميم هادي شكور، بحروف بيضاء ورمز أبيض وذهبي على خلفية كحلية.' },
  { file: 'administration-dashboard', width: 2940, height: 1604,
    en: 'Administration dashboard · Demo data', ar: 'لوحة تحكم الإدارة · بيانات تجريبية', altEn: 'MAGNAVOLT administration dashboard with operational summaries and financial totals using fictional demo data.', altAr: 'لوحة تحكم إدارة MAGNAVOLT مع ملخصات العمليات والإجماليات المالية ببيانات تجريبية وهمية.' },
];

export function MagnavoltCollage() {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const [selected, setSelected] = useState<Screenshot | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const close = useRef(() => setSelected(null)).current;
  return <div className="space-y-3">
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start" aria-label={ar ? 'معاينات مشروع MAGNAVOLT' : 'MAGNAVOLT project previews'}>
      {previews.map((shot, index) => <figure key={shot.file} className={`min-w-0 overflow-hidden rounded-2xl border border-[#363636]/15 bg-white ${index === 0 ? 'sm:col-span-2 sm:row-span-2' : ''}`}>
        <button type="button" aria-haspopup="dialog" aria-label={`${ar ? 'تكبير' : 'Enlarge'}: ${ar ? shot.ar : shot.en}`}
          onClick={event => { trigger.current = event.currentTarget; setSelected(shot); }} className="block w-full cursor-zoom-in focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#248a61]">
          <img src={shot.src || `/projects/magnavolt/${shot.file}.webp`} width={shot.width} height={shot.height} alt={ar ? shot.altAr : shot.altEn} loading="lazy" decoding="async" className="block w-full h-auto" />
        </button>
        <figcaption className="px-4 py-3 text-xs leading-relaxed text-[#363636]">{ar ? shot.ar : shot.en}</figcaption>
      </figure>)}
    </div>
    {selected && <Suspense fallback={<p role="status">{ar ? 'تحميل المعاينة…' : 'Loading preview…'}</p>}><ImageViewer shot={selected} ar={ar} onClose={close} trigger={trigger.current} /></Suspense>}
  </div>;
}
