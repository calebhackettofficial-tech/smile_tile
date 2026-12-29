import type { Metadata } from 'next'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { HeroModule } from '@/components/site/Hero'
import { SiteLink } from '@/components/site/SiteLink'
import { getBlogGuides } from '@/content/pages/cms-posts'
import { stainedGlassDesignStudies } from '@/content/stained-glass/stained-glass'
import { legalHeroImage } from '@/content/pages/legal'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { routes } from '@/lib/routes'
import { socialMetadata } from '@/lib/seo'
import { CASE_STUDIES } from '@/content/projects/case-studies'
import { getProjectEntries } from '@/content/projects/cms-projects'
import { CITIES, SERVICES } from '@/lib/site'

import styles from './sitemap.module.css'

const sitemapTitle = 'Sitemap: Every Page and Service Area'
const sitemapDescription =
  'Every page on the Smile Tile website, grouped by services, service areas, guides, company and legal pages.'

export const metadata: Metadata = {
  title: sitemapTitle,
  description: sitemapDescription,
  alternates: { canonical: routes.sitemapPage },
  ...socialMetadata(sitemapTitle, sitemapDescription, routes.sitemapPage),
}

type SitemapLink = { label: string; href: string }
type SitemapGroup = { title: string; links: SitemapLink[] }

const sitemapGroups = (
  guides: readonly { slug: string; title: string }[],
  projects: readonly { slug: string; title: string }[]
): SitemapGroup[] => [
  {
    title: 'Services',
    links: [
      { label: 'All services', href: routes.services },
      ...SERVICES.map((service) => ({ label: service.name, href: routes.service(service.slug) })),
    ],
  },
  {
    title: 'Service areas',
    links: [
      { label: 'All service areas', href: routes.locations },
      ...CITIES.map((city) => ({ label: city.name, href: routes.location(city.slug) })),
    ],
  },
  {
    title: 'Guides',
    links: [
      { label: 'All guides', href: routes.blog },
      ...guides.map((post) => ({
        label: post.title,
        href: routes.article(post.slug),
      })),
    ],
  },
  {
    title: 'Stained glass',
    links: [
      { label: 'Stained glass and tile art', href: routes.stainedGlass },
      { label: 'How a stained-glass panel is made', href: routes.stainedGlassProcess },
      ...stainedGlassDesignStudies.map((study) => ({
        label: `${study.shortName} (design study)`,
        href: routes.stainedGlassDesign(study.slug),
      })),
    ],
  },
  {
    title: 'Projects',
    links: [
      { label: 'All projects', href: routes.projects },
      { label: 'General contracting', href: routes.generalContracting },
      ...[...projects, ...CASE_STUDIES].map((project) => ({
        label: project.title,
        href: routes.project(project.slug),
      })),
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Home', href: routes.home },
      { label: 'About', href: routes.about },
      { label: 'Projects', href: routes.projects },
      { label: 'Contact', href: routes.contact },
      { label: 'Sitemap', href: routes.sitemapPage },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: routes.privacy },
      { label: 'Terms', href: routes.terms },
      { label: 'Cookies', href: routes.cookies },
      { label: 'Accessibility', href: routes.accessibility },
    ],
  },
]

/** HTML sitemap: every canonical page, grouped. Lists the same routes as sitemap.xml. */
export default async function SitemapPage() {
  const [guides, projects] = await Promise.all([getBlogGuides(), getProjectEntries()])
  const groups = sitemapGroups(guides, projects)
  return (
    <>
      <Header />
      <main id="main-content" className={styles.main}>
        <Breadcrumbs crumbs={breadcrumbs.page('Sitemap', routes.sitemapPage)} />
        <HeroModule mediaLabel="Sitemap hero image" image={legalHeroImage} headline="Sitemap" />
        <div className={styles.inner}>
          {groups.map((group) => (
            <section
              key={group.title}
              className={styles.group}
              aria-labelledby={`sitemap-${group.title}`}
            >
              <h2 id={`sitemap-${group.title}`} className={styles.groupTitle}>
                {group.title}
              </h2>
              <ul className={styles.list}>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <SiteLink
                      href={link.href}
                      color="inherit"
                      underline="hover"
                      className={styles.link}
                    >
                      {link.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
