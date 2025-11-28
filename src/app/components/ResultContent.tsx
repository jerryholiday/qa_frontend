'use client';
import Link from 'next/link';

// 定义测试结果类型
export interface TestResult {
  id: number;
  testTitle: string;
  totalScore: number;
  resultText: string;
  answers: {
    question: string;
    answer: string;
  }[];
  detailedAnalysis: string[];
}

export default function ResultContent({ result }: { result: TestResult }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white font-sans">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-purple-600 hover:text-purple-800 font-medium">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <span className="text-gray-400">/</span>
            <Link href="/tests" className="text-purple-600 hover:text-purple-800 font-medium">全部测试</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600">测试结果</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-48 flex items-center justify-center">
            <h1 className="text-white text-3xl font-bold">测试结果</h1>
          </div>
          <div className="p-8">
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{result.testTitle}</h2>
              <div className="flex items-center space-x-4">
                <span className="bg-purple-100 text-purple-800 text-xs font-medium px-3 py-1 rounded-full">
                  总分: {result.totalScore}
                </span>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">你的性格类型</h3>
              <div className="bg-purple-100 rounded-lg p-6 text-center">
                <p className="text-3xl font-bold text-purple-800">{result.resultText}</p>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">详细分析</h3>
              <div className="space-y-4">
                {result.detailedAnalysis.map((analysis, index) => (
                  <div key={index} className="flex items-start">
                    <svg className="w-6 h-6 text-purple-600 mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-gray-600 leading-relaxed">{analysis}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">你的回答</h3>
              <div className="space-y-6">
                {result.answers.map((answer, index) => (
                  <div key={index} className="border-b border-gray-200 pb-4">
                    <p className="text-gray-900 font-medium mb-2">{answer.question}</p>
                    <p className="text-purple-600">{answer.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Link href="/tests" className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-8 rounded-full text-lg transition-colors shadow-md">
                查看其他测试
              </Link>
              <Link href={`/tests/${Math.floor(Math.random() * 3) + 1}`} className="inline-block bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-8 rounded-full text-lg transition-colors shadow-md">
                再测一次
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-2">性格测试中心 &copy; {new Date().getFullYear()}</p>
          <p className="text-gray-400 text-sm">专业的性格测试平台</p>
        </div>
      </footer>
    </div>
  );
}