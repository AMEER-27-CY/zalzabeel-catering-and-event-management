import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, HeartHandshake, Leaf, ShieldCheck, Sparkles, Users } from 'lucide-react';
import Photo from '@/components/Photo';
import PageHeroBackdrop from '@/components/PageHeroBackdrop';
import { Reveal } from '@/components/MotionPrimitives';
import { siteImages } from '@/lib/images';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${siteConfig.businessName}, our hospitality values, culinary philosophy, and dedicated catering and event planning team.`,
};

const values = [
  {
    icon: HeartHandshake,
    title: 'Warm Hospitality',
    text: 'Every guest—from family elders to honoured visitors—is welcomed with genuine attentiveness and unhurried grace.',
  },
  {
    icon: Leaf,
    title: 'Fresh, Honest Ingredients',
    text: 'We prioritise seasonal produce, whole spices roasted in-house, and clean kitchen practices without shortcuts.',
  },
  {
    icon: Sparkles,
    title: 'Thoughtful Aesthetics',
    text: 'Buffets, tableware, floral backdrops, and lighting are styled to feel cohesive with the architecture of your venue.',
  },
  {
    icon: ShieldCheck,
    title: 'Disciplined Hygiene & Timing',
    text: 'Separate vegetarian and non-vegetarian preparation workflows, temperature-monitored service, and reliable schedules.',
  },
  {
    icon: Users,
    title: 'Unified Coordination',
    text: 'Kitchen chefs and event coordinators operate as one team so food service and stage moments align seamlessly.',
  },
];

const teamSlots = [
  {
    name: 'Mr. Abdul Ahad',
    role: 'Culinary Direction & Head Chef',
    description:
      'Bringing culinary creativity, kitchen leadership and a passion for exceptional flavours to every occasion.',
    details: ['Experience: 7+ Years', 'Kitchen Capacity: Up to 2500+ Guests'],
  },
  {
    name: 'Mr. Manikandan',
    role: 'Event Design & Production Lead',
    description:
      'Specialising in creative event concepts, production planning and transforming venues into memorable experiences.',
    details: ['Experience: 6+ Years', 'Event Production Capacity: Up to 3000+ Guests'],
  },
  {
    name: 'Mr. Mohamed Nafees',
    role: 'Guest Hospitality & Service Manager',
    description:
      'Focused on guest experience, hospitality coordination and seamless service throughout every celebration.',
    details: ['Experience: 5+ Years', 'Service Management Capacity: Up to 1000+ Guests.'],
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeroBackdrop
        eyebrow="Our Story"
        title={
          <>
            Hospitality is not an afterthought. It is the <em>heart of the table.</em>
          </>
        }
        description={
          <>
            {siteConfig.businessName} brings together authentic regional cuisine and calm,
            detail-oriented event management for families and organisations across{' '}
            {siteConfig.city}.
          </>
        }
      />

      <section className="wrap grid items-center gap-10 pt-8 pb-14 sm:pt-12 sm:pb-20 lg:grid-cols-2 lg:gap-16 lg:pt-16 lg:pb-28">
        <Photo
          src={siteImages.banners.aboutHero.src}
          alt={siteImages.banners.aboutHero.alt}
          label={siteImages.banners.aboutHero.label}
          className="aspect-[4/3] w-full rounded sm:aspect-auto sm:h-[440px]"
          priority
        />

        <Reveal>
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Who We Are
          </span>
          <h2 className="mt-4 text-3xl leading-tight sm:text-5xl">
            Crafted around real <em>relationships</em> &amp; regional taste.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Rooted in Ramanathapuram, {siteConfig.businessName} brings together authentic regional
            cooking and calm, coordinated event management under one roof—from traditional morning
            tiffin and banana-leaf wedding feasts to richly styled evening receptions.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            We intentionally avoid fabricated statistics or unverified awards. Instead, we invite
            every prospective host to taste our dishes, walk through our hygiene standards, and meet
            the coordinators who will stand beside them on celebration day.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact#enquiry-form" className="btn-primary">
              Meet &amp; Discuss Your Event <ArrowUpRight size={16} />
            </Link>
            <Link href="/menus" className="btn-secondary">
              View Catering Menus
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface-card)] py-20 lg:py-24">
        <div className="wrap">
          <div className="mb-12 max-w-2xl">
            <span className="eyebrow">
              <span className="eyebrow-line" />
              Core Values
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl">
              Five commitments that guide every <em>celebration.</em>
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <article
                  key={val.title}
                  className="rounded border border-[var(--line)] bg-[var(--page)] p-7"
                >
                  <Icon size={24} className="text-[var(--warm)]" />
                  <h3 className="mt-5 font-serif text-2xl text-[var(--ink)]">{val.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">{val.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-24">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              Leadership &amp; Team
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl">
              The people behind the <em>experience.</em>
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {teamSlots.map((member) => (
            <article
              key={member.role}
              className="flex flex-col rounded border border-[var(--line)] bg-[var(--surface-card)] p-6"
            >
              <span className="inline-block self-start rounded bg-[var(--surface)] px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[var(--warm)] uppercase">
                {member.role}
              </span>
              <h3 className="mt-4 font-serif text-2xl text-[var(--ink)]">{member.name}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                {member.description}
              </p>
              <ul className="mt-5 space-y-1.5 border-t border-[var(--line)] pt-4 text-xs text-[var(--ink-soft)]">
                {member.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <span className="text-[var(--warm)]">✦</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
