"use client";

import { useState } from "react";

type Img = { src: string; alt: string; width: number; height: number };

export default function ProductGallery({ images }: { images: Img[] }) {
  const [active, setActive] = useState(0);
  const main = images[active];
  return (
    <div className="gallery">
      <div className="gallery-main">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={main.src} alt={main.alt} width={main.width} height={main.height} />
      </div>
      {images.length > 1 && (
        <div className="gallery-thumbs" role="group" aria-label="Product photos">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              aria-pressed={i === active}
              aria-label={`Show photo ${i + 1}`}
              onClick={() => setActive(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt="" width={img.width} height={img.height} loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
