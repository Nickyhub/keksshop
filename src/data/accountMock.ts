// Placeholder account data — there is no backend yet. Login is a mock (any submit "logs in"),
// and these lists stand in for real order/address/preset data once persistence exists.

export interface MockOrder {
  name: string
  date: string
  itemsStr: string
  status: string
  total: string
}

export interface MockAddress {
  label: string
  lines: string
}

export interface MockPreset {
  name: string
  detail: string
}

type Lang = 'en' | 'de'

export const mockOrders: Record<Lang, MockOrder[]> = {
  en: [
    { name: 'Order #10231', date: '28.07.2026', itemsStr: '12-Box, Cinnamon Swirl ×2', status: 'Delivered', total: '€38,40' },
    { name: 'Order #10198', date: '14.07.2026', itemsStr: 'Custom Cookie ×4', status: 'Delivered', total: '€19,60' },
  ],
  de: [
    { name: 'Bestellung #10231', date: '28.07.2026', itemsStr: '12er Box, Zimt Swirl ×2', status: 'Zugestellt', total: '€38,40' },
    { name: 'Bestellung #10198', date: '14.07.2026', itemsStr: 'Individueller Keks ×4', status: 'Zugestellt', total: '€19,60' },
  ],
}

export const mockAddresses: Record<Lang, MockAddress[]> = {
  en: [
    { label: 'Home', lines: 'Musterstraße 12, 10115 Berlin' },
    { label: 'Office', lines: 'Bäckerweg 4, 80331 München' },
  ],
  de: [
    { label: 'Zuhause', lines: 'Musterstraße 12, 10115 Berlin' },
    { label: 'Büro', lines: 'Bäckerweg 4, 80331 München' },
  ],
}

export const mockPresets: Record<Lang, MockPreset[]> = {
  en: [
    { name: 'My Favorite', detail: 'Dark, Macadamia, Rafaello Crème, 200g' },
    { name: 'Sunday Cookie', detail: 'Whole Milk, Hazelnut, Nutella, 100g' },
  ],
  de: [
    { name: 'Mein Favorit', detail: 'Zartbitter, Macadamia, Rafaello-Créme, 200g' },
    { name: 'Sonntags-Keks', detail: 'Vollmilch, Haselnuss, Nutella, 100g' },
  ],
}

export function mockDataForLanguage(language: string): { orders: MockOrder[]; addresses: MockAddress[]; presets: MockPreset[] } {
  const lang: Lang = language.startsWith('de') ? 'de' : 'en'
  return { orders: mockOrders[lang], addresses: mockAddresses[lang], presets: mockPresets[lang] }
}
