import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_PAGES } from "@/constants/pages.data";

interface SitePageProps {
  params: Promise<{ slug: string }>;
}

/** Only the slugs below exist; any other path is a real 404. */
export const dynamicParams = false;

/** Pre-render every static content page at build time. */
export function generateStaticParams() {
  return Object.keys(SITE_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: SitePageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = SITE_PAGES[slug];
  if (!page) return {};
  return { title: page.title, description: page.intro };
}

export default async function SitePage({ params }: SitePageProps) {
  const { slug } = await params;
  const page = SITE_PAGES[slug];
  if (!page) notFound();

  return (
    <article className="container-app max-w-2xl py-12">
      <h1 className="text-3xl font-bold sm:text-4xl">{page.title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{page.intro}</p>
      <div className="mt-8 space-y-4 leading-relaxed text-muted-foreground">
        {page.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
