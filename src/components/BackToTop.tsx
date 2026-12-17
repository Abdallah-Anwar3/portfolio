"use client";

import { useEffect, useState } from "react";
import { formText } from "@/data/extra";
import { Icon } from "./Icons";
import { T } from "./T";

/** Rocket button, bottom corner. Appears after scrolling down; click returns to the top. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`btn-grad fixed bottom-6 end-5 z-40 grid h-12 w-12 place-items-center rounded-full shadow-lg transition-all duration-300 hover:-translate-y-1 sm:end-8 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <span className="sr-only">
        <T v={formText.topButton} />
      </span>
      <Icon name="rocket" size={22} />
    </button>
  );
}
