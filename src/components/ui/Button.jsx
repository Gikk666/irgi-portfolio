/**
 * Tombol berbentuk "balok": punya sisi bawah yang ikut tertekan saat diklik.
 *
 * - Ada `href`    -> dirender sebagai tautan <a>
 * - Tanpa `href`  -> dirender sebagai <button>
 */
const VARIANTS = {
  primary: 'bg-volt text-white [--side:#1a3fb0] hover:bg-[#3f74ff]',
  secondary:
    'bg-hull text-paper ring-1 ring-inset ring-sky/25 [--side:#070c22] hover:bg-[#14204b]',
}

const SIZES = {
  md: 'min-h-12 px-6 text-base',
  sm: 'min-h-11 px-4 text-[0.95rem]',
}

export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center gap-2.5 rounded-lg font-semibold whitespace-nowrap',
    'shadow-[0_5px_0_0_var(--side)] transition-[transform,box-shadow,background-color] duration-200 ease-settle',
    'hover:-translate-y-0.5 hover:shadow-[0_7px_0_0_var(--side)]',
    'active:translate-y-1 active:shadow-[0_1px_0_0_var(--side)] active:duration-75',
    'disabled:pointer-events-none disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    className,
  ].join(' ')

  const content = (
    <>
      {children}
      {Icon && <Icon aria-hidden="true" className="size-[1.15em]" strokeWidth={2.2} />}
    </>
  )

  if (href) {
    const isExternal = /^https?:/.test(href)
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal && { target: '_blank', rel: 'noreferrer' })}
        {...props}
      >
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  )
}
