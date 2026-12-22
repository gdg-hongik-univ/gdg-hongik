import { cn, Typography } from '@gdg/design-system'
import { Link, type To } from 'react-router-dom'
import chevronIcon from '../../assets/icons/chevron.svg'
import { useSlideToStart } from '../../hooks/useSlideToStart'

export interface SlideToStartProps {
  label: string
  to: To
  className?: string
}

const SlideToStart = ({ label, to, className }: SlideToStartProps) => {
  const { trackRef, progress, isDragging, completedBy, linkProps } = useSlideToStart(to)
  const motionClass = isDragging
    ? 'transition-none'
    : cn(
        'transition-[transform,opacity] ease-out motion-reduce:transition-none',
        completedBy === 'click' ? 'duration-400' : 'duration-300',
      )

  return (
    <Link
      to={to}
      draggable={false}
      className={cn(
        'relative block h-16 w-52 shrink-0 cursor-grab touch-none select-none overflow-hidden rounded-full',
        'bg-primary outline-primary focus-visible:outline-2 focus-visible:outline-offset-2',
        isDragging && 'cursor-grabbing',
        className,
      )}
      {...linkProps}
    >
      {/* 양쪽 여백과 손잡이 너비를 뺀 트랙의 100%가 실제 이동 거리다. */}
      <span
        ref={trackRef}
        className={cn('absolute inset-2 mr-(--knob-size) [--knob-size:--spacing(12)]', motionClass)}
        style={{ transform: `translateX(${progress * 100}%)` }}
      >
        <span
          aria-hidden="true"
          className="flex size-(--knob-size) items-center justify-center rounded-full bg-white"
        >
          <span className="size-8 bg-primary" style={{ maskImage: `url("${chevronIcon}")` }} />
        </span>
        <Typography
          variant="subtitle4.2"
          className={cn(
            'absolute top-1/2 left-16 -translate-y-1/2 whitespace-nowrap text-text-white',
            motionClass,
          )}
          style={{ opacity: 1 - progress }}
        >
          {label}
        </Typography>
      </span>
    </Link>
  )
}

export default SlideToStart
