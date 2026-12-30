import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ContactForm } from '@/components/contact-form'
import { homeContent } from '@/components/home-content'
import type { Lang } from '@/lib/site'

interface Profile {
  href: string
  text: string
  /** Named for screen readers when the visible text is only a username. */
  site?: string
  viewBox: string
  icon: ReactNode
}

const PROFILES: Profile[] = [
  {
    href: 'mailto:luukien2910@gmail.com',
    text: 'luukien2910@gmail.com',
    viewBox: '0 0 16 16',
    icon: <path d="M0 3h16v1.2L8 9 0 4.2zM0 5.7V13h16V5.7l-8 4.8z" />,
  },
  {
    href: 'https://www.linkedin.com/in/chikienluu/',
    text: 'chikienluu',
    site: 'LinkedIn',
    viewBox: '0 0 16 16',
    icon: <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />,
  },
  {
    href: 'https://github.com/luwukien',
    text: 'luwukien',
    site: 'GitHub',
    viewBox: '0 0 16 16',
    icon: <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />,
  },
  {
    href: 'https://www.upwork.com/freelancers/~010fa0bf479f70a013',
    text: 'Upwork',
    viewBox: '0 0 24 24',
    icon: <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />,
  },
  {
    href: 'https://www.instagram.com/chikiennluu/',
    text: 'chikiennluu',
    site: 'Instagram',
    viewBox: '0 0 24 24',
    icon: <g fill="none" stroke="currentColor" strokeWidth="2.4"><rect x="2" y="2" width="20" height="20" rx="5.5" /><circle cx="12" cy="12" r="4.6" /><circle cx="17.6" cy="6.4" r="1.4" fill="currentColor" stroke="none" /></g>,
  },
  {
    href: 'https://facebook.com/kienchiluu2910',
    text: 'kienchiluu2910',
    site: 'Facebook',
    viewBox: '0 0 24 24',
    icon: <path d="M14 8.5V6.6c0-.9.2-1.4 1.5-1.4H17V2h-2.6C11.3 2 10 3.5 10 6.2v2.3H8V12h2v10h4V12h2.7l.4-3.5z" />,
  },
]

const LANGUAGES = [
  { lang: 'en', code: 'EN', name: 'English', href: '/' },
  { lang: 'vi', code: 'VN', name: 'Tiếng Việt', href: '/vi' },
] as const

const column = 'mx-auto max-w-[728px] px-6'
const link = 'text-[#2451b3] underline-offset-[3px] hover:underline'
const proseLinks = '[&_a]:text-[#2451b3] [&_a]:underline-offset-[3px] hover:[&_a]:underline'

export function HomePage({ lang }: { lang: Lang }) {
  const { labels, nav, intro, education, contact, form } = homeContent[lang]

  return (
    <div className="text-lg leading-[1.6]">
      <header className="border-b border-[#e4e4e4]">
        <div className={`${column} flex flex-wrap items-center justify-between gap-x-8 py-3`}>
          <h1 className="text-2xl leading-[44px]">Chi Kien Luu</h1>
          <div role="group" aria-label={labels.language} className="-mr-2 flex items-center text-base sm:order-2">
            {LANGUAGES.map((item, i) => (
              <span key={item.lang} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden="true" className="text-[#8a8a8a]">
                    |
                  </span>
                )}
                <Link
                  href={item.href}
                  lang={item.lang}
                  hrefLang={item.lang}
                  aria-label={item.name}
                  aria-current={item.lang === lang ? 'page' : undefined}
                  className={`flex h-11 min-w-10 items-center justify-center ${
                    item.lang === lang ? 'font-semibold' : 'text-[#616161] underline-offset-[3px] hover:underline'
                  }`}
                >
                  {item.code}
                </Link>
              </span>
            ))}
          </div>
          <nav
            aria-label={labels.menu}
            className="flex w-full flex-wrap gap-x-6 text-base leading-[44px] sm:order-1 sm:ml-auto sm:w-auto"
          >
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="underline-offset-[3px] hover:underline">
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className={`${column} pb-[72px] pt-14`}>
        <section aria-label={labels.about} className={`flow-root ${proseLinks}`}>
          <Image
            src="/images/avatar.jpg"
            alt={labels.photo}
            width={270}
            height={270}
            sizes="270px"
            priority
            className="float-right mb-4 ml-7 mt-1 aspect-square w-[clamp(116px,40%,270px)] rounded-full object-cover"
          />
          {intro.map((paragraph, i) => (
            <p key={i} className="mb-[18px] last:mb-0">
              {paragraph}
            </p>
          ))}
        </section>

        <section id="education" className="mt-[60px]">
          <h2 className="mb-5 text-2xl font-semibold leading-[1.3]">{education.heading}</h2>
          <h3 className="font-semibold">{education.title}</h3>
          <p className="mt-1">{education.body}</p>
        </section>
      </main>

      <footer id="contact" className="border-t border-[#e4e4e4]">
        <div className={`${column} flex flex-wrap items-start gap-x-12 gap-y-7 pb-14 pt-10 text-base leading-[1.6]`}>
          <ul>
            {PROFILES.map((profile) => (
              <li key={profile.href}>
                <a
                  href={profile.href}
                  aria-label={profile.site && `${profile.site}: ${profile.text}`}
                  className={`flex min-h-10 items-center gap-2.5 ${link}`}
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox={profile.viewBox}
                    fill="currentColor"
                    className="flex-none text-[#6b6b6b]"
                  >
                    {profile.icon}
                  </svg>
                  {profile.text}
                </a>
              </li>
            ))}
          </ul>
          <div className="min-w-0 flex-[1_1_300px] pt-[7px]">
            <p className="mb-5 text-[#5c5c5c]">{contact}</p>
            <ContactForm text={form} />
          </div>
        </div>
      </footer>
    </div>
  )
}
