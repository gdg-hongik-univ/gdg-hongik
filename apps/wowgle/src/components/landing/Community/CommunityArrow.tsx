import { cn } from '@gdg/design-system'
import arrowHead from '../../../assets/landing/community/arrow-head.svg'
import styles from './CommunityLink.module.css'

const CommunityArrow = ({ isLaunching }: { isLaunching: boolean }) => (
  <span
    aria-hidden="true"
    className={cn(
      styles.arrowButton,
      'grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border',
      isLaunching
        ? 'border-transparent bg-hover-blue text-text-white'
        : [
            'border-outline bg-white',
            'group-hover:border-transparent group-hover:bg-primary group-hover:text-text-white',
            'group-focus-visible:border-transparent group-focus-visible:bg-primary group-focus-visible:text-text-white',
          ],
    )}
  >
    <span className={cn(styles.arrow, 'relative h-3.5 w-5.5 -rotate-45')}>
      <span
        className={cn(styles.shaft, 'absolute top-1.5 right-0.5 h-0.5 w-5 origin-right bg-current')}
      />
      <span
        className="absolute right-0 h-3.5 w-2.5 bg-current mask-size-[100%_100%]"
        style={{ maskImage: `url("${arrowHead}")` }}
      />
    </span>
  </span>
)

export default CommunityArrow
