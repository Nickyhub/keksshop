import { imageManifest } from '../data/imageManifest'
import './ImageSlot.css'

interface ImageSlotProps {
  slotId: string
  label?: string
  className?: string
  onClick?: () => void
}

function ImageSlot({ slotId, label, className, onClick }: ImageSlotProps) {
  const src = imageManifest[slotId]
  const combinedClassName = className ? `image-slot ${className}` : 'image-slot'

  if (src) {
    if (onClick) {
      return (
        <button type="button" className={`${combinedClassName} image-slot-button`} onClick={onClick} aria-label={label ?? slotId}>
          <img src={src} alt={label ?? slotId} className="image-slot-img" />
        </button>
      )
    }
    return <img src={src} alt={label ?? slotId} className={combinedClassName} />
  }

  return (
    <div className={`${combinedClassName} image-slot-placeholder`} role="img" aria-label={label ?? slotId}>
      <span>{label ?? slotId}</span>
    </div>
  )
}

export default ImageSlot
