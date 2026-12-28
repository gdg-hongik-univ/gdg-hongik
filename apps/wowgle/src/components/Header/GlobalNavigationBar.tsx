import { useState } from 'react'
import { GlobalNavigationBarButton } from './GlobalNavigationBarButton'

const menus = [
  { id: 'first', label: '메뉴' },
  { id: 'second', label: '메뉴' },
  { id: 'third', label: '메뉴' },
  { id: 'developers', label: '와우디벨로퍼스', showArrow: true },
]

export function GlobalNavigationBar() {
  const [selectedId, setSelectedId] = useState(menus[0].id)

  return (
    <nav
      aria-label="주요 메뉴"
      className="flex items-center gap-1.5 rounded-full bg-white/14 p-1.5 max-[600px]:order-last max-[600px]:w-full max-[600px]:justify-between"
    >
      {menus.map(({ id, label, showArrow }) => (
        <GlobalNavigationBarButton
          key={id}
          label={label}
          selected={selectedId === id}
          showArrow={showArrow}
          onClick={() => setSelectedId(id)}
        />
      ))}
    </nav>
  )
}
