import { cn, Typography } from '@gdg/design-system'
import checkIcon from '../assets/stepper/check.svg'
import currentIcon from '../assets/stepper/current.svg'
// import pendingIcon from '../assets/stepper/pending.svg'

const states = {
  done: { label: '완료', icon: 'bg-[#005efa]', text: 'text-sub' },
  current: { label: '현재 단계', icon: '', text: 'text-sub' },
  upcoming: {
    label: '예정',
    icon: 'border-[1.3px] border-outline bg-background',
    text: 'text-gray-400',
  },
  pending: { label: '대기 중', icon: 'bg-[#99c2ff]', text: 'text-[#005efa]' },
  skipped: { label: '건너뜀', icon: 'bg-gray-100', text: 'text-gray-400' },
}

export type StepperState = keyof typeof states

interface StepIndicatorProps {
  state: StepperState
  className?: string
}

export function StepIndicator({ state, className }: StepIndicatorProps) {
  return (
    <span
      role="img"
      aria-label={states[state].label}
      className={cn(
        'inline-flex size-6 shrink-0 items-center justify-center rounded-full',
        states[state].icon,
        className,
      )}
    >
      {state === 'done' && <img src={checkIcon} alt="" />}
      {state === 'current' && <img src={currentIcon} alt="" />}
      {/* {state === 'pending' && <img src={pendingIcon} alt="" />} */}
      {state === 'pending' && (
        <span
          aria-hidden="true"
          className="flex gap-[1.667px] *:size-[3.333px] *:rounded-full *:bg-white"
        >
          <span className="motion-safe:animate-stepper-wave" />
          <span className="motion-safe:animate-stepper-wave motion-safe:[animation-delay:120ms]" />
          <span className="motion-safe:animate-stepper-wave motion-safe:[animation-delay:240ms]" />
        </span>
      )}
      {state === 'skipped' && <span className="h-0.5 w-2.5 rounded-full bg-gray-400" />}
    </span>
  )
}

interface StepperProps {
  steps: readonly { label: string; state: StepperState }[]
  className?: string
}

export function Stepper({ steps, className }: StepperProps) {
  return (
    <ol aria-label="진행 단계" className={cn('flex w-full max-w-[520px]', className)}>
      {steps.map(({ label, state }, index) => (
        <li
          key={index}
          aria-current={state === 'current' ? 'step' : undefined}
          className={cn(
            'relative flex min-w-0 flex-1 flex-col items-start gap-2 last:w-14 last:flex-none',
            'after:absolute after:top-[11px] after:-right-4 after:left-10 after:h-0.5 after:rounded-full after:bg-outline last:after:hidden',
          )}
        >
          <StepIndicator state={state} className="ml-4" />
          <Typography
            variant={state === 'current' ? 'caption1.2' : 'caption1.3'}
            className={cn(
              'text-center',
              index === 0 || index === steps.length - 1
                ? 'min-w-14 whitespace-nowrap'
                : 'relative left-7 max-w-full -translate-x-1/2 break-keep wrap-anywhere',
              index > 0 && index === steps.length - 1 && 'self-end',
              states[state].text,
            )}
          >
            {label}
          </Typography>
        </li>
      ))}
    </ol>
  )
}
