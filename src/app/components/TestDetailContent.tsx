'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// 定义测试和问题类型
interface Option {
  _id?: string;
  id?: number;
  text: string;
  value: number;
}

interface Question {
  _id?: string;
  id?: number;
  text: string;
  type: 'radio' | 'checkbox';
  options: Option[];
}

export interface Test {
  _id: string;
  id?: number;
  title: string;
  description: string;
  questions: Question[];
}

const TestDetailContent = ({ test }: { test: Test }) => {
  const router = useRouter();

  // 开始测试的处理函数
  const handleStartTest = () => {
    // 跳转到测试答题页面
    router.push(`/tests/${test._id}/take`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white font-sans">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-purple-600 hover:text-purple-800 font-medium">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <Link href="/tests" className="text-purple-600 hover:text-purple-800 font-medium">全部测试</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600">{test.title}</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-48 flex items-center justify-center">
            <h1 className="text-white text-3xl font-bold">{test.title}</h1>
          </div>
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <span className="bg-purple-100 text-purple-800 text-xs font-medium px-3 py-1 rounded-full">
                  {test.questions.length}题
                </span>
                <span className="bg-purple-100 text-purple-800 text-xs font-medium px-3 py-1 rounded-full">
                  约{test.questions.length * 30}秒
                </span>
              </div>
            </div>
            
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">测试介绍</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">{test.description}</p>
            
            <div className="bg-purple-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-purple-800 mb-3">测试说明</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-purple-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  请根据你的真实情况回答问题
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-purple-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  每个问题只能选择一个答案
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-purple-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  测试结果仅供参考，请勿过度解读
                </li>
              </ul>
            </div>
            
            <div className="flex justify-center">
              <button 
                onClick={handleStartTest}
                className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-12 rounded-full text-lg transition-colors shadow-md hover:shadow-lg"
              >
                开始测试
              </button>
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
};

export default TestDetailContent;