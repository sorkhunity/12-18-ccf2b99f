export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member';
  ageGroup?: 'teen' | 'business' | 'other';
  credits: number;
  status?: 'active' | 'suspended';
  profile?: {
    goal?: string;
    experience?: string;
    companySize?: string;
  };
  created_at?: string;
}

export interface CharacterItem {
  id?: string;
  title: string;
  style: string;
  prompt: string;
  imageUrl: string;
  userId?: string;
  userName?: string;
  isBusiness: boolean;
  likesCount?: number;
  created_at?: string;
}

export interface StyleItem {
  id?: string;
  name: string;
  category: 'gaming' | 'animation' | 'business' | 'fantasy';
  previewUrl: string;
  description: string;
  promptTemplate: string;
}

export interface PlanItem {
  id?: string;
  name: string;
  price: string;
  numericPrice: number;
  features: string[];
  isPopular: boolean;
  period: string;
}

export interface OrderItem {
  id?: string;
  userId: string;
  userName?: string;
  userEmail?: string;
  planId: string;
  planName: string;
  amount: number;
  currency: string;
  status: 'pending' | 'approved' | 'rejected';
  note?: string;
  created_at?: string;
}

export interface ContentItem {
  id?: string;
  kind: 'text' | 'image' | 'video';
  title: string;
  body: string;
  mediaPath?: string;
  mediaUrl?: string;
  status: 'draft' | 'published';
  created_at?: string;
}
