import Image from "next/image";
import type { Project } from "@/data/content";

/** The card image for a project: a screenshot, a logo, or a typographic tile. */
export function ProjectCover({
  project,
  sizes = "(min-width: 1024px) 360px, (min-width: 768px) 48vw, 94vw",
  large = false,
}: {
  project: Project;
  sizes?: string;
  large?: boolean;
}) {
  const c = project.cover;

  if (c.type === "image") {
    return (
      <Image
        src={c.src}
        width={c.width}
        height={c.height}
        alt={project.shots[0]?.alt ?? project.title.en}
        sizes={sizes}
        className="h-auto w-full"
      />
    );
  }

  if (c.type === "logo") {
    return (
      <div
        className="grid aspect-[1600/808] place-items-center"
        style={{ background: c.background }}
      >
        <Image
          src={c.src}
          width={900}
          height={643}
          alt={`${project.title.en} logo`}
          sizes="(min-width: 1024px) 280px, 60vw"
          className="h-3/4 w-auto"
        />
      </div>
    );
  }

  const isArabic = /[\u0600-\u06FF]/.test(c.text);

  return (
    <div className="btn-grad grid aspect-[1600/808] place-items-center px-6">
      <span
        aria-hidden="true"
        lang={isArabic ? "ar" : undefined}
        dir={isArabic ? "rtl" : "ltr"}
        className={`${isArabic ? "leading-normal" : "tight"} ${
          large ? "text-6xl sm:text-8xl lg:text-9xl" : "text-5xl sm:text-6xl"
        } font-bold text-white`}
      >
        {c.text}
      </span>
    </div>
  );
}
