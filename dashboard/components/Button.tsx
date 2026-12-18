import { classNames } from '../lib/utils'

export const PrimaryButton = ({
  children,
  className = '',
  disabled = false,
  ...props
}) => {
  return (
    <button
      type="button"
      className={classNames(
        'inline-flex items-center rounded-lg border border-transparent bg-purple-700 px-4 py-3 text-sm font-medium leading-4 text-white shadow-sm transition-opacity	duration-200 hover:bg-purple-800 focus:outline-none focus:ring-2 focus:ring-offset-2	disabled:opacity-50 disabled:cursor-not-allowed',
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export const SecondaryButton = ({
  children,
  className = '',
  disabled = false,
  ...props
}) => {
  return (
    <button
      type="button"
      className={classNames(
        'inline-flex items-center rounded-lg border border-purple-700 bg-white px-4 py-3 text-sm font-medium leading-4 text-purple-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 border-opacity-25',
        className || ''
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
