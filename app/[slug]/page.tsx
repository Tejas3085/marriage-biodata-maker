import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingPageClient, { LandingData } from "../components/LandingPageClient";

const LANDINGS: LandingData[] = [
  {
    slug: "marathi-biodata-maker",
    lang: "mr",
    h1: "Marathi Biodata Maker — लग्नाचा बायोडाटा ५ मिनिटांत",
    title: "Marathi Biodata Maker — Free मराठी लग्न बायोडाटा",
    description: "मराठीत लग्नाचा बायोडाटा ऑनलाइन तयार करा. मोफत डिझाइन निवडा, योग्य देवनागरी अक्षरांत माहिती भरा आणि PDF किंवा PNG डाउनलोड करा. साइनअपची गरज नाही.",
    intro: "वैयक्तिक माहिती, कौटुंबिक माहिती, अपेक्षा आणि संपर्क — योग्य मराठी शब्दांसह एका पानात. फोटो अपलोड करा, टेम्पलेट निवडा आणि WhatsApp वर शेअर करा.",
    points: ["योग्य मराठी लेबल्स: वैयक्तिक माहिती, कौटुंबिक माहिती, अपेक्षा", "॥ श्री गणेशाय नमः ॥ सह पारंपरिक शीर्षक", "A4 प्रिंटसाठी HD PNG डाउनलोड", "मोबाइलवर ५ मिनिटांत तयार"],
    faq: [
      { q: "मराठी बायोडाट्यात काय लिहावे?", a: "नाव, जन्मतारीख, वय, उंची, शिक्षण, नोकरी, कुटुंब (वडील, आई, भाऊ-बहीण), अपेक्षा आणि संपर्क — प्रत्येकी एक ओळ." },
      { q: "हे मोफत आहे का?", a: "हो, मोफत डिझाइन उपलब्ध आहेत आणि सुरुवात करण्यासाठी साइनअपची गरज नाही. काही प्रीमियम डिझाइन आणि वॉटरमार्क काढण्यासाठी एकदाच शुल्क लागू शकते." },
    ],
  },
  {
    slug: "hindi-biodata-maker",
    lang: "hi",
    h1: "Hindi Biodata Maker — 5 मिनट में शादी का बायोडाटा",
    title: "Hindi Biodata Maker — Free हिन्दी विवाह बायोडाटा",
    description: "हिन्दी में शादी का बायोडाटा ऑनलाइन बनाएँ। मुफ्त डिज़ाइन चुनें, सही देवनागरी में जानकारी भरें और PDF या PNG डाउनलोड करें। साइनअप की ज़रूरत नहीं।",
    intro: "व्यक्तिगत विवरण, पारिवारिक विवरण, अपेक्षाएँ और संपर्क — सही हिन्दी शब्दों के साथ एक पेज में. फोटो लगाएँ, टेम्पलेट चुनें, WhatsApp पर भेजें.",
    points: ["सही हिन्दी लेबल: व्यक्तिगत विवरण, पारिवारिक विवरण", "॥ श्री गणेशाय नमः ॥ सहित पारंपरिक शीर्षक", "A4 प्रिंट के लिए HD PNG", "मोबाइल पर 5 मिनट में तैयार"],
    faq: [
      { q: "हिन्दी बायोडाटा में क्या लिखें?", a: "नाम, जन्मतिथि, आयु, ऊंचाई, शिक्षा, व्यवसाय, परिवार, अपेक्षाएँ और संपर्क — हर बिंदु एक पंक्ति में।" },
      { q: "क्या यह मुफ़्त है?", a: "हाँ, मुफ्त डिज़ाइन उपलब्ध हैं और शुरू करने के लिए साइनअप की ज़रूरत नहीं है। कुछ प्रीमियम डिज़ाइन और वॉटरमार्क हटाने पर एक बार शुल्क लग सकता है।" },
    ],
  },
  {
    slug: "biodata-for-marriage-girl",
    lang: "en",
    h1: "Marriage Biodata for Girls — Elegant & Respectful Format",
    title: "Biodata for Marriage (Girl) — Free Templates & Samples",
    description: "Create a graceful biodata for girls with the right format: personal, education, family & expectations. 20+ free templates, HD download.",
    intro: "A one-page profile families love: clear photo, education & occupation, family background, and 2–3 lines of partner expectations. Choose a soft, elegant design.",
    points: ["Samples for Hindu, Muslim & Christian formats", "Photo + family sections done right", "Expectations wording that sounds respectful", "Print-ready A4 + WhatsApp sharing"],
    faq: [
      { q: "What photo suits a girl's biodata?", a: "Recent, well-lit, front-facing photo in traditional or neat formal wear with a plain background. Avoid filters." },
      { q: "How long should expectations be?", a: "Two to three lines — age range, education, location. Keep it warm and open." },
    ],
  },
  {
    slug: "biodata-for-marriage-boy",
    lang: "en",
    h1: "Marriage Biodata for Boys — Professional Format",
    title: "Biodata for Marriage (Boy) — Free Templates & Samples",
    description: "Create a sharp biodata for boys: education, job, income, family & expectations in one page. 20+ free templates, HD download.",
    intro: "Highlight education, occupation and family clearly. One page, verified phone number, and a confident recent photo build instant trust.",
    points: ["Job/income shown tastefully in one line", "Family background with native place", "Partner expectations in 2–3 lines", "Dark classic or minimal modern designs"],
    faq: [
      { q: "Should income be mentioned?", a: "One line is enough (e.g. Software Engineer, ₹12 LPA, Pune). Avoid payslips or exact breakup." },
      { q: "Which template for boys?", a: "Classic Maroon or Minimal Ivory — both look professional in print and on mobile." },
    ],
  },
];

export function generateStaticParams() {
  return LANDINGS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = LANDINGS.find((x) => x.slug === slug);
  if (!l) return { title: "Not found", robots: { index: false, follow: false } };
  const languageAlternates = l.lang === "mr" || l.lang === "hi"
    ? {
        "en-IN": "https://www.onlinefreebiodata.com/",
        "hi-IN": "https://www.onlinefreebiodata.com/hindi-biodata-maker",
        "mr-IN": "https://www.onlinefreebiodata.com/marathi-biodata-maker",
        "x-default": "https://www.onlinefreebiodata.com/",
      }
    : undefined;

  return {
    title: l.title,
    description: l.description,
    alternates: {
      canonical: `/${l.slug}`,
      ...(languageAlternates ? { languages: languageAlternates } : {}),
    },
    openGraph: { title: l.title, description: l.description, url: `https://www.onlinefreebiodata.com/${l.slug}`, type: "website" },
  };
}

export default async function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = LANDINGS.find((x) => x.slug === slug);
  if (!l) notFound();
  return <LandingPageClient landing={l} />;
}
