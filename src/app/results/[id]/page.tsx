// 导入测试结果组件
import ResultContent, { TestResult } from '@/app/components/ResultContent';
import { notFound } from 'next/navigation';

// 模拟测试结果数据
const mockResults: Record<number, TestResult> = {
  1: {
    id: 1,
    testTitle: 'MBTI性格测试',
    totalScore: 30,
    resultText: 'ISTJ - 检查员型人格',
    answers: [
      { question: '在社交场合中，你更倾向于：', answer: '等待他人主动交流' },
      { question: '做决定时，你更依赖：', answer: '理性分析和逻辑' },
      { question: '你更喜欢哪种工作环境：', answer: '有明确的规则和结构' },
      { question: '你通常如何规划你的时间：', answer: '提前详细规划' },
      { question: '当遇到问题时，你更倾向于：', answer: '独立思考解决' },
    ],
    detailedAnalysis: [
      '你是一个安静、严肃、通情达理的社会坚定分子。',
      '你值得信赖，会不惜一切代价完成任务。',
      '你喜欢把事情安排得井井有条，喜欢稳定的生活方式。',
      '你注重传统和忠诚，工作努力，责任感强。',
      '你在职业选择上适合需要细心、责任感强的工作，如会计、审计、法律等。',
    ],
  },
};

export default async function ResultPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const parsedId = parseInt(id);

  // 在实际应用中，这里应该从后端API获取测试结果
  // const res = await fetch(`http://localhost:3001/api/test-results/${parsedId}`);
  // if (!res.ok) notFound();
  // const result = await res.json();

  const result = mockResults[parsedId];
  if (!result) notFound();

  return (
    <ResultContent result={result} />
  );
}
