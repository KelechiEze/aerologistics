
import { LucideIcon } from 'lucide-react';

export interface ServiceProcess {
  step: string;
  title: string;
  description: string;
}

export interface ServiceStat {
  label: string;
  value: string;
  suffix: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  image: string;
  icon: LucideIcon;
  stats?: ServiceStat[];
  process?: ServiceProcess[];
  faqs?: FAQ[];
}

export interface Destination {
  id: number;
  name: string;
  image: string;
}

export interface Testimonial {
  id: number;
  author: string;
  role: string;
  content: string;
  avatar: string;
}
