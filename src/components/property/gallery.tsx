"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  const next = () => setActive((a) => (a + 1) % images.length);
  const prev = () => setActive((a) => (a - 1 + images.length) % images.length);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-3">
        <div className="md:col-span-3 relative aspect-[16/10] overflow-hidden rounded-2xl">
          <Image
            src={images[active]}
            alt={alt}
            fill
            sizes="(min-width: 768px) 70vw, 100vw"
            className="object-cover"
            priority
          />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-bold text-navy-900 shadow-soft hover:bg-white"
          >
            <Maximize2 className="h-3.5 w-3.5" /> View All
          </button>
        </div>
        <div className="md:col-span-1 grid grid-cols-4 md:grid-cols-1 gap-2 md:gap-3">
          {images.slice(0, 4).map((img, i) => (
            <button
              key={img + i}
              type="button"
              onClick={() => setActive(i)}
              className={`relative aspect-[16/10] md:aspect-auto md:h-[calc((100%-2.25rem)/4)] overflow-hidden rounded-xl ring-2 transition ${
                active === i ? "ring-brand-600" : "ring-transparent hover:ring-brand-300"
              }`}
            >
              <Image src={img} alt="" fill sizes="20vw" className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Previous"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Next"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="relative w-full max-w-5xl aspect-[16/10]">
            <Image src={images[active]} alt={alt} fill className="object-contain" />
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 text-sm">
            {active + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
