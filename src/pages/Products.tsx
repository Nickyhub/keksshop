import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import PromoMarquee from '../components/PromoMarquee'
import CookieGrid from '../components/CookieGrid'
import GiftBoxCard from '../components/GiftBoxCard'
import CustomBoxBuilder from '../components/CustomBoxBuilder'
import Lightbox, { type LightboxImage } from '../components/Lightbox'
import { cookies } from '../data/cookies'
import { boxSizes } from '../data/giftBoxes'
import { imageManifest } from '../data/imageManifest'
import './Products.css'

function Products() {
  const { t } = useTranslation()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const galleryItems: LightboxImage[] = []
  for (const cookie of cookies) {
    const slotId = `product-${cookie.id}`
    if (imageManifest[slotId]) galleryItems.push({ slotId, label: t(`products.cookies.${cookie.id}.name`) })
  }
  for (const size of boxSizes) {
    const slotId = `box-${size}`
    if (imageManifest[slotId]) galleryItems.push({ slotId, label: t('products.boxUnitLabel', { size }) })
  }
  if (imageManifest['box-custom12']) {
    galleryItems.push({ slotId: 'box-custom12', label: t('products.custom12Title') })
  }

  function openImage(slotId: string) {
    const index = galleryItems.findIndex((item) => item.slotId === slotId)
    if (index !== -1) setLightboxIndex(index)
  }

  return (
    <div className="products-page">
      <PromoMarquee />

      <section className="products-section">
        <div className="products-section-inner">
          <h2>{t('products.heading')}</h2>
          <CookieGrid onImageClick={openImage} />
        </div>
      </section>

      <section className="products-section">
        <div className="products-section-inner">
          <h2>{t('products.boxesTitle')}</h2>
          <p className="products-section-sub">{t('products.boxesSub')}</p>
          <div className="box-grid">
            {boxSizes.map((size) => (
              <GiftBoxCard key={size} size={size} onImageClick={openImage} />
            ))}
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="products-section-inner">
          <h2>{t('products.custom12Title')}</h2>
          <p className="products-section-sub">{t('products.custom12Sub')}</p>
          <CustomBoxBuilder onImageClick={openImage} />
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={galleryItems}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  )
}

export default Products
