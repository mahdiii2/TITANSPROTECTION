import Image from "next/image";

export function ImageBreak({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <section className="py-16 sm:py-18">
      <div className="container">
        <div className="hero-frame">
          <div className="relative overflow-hidden rounded-[1rem] bg-black/40">
            <div className="absolute inset-0 bg-black/35" />
            <div className="absolute inset-0 bg-[radial-gradient(900px_340px_at_70%_20%,rgba(139,92,246,0.22),transparent_55%)]" />
            <div className="relative aspect-square sm:aspect-[16/10] lg:aspect-[16/9]">
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 1120px, 1120px"
                className="object-contain object-center [filter:saturate(0.9)_contrast(1.06)_brightness(0.86)]"
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[rgba(5,5,9,0.92)]" />
          </div>
        </div>
      </div>
    </section>
  );
}

