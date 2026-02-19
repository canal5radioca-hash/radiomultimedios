export interface NewsItem {
  id: string;
  title: string;
  slug?: string;
  excerpt: string;
  category: string;
  image: string;
  publishedAt: string;
  content?: string;
  featured?: boolean;
}

export interface RadioState {
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  currentProgram: string;
}

export interface VideoState {
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  isFullscreen: boolean;
  isLive: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  color: string;
}

export interface Program {
  id: string;
  name: string;
  host: string;
  time: string;
  description: string;
}
