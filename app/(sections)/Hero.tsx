'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/site.config';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            {siteConfig.tagline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            {siteConfig.description}
          </p>
          
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={siteConfig.cta.primary.href}
              className="rounded-lg bg-gray-900 px-8 py-3 text-base font-medium text-white shadow-sm hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              {siteConfig.cta.primary.text}
            </a>
            <a
              href={siteConfig.cta.secondary.href}
              className="rounded-lg border border-gray-300 bg-white px-8 py-3 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              {siteConfig.cta.secondary.text}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-16"
        >
          <div className="relative mx-auto max-w-4xl">
            <div className="rounded-xl bg-gray-900 p-2 shadow-2xl">
              <div className="aspect-[16/10] overflow-hidden rounded-lg bg-gray-200">
                <Image
                  src="/screenshots/app-screenshot.png"
                  alt="アプリのスクリーンショット"
                  width={1920}
                  height={1200}
                  className="h-full w-full object-cover"
                  priority
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1920" height="1200" viewBox="0 0 1920 1200"%3E%3Crect fill="%23e5e7eb" width="1920" height="1200"/%3E%3Ctext x="50%25" y="50%25" font-family="sans-serif" font-size="48" fill="%239ca3af" text-anchor="middle" dy="0.3em"%3EApp Screenshot%3C/text%3E%3C/svg%3E';
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}