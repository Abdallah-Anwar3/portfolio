import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { altText, profile, projects, SITE_URL, ui } from "@/data/content";
import { BackToTop } from "@/components/BackToTop";
import { BilingualImage } from "@/components/BilingualImage";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icons";
import { ProjectCover } from "@/components/ProjectCover";
import { Reveal } from "@/components/Reveal";
import { Paragraphs, T } from "@/components/T";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};

  const url = `/projects/${p.slug}`;
  const cover = p.cover;
  const coverShot =
    cover.type === "image"
      ? p.shots.find((s) => s.src === cover.src) ?? p.shots[0]
      : undefined;
  const ogImages =
    cover.type === "image"
      ? [
          {
            url: cover.src,
            width: cover.width,
            height: cover.height,
            alt: altText(coverShot?.alt, p.title.en),
          },
        ]
      : [
          {
            url: "/opengraph-image.png",
            width: 1200,
            height: 630,
            alt: `${p.title.en} | ${profile.name.en}`,
          },
        ];

  return {
    title: p.title.en,
    description: p.tagline.en,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${p.title.en} | ${profile.name.en}`,
      description: p.tagline.en,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.title.en} | ${profile.name.en}`,
      description: p.tagline.en,
      images: ogImages.map((img) => img.url),
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  const index = projects.findIndex((x) => x.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const projectUrl = `${SITE_URL}/projects/${p.slug}`;
  const coverImage =
    p.cover.type === "image"
      ? `${SITE_URL}${p.cover.src}`
      : `${SITE_URL}/opengraph-image.png`;

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: p.title.en,
        alternateName: p.title.ar !== p.title.en ? p.title.ar : undefined,
        description: p.tagline.en,
        url: p.live ?? projectUrl,
        mainEntityOfPage: projectUrl,
        image: coverImage,
        applicationCategory: "WebApplication",
        operatingSystem: "Any",
        dateCreated: p.year,
        keywords: p.stack.join(", "),
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: profile.name.en,
          url: SITE_URL,
        },
        ...(p.repo ? { sameAs: [p.repo] } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: p.title.en,
            item: projectUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main id="main-content" className="hero-bg mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline underline-offset-4"
        >
          <Icon name="arrowRight" size={16} className="-scale-x-100 rtl:scale-x-100" />
          <T v={ui.allProjects} />
        </Link>

        <div>
          <h1 className="grad-text tight mt-8 pb-2 text-4xl font-extrabold sm:text-6xl lg:text-7xl">
            <T v={p.title} />
          </h1>
          <p className="mt-3 max-w-[44ch] text-xl sm:text-2xl">
            <T v={p.tagline} />
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {p.live ? (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-grad inline-flex items-center gap-2 rounded-xl px-7 py-3 font-medium"
            >
              <Icon name="eye" size={18} />
              <T v={ui.projects.liveDemo} />
            </a>
          ) : null}
          {p.repo ? (
            <a
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-7 py-3 font-medium transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Icon name="github" size={18} />
              <T v={ui.projects.source} />
            </a>
          ) : null}
        </div>

        <Reveal delay={100}>
          <dl className="mt-14 grid gap-6 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <dt className="text-sm text-muted">
                <T v={ui.meta.role} />
              </dt>
              <dd className="mt-1 font-medium">
                <T v={p.role} />
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm text-muted">
                <T v={ui.meta.year} />
              </dt>
              <dd className="mt-1 font-medium">
                {p.year}
                {p.status ? (
                  <>
                    {" "}
                    <span aria-hidden="true">/</span> <T v={p.status} />
                  </>
                ) : null}
              </dd>
            </div>
            <div className="sm:col-span-7">
              <dt className="text-sm text-muted">
                <T v={ui.meta.stack} />
              </dt>
              <dd className="mt-1 font-medium" dir="ltr" style={{ unicodeBidi: "plaintext" }}>
                {p.stack.join(", ")}
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal className="mt-12 flex max-w-[62ch] flex-col gap-5 text-lg">
          <Paragraphs v={p.description} />
        </Reveal>

        <div className="mt-16 flex flex-col gap-14">
          {p.shots.length > 0 ? (
            p.shots.map((s, i) => (
              <Reveal as="figure" key={s.src}>
                <div className="overflow-hidden rounded-2xl border border-line bg-surface">
                  <BilingualImage
                    src={s.src}
                    width={s.width}
                    height={s.height}
                    alt={s.alt}
                    preload={i === 0}
                    sizes="(min-width: 1152px) 1088px, 94vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-muted">
                  <T v={s.caption} />
                </figcaption>
              </Reveal>
            ))
          ) : (
            <Reveal>
              <div className="overflow-hidden rounded-2xl border border-line">
                <ProjectCover
                  project={p}
                  sizes="(min-width: 1152px) 1088px, 94vw"
                  large
                />
              </div>
            </Reveal>
          )}
        </div>

        <Reveal className="mt-24 border-t border-line pt-8">
          <Link href={`/projects/${next.slug}`} className="group inline-block">
            <span className="text-sm text-muted">
              <T v={ui.nextProject} />
            </span>
            <span className="tight mt-1 block text-3xl font-bold group-hover:text-accent sm:text-5xl">
              <T v={next.title} />
            </span>
          </Link>
        </Reveal>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
