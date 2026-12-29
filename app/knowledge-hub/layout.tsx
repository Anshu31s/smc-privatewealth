import { Navbar } from '@/components/navbar';
import { SiteFooter } from '@/components/site-footer';

export default function KnowledgeLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#fafaf8] text-slate-900"><Navbar />{children}<SiteFooter /></div>;
}
