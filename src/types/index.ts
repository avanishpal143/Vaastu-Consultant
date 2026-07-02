export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  icon: string;
  image: string;
  slug: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  service: string;
  rating: number;
  quote: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: number;
  date: string;
  image: string;
  slug: string;
  tags: string[];
  author: string;
}

export interface VastuTip {
  id: string;
  title: string;
  description: string;
  direction: string;
  category: string;
  icon: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  location: string;
  problem: string;
  solution: string;
  result: string;
  beforeImage: string;
  afterImage: string;
}

export interface ConsultationStep {
  step: number;
  title: string;
  description: string;
  duration: string;
  icon: string;
}
