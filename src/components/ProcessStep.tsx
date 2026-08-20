import ImageSlot from './ImageSlot'
import './ProcessStep.css'

interface ProcessStepData {
  title: string
  paragraphs: string[]
}

interface ProcessStepProps {
  step: ProcessStepData
  index: number
}

function ProcessStep({ step, index }: ProcessStepProps) {
  const num = String(index + 1).padStart(2, '0')
  const isPyramid = index === 0
  const shotCount = isPyramid ? 3 : index === 8 ? 2 : 1
  const floatSide: 'left' | 'right' = index % 2 === 0 ? 'left' : 'right'
  const slotIds = Array.from({ length: shotCount }, (_, k) => (shotCount > 1 ? `why-${num}-${k + 1}` : `why-${num}`))

  if (isPyramid) {
    return (
      <div className="process-step process-step-pyramid-wrap">
        <div className="process-step-pyramid">
          <div className="pyramid-top">
            <ImageSlot slotId={slotIds[0]} className="process-step-image" />
          </div>
          <div className="pyramid-bottom">
            <ImageSlot slotId={slotIds[1]} className="process-step-image" />
            <ImageSlot slotId={slotIds[2]} className="process-step-image" />
          </div>
        </div>
        <div className="process-step-body process-step-body-centered">
          <span className="process-step-num">{num}</span>
          <h3>{step.title}</h3>
          {step.paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={`process-step process-step-float-${floatSide}`}>
      <div className={`process-step-images${shotCount > 1 ? ' process-step-images-pair' : ''}`}>
        {slotIds.map((slotId) => (
          <ImageSlot key={slotId} slotId={slotId} className="process-step-image" />
        ))}
      </div>
      <span className="process-step-num">{num}</span>
      <h3>{step.title}</h3>
      {step.paragraphs.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
      <div className="process-step-clear" />
    </div>
  )
}

export default ProcessStep
