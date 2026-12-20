export type Accent = 'promptly' | 'farmer' | 'default'
export type AppStatus = 'AVAILABLE' | 'COMING_SOON' | 'IN_DEVELOPMENT' | 'UNAVAILABLE'

export interface AppInfo {
  id: string
  name: string
  category: string
  packageName?: string
  tagline?: string
  description: string
  tags: string[]
  icon: string
  status: AppStatus
  playStoreUrl?: string
  instagram?: string
  instagramHandle?: string
  accent: Accent
  show: boolean
  order: number
}

export interface AppCatalogue {
  version: number
  studio: string
  updatedAt?: string
  apps: AppInfo[]
}

export const profile = {
  name: 'Play Bold Studio',
  shortName: 'Play Bold Studio',
  navSub: 'Android Apps',
  role: 'Android Developer',
  email: 'playboldstudio@gmail.com',
  playDeveloper: 'https://play.google.com/store/apps/developer?id=Play+Bold+Studio',
}

// Used only when the hosted catalogue cannot be reached.
export const fallbackApps: AppInfo[] = [
  {
    id: 'promptly-ai',
    name: 'Promptly AI',
    category: 'Productivity · AI Prompt Marketplace',
    tagline: 'Discover, create, and earn with AI prompts.',
    description:
      'A marketplace and community for people who love working with AI prompts. Discover fresh ideas, save the ones you love, publish your own, and earn from your creativity — all in one place.',
    tags: ['Discover', 'Create & Publish', 'Earn', 'Wallet & Payouts'],
    icon: '/assets/promptlyai.png',
    status: 'AVAILABLE',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.playboldstudio.promptlyai',
    instagram: 'https://instagram.com/promptlyaiapp',
    instagramHandle: '@promptlyaiapp',
    accent: 'promptly',
    show: true,
    order: 1,
  },
  {
    id: 'farmer-friend',
    name: 'Farmer Friend',
    category: 'Business · Market Prices & Agriculture',
    tagline: 'Market prices, price history, weather, and farming info.',
    description:
      'Market prices, 7-day and 30-day price trends, local weather, crop disease information and government schemes — everything farmers and traders need, in one app and in multiple Indian languages.',
    tags: ['Market Prices', 'Price History', 'Weather', 'Multi-language'],
    icon: '/assets/farmerfriend.png',
    status: 'AVAILABLE',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.playboldstudio.farmerfriend',
    instagram: 'https://instagram.com/farmerfriend.app',
    instagramHandle: '@farmerfriend.app',
    accent: 'farmer',
    show: true,
    order: 2,
  },
]
