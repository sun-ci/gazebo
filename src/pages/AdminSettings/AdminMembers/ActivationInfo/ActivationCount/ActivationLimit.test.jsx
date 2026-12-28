import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route } from 'react-router-dom'

import config from 'config'

import ActivationLimit from './ActivationLimit'

vi.mock('config')

const wrapper = ({ children }) => (
  <MemoryRouter initialEntries={['/admin/gh/users']}>
    <Route path="/admin/:provider/users">{children}</Route>
  </MemoryRouter>
)

describe('ActivationCount', () => {
  afterEach(() => {
    config.IS_SELF_HOSTED = false
  })

  describe('it renders component', () => {
    it('displays info message', async () => {
      render(<ActivationLimit />, { wrapper })
      const link = await screen.findByText('sales@codecov.io')

      expect(link).toBeInTheDocument()
      expect(link).toHaveAttribute('href', 'mailto:sales@codecov.io')
    })

    it('links to the Slack channel on self hosted', async () => {
      config.IS_SELF_HOSTED = true
      render(<ActivationLimit />, { wrapper })

      const link = await screen.findByRole('link', { name: /Slack channel/ })
      expect(link).toHaveAttribute(
        'href',
        'https://sun-asterisk.enterprise.slack.com/archives/C083TUY14AG'
      )
      expect(screen.queryByText('sales@codecov.io')).not.toBeInTheDocument()
    })
  })
})
