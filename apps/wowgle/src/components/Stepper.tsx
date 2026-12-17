import { cn } from '@gdg/wowds'
import checkIcon from '../assets/stepper/check.svg'
import currentIcon from '../assets/stepper/current.svg'
// import pendingIcon from '../assets/stepper/pending.svg'
import styles from './Stepper.module.css'

const states = {
  done: { label: '완료', className: 'bg-[#005efa]' },
  current: { label: '현재 단계', className: '' },
  upcoming: { label: '예정', className: 'border-[1.3px] border-outline bg-background' },
  pending: { label: '대기 중', className: 'bg-[#99c2ff]' },
  skipped: { label: '건너뜀', className: 'bg-gray-100' },
}

export type StepperState = keyof typeof states

interface StepperProps {
  state: StepperState
  className?: string
}

export function Stepper({ state, className }: StepperProps) {
  return (
    <span
      role="img"
      aria-label={states[state].label}
      className={cn(
        'inline-flex size-6 shrink-0 items-center justify-center rounded-full',
        states[state].className,
        className,
      )}
    >
      {state === 'done' && <img src={checkIcon} alt="" />}
      {state === 'current' && <img src={currentIcon} alt="" />}
      {/* {state === 'pending' && <img src={pendingIcon} alt="" />} */}
      {state === 'pending' && (
        <span aria-hidden="true" className={styles.dots}>
          <span />
          <span />
          <span />
        </span>
      )}
      {state === 'skipped' && <span className="h-0.5 w-2.5 rounded-full bg-gray-400" />}
    </span>
  )
}
