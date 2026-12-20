import React, { useState } from 'react';
import { Server } from 'lucide-react';

interface ImageFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  surface?: 'light' | 'cream';
  caption?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function ImageFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  surface = 'cream',
  caption,
  className = '',
  imgClassName = '',
  priority = false,
}: ImageFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative overflow-hidden rounded-lg border ${aspectClass} ${
          surface === 'light'
            ? 'border-[#1B2A3D]/15 bg-[#FBF8F0]'
            : 'border-[#1B2A3D]/15 bg-[#EDE3C8]/65'
        }`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-[#1B2A3D]/70">
            <Server className="h-9 w-9 text-[#5C1F2E]" aria-hidden="true" />
            <span className="max-w-xs text-sm leading-relaxed">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[#1B2A3D]/70">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
