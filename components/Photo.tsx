import Image from 'next/image';

type PhotoProps = {
  src: string;
  alt: string;
  className?: string;
  label?: string;
  priority?: boolean;
  sizes?: string;
};

export default function Photo({
  src,
  alt,
  className = '',
  label,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
}: PhotoProps) {
  return (
    <div className={`photo-frame ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
        className="object-cover"
      />
      {label ? <span className="photo-label">{label}</span> : null}
    </div>
  );
}
