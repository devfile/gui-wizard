import usePlaceholderFill, { TabFillHint } from '../../hooks/usePlaceholderFill'

export default function FormTextarea({
  name,
  label,
  value,
  onChange,
  error,
  required = false,
  placeholder = '',
  rows = 4,
  helpText,
  monospace = false,
  fillOnTab = true
}) {
  const { canFill, showHint, hintId, fieldProps } = usePlaceholderFill({
    name,
    value,
    placeholder,
    onChange,
    enabled: fillOnTab
  })

  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        <textarea
          id={name}
          name={name}
          value={value ?? ''}
          onChange={onChange}
          placeholder={placeholder}
          rows={rows}
          spellCheck={monospace ? false : undefined}
          aria-describedby={canFill ? hintId : undefined}
          {...fieldProps}
          className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm
            ${monospace ? 'font-mono' : ''}
            ${showHint ? 'pr-12' : ''}
            ${error
              ? 'border-red-300 text-red-900 placeholder-red-300 focus:border-red-500 focus:ring-red-500'
              : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
            }
          `}
        />
        {canFill && <TabFillHint id={hintId} visible={showHint} className="right-2 top-3" />}
      </div>
      {helpText && !error && (
        <p className="mt-1 text-sm text-gray-500">{helpText}</p>
      )}
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}
