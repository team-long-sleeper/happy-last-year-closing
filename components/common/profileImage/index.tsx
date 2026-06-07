'use client';

import { SizeVariant } from '@type/ui.types';
import Image from 'next/image';
import { useState } from 'react';

interface ProfileImageProps {
  src: string;
  /** S: 40px | M: 68px | L: 160px */
  size: SizeVariant;
  alt: string;
}

export default function ProfileImage({ size, src, alt }: ProfileImageProps) {
  const [isError, setIsError] = useState<boolean>(false);

  const imageSize: Record<SizeVariant, string> = {
    s: '40px',
    m: '68px',
    l: '160px',
  };

  const onError = () => {
    setIsError(true);
  };

  if (isError) {
    return <div className="size-10 bg-gray-sub rounded-full" />;
  }

  return (
    <Image
      width={40}
      height={40}
      src={src}
      alt={alt}
      className="absolute object-cover"
      sizes={imageSize[size]}
      onError={onError}
    />
  );
}
