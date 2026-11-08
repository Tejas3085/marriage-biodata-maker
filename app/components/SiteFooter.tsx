import React from 'react'
import Link from 'next/link'

export default function SiteFooter() {
  return (
    <footer className="bg-[#f4f7f5] text-slate-600 border-t border-[#e1e9e4]" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr] gap-8 md:gap-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-slate-950 flex items-center justify-center">
                <span className="font-display text-lg leading-none pt-[2px]">श्री</span>
              </div>
              <div className="leading-tight">
                <p className="text-slate-900 font-semibold text-[16px] tracking-tight">Marriage Biodata Maker</p>
                <p className="text-xs uppercase tracking-[0.14em] text-slate-500 mt-0.5">Free • Private • Premium</p>
              </div>
            </div>
            <p className="mt-4 text-[13.5px] leading-relaxed max-w-xs text-slate-400">
              Create elegant, print-ready marriage biodatas in 9 Indian languages. No signup; remove the watermark from free designs for ₹30.
            </p>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">9 languages</p>
            <div className="mt-2 flex flex-wrap gap-1.5 max-w-xs">
              {["English", "हिन्दी", "मराठी", "தமிழ்", "తెలుగు", "বাংলা", "ગુજરાતી", "ಕನ್ನಡ", "ਪੰਜਾਬੀ"].map((l) => (
                <span key={l} className="px-2 py-1 rounded-md bg-white border border-[#dce6e0] text-[11px] font-medium text-slate-600">{l}</span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-slate-900 text-[13px] font-semibold uppercase tracking-[0.12em]">Popular Formats</h2>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              <li><Link href="/marathi-biodata-maker" className="hover:text-slate-900 transition">Marathi Biodata (मराठी)</Link></li>
              <li><Link href="/hindi-biodata-maker" className="hover:text-slate-900 transition">Hindi Biodata (हिन्दी)</Link></li>
              <li><Link href="/gujarati-biodata-maker" className="hover:text-slate-900 transition">Gujarati Biodata (ગુજરાતી)</Link></li>
              <li><Link href="/bengali-biodata-maker" className="hover:text-slate-900 transition">Bengali Biodata (বাংলা)</Link></li>
              <li><Link href="/biodata-for-marriage-girl" className="hover:text-slate-900 transition">Biodata for Girls</Link></li>
              <li><Link href="/biodata-for-marriage-boy" className="hover:text-slate-900 transition">Biodata for Boys</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-slate-900 text-[13px] font-semibold uppercase tracking-[0.12em]">Product</h2>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              <li><Link href="/" className="hover:text-slate-900 transition">Home</Link></li>
              <li><Link href="/#templates" className="hover:text-slate-900 transition">Templates</Link></li>
              <li><Link href="/Biodata-Form" className="hover:text-slate-900 transition">Create biodata</Link></li>
              <li><Link href="/preview" className="hover:text-slate-900 transition">Preview & download</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-slate-900 text-[13px] font-semibold uppercase tracking-[0.12em]">Resources</h2>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              <li><Link href="/guide" className="hover:text-slate-900 transition">How-to guide</Link></li>
              <li><Link href="/blog" className="hover:text-slate-900 transition">Blog</Link></li>
              <li><Link href="/examples" className="hover:text-slate-900 transition">Examples</Link></li>
              <li><Link href="/pricing" className="hover:text-slate-900 transition">Pricing</Link></li>
              <li><Link href="/contact" className="hover:text-slate-900 transition">Contact us</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-slate-900 text-[13px] font-semibold uppercase tracking-[0.12em]">Trust</h2>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              <li>Private — data stays in browser</li>
              <li>High-resolution PNG export</li>
              <li>20+ designs for every tradition</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#dce6e0] flex flex-col sm:flex-row justify-between items-center gap-3 text-[12.5px]">
          <p className="text-slate-500">© {new Date().getFullYear()} Marriage Biodata Maker. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-slate-900 transition">Privacy</Link>
            <Link href="/terms" className="hover:text-slate-900 transition">Terms</Link>
            <Link href="/refunds" className="hover:text-slate-900 transition">Refunds</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
