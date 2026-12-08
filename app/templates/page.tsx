import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TemplateGallery from "./TemplateGallery";
import Header from "../components/SiteHeader";
import FooterPage from "../components/SiteFooter";
import { PAYMENTS_ENABLED, PREMIUM_PRICE_INR, WATERMARK_REMOVAL_PRICE_INR } from "../preview/premium";
import { TEMPLATE_CATEGORIES, TEMPLATE_NAMES } from "../preview/templateCatalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "36 Marriage Biodata Templates — Traditional, Modern & Minimal",
  description:
    "Browse 36 marriage biodata templates in traditional, modern, floral and minimal styles. Free designs, premium options, A4 print-ready, with Hindi, Marathi and English support.",
  alternates: { canonical: "/templates" },
  openGraph: {
    title: "Marriage Biodata Templates — 36 Designs",
    description: "Traditional, modern, floral and minimal biodata designs. A4 print-ready with free and premium options.",
    url: "https://www.onlinefreebiodata.com/templates",
    type: "website",
  },
};

const TEMPLATE_IDS = [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 36, 37, 38];
const IMAGE_VERSION_OVERRIDES: Record<number, number> = { 33: 4, 38: 1 };
const TEMPLATES = TEMPLATE_IDS.map((id) => ({
  id,
  name: TEMPLATE_NAMES[id],
  category: TEMPLATE_CATEGORIES[id],
  img: `/templates/design-${id}.webp?v=${IMAGE_VERSION_OVERRIDES[id] ?? 3}`,
}));

export default function TemplatesPage() {
  return (
    <main className="bg-white text-slate-900">
      <Header />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="text-[13px] text-slate-500 mb-4">
          <Link href="/" className="hover:text-slate-900">Home</Link> <span aria-hidden> / </span> <span className="text-slate-900 font-medium">Templates</span>
        </nav>
        <h1 className="text-3xl md:text-[40px] font-semibold tracking-tight">Marriage biodata templates</h1>
        <p className="mt-3 max-w-2xl text-slate-600 text-[15.5px] leading-relaxed">
          {PAYMENTS_ENABLED
            ? `Free designs download with a subtle repeating watermark. A one-time ₹${WATERMARK_REMOVAL_PRICE_INR} payment removes it from all free designs; premium designs are ₹${PREMIUM_PRICE_INR} each.`
            : "All designs are free to download with a subtle repeating watermark. All are formatted for A4 printing and sharing."}
        </p>
        <TemplateGallery templates={TEMPLATES} />
        <div className="mt-10 rounded-2xl bg-slate-50 border border-slate-200 p-6 md:p-8 max-w-3xl">
          <h2 className="text-xl font-semibold tracking-tight">How to choose the right template</h2>
          <ul className="mt-3 space-y-2 text-[14.5px] text-slate-600 leading-relaxed list-disc pl-5">
            <li><strong className="text-slate-900">Traditional families:</strong> Classic Maroon, Golden Heritage or Navy Gold Heritage — familiar, respectful layouts.</li>
            <li><strong className="text-slate-900">Modern profiles:</strong> Rose Elegance, Ivory Border or Minimal Deco — clean type and generous whitespace.</li>
            <li><strong className="text-slate-900">Printing:</strong> all designs export at high resolution for A4; lighter frames such as Ivory Border use less ink.</li>
          </ul>
          <Link href="/guide" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-emerald-800 hover:underline">Read the full biodata guide <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>
      <FooterPage />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Marriage Biodata Templates", description: "36 marriage biodata templates in Hindi, Marathi and English.", url: "https://www.onlinefreebiodata.com/templates" }) }} />
    </main>
  );
}
