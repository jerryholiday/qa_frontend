'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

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
  questions: Question[];
}

interface Answer {
  questionId: string | number;
  optionIds: Array<string | number>;
}

const TestTakeContent = ({ test }: { test: Test }) => {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = test.questions[currentQuestionIndex];

  // 获取问题ID（确保有值）
  const getQuestionId = (question: Question): string | number => {
    return (question._id || question.id) as string | number;
  };

  // 获取选项ID（确保有值）
  const getOptionId = (option: Option): string | number => {
    return (option._id || option.id) as string | number;
  };

  // 保存答案
  const saveAnswer = (optionId: string | number) => {
    const questionId = getQuestionId(currentQuestion);
    const existingAnswerIndex = answers.findIndex(a => a.questionId === questionId);
    let newAnswers;

    if (existingAnswerIndex >= 0) {
      // 更新现有答案
      newAnswers = [...answers];
      newAnswers[existingAnswerIndex] = {
        questionId: questionId,
        optionIds: [optionId]
      };
    } else {
      // 添加新答案
      newAnswers = [...answers, {
        questionId: questionId,
        optionIds: [optionId]
      }];
    }

    setAnswers(newAnswers);
  };

  // 获取当前问题的选中答案
  const getSelectedOptionId = () => {
    const questionId = getQuestionId(currentQuestion);
    const answer = answers.find(a => a.questionId === questionId);
    return answer ? answer.optionIds[0] : null;
  };

  // 下一题
  const handleNext = () => {
    if (currentQuestionIndex < test.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  // 上一题
  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  // 提交测试
  const handleSubmit = () => {
    setIsSubmitting(true);
    
    // 计算得分
    const totalScore = answers.reduce((sum, answer) => {
      const question = test.questions.find(q => getQuestionId(q) === answer.questionId);
      if (question && answer.optionIds.length > 0) {
        const option = question.options.find(o => getOptionId(o) === answer.optionIds[0]);
        if (option) {
          return sum + option.value;
        }
      }
      return sum;
    }, 0);

    // 模拟提交延迟
    setTimeout(() => {
      setIsSubmitting(false);
      // 跳转到结果页面，传递测试ID和得分
      router.push(`/results/${test._id}?score=${totalScore}`);
    }, 1500);
  };

  // 计算进度百分比
  const progressPercentage = ((currentQuestionIndex + 1) / test.questions.length) * 100;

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
          {/* 进度条 */}
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="text-lg font-semibold text-gray-900">
                问题 {currentQuestionIndex + 1} / {test.questions.length}
              </div>
              <div className="text-sm text-purple-600 font-medium">
                {Math.round(progressPercentage)}%
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-purple-600 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* 问题内容 */}
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">{currentQuestion.text}</h2>

            <div className="space-y-4">
              {currentQuestion.options.map(option => {
                const optionId = getOptionId(option);
                return (
                  <label 
                    key={optionId}
                    className="flex items-center p-4 border rounded-lg cursor-pointer transition-colors hover:bg-purple-50"
                  >
                    <input
                      type={currentQuestion.type}
                      name={`question-${getQuestionId(currentQuestion)}`}
                      value={optionId}
                      checked={getSelectedOptionId() === optionId}
                      onChange={() => saveAnswer(optionId)}
                      className="w-5 h-5 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                    />
                    <span className="ml-3 text-lg text-gray-700">{option.text}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* 导航按钮 */}
          <div className="flex justify-between items-center p-8 border-t">
            <button
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-2 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              上一题
            </button>

            {currentQuestionIndex === test.questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-12 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md hover:shadow-lg"
              >
                {isSubmitting ? '提交中...' : '提交测试'}
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={getSelectedOptionId() === null}
                className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-12 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md hover:shadow-lg"
              >
                下一题
              </button>
            )}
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

export default TestTakeContent;