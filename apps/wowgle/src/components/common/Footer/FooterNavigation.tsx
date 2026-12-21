import { Typography } from '@gdg/design-system'
import { FOOTER_LINK_GROUPS, NEW_TAB_PROPS } from '../../../constants/footerLinks'

const FooterNavigation = () => (
  <nav
    aria-label="푸터"
    className="flex shrink-0 items-start gap-18 xl:grid xl:grid-cols-[116px_96px]"
  >
    {FOOTER_LINK_GROUPS.map(({ title, links }) => (
      <div key={title} className="flex flex-col items-start gap-3.5">
        <Typography as="h2" variant="caption1.2" className="text-gray-950">
          {title}
        </Typography>
        <ul className="flex flex-col items-start gap-3.5">
          {links.map(({ label, href, openInNewTab }) => (
            <li key={label} className="flex">
              <Typography variant="caption2.3" className="text-sub">
                <a href={href} {...(openInNewTab ? NEW_TAB_PROPS : {})}>
                  {openInNewTab ? `${label} ↗` : label}
                </a>
              </Typography>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </nav>
)

export default FooterNavigation
