import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  caption?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  caption,
  priority = false,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#E5EFEA] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#E5EFEA] via-[#F2F4F3] to-[#DCE6E0] text-[#1C4A3A]"
        >
          <Mountain className="w-10 h-10 mb-3 opacity-70" strokeWidth={1.5} />
          <p className="font-display text-lg text-[#141A18]">{caption || alt}</p>
        </div>
      )}
    </div>
  );
}
