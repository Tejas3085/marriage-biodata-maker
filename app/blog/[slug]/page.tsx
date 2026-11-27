import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../components/SiteHeader";
import FooterPage from "../../components/SiteFooter";
import { POSTS } from "../posts";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((item) => item.slug === slug);
  if (!post) return { title: "Article not found — Biodata Blog" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://www.onlinefreebiodata.com/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = POSTS.find((item) => item.slug === slug);
  if (!post) notFound();

  const publishedDate = new Date(`${post.date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="bg-white text-slate-900">
      <Header />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-10 md:py-16">
        <nav aria-label="Breadcrumb" className="text-[13px] text-slate-500 mb-6">
          <Link href="/" className="hover:text-slate-900">Home</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/blog" className="hover:text-slate-900">Blog</Link>
          <span aria-hidden="true"> / </span>
          <span className="text-slate-900 font-medium">{post.category}</span>
        </nav>

        <header>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-800">
            {post.category} · {post.readTime} read
          </p>
          <h1 className="mt-3 text-3xl md:text-[42px] leading-tight font-semibold tracking-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-[17px] leading-relaxed text-slate-600">{post.excerpt}</p>
          <p className="mt-4 text-[12px] text-slate-500">Published {publishedDate}</p>
        </header>

        <div className="mt-9 space-y-8">
          {post.body.map((section) => (
            <section key={section.h}>
              <h2 className="text-xl font-semibold tracking-tight">{section.h}</h2>
              <div className="mt-3 space-y-3 text-[15px] leading-7 text-slate-700">
                {section.p.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-emerald-950 p-6 sm:p-8 text-white">
          <h2 className="text-xl font-semibold">Create your marriage biodata</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-white/75">
            Choose a design, add your details, then download a print-ready PNG or PDF.
          </p>
          <Link
            href="/Biodata-Form"
            className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-[14px] font-semibold text-emerald-950 hover:bg-emerald-50 transition"
          >
            Create biodata
          </Link>
        </div>

        <p className="mt-8 text-[13px] text-slate-500">
          <Link href="/blog" className="font-semibold text-emerald-800 hover:underline">← Back to all articles</Link>
        </p>
      </article>
      <FooterPage />
    </main>
  );
}
