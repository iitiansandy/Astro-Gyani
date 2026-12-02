import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/common/section";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Blog",
  description: "Notes on Vedic astrology will be published here. There are no articles yet.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Notes"
        description="Writing will appear here. There are no articles yet."
      />
      <Section>
        <div className="rounded-[1.5rem] border border-dashed border-primary/30 bg-card/40 p-8 md:p-12">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Placeholder</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            This page is ready for future essays on Vedic astrology, written in clear language. Nothing is
            published yet, and no archive is being invented.
          </p>
          <Link href="/consultation" className="mt-6 inline-flex text-sm font-medium text-primary">
            Book a consultation instead
          </Link>
        </div>
      </Section>
    </>
  );
}
