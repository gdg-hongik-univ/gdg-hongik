import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { useNavigate, type To } from 'react-router-dom'

const DRAG_THRESHOLD = 5
const COMPLETE_RATIO = 0.9
const RESET_DELAY_MS = 600

type CompletionSource = 'click' | 'drag'

interface PointerStart {
  id: number
  x: number
  y: number
  travel: number
}

const getProgress = (x: number, start: PointerStart) =>
  Math.min(1, Math.max(0, (x - start.x) / start.travel))

export const useSlideToStart = (to: To) => {
  const navigate = useNavigate()
  const trackRef = useRef<HTMLSpanElement>(null)
  const pointerStartRef = useRef<PointerStart | null>(null)
  const didDragRef = useRef(false)
  const [progress, setProgress] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [completedBy, setCompletedBy] = useState<CompletionSource | null>(null)

  useEffect(() => {
    if (!completedBy) return
    const timer = window.setTimeout(() => {
      setCompletedBy(null)
      setProgress(0)
    }, RESET_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [completedBy])

  const complete = (source: CompletionSource) => {
    setProgress(1)
    setCompletedBy(source)
  }

  const onPointerDown = (event: PointerEvent<HTMLAnchorElement>) => {
    if (completedBy || event.button !== 0 || pointerStartRef.current) return
    const travel = trackRef.current?.getBoundingClientRect().width
    if (!travel) return

    event.currentTarget.setPointerCapture(event.pointerId)
    pointerStartRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, travel }
    didDragRef.current = false
  }

  const onPointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const start = pointerStartRef.current
    if (start?.id !== event.pointerId) return
    if (!didDragRef.current) {
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) < DRAG_THRESHOLD) return
      didDragRef.current = true
      setIsDragging(true)
    }
    setProgress(getProgress(event.clientX, start))
  }

  const onPointerUp = (event: PointerEvent<HTMLAnchorElement>) => {
    const start = pointerStartRef.current
    if (start?.id !== event.pointerId) return
    pointerStartRef.current = null
    setIsDragging(false)
    if (getProgress(event.clientX, start) < COMPLETE_RATIO) {
      setProgress(0)
      return
    }
    complete('drag')
    void navigate(to)
  }

  const cancelDrag = (event: PointerEvent<HTMLAnchorElement>) => {
    if (pointerStartRef.current?.id !== event.pointerId) return
    pointerStartRef.current = null
    setIsDragging(false)
    setProgress(0)
  }

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // 드래그 직후의 클릭으로 링크가 열리지 않도록 하고 키보드 입력은 허용한다.
    if (completedBy || (event.detail !== 0 && didDragRef.current)) {
      event.preventDefault()
      return
    }
    complete('click')
  }

  return {
    trackRef,
    progress,
    isDragging,
    completedBy,
    linkProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: cancelDrag,
      onLostPointerCapture: cancelDrag,
      onClick,
    },
  }
}
