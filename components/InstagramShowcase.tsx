import { ArrowUpRight, Instagram } from 'lucide-react';
import Photo from './Photo';
import { siteConfig } from '@/lib/site-config';

const instagramPreviewFrames: Array<{
  src: string;
  alt: string;
  href?: string;
}> = [
  {
    src: '/images/wedding.jpeg',
    alt: 'Indian wedding mandap floral detail',
    href: 'https://www.instagram.com/p/DgE6Abht8l6/?gwpx=aHdtdGRlMGtkb2Jq',
  },
  {
    src: '/images/thali.jpg',
    alt: 'Traditional Indian festive thali arrangement',
  },
  {
    src: '/images/decor.jpeg',
    alt: 'Floral stage decor and ambient lighting setup',
  },
  {
    src: '/images/kitchen.jpg',
    alt: 'Behind-the-scenes culinary preparation in our kitchen',
  },
];

export default function InstagramShowcase() {
  return (
    <section className="border-t border-[var(--line)] bg-[var(--surface-card)] py-20">
      <div className="wrap">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              Instagram Journal
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl">
              Recent tables, flavours &amp; <em>behind-the-scenes.</em>
            </h2>
          </div>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary shrink-0"
          >
            <Instagram size={16} />
            Follow {siteConfig.instagramHandle}
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {instagramPreviewFrames.map((frame, index) => (
            <a
              key={index}
              href={frame.href || siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded border border-[var(--line)]"
              aria-label={`View visual inspiration on Instagram: ${frame.alt}`}
            >
              <Photo
                src={frame.src}
                alt={frame.alt}
                className="aspect-square w-full"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
