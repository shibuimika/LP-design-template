import { siteConfig } from '@/site.config';

export default function PricingOrCTA() {
  const plans = [
    {
      name: 'フリー',
      price: '¥0',
      period: '永久無料',
      features: [
        '基本機能すべて',
        '5プロジェクトまで',
        'テンプレート100種類',
        'クラウドストレージ 1GB',
      ],
      cta: '無料で始める',
      featured: false,
    },
    {
      name: 'プロ',
      price: '¥2,980',
      period: '月額',
      features: [
        'すべての機能',
        '無制限プロジェクト',
        'テンプレート1000種類以上',
        'クラウドストレージ 100GB',
        '優先サポート',
        'チーム共同作業',
      ],
      cta: '無料トライアル開始',
      featured: true,
    },
    {
      name: 'エンタープライズ',
      price: 'お問い合わせ',
      period: '',
      features: [
        'カスタマイズ可能',
        '専任サポート',
        'SLA保証',
        'オンプレミス対応',
        'API連携',
        'セキュリティ監査',
      ],
      cta: 'お問い合わせ',
      featured: false,
    },
  ];

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            シンプルな料金プラン
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            あなたのニーズに合わせて選べる柔軟なプラン
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-lg ${
                plan.featured
                  ? 'ring-2 ring-gray-900'
                  : 'border border-gray-200'
              } bg-white p-8 shadow-sm`}
            >
              {plan.featured && (
                <div className="mb-4 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                  おすすめ
                </div>
              )}
              
              <h3 className="text-xl font-semibold text-gray-900">
                {plan.name}
              </h3>
              
              <div className="mt-4 flex items-baseline">
                <span className="text-4xl font-bold text-gray-900">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="ml-2 text-gray-500">{plan.period}</span>
                )}
              </div>
              
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <svg
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="ml-3 text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a
                href="#"
                className={`mt-8 block w-full rounded-lg px-6 py-3 text-center text-base font-medium ${
                  plan.featured
                    ? 'bg-gray-900 text-white hover:bg-gray-800'
                    : 'bg-gray-50 text-gray-900 hover:bg-gray-100'
                } focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}