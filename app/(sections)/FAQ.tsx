export default function FAQ() {
  const faqs = [
    {
      question: '無料プランでずっと使えますか？',
      answer: 'はい、無料プランは永久に無料でご利用いただけます。5つのプロジェクトまで作成可能で、基本機能はすべて使用できます。',
    },
    {
      question: 'いつでもプランを変更できますか？',
      answer: 'はい、いつでもアップグレード・ダウングレードが可能です。日割り計算で調整されるため、無駄がありません。',
    },
    {
      question: 'データのエクスポートは可能ですか？',
      answer: 'もちろんです。すべてのプランで、作成したデザインを様々な形式（PNG、JPG、PDF、SVG等）でエクスポートできます。',
    },
    {
      question: 'チーム機能の使い方を教えてください',
      answer: 'プロプラン以上で利用可能です。メンバーを招待し、リアルタイムで共同編集やコメント機能を使って効率的に作業できます。',
    },
    {
      question: 'サポートはどのように受けられますか？',
      answer: 'ヘルプセンター、チャットサポート、メールサポートをご用意しています。プロプラン以上は優先サポートをご利用いただけます。',
    },
    {
      question: 'キャンセルポリシーについて教えてください',
      answer: 'いつでもキャンセル可能です。キャンセル後も、支払い済みの期間中はサービスをご利用いただけます。',
    },
  ];

  return (
    <section className="bg-gray-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            よくある質問
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            ご不明な点はお気軽にお問い合わせください
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-lg bg-white p-6 shadow-sm"
            >
              <summary className="flex cursor-pointer items-center justify-between text-lg font-medium text-gray-900">
                {faq.question}
                <svg
                  className="h-5 w-5 text-gray-500 transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </summary>
              <p className="mt-4 text-gray-600">{faq.answer}</p>
            </details>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600">
            その他のご質問は{' '}
            <a href="#" className="font-medium text-gray-900 hover:text-gray-700">
              お問い合わせ
            </a>
            {' '}からお気軽にどうぞ
          </p>
        </div>
      </div>
    </section>
  );
}