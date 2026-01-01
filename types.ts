
export type MessageRole = 'user' | 'model';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  text: string;
  image?: string;
  timestamp: Date;
  isDeepThinking?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: Date;
}

export type ViewType = 'chat' | 'image' | 'settings';

export interface AppSettings {
  // General
  theme: 'light' | 'dark' | 'system';
  language: 'ar' | 'en';
  userName: string;
  fontSize: 'small' | 'medium' | 'large';
  
  // Customization
  accentColor: string;
  borderRadius: 'none' | 'small' | 'medium' | 'large' | 'full';
  
  // Personalization
  autoTitle: boolean;
  useEmojis: boolean;
  contextRetention: boolean;
  
  // Voice & Audio
  voiceEnabled: boolean;
  voiceVolume: number;
  readAloudResponses: boolean;
  
  // Data & Privacy
  saveHistory: boolean;
  notifications: boolean;
  debugMode: boolean;
  twoFactorAuth: boolean;
  
  // Advanced AI
  modelSelection: 'flash' | 'pro';
  responseSpeed: 'normal' | 'fast' | 'balanced';
  creativityLevel: number; // 0 to 1
}
