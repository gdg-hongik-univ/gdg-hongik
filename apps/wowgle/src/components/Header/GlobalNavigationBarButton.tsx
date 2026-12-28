import { cn, Typography } from '@gdg/design-system'
import { ArrowUpRight } from './ArrowUpRight'

interface GlobalNavigationBarButtonProps {
  label: string
  selected: boolean
  showArrow?: boolean
  onClick: () => void
}

export function GlobalNavigationBarButton({
  label,
  selected,
  showArrow = false,
  onClick,
}: GlobalNavigationBarButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'flex cursor-pointer items-center rounded-full px-[20.5px] py-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-[600px]:px-2 s:px-3',
        selected ? 'bg-background text-primary' : 'text-text-white',
      )}
    >
      <Typography variant="caption1.3">{label}</Typography>
      {showArrow && <ArrowUpRight />}
    </button>
  )
}
