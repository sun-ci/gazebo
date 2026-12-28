import { render, screen } from '@testing-library/react'

import config from 'config'

import GlobalTopBanners from './GlobalTopBanners'

vi.mock('config')

vi.mock('./TrialBanner', () => ({
  default: () => 'TrialBanner',
}))
vi.mock('./TeamPlanFeedbackBanner', () => ({
  default: () => 'TeamPlanFeedbackBanner',
}))
vi.mock('./ProPlanFeedbackBanner', () => ({
  default: () => 'ProPlanFeedbackBanner',
}))
vi.mock('./BundleFeedbackBanner', () => ({
  default: () => 'BundleFeedbackBanner',
}))
vi.mock('./OktaBanners', () => ({
  default: () => 'OktaBanners',
}))
vi.mock('./TokenlessBanner', () => ({
  default: () => 'TokenlessBanner',
}))
vi.mock('./AnnouncementBanner', () => ({
  default: () => 'AnnouncementBanner',
}))

describe('GlobalTopBanners', () => {
  beforeEach(() => {
    config.IS_SELF_HOSTED = false
  })

  it('renders sentry trial banner', async () => {
    render(<GlobalTopBanners />)

    const banner = await screen.findByText(/TrialBanner/)
    expect(banner).toBeInTheDocument()
  })

  it('renders team plan feedback banner', async () => {
    render(<GlobalTopBanners />)

    const banner = await screen.findByText(/TeamPlanFeedbackBanner/)
    expect(banner).toBeInTheDocument()
  })

  it('renders pro plan feedback banner', async () => {
    render(<GlobalTopBanners />)

    const banner = await screen.findByText(/ProPlanFeedbackBanner/)
    expect(banner).toBeInTheDocument()
  })

  it('renders bundle feedback banner', async () => {
    render(<GlobalTopBanners />)

    const banner = await screen.findByText(/ProPlanFeedbackBanner/)
    expect(banner).toBeInTheDocument()
  })

  it('renders okta banners', async () => {
    render(<GlobalTopBanners />)

    const banner = await screen.findByText(/OktaBanners/)
    expect(banner).toBeInTheDocument()
  })

  it('renders tokenless banner', async () => {
    render(<GlobalTopBanners />)

    const banner = await screen.findByText(/TokenlessBanner/)
    expect(banner).toBeInTheDocument()
  })

  it('renders announcement banner', async () => {
    render(<GlobalTopBanners />)

    const banner = await screen.findByText(/AnnouncementBanner/)
    expect(banner).toBeInTheDocument()
  })

  describe('self hosted build', () => {
    it.each([
      'AnnouncementBanner',
      'TeamPlanFeedbackBanner',
      'ProPlanFeedbackBanner',
      'BundleFeedbackBanner',
    ])('does not render %s', async (name) => {
      config.IS_SELF_HOSTED = true
      render(<GlobalTopBanners />)

      const oktaBanners = await screen.findByText(/OktaBanners/)
      expect(oktaBanners).toBeInTheDocument()

      const banner = screen.queryByText(new RegExp(name))
      expect(banner).not.toBeInTheDocument()
    })
  })
})
