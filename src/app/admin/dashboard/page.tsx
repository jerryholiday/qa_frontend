'use client'

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, FileText, CheckCircle2, Clock } from 'lucide-react';

export default function AdminDashboard() {
  // 状态管理
  const [testStatistics, setTestStatistics] = useState([
    { name: '总测试数量', value: 0, icon: <FileText className="h-6 w-6" />, color: 'bg-blue-100 text-blue-800' },
    { name: '总测试次数', value: 0, icon: <CheckCircle2 className="h-6 w-6" />, color: 'bg-green-100 text-green-800' },
    { name: '总题目数量', value: 0, icon: <Clock className="h-6 w-6" />, color: 'bg-purple-100 text-purple-800' },
    { name: '今日测试人数', value: 0, icon: <Users className="h-6 w-6" />, color: 'bg-amber-100 text-amber-800' },
  ]);
  
  const [recentTests, setRecentTests] = useState([]);
  const [loading, setLoading] = useState(true);

  // 获取仪表盘数据
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await fetch('/api/dashboard/stats');
        if (!response.ok) {
          throw new Error('Failed to fetch dashboard data');
        }
        const data = await response.json();
        
        // 更新统计数据
        setTestStatistics([
          { name: '总测试数量', value: data.totalQuestionnaires, icon: <FileText className="h-6 w-6" />, color: 'bg-blue-100 text-blue-800' },
          { name: '总测试次数', value: data.totalTestResults, icon: <CheckCircle2 className="h-6 w-6" />, color: 'bg-green-100 text-green-800' },
          { name: '总题目数量', value: data.totalQuestions, icon: <Clock className="h-6 w-6" />, color: 'bg-purple-100 text-purple-800' },
          { name: '今日测试人数', value: data.totalUsersToday, icon: <Users className="h-6 w-6" />, color: 'bg-amber-100 text-amber-800' },
        ]);
        
        // 更新近6个月测试趋势
        setRecentTests(data.recentTests);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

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
          {testStatistics.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-700">{stat.name}</p>
                  <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                </div>
                <div className={`${stat.color.split(' ')[0]} p-3 rounded-full`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 图表区域 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">测试参与情况</h3>
            <div className="h-60 bg-gray-100 rounded-lg flex items-center justify-center">
              <p className="text-gray-700">图表区域 - 测试参与情况</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">近6个月测试趋势</h3>
            <div className="h-80">
              {loading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-gray-500">加载中...</div>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={recentTests} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '4px' }} />
                    <Bar dataKey="count" fill="#8884d8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

        {/* 管理入口 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">问卷管理</h3>
            <p className="text-gray-700 mb-4">创建和管理测试问卷</p>
            <Link href="/admin/questionnaires">
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                进入管理
              </button>
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">题目管理</h3>
            <p className="text-gray-700 mb-4">创建和管理测试题目</p>
            <Link href="/admin/questions">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                进入管理
              </button>
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">测试结果</h3>
            <p className="text-gray-700 mb-4">查看和分析测试结果</p>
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
