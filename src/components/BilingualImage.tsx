"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef } from "react";
import type { L } from "@/data/content";

type Props = Omit<ImageProps, "alt"> & {
  alt: string | L;
};

/**
 * Wraps next/image so images with bilingual alt text (`{ en, ar }`) update their
 * DOM `alt` attribute whenever `<html lang>` toggles, without hydration mismatches.
 */
export function BilingualImage({ alt, ...props }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const initialAlt = typeof alt === "string" ? alt : alt.en;

  useEffect(() => {
    if (typeof alt === "string") return;
    const img = ref.current;
    if (!img) return;

    const sync = () => {
      img.alt = document.documentElement.lang === "ar" ? alt.ar : alt.en;
    };
    sync();

    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    return () => mo.disconnect();
  }, [alt]);

  return <Image ref={ref} {...props} alt={initialAlt} />;
}
