import { useState } from 'react'

/**
 * Tab-to-fill behaviour shared by `FormInput` and `FormTextarea`.
 *
 * The placeholders of the wizard are real example values, so hitting Tab in an
 * empty field inserts the placeholder instead of moving the focus. The field is
 * no longer empty afterwards, so a second Tab moves on as usual.
 *
 * Fields whose placeholder describes the default behaviour instead of showing a
 * value (`A brief description of the stack`) opt out with `fillOnTab={false}`.
 */
export default function usePlaceholderFill({ name, value, placeholder, onChange, enabled = true }) {
  const [focused, setFocused] = useState(false)
  const canFill = enabled && Boolean(placeholder) && (value ?? '') === ''

  const handleKeyDown = (event) => {
    if (!canFill) return
    if (event.key !== 'Tab' || event.shiftKey || event.ctrlKey || event.altKey || event.metaKey) return

    event.preventDefault()
    // The field stays controlled by its parent, which reads `target.name` and
    // `target.value` - the same shape a real change event has.
    onChange({ target: { name, id: name, value: placeholder } })
  }

  return {
    canFill,
    showHint: canFill && focused,
    hintId: `${name}-tab-hint`,
    fieldProps: {
      onKeyDown: handleKeyDown,
      onFocus: () => setFocused(true),
      onBlur: () => setFocused(false)
    }
  }
}

/**
 * The "Tab" chip shown at the edge of a fillable field, plus the description
 * screen readers announce in its place.
 */
export function TabFillHint({ id, visible, className = '' }) {
  return (
    <>
      {visible && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute rounded border border-gray-300 bg-white px-1 py-px
            text-[10px] font-medium uppercase tracking-wide text-gray-400 ${className}`}
        >
          Tab
        </span>
      )}
      <span id={id} className="sr-only">
        Press Tab to fill this field with the example value.
      </span>
    </>
  )
}
