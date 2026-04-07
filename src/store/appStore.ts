import { create } from 'zustand'
import type { ProductCandidate, Creative } from '../data/mock'

export type AppRoute =
  | 'landing'
  | 'onboarding'
  | 'product-intake'
  | 'discovery'
  | 'creatives'
  | 'campaign'
  | 'success'

export interface CampaignDraft {
  name: string
  platform: string
  objective: string
  budget: string
  strategy: string
  products: ProductCandidate[]
  creatives: Creative[]
}

interface AppState {
  route: AppRoute
  userPath: 'with-product' | 'discover' | null
  productBrief: {
    name: string
    keywords: string
    url: string
    competitorUrl: string
    description: string
    category: string
    market: string
  }
  selectedProducts: ProductCandidate[]
  selectedCreatives: Creative[]
  campaign: CampaignDraft

  setRoute: (r: AppRoute) => void
  setUserPath: (p: 'with-product' | 'discover') => void
  setProductBrief: (b: Partial<AppState['productBrief']>) => void
  toggleProduct: (p: ProductCandidate) => void
  toggleCreative: (c: Creative) => void
  setCampaign: (c: Partial<CampaignDraft>) => void
  reset: () => void
}

export const useAppStore = create<AppState>((set, get) => ({
  route: 'landing',
  userPath: null,
  productBrief: {
    name: '',
    keywords: '',
    url: '',
    competitorUrl: '',
    description: '',
    category: '',
    market: '',
  },
  selectedProducts: [],
  selectedCreatives: [],
  campaign: {
    name: 'Test Campaign — Mascotas Q2',
    platform: 'Meta Ads',
    objective: 'Conversiones',
    budget: '50',
    strategy: 'multi-product',
    products: [],
    creatives: [],
  },

  setRoute: (r) => set({ route: r }),
  setUserPath: (p) => set({ userPath: p }),
  setProductBrief: (b) => set((s) => ({ productBrief: { ...s.productBrief, ...b } })),
  toggleProduct: (p) => set((s) => {
    const exists = s.selectedProducts.find((x) => x.id === p.id)
    return {
      selectedProducts: exists
        ? s.selectedProducts.filter((x) => x.id !== p.id)
        : [...s.selectedProducts, p],
    }
  }),
  toggleCreative: (c) => set((s) => {
    const exists = s.selectedCreatives.find((x) => x.id === c.id)
    return {
      selectedCreatives: exists
        ? s.selectedCreatives.filter((x) => x.id !== c.id)
        : [...s.selectedCreatives, c],
    }
  }),
  setCampaign: (c) => set((s) => ({ campaign: { ...s.campaign, ...c } })),
  reset: () => set({
    route: 'onboarding',
    userPath: null,
    selectedProducts: [],
    selectedCreatives: [],
  }),
}))
