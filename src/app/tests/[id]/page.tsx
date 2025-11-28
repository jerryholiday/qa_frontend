import { notFound } from 'next/navigation';
import TestDetailContent, { Test } from '@/app/components/TestDetailContent';

// 模拟测试数据
const mockTests: Record<number, Test> = {
  1: {
    id: 1,
    title: 'MBTI性格测试',
    description: '了解你的MBTI性格类型，探索职业发展方向。MBTI（迈尔斯-布里格斯类型指标）是一种广泛使用的人格测评工具，基于卡尔·荣格的心理学理论，帮助人们了解自己的认知方式和行为倾向。',
    questions: [
      {
        id: 1,
        text: '在社交场合中，你更倾向于：',
        type: 'radio',
        options: [
          { id: 1, text: '主动与他人交流', value: 10 },
          { id: 2, text: '等待他人主动交流', value: 0 },
        ],
      },
      {
        id: 2,
        text: '做决定时，你更依赖：',
        type: 'radio',
        options: [
          { id: 3, text: '理性分析和逻辑', value: 10 },
          { id: 4, text: '直觉和个人感受', value: 0 },
        ],
      },
      {
        id: 3,
        text: '你更喜欢哪种工作环境：',
        type: 'radio',
        options: [
          { id: 5, text: '有明确的规则和结构', value: 10 },
          { id: 6, text: '灵活自由，充满变化', value: 0 },
        ],
      },
    ],
  },
  2: {
    id: 2,
    title: '大五人格测试',
    description: '从五个维度评估你的人格特质。大五人格模型（Five-Factor Model）是现代心理学中最广泛接受的人格理论之一，包括开放性、责任心、外向性、宜人性和神经质五个核心维度。',
    questions: [
      {
        id: 4,
        text: '你喜欢尝试新事物和新体验吗？',
        type: 'radio',
        options: [
          { id: 7, text: '非常喜欢', value: 10 },
          { id: 8, text: '一般般', value: 5 },
          { id: 9, text: '不太喜欢', value: 0 },
        ],
      },
      {
        id: 5,
        text: '你是一个有组织、有条理的人吗？',
        type: 'radio',
        options: [
          { id: 10, text: '是的，非常有条理', value: 10 },
          { id: 11, text: '有时候是', value: 5 },
          { id: 12, text: '不是，比较随意', value: 0 },
        ],
      },
    ],
  },
};

// 服务器组件，处理动态参数和数据获取
export default async function TestDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const parsedId = parseInt(id);

  // 在实际应用中，这里应该从后端API获取测试详情
  // const res = await fetch(`http://localhost:3001/api/questionnaires/${parsedId}`);
  // if (!res.ok) notFound();
  // const test = await res.json();

  const test = mockTests[parsedId];
  if (!test) notFound();

  return (
    <TestDetailContent test={test} />
  );
}
