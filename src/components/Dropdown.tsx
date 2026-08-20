import './Dropdown.css'

export interface DropdownOption<T extends string> {
  id: T
  label: string
}

interface DropdownProps<T extends string> {
  label: string
  summary: string
  isOpen: boolean
  onToggle: () => void
  options: DropdownOption<T>[]
  selectedIds: T[]
  disabledIds?: T[]
  onSelect: (id: T) => void
  zIndex: number
}

function Dropdown<T extends string>({
  label,
  summary,
  isOpen,
  onToggle,
  options,
  selectedIds,
  disabledIds = [],
  onSelect,
  zIndex,
}: DropdownProps<T>) {
  return (
    <div className="dropdown-field" style={{ zIndex }}>
      <label className="dropdown-label">{label}</label>
      <button type="button" className="dropdown-trigger" onClick={onToggle}>
        <span>{summary}</span>
        <span className="dropdown-chevron">▾</span>
      </button>
      {isOpen && (
        <div className="dropdown-panel">
          {options.map((option) => {
            const selected = selectedIds.includes(option.id)
            const disabled = !selected && disabledIds.includes(option.id)
            return (
              <button
                key={option.id}
                type="button"
                className={`dropdown-option${disabled ? ' disabled' : ''}`}
                disabled={disabled}
                onClick={() => onSelect(option.id)}
              >
                <span className={`dropdown-checkbox${selected ? ' on' : ''}`}>{selected ? '✓' : ''}</span>
                <span>{option.label}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Dropdown
