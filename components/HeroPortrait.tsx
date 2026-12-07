"use client";

import Image from "next/image";
import { useState } from "react";

const PORTRAIT_URL =
  "https://res.cloudinary.com/dau24dmlo/image/upload/v1795713732/Daniyel_plnavd.png";

export function HeroPortrait() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <figure className="w-full max-w-[248px] rounded-xl border border-border bg-surface p-2 lg:ml-auto lg:mr-0">
      <div className="relative aspect-[422/591] w-full overflow-hidden rounded-lg bg-background">
        {imageFailed ? (
          <div
            role="img"
            aria-label="Portrait placeholder for E.T. Daniyel"
            className="flex h-full w-full flex-col items-center justify-center border border-dashed border-border-strong p-4 text-center"
          >
            <span className="font-mono text-lg font-bold tracking-tight text-forest">
              ETD
            </span>
            <span className="mt-1 text-xs font-medium text-muted">
              Portrait unavailable
            </span>
          </div>
        ) : (
          <Image
            src={PORTRAIT_URL}
            alt="Portrait of E.T. Daniyel, Senior Business Analyst at CodeVerse Lab"
            width={422}
            height={591}
            preload
            sizes="248px"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        )}
      </div>

      <figcaption className="mt-2 border-t border-border px-1 pt-2 pb-0.5">
        <p className="text-xs font-bold tracking-tight text-foreground">
          E.T. Daniyel
        </p>
        <p className="text-xs text-muted">Senior Business Analyst</p>
      </figcaption>
    </figure>
  );
}
