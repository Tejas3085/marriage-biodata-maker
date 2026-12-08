import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TemplateCard from "./TemplateCard";
import Header from "../components/SiteHeader";
import FooterPage from "../components/SiteFooter";
import { getTemplatePrice, isPremiumTemplate, PAYMENTS_ENABLED } from "../preview/premium";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "20+ Marriage Biodata Templates — Traditional, Modern & Minimal",
  description:
    "Browse 20+ free marriage biodata templates: Maroon classic, Royal blue, Floral, Minimal ivory & more. A4 print-ready, Hindi Marathi English support. Preview and use any design free.",
  alternates: { canonical: "/templates" },
  openGraph: {
    title: "Marriage Biodata Templates — 20+ Free Designs",
    description: "Traditional, modern & minimal biodata designs. A4 print-ready, free download.",
    url: "https://www.onlinefreebiodata.com/templates",
    type: "website",
  },
};

const TEMPLATES = [
  { id: 1, name: "Classic Maroon", img: "/templates/design-1.webp?v=3", tag: "Most popular" },
  { id: 2, name: "Royal Blue", img: "/templates/design-2.webp?v=3", tag: "Premium" },
  { id: 4, name: "Traditional Frame", img: "/templates/design-4.webp?v=3", tag: "Hindu" },
  { id: 5, name: "Minimal Ivory", img: "/templates/design-5.webp?v=3", tag: "Modern" },
  { id: 6, name: "Royal Border", img: "/templates/design-6.webp?v=3", tag: "Premium" },
  { id: 7, name: "Floral Grace", img: "/templates/design-7.webp?v=3", tag: "Elegant" },
  { id: 8, name: "Design 8", img: "/templates/design-8.webp?v=3", tag: "Free" },
  { id: 9, name: "Design 9", img: "/templates/design-9.webp?v=3", tag: "Free" },
  { id: 10, name: "Heritage", img: "/templates/design-10.webp?v=3", tag: "Traditional" },
  { id: 11, name: "Sophisticated", img: "/templates/design-11.webp?v=3", tag: "Modern" },
  { id: 12, name: "Classic Red", img: "/templates/design-12.webp?v=3", tag: "Auspicious" },
  { id: 13, name: "Temple Gold", img: "/templates/design-13.webp?v=3", tag: "Premium" },
  { id: 14, name: "Pastel Blessing", img: "/templates/design-14.webp?v=3", tag: "Soft" },
  { id: 15, name: "Design 15", img: "/templates/design-15.webp?v=3", tag: "Free" },
  { id: 16, name: "Design 16", img: "/templates/design-16.webp?v=3", tag: "Free" },
  { id: 17, name: "Design 17", img: "/templates/design-17.webp?v=3", tag: "Free" },
  { id: 18, name: "Design 18", img: "/templates/design-18.webp?v=3", tag: "Free" },
  { id: 19, name: "Design 19", img: "/templates/design-19.webp?v=3", tag: "Free" },
  { id: 20, name: "Design 20", img: "/templates/design-20.webp?v=3", tag: "Free" },
  { id: 21, name: "Design 21", img: "/templates/design-21.webp?v=3", tag: "Free" },
  { id: 22, name: "Design 22", img: "/templates/design-22.webp?v=3", tag: "Free" },
  { id: 23, name: "Design 23", img: "/templates/design-23.webp?v=3", tag: "Free" },
  { id: 24, name: "Design 24", img: "/templates/design-24.webp?v=3", tag: "Free" },
  { id: 25, name: "Design 25", img: "/templates/design-25.webp?v=3", tag: "Free" },
  { id: 26, name: "Design 26", img: "/templates/design-26.webp?v=3", tag: "Free" },
  { id: 27, name: "Design 27", img: "/templates/design-27.webp?v=3", tag: "Free" },
  { id: 28, name: "Design 28", img: "/templates/design-28.webp?v=3", tag: "Free" },
  { id: 29, name: "Design 29", img: "/templates/design-29.webp?v=3", tag: "Free" },
  { id: 30, name: "Design 30", img: "/templates/design-30.webp?v=3", tag: "Free" },
  { id: 31, name: "Design 31", img: "/templates/design-31.webp?v=3", tag: "Free" },
  { id: 32, name: "Design 32", img: "/templates/design-32.webp?v=3", tag: "Free" },
  { id: 33, name: "Design 33", img: "/templates/design-33.webp?v=4", tag: "Free" },
  { id: 34, name: "Design 34", img: "/templates/design-34.webp?v=3", tag: "Free" },
  { id: 36, name: "Royal Maroon", img: "/templates/design-36.webp?v=3", tag: "Free" },
  { id: 37, name: "Golden Mandala", img: "/templates/design-37.webp?v=3", tag: "Free" },
  { id: 38, name: "Navy Gold Heritage", img: "/templates/design-38.webp?v=1", tag: "Free" },
];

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
          Preview every design before choosing. Free designs download at no cost; selected premium designs are ₹49 each, one-time. All are formatted for A4 printing and sharing.
        </p>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {TEMPLATES.map((t) => {
            const paid = PAYMENTS_ENABLED && isPremiumTemplate(t.id);
            return (
              <TemplateCard
                key={t.id}
                t={{ ...t, tag: paid ? `₹${getTemplatePrice(t.id)} · Premium` : "Free" }}
                premium={paid}
              />
            );
          })}
        </div>
        <div className="mt-10 rounded-2xl bg-slate-50 border border-slate-200 p-6 md:p-8 max-w-3xl">
          <h2 className="text-xl font-semibold tracking-tight">How to choose the right template</h2>
          <ul className="mt-3 space-y-2 text-[14.5px] text-slate-600 leading-relaxed list-disc pl-5">
            <li><strong className="text-slate-900">Traditional families:</strong> Classic Maroon, Temple Gold or Royal Border — familiar, respectful layouts.</li>
            <li><strong className="text-slate-900">Modern profiles:</strong> Minimal Ivory or Sophisticated — clean type, generous whitespace.</li>
            <li><strong className="text-slate-900">Printing:</strong> all designs export at high resolution for A4; darker borders use more ink — choose Ivory to save ink.</li>
          </ul>
          <Link href="/guide" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-emerald-800 hover:underline">Read the full biodata guide <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>
      <FooterPage />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Marriage Biodata Templates", description: "20+ free marriage biodata templates in Hindi, Marathi and English.", url: "https://www.onlinefreebiodata.com/templates" }) }} />
    </main>
  );
}
