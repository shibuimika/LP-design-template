export const siteConfig = {
  name: 'アプリ名',
  tagline: 'シンプルで美しいデザインツール',
  description: 'プロフェッショナルなデザインを誰でも簡単に作成できる革新的なツール',
  url: 'https://example.com',
  metadataBase: 'https://example.com',
  primaryColor: '#1f2937',
  cta: {
    primary: {
      text: '無料で始める',
      href: '#',
    },
    secondary: {
      text: 'デモを見る',
      href: '#demo',
    },
  },
  seo: {
    title: 'アプリ名 - シンプルで美しいデザインツール',
    description: 'プロフェッショナルなデザインを誰でも簡単に作成できる革新的なツール。今すぐ無料で始めましょう。',
    ogImage: '/og-image.png',
    twitter: {
      card: 'summary_large_image',
      site: '@example',
    },
  },
  navigation: [
    { name: '機能', href: '#features' },
    { name: '使い方', href: '#how-it-works' },
    { name: '料金', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ],
} as const;