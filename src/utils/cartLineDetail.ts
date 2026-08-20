import type { TFunction } from 'i18next'
import type { CartItem } from '../context/cart-context'

export interface CartLineDisplay {
  title: string
  detail: string
}

export function cartImageSlot(item: CartItem): string {
  switch (item.kind) {
    case 'single':
      return `product-${item.cookieId}`
    case 'box':
      return `box-${item.boxSize}`
    case 'custom12':
      return 'box-custom12'
    case 'customCookie':
      return 'cart-custom-cookie'
  }
}

export function cartLineDetail(item: CartItem, t: TFunction): CartLineDisplay {
  switch (item.kind) {
    case 'single': {
      const name = t(`products.cookies.${item.cookieId}.name`)
      return { title: t('basket.itemTitleSingle', { name, weight: item.weight }), detail: '' }
    }
    case 'box': {
      const title = t('basket.itemTitleBox', { size: item.boxSize, weight: item.weight })
      const detail = item.cookieIds.map((id) => t(`products.cookies.${id}.name`)).join(', ')
      return { title, detail }
    }
    case 'custom12': {
      const title = t('basket.itemTitleCustom12', { weight: item.weight })
      const detail = (Object.entries(item.counts) as [string, number | undefined][])
        .filter(([, qty]) => (qty ?? 0) > 0)
        .map(([id, qty]) => `${t(`products.cookies.${id}.name`)} ×${qty}`)
        .join(', ')
      return { title, detail }
    }
    case 'customCookie': {
      const title = t('basket.itemTitleCustomCookie', { weight: item.selection.weight })
      const parts: string[] = []
      if (item.selection.chocolates.length) {
        parts.push(
          `${t('customize.callouts.chocolate')}: ${item.selection.chocolates
            .map((c) => t(`customize.options.chocolate.${c}`))
            .join(', ')}`,
        )
      }
      if (item.selection.nuts.length) {
        parts.push(
          `${t('customize.callouts.nuts')}: ${item.selection.nuts.map((n) => t(`customize.options.nuts.${n}`)).join(', ')}`,
        )
      }
      if (item.selection.filling) {
        parts.push(`${t('customize.callouts.filling')}: ${t(`customize.options.filling.${item.selection.filling}`)}`)
      }
      if (item.selection.topping) {
        parts.push(`${t('customize.callouts.topping')}: ${t(`customize.options.topping.${item.selection.topping}`)}`)
      }
      return { title, detail: parts.join(' · ') }
    }
  }
}
