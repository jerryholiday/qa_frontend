import { notFound } from 'next/navigation';
import TestTakeContent from '@/app/components/TestTakeContent';

// 服务器组件，处理动态参数和数据获取
export default async function TestTakePage({ params }: { params: { id: string } }) {
  const { id } = await params;

  // 从后端API获取测试详情
  const res = await fetch(`http://localhost:3001/api/questionnaires/${id}`);
  if (!res.ok) notFound();
  const test = await res.json();

  return (
    <TestTakeContent test={test} />
  );
}
