import config from 'config'

import { CodecovIcon } from 'assets/svg/codecov'
import A from 'ui/A'

import { FooterItem } from './FooterItem'

function Footer() {
  const year = new Date().getUTCFullYear()

  const copyright = `© ${year} Harness`

  if (config.IS_SELF_HOSTED) {
    return (
      <footer className="flex-none bg-black">
        <nav className="container flex items-center justify-between px-3 py-6 text-white">
          <span className="flex-1">{copyright}</span>
          <A to={{ pageName: 'owner' }} hook={undefined} isExternal={false}>
            <CodecovIcon />
          </A>
          <span className="flex-1 text-right">{config.CODECOV_VERSION}</span>
        </nav>
      </footer>
    )
  }

  const menu = [
    { text: copyright },
    { to: { pageName: 'terms' } },
    { to: { pageName: 'privacy' } },
    { to: { pageName: 'security' } },
    { to: { pageName: 'gdpr' } },
    { to: { pageName: 'pricing' } },
  ]

  return (
    <footer className="flex-none bg-black">
      <nav className="container flex items-center justify-center border-t border-ds-gray-tertiary px-3 py-6 text-white">
        <ul className="flex flex-1 items-center justify-center gap-4">
          <A to={{ pageName: 'owner' }} hook={undefined} isExternal={false}>
            <CodecovIcon />
          </A>
          {menu.map((props, i) => (
            <FooterItem key={`footer-${i}`} {...props} />
          ))}
        </ul>
      </nav>
    </footer>
  )
}

export default Footer
