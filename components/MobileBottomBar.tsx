'use client';

import { siteConfig } from '@/site.config';

export default function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white px-4 py-3 md:hidden">
      <a
        href={siteConfig.cta.primary.href}
        className="block w-full rounded-lg bg-gray-900 px-6 py-3 text-center text-base font-medium text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
      >
        {siteConfig.cta.primary.text}
      </a>
    </div>
  );
}