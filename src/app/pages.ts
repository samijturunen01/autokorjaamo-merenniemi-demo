/**
 * PROJECT WIRING: layout, 404 page and route id → page component.
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import { Company } from '../pages/Company'
import { Contact } from '../pages/Contact'
import { Home } from '../pages/Home'
import { NotFound, Privacy } from '../pages/Misc'
import { servicePages } from '../pages/ServicePage'
import { Services } from '../pages/Services'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound
export const pages: Record<string, ComponentType> = {
  home: Home,
  services: Services,
  ...servicePages,
  company: Company,
  contact: Contact,
  privacy: Privacy,
}
