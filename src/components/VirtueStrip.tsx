import { useTranslation } from 'react-i18next'
import './VirtueStrip.css'

function VirtueStrip() {
  const { t } = useTranslation()

  const virtues = [
    { title: t('home.virtue1Title'), desc: t('home.virtue1Desc') },
    { title: t('home.virtue2Title'), desc: t('home.virtue2Desc') },
    { title: t('home.virtue3Title'), desc: t('home.virtue3Desc') },
  ]

  return (
    <div className="virtue-strip">
      {virtues.map((virtue) => (
        <div key={virtue.title} className="virtue">
          <h4>{virtue.title}</h4>
          <p>{virtue.desc}</p>
        </div>
      ))}
    </div>
  )
}

export default VirtueStrip
