import Link from 'next/link';

export default function AdminDashboard() {
  // 模拟数据
  const testStatistics = [
    { name: 'MBTI性格测试', value: 156 },
    { name: '职业兴趣测试', value: 123 },
    { name: '情绪管理测试', value: 98 },
    { name: '领导力测试', value: 75 },
  ];

  const recentTests = [
    { name: '1月', value: 45 },
    { name: '2月', value: 56 },
    { name: '3月', value: 78 },
    { name: '4月', value: 90 },
    { name: '5月', value: 110 },
    { name: '6月', value: 135 },
  ];

  const COLORS = ['#8884d8', '#83a6ed', '#8dd1e1', '#82ca9d'];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* 顶部导航栏 */}
      <header className="bg-white shadow-md p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-purple-800">性格测试后台管理</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">管理员</span>
            <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md">
              退出登录
            </button>
          </div>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="container mx-auto p-6">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800">仪表盘</h2>
          <p className="text-gray-600 mt-1">欢迎回来，这里是系统概览</p>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">总测试数量</p>
                  <h3 className="text-2xl font-bold mt-1">4</h3>
                </div>
                <div className="bg-purple-100 p-3 rounded-full">
                  <span className="text-purple-600 font-bold">📋</span>
                </div>
              </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">总测试次数</p>
                  <h3 className="text-2xl font-bold mt-1">452</h3>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <span className="text-blue-600 font-bold">📊</span>
                </div>
              </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">总题目数量</p>
                  <h3 className="text-2xl font-bold mt-1">120</h3>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <span className="text-green-600 font-bold">📝</span>
                </div>
              </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">今日测试人数</p>
                  <h3 className="text-2xl font-bold mt-1">12</h3>
                </div>
                <div className="bg-pink-100 p-3 rounded-full">
                  <span className="text-pink-600 font-bold">👥</span>
                </div>
              </div>
          </div>
        </div>

        {/* 图表区域 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">测试参与情况</h3>
            <div className="h-60 bg-gray-100 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">图表区域 - 测试参与情况</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">近6个月测试趋势</h3>
            <div className="h-60 bg-gray-100 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">图表区域 - 测试趋势</p>
            </div>
          </div>
        </div>

        {/* 管理入口 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">问卷管理</h3>
            <p className="text-gray-600 mb-4">创建和管理测试问卷</p>
            <Link href="/admin/questionnaires">
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                进入管理
              </button>
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">题目管理</h3>
            <p className="text-gray-600 mb-4">创建和管理测试题目</p>
            <Link href="/admin/questions">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                进入管理
              </button>
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">测试结果</h3>
            <p className="text-gray-600 mb-4">查看和分析测试结果</p>
            <Link href="/admin/results">
              <button className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                进入管理
              </button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
