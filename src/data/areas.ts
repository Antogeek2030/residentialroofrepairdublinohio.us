export interface Area {
  slug: string;
  name: string;
  intro: string;
  highlights: string[];
}

export const areas: Area[] = [
  {
    slug: 'dublin',
    name: 'Dublin',
    intro: 'We provide residential roof repair throughout Dublin. From leak fixes and storm damage to flashing and gutter work, we help homeowners keep roofs weather-tight.',
    highlights: [
      'Local service across Dublin neighborhoods',
      'Experience with common central Ohio roofing systems',
      'Clear recommendations after every inspection',
    ],
  },
  {
    slug: 'powell',
    name: 'Powell',
    intro: 'Powell homeowners rely on us for roof leak repair, shingle replacement, and storm damage assessment. We communicate clearly and work carefully on occupied homes.',
    highlights: [
      'Coverage throughout Powell',
      'Support for both minor repairs and larger storm work',
      'Attention to matching materials when possible',
    ],
  },
  {
    slug: 'worthington',
    name: 'Worthington',
    intro: 'Worthington is part of our service area for residential roof repair. Whether you have an active leak or want a condition inspection, we respond with a practical plan.',
    highlights: [
      'Service across Worthington communities',
      'Capability with asphalt and architectural shingle roofs',
      'Flexible scheduling for homeowners',
    ],
  },
  {
    slug: 'hilliard',
    name: 'Hilliard',
    intro: 'Hilliard properties are within our service territory for roof repair and gutter work. We help homeowners address leaks, storm damage, and aging flashings.',
    highlights: [
      'Service for Hilliard residents',
      'Focus on durable, weather-tight repairs',
      'Honest assessments of repair vs. larger scope',
    ],
  },
  {
    slug: 'upper-arlington',
    name: 'Upper Arlington',
    intro: 'Upper Arlington homeowners can request roof inspections, leak repair, and flashing restoration. We bring careful evaluation to every property.',
    highlights: [
      'Coverage for Upper Arlington homes',
      'Experience with older and newer roof systems',
      'Clear communication from estimate through completion',
    ],
  },
  {
    slug: 'westerville',
    name: 'Westerville',
    intro: 'Westerville residents can count on us for residential roof repair and related gutter service. We provide practical solutions for leaks, storm damage, and maintenance.',
    highlights: [
      'Convenient service for Westerville properties',
      'Leak repair and storm damage response',
      'Respectful work on occupied homes',
    ],
  },
  {
    slug: 'delaware',
    name: 'Delaware',
    intro: 'Delaware is within our service area for residential roof repair. We help homeowners with inspections, shingle work, and flashing repairs.',
    highlights: [
      'Service for Delaware and nearby communities',
      'Support for one-time repairs and maintenance plans',
      'Practical scheduling and clear pricing',
    ],
  },
  {
    slug: 'columbus-northwest',
    name: 'Northwest Columbus',
    intro: 'Northwest Columbus homeowners can request residential roof repair including leak fixes, storm assessment, and gutter work. We extend reliable service across the Dublin region.',
    highlights: [
      'Coverage for northwest Columbus neighborhoods',
      'Range of roof repair and drainage services',
      'Focus on durable, well-documented repairs',
    ],
  },
];

export function getAreaBySlug(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}
