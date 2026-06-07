import { SizeVariant } from '@type/ui.types';
import Image from 'next/image';

interface ProfileImageProps {
  src: string;
  /** S: 40px | M: 68px | L: 160px */
  size: SizeVariant;
  alt: string;
}

export default function ProfileImage({ size, src, alt }: ProfileImageProps) {
  const imageSize: Record<SizeVariant, string> = {
    s: '40px',
    m: '68px',
    l: '160px',
  };

  return (
    <Image fill src={src} alt={alt} className="absolute object-cover" sizes={imageSize[size]} />
  );
}
