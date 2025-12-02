import { 
  Code, 
  Share2, 
  TrendingUp, 
  ShoppingCart, 
  Palette, 
  Zap 
} from 'lucide-react';
import { NavItem, ServiceItem, PortfolioItem, TestimonialItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    description: 'Custom, high-performance websites built with modern technologies like React, Next.js, and Tailwind CSS.',
    icon: Code,
  },
  {
    id: 'social-media',
    title: 'Social Media Management',
    description: 'Strategic content creation and community management to grow your brand presence across all major platforms.',
    icon: Share2,
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Data-driven SEO, PPC, and email marketing campaigns designed to convert leads into loyal customers.',
    icon: TrendingUp,
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Solutions',
    description: 'Scalable online stores with seamless payment integration, inventory management, and user-friendly checkout flows.',
    icon: ShoppingCart,
  },
  {
    id: 'branding',
    title: 'Branding & Identity',
    description: 'Logo design, brand guidelines, and visual identity packages that make your business unforgettable.',
    icon: Palette,
  },
  {
    id: 'automation',
    title: 'Workflow Automation',
    description: 'Streamline your business operations with custom automated workflows and CRM integrations.',
    icon: Zap,
  },
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Clariteens.com',
    category: 'Website Development',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
    link: 'https://clariteens.com'
  },
  {
    id: 'p2',
    title: 'Mefoh Ayurveda',
    category: 'E-commerce Solutions',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800&auto=format&fit=crop',
    link: 'https://mefohayurveda.in'
  },
  {
    id: 'p3',
    title: '30L+ Ad Spend Campaign',
    category: 'Meta Ads Success',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    role: 'CEO, BrightPath',
    content: 'Lagyan Media transformed our online presence. Their attention to detail and technical expertise is unmatched.',
    image: 'https://picsum.photos/100/100?random=10',
  },
  {
    id: 't2',
    name: 'Michael Chen',
    role: 'Founder, StartUp Inc',
    content: 'The workflow automation they implemented saved us 20 hours a week. Highly recommended for growing businesses.',
    image: 'https://picsum.photos/100/100?random=11',
  },
  {
    id: 't3',
    name: 'Elena Rodriguez',
    role: 'Marketing Dir, FashionNova',
    content: 'Our e-commerce sales doubled within 3 months of the redesign. The team is professional and results-driven.',
    image: 'https://picsum.photos/100/100?random=12',
  },
];