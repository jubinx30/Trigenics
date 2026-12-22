import { useId } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '../../utils/cn'

/**
 * Rounded search input matching the Trigenics mobile header style.
 */
export function SearchBar({
  value = '',
  onChange,
  onClear,
  placeholder = 'Search...',
  id,
  name,
  className,
  ...props
}) {
  const generatedId = useId()
  const inputId = id || generatedId

  const handleClear = () => {
    if (onClear) {
      onClear()
    } else if (onChange) {
      onChange({ target: { value: '' } })
    }
  }

  return (
    <div className={cn('relative flex items-center w-full', className)}>
      <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-secondary" />
      <input
        id={inputId}
        name={name || 'search'}
        aria-label={placeholder}
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={cn(
          'h-11 w-full rounded-xl bg-surface-muted pl-10 pr-9 text-sm text-main',
          'placeholder:text-secondary border border-transparent',
          'transition-all duration-150 focus:bg-white focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/15',
          '[&::-webkit-search-cancel-button]:appearance-none',
        )}
        {...props}
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-2.5 inline-flex h-6 w-6 items-center justify-center rounded-full text-secondary hover:bg-white hover:text-main transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  )
}
