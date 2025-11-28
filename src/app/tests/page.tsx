import Link from 'next/link';
import { notFound } from 'next/navigation';

// 定义测试类型
interface Test {
  id: number;
  title: string;
  description: string;
  questionsCount: number;
  category: {
    id: number;
    name: string;
  };
}

// 模拟测试数据
const mockTests: Test[] = [
  {
    id: 1,
    title: 'MBTI性格测试',
    description: '了解你的MBTI性格类型，探索职业发展方向',
    questionsCount: 20,
    category: { id: 1, name: '性格分析' },
  },
  {
    id: 2,
    title: '大五人格测试',
    description: '从五个维度评估你的人格特质',
    questionsCount: 25,
    category: { id: 1, name: '性格分析' },
  },
  {
    id: 3,
    title: '职业性格测试',
    description: '找到最适合你的职业方向',
    questionsCount: 30,
    category: { id: 2, name: '职业规划' },
  },
  {
    id: 4,
    title: '情绪智商测试',
    description: '评估你的情绪管理能力和社交技能',
    questionsCount: 15,
    category: { id: 3, name: '情绪管理' },
  },
  {
    id: 5,
    title: '人际关系测试',
    description: '了解你的人际交往风格和沟通能力',
    questionsCount: 20,
    category: { id: 3, name: '情绪管理' },
  },
  {
    id: 6,
    title: '领导能力测试',
    description: '评估你的领导风格和团队管理能力',
    questionsCount: 25,
    category: { id: 2, name: '职业规划' },
  },
];

export default async function TestsPage() {
  // 在实际应用中，这里应该从后端API获取测试数据
  // const res = await fetch('http://localhost:3001/api/questionnaires');
  // if (!res.ok) notFound();
  // const tests = await res.json();

  const tests = mockTests;

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white font-sans">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-3xl font-bold text-purple-800">性格测试中心</Link>
            <div className="flex space-x-4">
              <Link href="/tests" className="text-purple-800 font-medium">全部测试</Link>
              <Link href="/admin" className="text-purple-600 hover:text-purple-800 font-medium">后台管理</Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">全部测试</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            选择一个测试，开始探索你的内心世界
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tests.map((test) => (
            <Link 
              key={test.id} 
              href={`/tests/${test.id}`} 
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group"
            >
              <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-28 flex items-center justify-center">
                <h3 className="text-white text-xl font-bold group-hover:scale-105 transition-transform">{test.title}</h3>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-purple-100 text-purple-800 text-xs font-medium px-3 py-1 rounded-full">{test.category.name}</span>
                  <span className="text-gray-500 text-sm">{test.questionsCount}题</span>
                </div>
                <p className="text-gray-600 mb-4">{test.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-purple-600 font-medium">开始测试</span>
                  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {tests.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">暂无测试</h3>
            <p className="text-gray-600">请稍后再试，或联系管理员添加测试</p>
          </div>
        )}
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
