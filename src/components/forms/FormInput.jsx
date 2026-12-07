import usePlaceholderFill, { TabFillHint } from '../../hooks/usePlaceholderFill'

export default function FormInput({
  name,
  label,
  value,
  onChange,
  error,
  required = false,
  placeholder = '',
  pattern,
  maxLength,
  min,
  max,
  type = 'text',
  helpText,
  suggestions,
  fillOnTab = true
}) {
  const listId = suggestions && suggestions.length > 0 ? `${name}-suggestions` : undefined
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
        <input
          type={type}
          id={name}
          name={name}
          value={value ?? ''}
          onChange={onChange}
          placeholder={placeholder}
          pattern={pattern}
          maxLength={maxLength}
          min={min}
          max={max}
          list={listId}
          aria-describedby={canFill ? hintId : undefined}
          {...fieldProps}
          className={`mt-1 block w-full rounded-md shadow-sm sm:text-sm
            ${showHint ? 'pr-12' : ''}
            ${error
              ? 'border-red-300 text-red-900 placeholder-red-300 focus:border-red-500 focus:ring-red-500'
              : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
            }
          `}
        />
        {canFill && <TabFillHint id={hintId} visible={showHint} className="right-2 top-1/2 -translate-y-1/2" />}
      </div>
      {listId && (
        <datalist id={listId}>
          {suggestions.map((suggestion) => (
            <option key={suggestion} value={suggestion} />
          ))}
        </datalist>
      )}
      {helpText && !error && (
        <p className="mt-1 text-sm text-gray-500">{helpText}</p>
      )}
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}
