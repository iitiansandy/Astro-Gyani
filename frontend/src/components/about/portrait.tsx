import Image from "next/image";

export function PortraitPlaceholder() {
  return (
    <figure className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] border border-primary/30 bg-card">
      <Image
        src="/portrait.png"
        alt="Illustrated portrait for Astro Gyani"
        fill
        sizes="(min-width: 1024px) 320px, 80vw"
        className="object-cover"
      />
    </figure>
  );
}
