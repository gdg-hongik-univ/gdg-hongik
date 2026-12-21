import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, PointerEvent } from 'react'
import { cn, Typography } from '@gdg/design-system'
import chevronIcon from '../../assets/icons/chevron.svg'

const KNOB_TRAVEL = 144
const DRAG_THRESHOLD = 5
const COMPLETE_RATIO = 0.9
const RESET_DELAY_MS = 600

const clamp = (value: number) => Math.min(Math.max(value, 0), KNOB_TRAVEL)

export interface SlideToStartProps {
  label: string
  onComplete?: () => void
  className?: string
}

const SlideToStart = ({ label, onComplete, className }: SlideToStartProps) => {
  const [offset, setOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [completedBy, setCompletedBy] = useState<'click' | 'drag' | null>(null)
  const pointerStartRef = useRef<{ id: number; x: number; y: number } | null>(null)
  const didDragRef = useRef(false)

  useEffect(() => {
    if (!completedBy) return
    const timer = window.setTimeout(() => {
      setCompletedBy(null)
      setOffset(0)
    }, RESET_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [completedBy])

  const complete = (source: 'click' | 'drag') => {
    setOffset(KNOB_TRAVEL)
    setCompletedBy(source)
    onComplete?.()
  }

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (completedBy || event.button !== 0 || pointerStartRef.current) return
    event.currentTarget.setPointerCapture(event.pointerId)
    pointerStartRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    didDragRef.current = false
  }

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const start = pointerStartRef.current
    if (start?.id !== event.pointerId) return
    const dx = event.clientX - start.x
    if (!didDragRef.current) {
      if (Math.hypot(dx, event.clientY - start.y) < DRAG_THRESHOLD) return
      didDragRef.current = true
      setIsDragging(true)
    }
    setOffset(clamp(dx))
  }

  const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    const start = pointerStartRef.current
    if (start?.id !== event.pointerId) return
    pointerStartRef.current = null
    setIsDragging(false)

    const releasedOffset = clamp(event.clientX - start.x)
    if (releasedOffset >= KNOB_TRAVEL * COMPLETE_RATIO) complete('drag')
    else setOffset(0)
  }

  const handlePointerCancel = (event: PointerEvent<HTMLButtonElement>) => {
    if (pointerStartRef.current?.id !== event.pointerId) return
    pointerStartRef.current = null
    setIsDragging(false)
    setOffset(0)
  }

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    // 드래그 직후 발생하는 클릭은 무시하고 키보드 입력은 허용한다.
    if (completedBy || (event.detail !== 0 && didDragRef.current)) return
    complete('click')
  }

  const motionClass = isDragging
    ? 'transition-none'
    : cn(
        'transition-[transform,opacity] ease-out motion-reduce:transition-none',
        completedBy === 'click' ? 'duration-400' : 'duration-300',
      )

  return (
    <button
      type="button"
      className={cn(
        'relative h-16 w-52 shrink-0 cursor-grab touch-none select-none overflow-hidden rounded-full',
        'bg-primary outline-primary focus-visible:outline-2 focus-visible:outline-offset-2',
        isDragging && 'cursor-grabbing',
        className,
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onClick={handleClick}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-2 left-2 flex size-12 items-center justify-center rounded-full bg-white',
          motionClass,
        )}
        style={{ transform: `translateX(${offset}px)` }}
      >
        <span className="size-8 bg-primary" style={{ maskImage: `url("${chevronIcon}")` }} />
      </span>
      <Typography
        variant="subtitle4.2"
        className={cn('absolute top-1/2 left-18 whitespace-nowrap text-text-white', motionClass)}
        style={{
          opacity: 1 - offset / KNOB_TRAVEL,
          transform: `translate(${offset}px, -50%)`,
        }}
      >
        {label}
      </Typography>
    </button>
  )
}

export default SlideToStart
