export type PageType =
  | 'home'
  | 'about'
  | 'services'
  | 'service-detail'
  | 'blog'
  | 'blog-detail'
  | 'faq'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface ServiceDetail {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  benefits: string[];
  process: string[];
  requiredDocuments: string[];
  timeline: string;
  faqs: { question: string; answer: string }[];
  priceEst?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: 'Income Tax' | 'Sales Tax' | 'Business Registration' | 'SECP' | 'FBR' | 'Import Export' | 'Accounting' | 'Payroll' | 'Business Compliance' | 'Social Media Marketing' | 'Digital Marketing' | 'Corporate News';
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  seoTitle: string;
  metaDesc: string;
  tags: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface AppointmentData {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  serviceId: string;
  date: string;
  time: string;
  message: string;
}

export interface ContactQuery {
  name: string;
  email: string;
  phone: string;
  subject: string;
  serviceId: string;
  message: string;
}
