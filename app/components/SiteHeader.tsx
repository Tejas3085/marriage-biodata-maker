"use client";

import { useEffect, useState, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LANGUAGES, useLanguageContext, type LanguageCode } from "../hooks/useLanguage";
import { ChevronDown, Check, Globe, Menu, X } from "lucide-react";

export default function SiteHeader() {
    const { language, setLanguage } = useLanguageContext();
    const router = useRouter();
    const pathname = usePathname();
    const isHome = pathname === "/";
    const [showLangMenu, setShowLangMenu] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [lastSelectedLang, setLastSelectedLang] = useState("");
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => setMounted(true), []);

    useEffect(() => {
        if (!showMobileMenu) return;
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setShowMobileMenu(false);
        };
        document.addEventListener("keydown", closeOnEscape);
        return () => document.removeEventListener("keydown", closeOnEscape);
    }, [showMobileMenu]);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setShowLangMenu(false);
            }
        }
        if (showLangMenu) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showLangMenu]);

    const handleLanguageChange = (code: LanguageCode) => {
        if (code === language) {
            setShowLangMenu(false);
            return;
        }
        setLanguage(code);
        setLastSelectedLang(code);
        setShowLangMenu(false);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 1800);
    };

    const getToastMessage = () => {
        switch (lastSelectedLang) {
            case "mr":
                return "मराठी निवडली — चला तुमचा बायोडाटा तयार करूया.";
            case "hi":
                return "हिंदी चुनी गई — चलिए अपना बायोडाटा बनाते हैं।";
            default:
                return "English selected — you're ready to create your biodata.";
        }
    };

    const scrollTo = (id: string) => {
        setShowMobileMenu(false);
        // Section ids live on the homepage — from any other page, go home first.
        if (isHome) {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
            router.push(`/#${id}`);
        }
    };

    const goHome = () => {
        setShowMobileMenu(false);
        if (isHome) {
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
            router.push("/");
        }
    };

    return (
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
            {/* thin top accent */}
            <div className="h-[2px] w-full bg-gradient-to-r from-emerald-700 via-emerald-600 to-amber-500" />
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="h-[68px] flex items-center justify-between gap-4">

                    {/* LEFT — Brand */}
                    <button onClick={goHome} className="flex items-center gap-3 text-left group" aria-label="Go to homepage">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-700 text-white shadow-sm group-hover:bg-emerald-800 transition-colors">
                            <span className="font-display text-xl leading-none pt-[2px]">श्री</span>
                        </div>
                        <div className="hidden sm:flex flex-col leading-none">
                            <span className="text-[15px] lg:text-[17px] font-semibold tracking-tight text-slate-900">
                                Biodata Maker
                            </span>
                            <span className="text-xs font-medium tracking-[0.14em] uppercase text-slate-500 mt-1">
                                Marriage • Free • Premium
                            </span>
                        </div>
                    </button>

                    {/* CENTER — Nav (desktop) */}
                    <nav className="hidden md:flex items-center gap-1 text-[14px] font-medium text-slate-600">
                        <button onClick={() => scrollTo("templates")} className="px-3.5 py-2 rounded-lg hover:text-slate-900 hover:bg-slate-100 transition">Templates</button>
                        <button onClick={() => scrollTo("how-it-works")} className="px-3.5 py-2 rounded-lg hover:text-slate-900 hover:bg-slate-100 transition">How it works</button>
                        <button onClick={() => scrollTo("why-us")} className="px-3.5 py-2 rounded-lg hover:text-slate-900 hover:bg-slate-100 transition">Why us</button>
                        <button onClick={() => scrollTo("create")} className="px-3.5 py-2 rounded-lg hover:text-slate-900 hover:bg-slate-100 transition">Create</button>
                    </nav>

                    {/* RIGHT */}
                    <div className="flex items-center gap-2.5">
                        <div className="relative" ref={menuRef}>
                            <button
                                onClick={() => setShowLangMenu(!showLangMenu)}
                                className="h-12 px-2.5 sm:px-3.5 rounded-full text-[13.5px] font-medium bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition flex items-center gap-2 text-slate-700"
                                aria-label="Choose biodata language"
                                aria-haspopup="listbox"
                                aria-expanded={showLangMenu}
                            >
                                <Globe className="w-4 h-4 text-slate-500" />
                                {mounted ? (
                                    <span>{LANGUAGES.find((l) => l.code === language)?.label}</span>
                                ) : (
                                    <span className="w-12 h-4 bg-slate-100 animate-pulse rounded" />
                                )}
                                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${showLangMenu ? "rotate-180" : ""}`} />
                            </button>

                            {showLangMenu && (
                                <div className="fixed inset-x-3 top-[76px] z-50 grid grid-cols-1 gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-[280px] sm:grid-cols-2 sm:gap-0.5 sm:rounded-xl sm:p-1.5 sm:shadow-lg" role="listbox" aria-label="Choose biodata language">
                                    <p className="px-3 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400 sm:col-span-2">Biodata language</p>
                                    {LANGUAGES.map((l) => {
                                        const active = language === l.code;
                                        return (
                                            <button
                                                key={l.code}
                                                onClick={() => handleLanguageChange(l.code)}
                                                role="option"
                                                aria-selected={active}
                                                className={`min-h-12 text-left px-3 py-2.5 rounded-xl transition sm:min-h-0 sm:rounded-lg sm:py-2 ${active
                                                        ? "bg-emerald-50 text-emerald-800"
                                                        : "hover:bg-slate-50 text-slate-700"
                                                    }`}
                                            >
                                                <span className="flex items-center justify-between gap-1">
                                                    <span className={`block text-[13.5px] leading-tight ${active ? "font-semibold" : "font-medium"}`}>{l.label}</span>
                                                    {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                                                </span>
                                                <span className="block text-[11px] leading-tight text-slate-400 mt-0.5">{l.name}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        <button
                            onClick={() => scrollTo("create")}
                            className="inline-flex h-10 sm:h-12 items-center px-3 sm:px-5 rounded-full bg-emerald-700 text-white text-[12px] sm:text-[13.5px] font-semibold hover:bg-emerald-800 transition-colors shadow-sm"
                        >
                            <span className="sm:hidden">Create</span>
                            <span className="hidden sm:inline">Create Free</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setShowLangMenu(false);
                                setShowMobileMenu((open) => !open);
                            }}
                            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
                            aria-label={showMobileMenu ? "Close navigation menu" : "Open navigation menu"}
                            aria-expanded={showMobileMenu}
                            aria-controls="mobile-navigation"
                        >
                            {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {showMobileMenu && (
                <nav id="mobile-navigation" aria-label="Mobile navigation" className="md:hidden border-t border-slate-200 bg-white px-4 py-3 shadow-lg">
                    <div className="mx-auto max-w-7xl grid gap-1">
                        {[
                            ["Templates", "templates"],
                            ["How it works", "how-it-works"],
                            ["Why us", "why-us"],
                            ["Create your biodata", "create"],
                        ].map(([label, section]) => (
                            <button
                                key={section}
                                type="button"
                                onClick={() => scrollTo(section)}
                                className="w-full rounded-lg px-3 py-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50"
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </nav>
            )}

            {showToast && (
                <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[9999] px-4 w-full flex justify-center pointer-events-none">
                    <div className="bg-emerald-800 text-white py-2.5 px-5 rounded-full shadow-lg flex items-center gap-2.5 w-fit max-w-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <p className="text-[13px] font-medium">
                            {getToastMessage()}
                        </p>
                    </div>
                </div>
            )}
        </header>
    );
}
