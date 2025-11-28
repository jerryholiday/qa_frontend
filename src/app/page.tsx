import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white font-sans">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-purple-800">性格测试中心</h1>
            <div className="flex space-x-4">
              <Link href="/tests" className="text-purple-600 hover:text-purple-800 font-medium">
                全部测试
              </Link>
              <Link href="/admin" className="text-purple-600 hover:text-purple-800 font-medium">
                后台管理
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">探索你的内心世界</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            通过专业的性格测试，了解真实的自己，探索你的性格特点和潜能
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-purple-500">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">科学专业</h3>
            <p className="text-gray-600">
              基于心理学理论开发的测试题目，专业的分析报告，帮助你深入了解自己
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-pink-500">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">简单快捷</h3>
            <p className="text-gray-600">
              10-20分钟即可完成测试，立即获得详细的分析结果
            </p>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8">热门测试</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/tests/1" className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-32 flex items-center justify-center">
                <h4 className="text-white text-xl font-bold">MBTI性格测试</h4>
              </div>
              <div className="p-6">
                <p className="text-gray-600">了解你的MBTI性格类型，探索职业发展方向</p>
                <p className="text-purple-600 font-medium mt-4">开始测试</p>
              </div>
            </Link>
            <Link href="/tests/2" className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-r from-pink-400 to-pink-600 h-32 flex items-center justify-center">
                <h4 className="text-white text-xl font-bold">大五人格测试</h4>
              </div>
              <div className="p-6">
                <p className="text-gray-600">从五个维度评估你的人格特质</p>
                <p className="text-pink-600 font-medium mt-4">开始测试</p>
              </div>
            </Link>
            <Link href="/tests/3" className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-32 flex items-center justify-center">
                <h4 className="text-white text-xl font-bold">职业性格测试</h4>
              </div>
              <div className="p-6">
                <p className="text-gray-600">找到最适合你的职业方向</p>
                <p className="text-blue-600 font-medium mt-4">开始测试</p>
              </div>
            </Link>
          </div>
        </div>

        <div className="text-center mt-16">
          <Link href="/tests" className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-8 rounded-full text-lg transition-colors">
            查看全部测试
          </Link>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-2">性格测试中心 &copy; {new Date().getFullYear()}</p>
          <p className="text-gray-400 text-sm">专业的性格测试平台</p>
        </div>
      </footer>
    </div>
  );
}