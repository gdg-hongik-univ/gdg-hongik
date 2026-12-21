import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, PointerEvent } from 'react'
import { cn, Typography } from '@gdg/design-system'
import chevronIcon from '../../assets/icons/chevron.svg'

const KNOB_TRAVEL = 144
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
  const [isCompleted, setIsCompleted] = useState(false)
  const dragStartXRef = useRef<number | null>(null)

  useEffect(() => {
    if (!isCompleted) return
    const timer = window.setTimeout(() => {
      setIsCompleted(false)
      setOffset(0)
    }, RESET_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [isCompleted])

  const complete = () => {
    setOffset(KNOB_TRAVEL)
    setIsCompleted(true)
    onComplete?.()
  }

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (isCompleted || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    dragStartXRef.current = event.clientX - offset
    setIsDragging(true)
  }

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (dragStartXRef.current === null) return
    setOffset(clamp(event.clientX - dragStartXRef.current))
  }

  const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    if (dragStartXRef.current === null) return
    const releasedOffset = clamp(event.clientX - dragStartXRef.current)
    dragStartXRef.current = null
    setIsDragging(false)

    if (releasedOffset >= KNOB_TRAVEL * COMPLETE_RATIO) complete()
    else setOffset(0)
  }

  const handlePointerCancel = () => {
    dragStartXRef.current = null
    setIsDragging(false)
    setOffset(0)
  }

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (event.detail === 0 && !isCompleted) complete()
  }

  const motionClass = isDragging
    ? 'transition-none'
    : 'transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none'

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
