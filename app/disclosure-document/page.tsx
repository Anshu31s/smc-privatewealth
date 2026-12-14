import { Download } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";

export const metadata = {
  title: "Disclosure Document — SMC Private Wealth",
  description: "SEBI-mandated PMS disclosure document of SMC Private Wealth.",
};

export default function DisclosureDocumentPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <AboutShell
        title="Disclosure Document"
        intro="The SEBI-mandated disclosure document for our Portfolio Management Services — investment approach, risks, fees and track record. Read it below or download the PDF."
        crumbs={[{ label: "Home", href: "/" }, { label: "Disclosure Document" }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/documents/Disclosure-Document-2024.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full bg-[#082b4c] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0e3a63]"
          >
            <Download aria-hidden className="size-4" /> Download PDF
          </a>
          <a
            href="https://www.smcprivatewealth.com/site/images/Disclosure-Document-2024.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-slate-400"
          >
            Open original
          </a>
        </div>
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
          <object
            data="/documents/Disclosure-Document-2024.pdf"
            type="application/pdf"
            aria-label="Disclosure Document 2024 PDF"
            className="h-[70vh] min-h-[480px] w-full"
          >
            <p className="p-6 text-sm leading-6 text-slate-600">
              Your browser cannot preview this PDF.{" "}
              <a href="/documents/Disclosure-Document-2024.pdf" download className="font-semibold text-[#082b4c] hover:underline">
                Download it here
              </a>
              .
            </p>
          </object>
        </div>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
