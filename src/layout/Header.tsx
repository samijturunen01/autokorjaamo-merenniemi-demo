import { Menu, Phone, X } from 'lucide-react'
import { useRef } from 'react'
import { Logo } from '../components/brand'
import { AskLink, CallButton } from '../components/ui'
import { PhoneLink } from '../core/media/links'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { site } from '../core/runtime'
import { company, hoursSummary } from '../data/company'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative inline-flex min-h-11 items-center px-3 font-display text-[1.02rem] font-bold italic [font-stretch:108%] transition-colors xl:px-4 ${
    isActive
      ? 'text-ink after:absolute after:inset-x-3 after:bottom-0.5 after:h-[0.3rem] after:bg-red after:[clip-path:polygon(0.25rem_0,100%_0,100%_100%,0_100%)] xl:after:inset-x-4'
      : 'text-steel hover:text-ink'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-14 items-center justify-between border-b border-line font-display text-[1.7rem] font-extrabold italic [font-stretch:110%] ${isActive ? 'text-red-ink' : 'text-ink hover:text-red-ink'}`

export function Header() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()

  return (
    <header ref={header} className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex h-[4.75rem] items-center justify-between gap-4">
        <HomeLink className="flex min-w-0 flex-1 items-center py-2 lg:flex-none">
          <Logo className="h-auto w-full max-w-[11.5rem] min-[400px]:max-w-[13rem] sm:max-w-[15rem] lg:w-[15.5rem]" />
        </HomeLink>

        <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.to}>
                <NavItemLink item={item} className={desktopLink} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <CallButton location="header" className="btn btn-red btn-sm hidden lg:inline-flex" label={site.business.phone} />
          <PhoneLink
            phone={site.business.phone}
            location="header_mobile"
            aria-label={`Soita ${site.business.phone}`}
            className="grid size-11 place-items-center rounded-[0.25rem] bg-red-strong text-white lg:hidden"
          >
            <Phone aria-hidden="true" className="size-5" strokeWidth={2.4} />
          </PhoneLink>
          <button {...menu.buttonProps} className="inline-flex min-h-11 items-center gap-1.5 rounded-[0.25rem] px-2.5 font-semibold hover:bg-mist sm:gap-2 sm:px-3 lg:hidden">
            {menu.open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            <span className="max-[359px]:sr-only">{menu.open ? 'Sulje' : 'Valikko'}</span>
          </button>
        </div>
      </div>

      <nav {...menu.panelProps} aria-label="Mobiilivalikko" data-nav="mobile" className="max-h-[calc(100dvh-4.75rem)] overflow-y-auto border-t border-line bg-white lg:hidden">
        <ul className="wrap pt-2">
          {nav.map((item) => (
            <li key={item.to}>
              <NavItemLink item={item} className={mobileLink} onClick={menu.close} />
            </li>
          ))}
        </ul>
        <div className="wrap grid gap-3 pt-6 pb-10 sm:grid-cols-2">
          <CallButton location="mobile_menu" className="btn btn-red w-full" />
          <AskLink location="mobile_menu" className="btn btn-line w-full" />
          <p className="text-steel sm:col-span-2">
            {company.street}, {company.postal} · {hoursSummary}
          </p>
        </div>
      </nav>
    </header>
  )
}
