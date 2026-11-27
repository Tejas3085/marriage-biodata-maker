import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout Test Page",
  description: "Internal test page for the payment integration.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function CheckoutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
