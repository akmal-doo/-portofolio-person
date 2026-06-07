export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  category: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  major?: string;
  period: string;
  status: string;
  description: string;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  likes: number;
  comments: Comment[];
  tags: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  username: string;
  platform: 'instagram' | 'tiktok' | 'github' | 'linkedin' | 'whatsapp' | 'email';
}

export interface MessageSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  unread: boolean;
}
