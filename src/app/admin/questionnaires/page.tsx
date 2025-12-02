'use client';
import { useState } from 'react';
import Link from 'next/link';

// 定义问卷接口
interface Questionnaire {
  id: string;
  title: string;
  description: string;
  category: string;
  questionsCount: number;
  createdAt: string;
}

export default function QuestionnaireManagement() {
  const [questionnaires, setQuestionnaires] = useState<Questionnaire[]>([
    {
      id: '1',
      title: 'MBTI性格测试',
      description: '通过MBTI测试了解你的性格类型',
      category: '性格测试',
      questionsCount: 30,
      createdAt: '2023-06-15',
    },
    {
      id: '2',
      title: '职业兴趣测试',
      description: '探索适合你的职业方向',
      category: '职业测试',
      questionsCount: 25,
      createdAt: '2023-07-20',
    },
    {
      id: '3',
      title: '情绪管理测试',
      description: '评估你的情绪管理能力',
      category: '心理健康',
      questionsCount: 20,
      createdAt: '2023-08-10',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newQuestionnaire, setNewQuestionnaire] = useState({
    title: '',
    description: '',
    category: '',
  });
  
  const filteredQuestionnaires = questionnaires.filter(questionnaire =>
    questionnaire.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddQuestionnaire = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = (questionnaires.length + 1).toString();
    const questionnaire: Questionnaire = {
      id: newId,
      title: newQuestionnaire.title,
      description: newQuestionnaire.description,
      category: newQuestionnaire.category,
      questionsCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setQuestionnaires([...questionnaires, questionnaire]);
    setNewQuestionnaire({ title: '', description: '', category: '' });
    setShowCreateDialog(false);
  };

  const handleDeleteQuestionnaire = (id: string) => {
    setQuestionnaires(questionnaires.filter(q => q.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans p-4">
      <div className="container mx-auto">
        {/* 顶部操作栏 */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-purple-800">问卷管理</h2>
            <p className="text-gray-600 mt-1">管理所有性格测试问卷</p>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="搜索问卷..."
              className="w-full md:w-64 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-2"
              onClick={() => setShowCreateDialog(true)}
            >
              添加问卷
            </button>
          </div>
        </div>

        {/* 问卷表格 */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold">问卷列表</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">标题</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">描述</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">分类</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">题目数量</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">创建日期</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">操作</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredQuestionnaires.map((questionnaire) => (
                  <tr key={questionnaire.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{questionnaire.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 max-w-xs truncate">{questionnaire.description}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{questionnaire.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{questionnaire.questionsCount}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{questionnaire.createdAt}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      <div className="flex space-x-2">
                        <Link href={`/admin/questionnaires/${questionnaire.id}/questions`}>
                          <button className="bg-transparent hover:bg-gray-100 text-gray-700 font-medium py-1 px-3 rounded transition-colors">
                            编辑
                          </button>
                        </Link>
                        <button
                          className="bg-transparent hover:bg-gray-100 text-red-500 hover:text-red-700 font-medium py-1 px-3 rounded transition-colors"
                          onClick={() => handleDeleteQuestionnaire(questionnaire.id)}
                        >
                          删除
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
