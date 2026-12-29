import { Navbar } from '@/components/navbar';
import { SiteFooter } from '@/components/site-footer';

export default function KnowledgeLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-white text-[#082b4c]"><Navbar />{children}<SiteFooter /></div>;
}
