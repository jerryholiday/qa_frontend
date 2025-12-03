'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

// 定义选项接口
interface Option {
  _id?: string;
  id?: string;
  text: string;
  score: number;
}

// 定义问题接口
interface Question {
  _id?: string;
  id?: string;
  text: string;
  type: string;
  options: Option[];
}

// 定义问卷接口
interface Questionnaire {
  _id: string;
  id?: string;
  title: string;
  description: string;
  category: { _id: string; id?: string; name: string };
  questions?: Question[];
  totalQuestions: number;
  createdAt: string;
}

// 定义分类接口
interface Category {
  _id: string;
  id?: string;
  name: string;
  description: string;
}

// 定义创建问卷表单接口
interface CreateQuestionnaireForm {
  title: string;
  description: string;
  categoryId: string;
  coverImage: string;
  totalQuestions: number;
}

export default function QuestionnaireManagement() {
  const [questionnaires, setQuestionnaires] = useState<Questionnaire[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newQuestionnaire, setNewQuestionnaire] = useState<CreateQuestionnaireForm>({
    title: '',
    description: '',
    categoryId: '',
    coverImage: 'https://via.placeholder.com/150', // 默认封面图片
    totalQuestions: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  
  // 获取所有问卷
  useEffect(() => {
    const fetchQuestionnaires = async () => {
      try {
        const response = await fetch('/api/questionnaires');
        if (response.ok) {
          const data = await response.json();
          setQuestionnaires(data);
        }
      } catch (error) {
        console.error('获取问卷失败:', error);
      }
    };

    fetchQuestionnaires();
  }, []);

  // 获取所有分类
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories');
        if (response.ok) {
          const data = await response.json();
          setCategories(data);
        }
      } catch (error) {
        console.error('获取分类失败:', error);
      }
    };

    fetchCategories();
  }, []);

  const filteredQuestionnaires = questionnaires.filter(questionnaire =>
    questionnaire.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 创建问卷
  const handleAddQuestionnaire = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/questionnaires', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newQuestionnaire),
      });

      if (response.ok) {
        const createdQuestionnaire = await response.json();
        // 获取完整的分类信息
        const category = categories.find(cat => cat._id === createdQuestionnaire.category);
        
        setQuestionnaires([...questionnaires, {
          ...createdQuestionnaire,
          category: category || { _id: '', name: '未知分类' },
        }]);
        
        setNewQuestionnaire({ 
          title: '', 
          description: '', 
          categoryId: '', 
          coverImage: 'https://via.placeholder.com/150',
          totalQuestions: 0
        });
        setShowCreateDialog(false);
      }
    } catch (error) {
      console.error('创建问卷失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // 删除问卷
  const handleDeleteQuestionnaire = async (id: string) => {
    try {
      const response = await fetch(`/api/questionnaires/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setQuestionnaires(questionnaires.filter(q => q._id !== id));
      }
    } catch (error) {
      console.error('删除问卷失败:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans p-4">
      <div className="container mx-auto">
        {/* 顶部操作栏 */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-purple-800">问卷管理</h2>
            <p className="text-gray-700 mt-1">管理所有性格测试问卷</p>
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
              disabled={isLoading}
            >
              {isLoading ? '加载中...' : '添加问卷'}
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
                  <tr key={questionnaire._id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{questionnaire.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 max-w-xs truncate">{questionnaire.description}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{questionnaire.category?.name || '未知分类'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{questionnaire.totalQuestions || 0}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {new Date(questionnaire.createdAt).toISOString().split('T')[0]}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      <div className="flex space-x-2">
                        <Link href={`/admin/questionnaires/${questionnaire._id}/questions`}>
                          <button className="bg-transparent hover:bg-gray-100 text-gray-700 font-medium py-1 px-3 rounded transition-colors">
                            编辑
                          </button>
                        </Link>
                        <button
                          className="bg-transparent hover:bg-gray-100 text-red-500 hover:text-red-700 font-medium py-1 px-3 rounded transition-colors"
                          onClick={() => handleDeleteQuestionnaire(questionnaire._id)}
                          disabled={isLoading}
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
          {filteredQuestionnaires.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              暂无问卷数据
            </div>
          )}
        </div>

        {/* 创建问卷弹窗 */}
        {showCreateDialog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b">
                <h3 className="text-lg font-semibold">创建新问卷</h3>
              </div>
              <form onSubmit={handleAddQuestionnaire} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    问卷标题
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={newQuestionnaire.title}
                    onChange={(e) => setNewQuestionnaire({ ...newQuestionnaire, title: e.target.value })}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    问卷描述
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[80px]"
                    value={newQuestionnaire.description}
                    onChange={(e) => setNewQuestionnaire({ ...newQuestionnaire, description: e.target.value })}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    分类
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={newQuestionnaire.categoryId}
                    onChange={(e) => setNewQuestionnaire({ ...newQuestionnaire, categoryId: e.target.value })}
                    required
                  >
                    <option value="">请选择分类</option>
                    {categories.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    封面图片URL
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={newQuestionnaire.coverImage}
                    onChange={(e) => setNewQuestionnaire({ ...newQuestionnaire, coverImage: e.target.value })}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    总题目数
                  </label>
                  <input
                    type="number"
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={newQuestionnaire.totalQuestions}
                    onChange={(e) => setNewQuestionnaire({ ...newQuestionnaire, totalQuestions: parseInt(e.target.value) || 0 })}
                    required
                  />
                </div>
                
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md transition-colors"
                    onClick={() => setShowCreateDialog(false)}
                    disabled={isLoading}
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md transition-colors"
                    disabled={isLoading}
                  >
                    {isLoading ? '创建中...' : '创建问卷'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
