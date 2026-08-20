import { useTranslation } from 'react-i18next'
import { doughBase, DEFAULT_DOUGH_COLOR, type CustomCookieSelection } from '../data/customizer'
import './CookiePreview.css'

interface Speck {
  size: number
  color: string
  top: number
  left: number
}

interface Callout {
  top: number
  left: number
  align: 'center' | 'flex-end' | 'flex-start'
  label: string
  value: string
}

function textAlignFor(align: Callout['align']) {
  if (align === 'flex-end') return 'right'
  if (align === 'flex-start') return 'left'
  return 'center'
}

interface CookiePreviewProps {
  selection: CustomCookieSelection
}

function CookiePreview({ selection }: CookiePreviewProps) {
  const { t } = useTranslation()

  const inset = selection.weight === '200g' ? 12 : 55
  const dominantChoc = selection.chocolates[0]
  const doughColor = dominantChoc ? doughBase[dominantChoc] : DEFAULT_DOUGH_COLOR
  const edgeColor = `color-mix(in srgb, ${doughColor} 60%, #3B2417)`
  const labelColor = dominantChoc === 'white' ? '#3B2417' : '#FFF8E7'

  const specks: Speck[] = []
  selection.nuts.forEach((_, i) => {
    for (let k = 0; k < 4; k++) {
      const angle = (i * 2 + k) * 47 + 20
      const rad = 22 + (k % 3) * 6
      specks.push({
        size: 7 + (k % 2) * 2,
        color: '#8B4A2B',
        top: 50 + rad * Math.sin(angle) * 0.045,
        left: 50 + rad * Math.cos(angle) * 0.045,
      })
    }
  })
  selection.chocolates.forEach((_, i) => {
    for (let k = 0; k < 3; k++) {
      const angle = (i * 3 + k) * 61 + 10
      specks.push({
        size: 6,
        color: '#3B2417',
        top: 50 + 26 * Math.sin(angle) * 0.045,
        left: 50 + 26 * Math.cos(angle) * 0.045,
      })
    }
  })

  const chocSummary = selection.chocolates.length
    ? selection.chocolates.map((c) => t(`customize.options.chocolate.${c}`)).join(', ')
    : '—'
  const nutsSummary = selection.nuts.length
    ? selection.nuts.map((n) => t(`customize.options.nuts.${n}`)).join(', ')
    : '—'
  const fillingSummary = selection.filling ? t(`customize.options.filling.${selection.filling}`) : '—'
  const toppingSummary = selection.topping ? t(`customize.options.topping.${selection.topping}`) : '—'

  const chocTopPct = ((inset - 22) / 340) * 100
  const nutsTopPct = ((340 - inset + 22) / 340) * 100
  const fillLeftPct = ((inset - 60) / 340) * 100
  const topLeftPct = ((340 - inset + 60) / 340) * 100

  const callouts: Callout[] = [
    { top: chocTopPct, left: 50, align: 'center', label: t('customize.callouts.chocolate'), value: chocSummary },
    { top: nutsTopPct, left: 50, align: 'center', label: t('customize.callouts.nuts'), value: nutsSummary },
    { top: 50, left: fillLeftPct, align: 'flex-end', label: t('customize.callouts.filling'), value: fillingSummary },
    { top: 50, left: topLeftPct, align: 'flex-start', label: t('customize.callouts.topping'), value: toppingSummary },
  ]

  return (
    <div className="cookie-diagram-wrap">
      <div className="cookie-diagram">
        <div className="cookie-diagram-ring" />
        <div
          className="cookie-diagram-dough"
          style={{ top: inset, left: inset, right: inset, bottom: inset, background: doughColor, boxShadow: `inset 0 0 0 6px ${edgeColor}` }}
        >
          <span className="cookie-diagram-label" style={{ color: labelColor }}>
            {t('customize.yourCookie')}
          </span>
          <span className="cookie-diagram-weight" style={{ color: labelColor }}>
            {selection.weight}
          </span>
          {specks.map((speck, i) => (
            <span
              key={i}
              className="cookie-diagram-speck"
              style={{ width: speck.size, height: speck.size, background: speck.color, top: `${speck.top}%`, left: `${speck.left}%` }}
            />
          ))}
        </div>
        {callouts.map((callout, i) => (
          <div
            key={i}
            className="cookie-diagram-callout"
            style={{ top: `${callout.top}%`, left: `${callout.left}%`, alignItems: callout.align }}
          >
            <span className="cookie-diagram-callout-label">{callout.label}</span>
            <span className="cookie-diagram-callout-value" style={{ textAlign: textAlignFor(callout.align) }}>
              {callout.value}
            </span>
          </div>
        ))}
      </div>
      <p className="cookie-diagram-hint">{t('customize.hint')}</p>
    </div>
  )
}

export default CookiePreview
