'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

// 定义选项接口
interface Option {
  _id: string;
  text: string;
  score: number;
}

// 定义题目接口
interface Question {
  _id: string;
  text: string;
  type: 'single' | 'multiple' | 'text';
  options: Option[];
}

export default function QuestionManagement() {
  const { id } = useParams();
  const router = useRouter();
  
  // 所有React Hooks必须放在组件顶部，不能条件调用
  const [questions, setQuestions] = useState<Question[]>([]);
  const [mockQuestions, setMockQuestions] = useState<Question[]>([]);
  const [newQuestion, setNewQuestion] = useState<Omit<Question, '_id'>>({
    text: '',
    type: 'single',
    options: [{ _id: '1', text: '', score: 0 }]
  });
  const [showAddQuestion, setShowAddQuestion] = useState(false);

  // 从API获取题目数据
  useEffect(() => {
    if (!id) return;
    
    const fetchQuestions = async () => {
      try {
        const response = await fetch(`http://localhost:3001/api/questions?questionnaireId=${id}`);
        if (response.ok) {
          const data = await response.json();
          setQuestions(data);
          // 只有当API返回空数据时才使用模拟数据
          if (data.length === 0) {
            setMockQuestions([
              {
                _id: '1',
                text: '你更倾向于哪种社交方式？',
                type: 'single',
                options: [
                  { _id: '1', text: '喜欢独自活动，享受安静', score: 1 },
                  { _id: '2', text: '喜欢与少数亲密朋友交流', score: 2 },
                  { _id: '3', text: '喜欢参加社交聚会，结识新朋友', score: 3 },
                ],
              },
              {
                _id: '2',
                text: '在做决策时，你更依赖于：',
                type: 'single',
                options: [
                  { _id: '1', text: '逻辑分析和客观事实', score: 1 },
                  { _id: '2', text: '个人价值观和情感因素', score: 2 },
                ],
              },
              {
                _id: '3',
                text: '描述一下你的理想工作环境：',
                type: 'text',
                options: [],
              },
            ]);
          }
        } else {
          // API请求失败时使用模拟数据
          setMockQuestions([
            {
              _id: '1',
              text: '你更倾向于哪种社交方式？',
              type: 'single',
              options: [
                { _id: '1', text: '喜欢独自活动，享受安静', score: 1 },
                { _id: '2', text: '喜欢与少数亲密朋友交流', score: 2 },
                { _id: '3', text: '喜欢参加社交聚会，结识新朋友', score: 3 },
              ],
            },
            {
              _id: '2',
              text: '在做决策时，你更依赖于：',
              type: 'single',
              options: [
                { _id: '1', text: '逻辑分析和客观事实', score: 1 },
                { _id: '2', text: '个人价值观和情感因素', score: 2 },
              ],
            },
            {
              _id: '3',
              text: '描述一下你的理想工作环境：',
              type: 'text',
              options: [],
            },
          ]);
        }
      } catch (error) {
        console.error('Failed to fetch questions:', error);
        // 网络错误时使用模拟数据
        setMockQuestions([
          {
            _id: '1',
            text: '你更倾向于哪种社交方式？',
            type: 'single',
            options: [
              { _id: '1', text: '喜欢独自活动，享受安静', score: 1 },
              { _id: '2', text: '喜欢与少数亲密朋友交流', score: 2 },
              { _id: '3', text: '喜欢参加社交聚会，结识新朋友', score: 3 },
            ],
          },
          {
            _id: '2',
            text: '在做决策时，你更依赖于：',
            type: 'single',
            options: [
              { _id: '1', text: '逻辑分析和客观事实', score: 1 },
              { _id: '2', text: '个人价值观和情感因素', score: 2 },
            ],
          },
          {
            _id: '3',
            text: '描述一下你的理想工作环境：',
            type: 'text',
            options: [],
          },
        ]);
      }
    };
    
    fetchQuestions();
  }, [id]);

  // 处理添加新选项
  const handleAddOption = () => {
    setNewQuestion({
      ...newQuestion,
      options: [...newQuestion.options, { _id: (newQuestion.options.length + 1).toString(), text: '', score: 0 }],
    });
  };

  // 处理添加新题目
  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    // 这里只是本地预览，实际需要调用API添加题目
    const mockQuestion: Question = {
      _id: `temp-${Date.now()}`,
      ...newQuestion,
      options: newQuestion.options.map(opt => ({ ...opt, _id: opt._id }))
    };
    setMockQuestions([...mockQuestions, mockQuestion]);
    setNewQuestion({ text: '', type: 'single', options: [{ _id: '1', text: '', score: 0 }] });
    setShowAddQuestion(false);
  };

  // 处理删除题目
  const handleDeleteQuestion = (questionId: string) => {
    setMockQuestions(mockQuestions.filter(q => q._id !== questionId));
  };

  // 显示加载状态
  if ((questions.length === 0 && mockQuestions.length === 0)) {
    return (
      <div className="min-h-screen bg-gray-50 font-sans p-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载题目数据中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans p-4">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-purple-800">题目管理</h1>
            <p className="text-gray-700 mt-1">管理问卷的题目和选项</p>
          </div>
          <div className="flex space-x-2">
            <button onClick={() => router.push('/admin/questionnaires')} className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md">
              返回问卷列表
            </button>
            {showAddQuestion && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-lg max-w-2xl w-full">
                  <h2 className="text-xl font-bold mb-4">添加新题目</h2>
                <form onSubmit={handleAddQuestion} className="space-y-4">
                  <div>
                    <label htmlFor="questionText" className="block text-sm font-medium text-gray-700 mb-1">
                      题目内容
                    </label>
                    <textarea
                      id="questionText"
                      value={newQuestion.text}
                      onChange={(e) => setNewQuestion({ ...newQuestion, text: e.target.value })}
                      rows={2}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="questionType" className="block text-sm font-medium text-gray-700 mb-1">
                      题目类型
                    </label>
                    <select
                      id="questionType"
                      value={newQuestion.type}
                      onChange={(e) => setNewQuestion({ 
                        ...newQuestion, 
                        type: e.target.value as 'single' | 'multiple' | 'text',
                        options: e.target.value === 'text' ? [] : [{ _id: '1', text: '', score: 0 }]
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="single">单选题</option>
                      <option value="multiple">多选题</option>
                      <option value="text">文本题</option>
                    </select>
                  </div>

                  {newQuestion.type !== 'text' && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">选项</h3>
                      {newQuestion.options.map((option, index) => (
                        <div key={option._id} className="flex space-x-2 mb-2">
                          <input
                            placeholder={`选项 ${index + 1}`}
                            value={option.text}
                            onChange={(e) => {
                              const updatedOptions = [...newQuestion.options];
                              updatedOptions[index].text = e.target.value;
                              setNewQuestion({ ...newQuestion, options: updatedOptions });
                            }}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                          />
                          <input
                            type="number"
                            placeholder="分数"
                            value={option.score}
                            onChange={(e) => {
                              const updatedOptions = [...newQuestion.options];
                              updatedOptions[index].score = parseInt(e.target.value) || 0;
                              setNewQuestion({ ...newQuestion, options: updatedOptions });
                            }}
                            className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                            required
                          />
                        </div>
                      ))}
                      <button onClick={handleAddOption} className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-md text-sm">
                        添加选项
                      </button>
                    </div>
                  )}

                  <div className="flex justify-end space-x-2 mt-4">
                    <button onClick={() => setShowAddQuestion(false)} className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md">
                      取消
                    </button>
                    <button type="submit" className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md">
                      添加题目
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-xl font-bold mb-4">题目列表</h2>
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-4">题目内容</th>
                <th className="text-left py-2 px-4">类型</th>
                <th className="text-left py-2 px-4">选项数量</th>
                <th className="text-left py-2 px-4">操作</th>
              </tr>
            </thead>
            <tbody>
              {(mockQuestions.length > 0 ? mockQuestions : questions).map((question) => (
                <tr key={question._id} className="border-b">
                  <td className="py-2 px-4 font-medium">{question.text}</td>
                  <td className="py-2 px-4">
                    {question.type === 'single' ? '单选题' : 
                     question.type === 'multiple' ? '多选题' : '文本题'}
                  </td>
                  <td className="py-2 px-4">{question.options.length}</td>
                  <td className="py-2 px-4">
                    <div className="flex space-x-2">
                      <button className="p-1 hover:bg-gray-100 rounded">
                        ✏️
                      </button>
                      <button
                        className="p-1 text-red-500 hover:bg-gray-100 rounded"
                        onClick={() => handleDeleteQuestion(question._id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 题目预览 */}
        <div className="bg-white rounded-lg shadow p-4 mt-8">
          <h2 className="text-xl font-bold mb-4">题目预览</h2>
            {(mockQuestions.length > 0 ? mockQuestions : questions).map((question, index) => (
              <div key={question._id} className="mb-6 p-4 border border-gray-200 rounded-md">
                <h3 className="font-medium text-lg mb-2">{index + 1}. {question.text}</h3>
                <p className="text-sm text-gray-700 mb-3">
                  {question.type === 'single' ? '单选题' : 
                   question.type === 'multiple' ? '多选题' : '文本题'}
                </p>
                {question.type !== 'text' && (
                  <ul className="list-disc pl-6">
                    {question.options.map((option) => (
                      <li key={option._id} className="mb-1">
                        {option.text} (分数: {option.score})
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
