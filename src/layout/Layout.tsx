import { Outlet } from 'react-router'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { useReveal } from '../hooks/useReveal'
import { Footer } from './Footer'
import { Header } from './Header'
import { MobileCallBar } from './MobileCallBar'

export function Layout() {
  useReveal()
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SkipLink>Siirry sisältöön</SkipLink>
      <Header />
      <Main className="flex-1">
        <Outlet />
      </Main>
      <Footer />
      <MobileCallBar />
    </div>
  )
}
