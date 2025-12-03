// 导入测试结果组件
import ResultContent from '@/app/components/ResultContent';
import { notFound } from 'next/navigation';

export default async function ResultPage({ params }: { params: { id: string } }) {
  const { id } = await params;

  // 从后端API获取真实测试结果
  const res = await fetch(`http://localhost:3001/api/test-results/${id}`);
  if (!res.ok) notFound();
  const result = await res.json();

  return (
    <ResultContent result={result} />
  );
}
