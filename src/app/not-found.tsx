import Link from "next/link";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { T } from "@/components/T";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto max-w-6xl px-5 py-32 text-center sm:px-8">
        <p className="grad-text text-7xl font-extrabold">404</p>
        <h1 className="mt-6 text-3xl font-bold">
          <T v={{ en: "This page does not exist", ar: "هذه الصفحة غير موجودة" }} />
        </h1>
        <p className="mx-auto mt-4 max-w-[44ch] text-muted">
          <T
            v={{
              en: "The link may be wrong, or the page may have moved.",
              ar: "ربما الرابط غير صحيح، أو تم نقل الصفحة.",
            }}
          />
        </p>
        <Link href="/" className="btn-grad mt-10 inline-block rounded-xl px-8 py-3 font-medium">
          <T v={{ en: "Back to home", ar: "العودة للرئيسية" }} />
        </Link>
      </main>
      <Footer />
    </>
  );
}
