import { useTranslation } from 'react-i18next'
import ProcessStep from '../components/ProcessStep'
import './WhyUs.css'

interface WhyStep {
  title: string
  paragraphs: string[]
}

function WhyUs() {
  const { t } = useTranslation()
  const steps = t('whyUs.steps', { returnObjects: true }) as WhyStep[]

  return (
    <div className="why-us-page">
      <div className="why-us-intro">
        <p className="why-us-kicker">{t('whyUs.kicker')}</p>
        <h1>{t('whyUs.title')}</h1>
        <p>{t('whyUs.intro1')}</p>
        <p>{t('whyUs.intro2')}</p>
      </div>

      <div className="why-us-steps">
        {steps.map((step, index) => (
          <ProcessStep key={step.title} step={step} index={index} />
        ))}
      </div>
    </div>
  )
}

export default WhyUs
