import { OrnamentalDivider } from './GeometricPattern';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E7E0D3] bg-[#FAF8F5] pt-8 pb-20 md:pb-10 dark:border-[#20332E] dark:bg-[#0B1311]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <OrnamentalDivider className="mx-auto mb-6 max-w-xs" />
        <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-[#5E6963] sm:flex-row sm:text-left dark:text-[#8E9E97]">
          <p className="font-medium text-[#064E3B] dark:text-[#D4AF37]">
            Noor Hisn — Authentic Masnoon Duas &amp; Hisnul Muslim
          </p>
          <p>
            Verified from the Noble Qur&apos;an &amp; Sahih Hadith · Offline-First &amp; Ad-Free
          </p>
        </div>
      </div>
    </footer>
  );
}
