"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/data/content";
import { Icon } from "./Icons";

type Variant = "footer" | "card";

/**
 * Renders profile social icon links with live-synced bilingual aria-labels
 * that update whenever <html lang> switches between English and Arabic.
 */
export function SocialLinks({
  variant = "card",
  className = "",
}: {
  variant?: Variant;
  className?: string;
}) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const sync = () => {
      const isAr = document.documentElement.lang === "ar";
      const anchors = list.querySelectorAll<HTMLAnchorElement>("a[data-ar]");
      anchors.forEach((a) => {
        const next = isAr ? a.dataset.ar : a.dataset.en;
        if (next) a.setAttribute("aria-label", next);
      });
    };
    sync();

    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    return () => mo.disconnect();
  }, []);

  const btnClass =
    variant === "footer"
      ? "social-btn grid h-10 w-10 place-items-center rounded-full border border-line"
      : "social-btn grid h-12 w-12 place-items-center rounded-xl border border-line bg-surface";
  const iconSize = variant === "footer" ? 18 : 20;

  return (
    <ul ref={listRef} className={`flex flex-wrap gap-3 ${className}`.trim()}>
      {profile.links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={l.label.en}
            data-en={l.label.en}
            data-ar={l.label.ar}
            className={btnClass}
          >
            <Icon name={l.kind} size={iconSize} />
          </a>
        </li>
      ))}
    </ul>
  );
}
