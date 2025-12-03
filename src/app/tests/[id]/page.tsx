import { notFound } from 'next/navigation';
import TestDetailContent from '@/app/components/TestDetailContent';

// 服务器组件，处理动态参数和数据获取
export default async function TestDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params;

  // 从后端API获取真实测试详情数据
  const res = await fetch(`http://localhost:3001/api/questionnaires/${id}`);
  if (!res.ok) notFound();
  const test = await res.json();

  return (
    <TestDetailContent test={test} />
  );
}
