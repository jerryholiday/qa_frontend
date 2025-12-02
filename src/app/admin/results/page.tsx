'use client';
import { useState } from 'react';

// 定义测试结果接口
interface TestResult {
  id: string;
  userId: string;
  username: string;
  questionnaireId: string;
  questionnaireTitle: string;
  totalScore: number;
  resultType: string;
  createdAt: string;
}

export default function TestResultManagement() {
  const [testResults, setTestResults] = useState<TestResult[]>([
    { id: '1', userId: '1', username: '张三', questionnaireId: '1', questionnaireTitle: 'MBTI性格测试', totalScore: 85, resultType: 'INTJ', createdAt: '2023-10-15 14:30:00' },
    { id: '2', userId: '2', username: '李四', questionnaireId: '1', questionnaireTitle: 'MBTI性格测试', totalScore: 72, resultType: 'ESFP', createdAt: '2023-10-15 15:45:00' },
    { id: '3', userId: '3', username: '王五', questionnaireId: '2', questionnaireTitle: '职业兴趣测试', totalScore: 90, resultType: '研究型', createdAt: '2023-10-16 09:15:00' },
    { id: '4', userId: '4', username: '赵六', questionnaireId: '3', questionnaireTitle: '情绪管理测试', totalScore: 68, resultType: '中等', createdAt: '2023-10-16 10:30:00' },
    { id: '5', userId: '5', username: '孙七', questionnaireId: '1', questionnaireTitle: 'MBTI性格测试', totalScore: 78, resultType: 'INFP', createdAt: '2023-10-16 11:45:00' },
    { id: '6', userId: '6', username: '周八', questionnaireId: '2', questionnaireTitle: '职业兴趣测试', totalScore: 82, resultType: '艺术型', createdAt: '2023-10-17 13:00:00' },
    { id: '7', userId: '7', username: '吴九', questionnaireId: '3', questionnaireTitle: '情绪管理测试', totalScore: 75, resultType: '良好', createdAt: '2023-10-17 14:15:00' },
    { id: '8', userId: '8', username: '郑十', questionnaireId: '1', questionnaireTitle: 'MBTI性格测试', totalScore: 92, resultType: 'ENTJ', createdAt: '2023-10-18 09:30:00' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const resultsPerPage = 5;

  // 过滤结果
  const filteredResults = testResults.filter(result => 
    result.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    result.questionnaireTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    result.resultType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 分页
  const totalPages = Math.ceil(filteredResults.length / resultsPerPage);
  const startIndex = (currentPage - 1) * resultsPerPage;
  const endIndex = startIndex + resultsPerPage;
  const paginatedResults = filteredResults.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans p-4">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-purple-800">测试结果管理</h1>
            <p className="text-gray-600 mt-1">查看和分析用户的测试结果</p>
          </div>
          <div className="relative">
            <input
              type="search"
              placeholder="搜索用户名、测试名称或结果类型"
              className="pl-8 w-64 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold">测试结果列表</h3>
          </div>
          <div className="p-6">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">用户名</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">测试名称</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">总得分</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">结果类型</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">测试时间</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">操作</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedResults.length > 0 ? (
                  paginatedResults.map((result) => (
                    <tr key={result.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{result.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{result.username}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{result.questionnaireTitle}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{result.totalScore}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{result.resultType}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{result.createdAt}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <button className="bg-transparent hover:bg-gray-100 text-purple-600 font-medium py-1 px-3 rounded transition-colors">
                          查看详情
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-gray-700">
                      没有找到匹配的测试结果
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {totalPages > 1 && (
              <div className="flex justify-between items-center mt-6">
                <p className="text-sm text-gray-700">
                  显示 {startIndex + 1} - {Math.min(endIndex, filteredResults.length)} 条，共 {filteredResults.length} 条结果
                </p>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handlePageChange(Math.max(1, currentPage - 1));
                    }}
                    disabled={currentPage === 1}
                    className={`px-3 py-1 rounded-md text-sm font-medium ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}
                  >
                    上一页
                  </button>
                  {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                      key={index + 1}
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(index + 1);
                      }}
                      className={`px-3 py-1 rounded-md text-sm font-medium ${currentPage === index + 1 ? 'bg-purple-100 text-purple-800' : 'text-gray-700 hover:bg-gray-100'}`}
                    >
                      {index + 1}
                    </button>
                  ))}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handlePageChange(Math.min(totalPages, currentPage + 1));
                    }}
                    disabled={currentPage === totalPages}
                    className={`px-3 py-1 rounded-md text-sm font-medium ${currentPage === totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}
                  >
                    下一页
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-700">总测试次数</p>
                <h3 className="text-2xl font-bold mt-1">{testResults.length}</h3>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <span className="text-purple-600 font-bold">📊</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-700">参与用户数</p>
                <h3 className="text-2xl font-bold mt-1">{new Set(testResults.map(r => r.userId)).size}</h3>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <span className="text-blue-600 font-bold">👥</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-700">活跃测试数</p>
                <h3 className="text-2xl font-bold mt-1">{new Set(testResults.map(r => r.questionnaireId)).size}</h3>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <span className="text-green-600 font-bold">📋</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
