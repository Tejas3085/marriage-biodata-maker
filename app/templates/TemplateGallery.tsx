"use client";

import { useMemo, useState } from "react";
import TemplateCard from "./TemplateCard";
import { getTemplatePrice, isPremiumTemplate, PAYMENTS_ENABLED, PREMIUM_PRICE_INR } from "../preview/premium";

type TemplateItem = { id: number; name: string; img: string; category: string };
type Availability = "All" | "Free" | "Premium";

const CATEGORIES = ["All styles", "Traditional", "Floral", "Minimal", "Modern", "Classic"] as const;

export default function TemplateGallery({ templates }: { templates: TemplateItem[] }) {
  const [availability, setAvailability] = useState<Availability>("All");
  const [category, setCategory] = useState<string>("All styles");
  const visibleTemplates = useMemo(() => templates.filter((template) => {
    const premium = PAYMENTS_ENABLED && isPremiumTemplate(template.id);
    return (availability === "All" || (availability === "Premium") === premium)
      && (category === "All styles" || template.category === category);
  }), [availability, category, templates]);

  const chipClass = (selected: boolean) => `shrink-0 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700 ${selected ? "border-slate-800 bg-slate-800 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"}`;

  return (
    <>
      <div className="mt-7 space-y-3" aria-label="Template filters">
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by price">
          {((PAYMENTS_ENABLED ? ["All", "Free", "Premium"] : ["All", "Free"]) as Availability[]).map((filter) => (
            <button key={filter} type="button" className={chipClass(availability === filter)} aria-pressed={availability === filter} onClick={() => setAvailability(filter)}>
              {filter === "Premium" ? `Premium · ₹${PREMIUM_PRICE_INR}` : filter}
            </button>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by style">
          {CATEGORIES.map((filter) => (
            <button key={filter} type="button" className={chipClass(category === filter)} aria-pressed={category === filter} onClick={() => setCategory(filter)}>{filter}</button>
          ))}
        </div>
      </div>
      <div className="mt-3 mb-3 flex items-center justify-between text-[13px] text-slate-500" aria-live="polite">
        <span>{visibleTemplates.length} of {templates.length} designs</span>
        {(availability !== "All" || category !== "All styles") && (
          <button type="button" className="font-semibold text-slate-700 underline underline-offset-2" onClick={() => { setAvailability("All"); setCategory("All styles"); }}>Clear filters</button>
        )}
      </div>
      {visibleTemplates.length ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {visibleTemplates.map((template) => {
            const premium = PAYMENTS_ENABLED && isPremiumTemplate(template.id);
            return <TemplateCard key={template.id} t={{ ...template, tag: premium ? `₹${getTemplatePrice(template.id)} · Premium` : "Free" }} premium={premium} />;
          })}
        </div>
      ) : (
        <p className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-8 text-center text-sm text-slate-600">No designs match these filters.</p>
      )}
    </>
  );
}
