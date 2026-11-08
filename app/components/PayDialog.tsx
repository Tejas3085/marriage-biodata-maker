"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Crown, Loader2, ShieldCheck, X } from "lucide-react";

function loadRazorpayScript(): Promise<void> {
  if (typeof window !== "undefined" && (window as any).Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Could not load payment window."));
    document.body.appendChild(script);
  });
}

export default function PayDialog({
  open,
  productType = "template",
  templateId,
  templateName,
  priceInr,
  onClose,
  onPaid,
}: {
  open: boolean;
  productType?: "template" | "watermark";
  templateId?: number;
  templateName?: string;
  priceInr: number;
  onClose: () => void;
  onPaid: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setBusy(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const startPayment = async () => {
    setBusy(true);
    setError(null);
    try {
      await loadRazorpayScript();

      const orderRes = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currency: "INR",
          receipt: productType === "watermark" ? `wm_${Date.now()}` : `tpl_${templateId}_${Date.now()}`,
          ...(productType === "watermark" ? { product: "watermark_removal" } : { templateId }),
        }),
      });
      const order = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(order.error || "Could not start payment.");
      }

      const key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || order.key_id || order.keyId;

      const rz = new (window as any).Razorpay({
        key,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "Online Free Biodata Maker",
        description: productType === "watermark" ? "Remove biodata watermark" : `Premium template — Design ${templateId}`,
        order_id: order.order_id || order.orderId,
        theme: { color: "#45675d" },
        modal: {
          ondismiss: () => {
            setBusy(false);
            setError("Payment was cancelled.");
          },
        },
        handler: async (resp: any) => {
          try {
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                order_id: resp.razorpay_order_id,
                payment_id: resp.razorpay_payment_id,
                signature: resp.razorpay_signature,
                razorpay_order_id: resp.razorpay_order_id,
                razorpay_payment_id: resp.razorpay_payment_id,
                razorpay_signature: resp.razorpay_signature,
                ...(productType === "watermark" ? { product: "watermark_removal" } : { templateId }),
              }),
            });
            const data = await verifyRes.json();
            if (!verifyRes.ok || (!data.ok && !data.success)) {
              throw new Error(data.error || "Payment verification failed.");
            }
            onPaid();
          } catch (e: any) {
            setError(e?.message || "Payment verification failed.");
            setBusy(false);
          }
        },
      });
      rz.on("payment.failed", (response: any) => {
        const errorDesc = response?.error?.description || "Payment failed. No money was charged — please try again.";
        setError(errorDesc);
        setBusy(false);
      });
      rz.open();
    } catch (e: any) {
      setError(e?.message || "Something went wrong. Please try again.");
      setBusy(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[90] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={productType === "watermark" ? "Remove biodata watermark" : "Unlock premium template"}
    >
      <button
        type="button"
        aria-label="Close payment dialog"
        onClick={() => { if (!busy) onClose(); }}
        className="fixed inset-0 bg-transparent cursor-default"
      />
      <div className="relative mx-auto mt-[8vh] mb-10 w-[calc(100%-2rem)] sm:max-w-md bg-white rounded-3xl shadow-[0_10px_30px_-12px_rgba(15,23,42,0.25)] border border-slate-100 overflow-hidden">
        <div className="bg-emerald-950 text-white px-6 pt-6 pb-5">
          <div className="flex items-start justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-300/15 border border-amber-200/30 text-amber-200 text-[11px] font-semibold uppercase tracking-[0.14em]">
              <Crown className="w-3.5 h-3.5" /> {productType === "watermark" ? "Watermark removal" : "Premium design"}
            </span>
            <button
              type="button"
              onClick={() => { if (!busy) onClose(); }}
              aria-label="Close"
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
            {productType === "watermark" ? "Download without watermark" : `Design ${templateId} — ${templateName}`}
          </h2>
          <p className="mt-1 text-[13.5px] text-white/65">
            {productType === "watermark" ? "One-time payment • removes watermark from all free designs on this device" : "One-time payment • yours forever on this device"}
          </p>
          <p className="mt-3 font-display text-4xl">₹{priceInr}</p>
        </div>

        <div className="px-6 py-5">
          <ul className="space-y-2 text-[13.5px] text-slate-600">
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" strokeWidth={3} /> HD PNG + A4 PDF downloads, no watermark</li>
            {productType === "template" && <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" strokeWidth={3} /> All your current details applied instantly</li>}
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-600 shrink-0" strokeWidth={3} /> UPI, cards &amp; netbanking accepted</li>
          </ul>

          {error && (
            <p role="alert" className="mt-4 text-[13px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={startPayment}
            disabled={busy}
            className="mt-5 w-full h-12 rounded-full bg-emerald-900 text-white text-[15px] font-semibold hover:bg-emerald-800 transition disabled:opacity-60 inline-flex items-center justify-center gap-2"
          >
            {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            {busy ? "Opening secure payment…" : `Pay ₹${priceInr} with UPI / cards`}
          </button>
          <p className="mt-3 text-center text-[12px] text-slate-500">
            Secured by Razorpay • UPI, cards &amp; netbanking accepted
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}
