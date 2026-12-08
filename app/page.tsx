import type { Metadata } from "next";
import HomePage from "./components/HomePage";

const SITE_URL = "https://www.onlinefreebiodata.com";

export const metadata: Metadata = {
  title: "Free Marriage Biodata Maker | PDF & PNG, No Signup",
  description:
    "Create a marriage biodata online with free templates. Add your details in English, Hindi or Marathi, then download a print-ready PDF or PNG—no signup required.",
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": SITE_URL,
      "hi-IN": `${SITE_URL}/hindi-biodata-maker`,
      "mr-IN": `${SITE_URL}/marathi-biodata-maker`,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    title: "Free Marriage Biodata Maker | PDF & PNG, No Signup",
    description:
      "Make a marriage biodata with traditional and modern templates. Choose English, Hindi or Marathi, then download a print-ready PDF or PNG with no signup.",
    url: SITE_URL,
    type: "website",
    images: [{ url: `${SITE_URL}/templates/design-1.webp?v=3`, width: 1200, height: 1900, alt: "Online Free Marriage Biodata Maker" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Marriage Biodata Maker | PDF & PNG, No Signup",
    description: "Free marriage biodata templates in English, Hindi and Marathi. Create online and download a print-ready PDF or PNG with no signup.",
    images: [`${SITE_URL}/templates/design-1.webp?v=3`],
  },
};

export default function Home() {
  return (
    <div>
      <HomePage />
    </div>
  );
}
