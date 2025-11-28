import { notFound } from 'next/navigation';
import TestTakeContent, { Test } from '@/app/components/TestTakeContent';

// 定义选项类型
interface Option {
  id: number;
  text: string;
  value: number;
}

// 模拟测试数据
const mockTests: Record<number, Test> = {
  1: {
    id: 1,
    title: 'MBTI性格测试',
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
      {
        id: 4,
        text: '你通常如何规划你的时间：',
        type: 'radio',
        options: [
          { id: 7, text: '提前详细规划', value: 10 },
          { id: 8, text: '随遇而安，灵活调整', value: 0 },
        ],
      },
      {
        id: 5,
        text: '当遇到问题时，你更倾向于：',
        type: 'radio',
        options: [
          { id: 9, text: '独立思考解决', value: 10 },
          { id: 10, text: '寻求他人帮助', value: 0 },
        ],
      },
    ],
  },
  2: {
    id: 2,
    title: '大五人格测试',
    questions: [
      {
        id: 6,
        text: '你喜欢尝试新事物和新体验吗？',
        type: 'radio',
        options: [
          { id: 11, text: '非常喜欢', value: 10 },
          { id: 12, text: '一般般', value: 5 },
          { id: 13, text: '不太喜欢', value: 0 },
        ],
      },
      {
        id: 7,
        text: '你是一个有组织、有条理的人吗？',
        type: 'radio',
        options: [
          { id: 14, text: '是的，非常有条理', value: 10 },
          { id: 15, text: '有时候是', value: 5 },
          { id: 16, text: '不是，比较随意', value: 0 },
        ],
      },
    ],
  },
};

// 服务器组件，处理动态参数和数据获取
export default async function TestTakePage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const parsedId = parseInt(id);

  // 在实际应用中，这里应该从后端API获取测试详情
  // const res = await fetch(`http://localhost:3001/api/questionnaires/${parsedId}`);
  // if (!res.ok) notFound();
  // const test = await res.json();

  const test = mockTests[parsedId];
  if (!test) notFound();

  return (
    <TestTakeContent test={test} />
  );
}
