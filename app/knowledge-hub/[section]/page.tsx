import { notFound } from 'next/navigation';
import { HubPage } from '@/components/knowledge-hub';
import { hubSections } from '@/lib/knowledge-hub';

export function generateStaticParams() { return hubSections.map(({ slug }) => ({ section: slug })); }
export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const item = hubSections.find((item) => item.slug === section);
  return { title: `${item?.label ?? 'Knowledge Hub'} | SMC Private Wealth`, description: item?.description };
}
export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!hubSections.some((item) => item.slug === section)) notFound();
  return <HubPage section={section} />;
}
