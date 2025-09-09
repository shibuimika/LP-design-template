'use client';

import { useState } from 'react';

export default function HowItWorks() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const steps = [
    {
      step: '1',
      title: 'アカウント作成',
      description: 'メールアドレスだけで簡単登録。クレジットカード不要で無料スタート。',
    },
    {
      step: '2',
      title: 'テンプレート選択',
      description: '豊富なテンプレートから目的に合ったものを選択。',
    },
    {
      step: '3',
      title: 'カスタマイズ',
      description: 'ドラッグ&ドロップで直感的に編集。AIがデザインをサポート。',
    },
    {
      step: '4',
      title: '共有・書き出し',
      description: 'チームと共有したり、様々な形式で書き出して活用。',
    },
  ];

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            使い方はシンプル
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            4つのステップで、プロ品質のデザインが完成
          </p>
        </div>

        <div className="mt-16">
          <div className="relative">
            <div className="absolute left-1/2 hidden h-full w-0.5 -translate-x-1/2 bg-gray-200 lg:block" />
            
            <div className="space-y-12 lg:space-y-0">
              {steps.map((item, index) => (
                <div
                  key={item.step}
                  className={`relative lg:flex lg:items-center transition-all duration-300 ${
                    index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'
                  } ${hoveredStep === index ? 'scale-105' : 'scale-100'}`}
                  onMouseEnter={() => setHoveredStep(index)}
                  onMouseLeave={() => setHoveredStep(null)}
                >
                  <div className="flex items-center lg:absolute lg:left-1/2 lg:-translate-x-1/2">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-white transition-all duration-300 ${
                      hoveredStep === index ? 'scale-110 bg-gray-700 shadow-lg' : 'scale-100'
                    }`}>
                      {item.step}
                    </div>
                  </div>
                  
                  <div className={`ml-16 lg:ml-0 lg:w-5/12 transition-all duration-300 ${
                    index % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:pl-16'
                  } ${hoveredStep === index ? 'transform translate-y-[-2px]' : ''}`}>
                    <h3 className={`text-xl font-semibold text-gray-900 transition-all duration-300 ${
                      hoveredStep === index ? 'text-2xl text-gray-800' : 'text-xl'
                    }`}>
                      {item.title}
                    </h3>
                    <p className={`mt-2 text-gray-600 transition-all duration-300 ${
                      hoveredStep === index ? 'text-gray-800' : 'text-gray-600'
                    }`}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}