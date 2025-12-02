import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  link?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  content: string;
  image: string;
}