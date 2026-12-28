import { Typography } from '@gdg/design-system'

export function MemberStatusBadge({ label }: { label: string }) {
  return (
    <Typography
      variant="caption1.2"
      className="bg-core-blue-25 text-primary rounded-full px-3 py-[5px] whitespace-nowrap"
    >
      {label}
    </Typography>
  )
}
