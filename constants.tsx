
import { Service, PortfolioItem, Testimonial } from './types';

export const COLORS = {
  primary: '#FF8A00',
  secondary: '#1E1E1E',
  background: '#FFFFFF',
  text: '#333333',
};

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Poster Design',
    description: 'Bespoke posters for any occasion, from corporate events to indie film festivals.',
    icon: 'Poster',
  },
  {
    id: 's2',
    title: 'Social Media Creatives',
    description: 'High-impact graphics designed to stop the scroll and drive engagement.',
    icon: 'Share',
  },
  {
    id: 's3',
    title: 'Banner & Flex Design',
    description: 'Large-scale prints that maintain clarity and command attention in any space.',
    icon: 'Maximize',
  },
  {
    id: 's4',
    title: 'Digital Ads Creatives',
    description: 'Optimized visual assets for Google Ads, Meta, and LinkedIn campaigns.',
    icon: 'Zap',
  },
  {
    id: 's5',
    title: 'Branding & Logo Design',
    description: 'Comprehensive visual identity systems that tell your brand story.',
    icon: 'Target',
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'p1',
    category: 'Event',
    title: 'Modern Jazz Festival 2024',
    imageUrl: 'https://picsum.photos/seed/jazz/800/1000',
  },
  {
    id: 'p2',
    category: 'Business',
    title: 'Fintech Summit Promotion',
    imageUrl: 'https://picsum.photos/seed/fintech/800/1000',
  },
  {
    id: 'p3',
    category: 'Social Media',
    title: 'Urban Wear Campaign',
    imageUrl: 'https://picsum.photos/seed/urban/800/1000',
  },
  {
    id: 'p4',
    category: 'Branding',
    title: 'E-Luminate Series',
    imageUrl: 'https://picsum.photos/seed/brand/800/1000',
  },
  {
    id: 'p5',
    category: 'Creative',
    title: 'Minimalist Architecture Exhibit',
    imageUrl: 'https://picsum.photos/seed/arch/800/1000',
  },
  {
    id: 'p6',
    category: 'Digital Ads',
    title: 'CloudSaaS Banner Ad',
    imageUrl: 'https://picsum.photos/seed/saas/800/1000',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    role: 'Marketing Director, TechFlow',
    content: 'The team at Visionary Posters delivered exactly what we needed for our product launch. Their attention to detail and color theory is unmatched.',
    avatar: 'https://picsum.photos/seed/user1/100/100',
  },
  {
    id: 't2',
    name: 'Marcus Chen',
    role: 'Founder, Urban Eats',
    content: 'Fast, professional, and incredibly creative. They turned a vague concept into a stunning poster that brought hundreds to our opening night.',
    avatar: 'https://picsum.photos/seed/user2/100/100',
  },
  {
    id: 't3',
    name: 'Elena Rodriguez',
    role: 'Event Organizer, ArtVibe',
    content: 'We have worked with many designers, but Visionary always brings something fresh to the table. Highly recommended for any serious business.',
    avatar: 'https://picsum.photos/seed/user3/100/100',
  }
];
