'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

// 定义测试类型，匹配API返回的数据结构
export interface Test {
  _id: string;
  title: string;
  description: string;
  coverImage: string;
  totalQuestions: number;
  isActive: boolean;
  category: {
    _id: string;
    name: string;
    description: string;
    questionnaires?: string[];
    createdAt?: string;
    updatedAt?: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

// 定义分类类型
export interface Category {
  _id: string;
  name: string;
  description: string;
  questionnaires?: string[];
  createdAt?: string;
  updatedAt?: string;
}

// 客户端组件处理筛选
function TestsList({ initialTests, categories, initialCategoryId }: {
  initialTests: Test[];
  categories: Category[];
  initialCategoryId?: string;
}) {
  // 使用useSearchParams可能导致预渲染问题，改为只使用initialCategoryId
  const currentCategoryId = initialCategoryId;
  
  // 根据当前分类筛选测试
  const filteredTests = currentCategoryId 
    ? initialTests.filter(test => test.category._id === currentCategoryId)
    : initialTests;
  
  return (
    <div>
      {/* 分类筛选器 */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        <Link 
          href="/tests" 
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            !currentCategoryId 
              ? 'bg-purple-600 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          全部分类
        </Link>
        {categories.map(category => (
          <Link 
            key={category._id} 
            href={`/tests?category=${category._id}`} 
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              currentCategoryId === category._id 
                ? 'bg-purple-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {category.name}
          </Link>
        ))}
      </div>

      {/* 测试列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTests.map((test) => (
          <Link 
            key={test._id} 
            href={`/tests/${test._id}`} 
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="relative h-32">
              <img 
                src={test.coverImage || 'https://via.placeholder.com/600x300?text=No+Image'} 
                alt={test.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center">
                <h4 className="text-white text-xl font-bold p-4">{test.title}</h4>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">{test.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{test.category.name}</span>
                <span className="text-sm font-medium text-purple-600">{test.totalQuestions} 道题目</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredTests.length === 0 && (
        <div className="text-center py-16">
          <p className="text-xl text-gray-600">该分类下暂无测试可用</p>
          <Link href="/tests" className="mt-4 inline-block text-purple-600 hover:text-purple-800">查看全部测试</Link>
        </div>
      )}
    </div>
  );
}

export default TestsList;