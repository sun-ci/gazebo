import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route } from 'react-router-dom'

import config from 'config'

import NuxtOnboarding from './BundlesTab/BundleOnboarding/NuxtOnboarding'
import RemixOnboarding from './BundlesTab/BundleOnboarding/RemixOnboarding'
import RollupOnboarding from './BundlesTab/BundleOnboarding/RollupOnboarding'
import SolidStartOnboarding from './BundlesTab/BundleOnboarding/SolidStartOnboarding'
import SvelteKitOnboarding from './BundlesTab/BundleOnboarding/SvelteKitOnboarding'
import ViteOnboarding from './BundlesTab/BundleOnboarding/ViteOnboarding'
import WebpackOnboarding from './BundlesTab/BundleOnboarding/WebpackOnboarding'
import CircleCI from './CoverageOnboarding/CircleCI'
import CodecovCLI from './FailedTestsTab/CodecovCLI/CodecovCLI'
import GitHubActions from './FailedTestsTab/GitHubActions/GitHubActions'

vi.mock('config')
vi.mock('services/events/events')
vi.mock('services/repo', () => ({
  useRepo: () => ({ data: { repository: { uploadToken: 'token' } } }),
}))
vi.mock('services/orgUploadToken/useOrgUploadToken', () => ({
  useOrgUploadToken: () => ({ data: null }),
}))
vi.mock('./FailedTestsTab/FrameworkTabsCard', () => ({
  FrameworkTabsCard: () => null,
}))

const URL = 'https://athena.example.com'
const bundleOption = `apiUrl: "${URL}",`

const wrapper: React.FC<React.PropsWithChildren> = ({ children }) => (
  <QueryClientProvider client={new QueryClient()}>
    <MemoryRouter initialEntries={['/gh/codecov/cool-repo/new']}>
      <Route path="/:provider/:owner/:repo/new">{children}</Route>
    </MemoryRouter>
  </QueryClientProvider>
)

describe('onboarding snippets', () => {
  const originalUrl = config.API_URL

  beforeEach(() => {
    config.API_URL = URL
  })

  afterEach(() => {
    config.IS_SELF_HOSTED = false
    config.API_URL = originalUrl
  })

  describe.each([
    ['Vite', ViteOnboarding, [bundleOption]],
    ['Rollup', RollupOnboarding, [bundleOption]],
    ['Webpack', WebpackOnboarding, [bundleOption]],
    ['Nuxt', NuxtOnboarding, [bundleOption]],
    ['Remix', RemixOnboarding, [bundleOption]],
    ['SolidStart', SolidStartOnboarding, [bundleOption]],
    ['SvelteKit', SvelteKitOnboarding, [bundleOption]],
    [
      'CircleCI',
      CircleCI,
      [`- codecov/upload:\n          enterprise_url: ${URL}`],
    ],
    [
      'Tests CLI',
      CodecovCLI,
      [
        `codecovcli -u ${URL} do-upload --report-type test_results`,
        `codecovcli -u ${URL} upload-process`,
      ],
    ],
    [
      'Tests GitHub Actions',
      GitHubActions,
      [
        `    token: \${{ secrets.CODECOV_TOKEN }}\n    url: ${URL}`,
        `          token: \${{ secrets.CODECOV_TOKEN }}\n          url: ${URL}\n      - name: Upload test results`,
      ],
    ],
  ])('%s', (_, Component, expected) => {
    it('sends uploads to this instance on self hosted', async () => {
      config.IS_SELF_HOSTED = true
      const { container } = render(<Component />, { wrapper })

      const examples = screen.queryAllByRole('button', { name: /could look/ })
      for (const example of examples) {
        await userEvent.click(example)
      }

      for (const text of expected) {
        expect(container.textContent).toContain(text)
      }
    })

    it('does not add an instance url on cloud', () => {
      const { container } = render(<Component />, { wrapper })

      expect(container.textContent).not.toContain(URL)
    })
  })
})
