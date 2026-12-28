import { renderHook } from '@testing-library/react'

import config from 'config'

import { UseFrameworkInstructions } from './UseFrameworkInstructions'

vi.mock('config')

const params = { orgUploadToken: undefined, owner: 'codecov', repo: 'gazebo' }

const getWorkflows = () => {
  const { result } = renderHook(() => UseFrameworkInstructions(params))
  return Object.values(result.current).map((f) => f.githubActionsWorkflow)
}

describe('UseFrameworkInstructions', () => {
  afterEach(() => {
    config.IS_SELF_HOSTED = false
    config.API_URL = ''
  })

  it('points every workflow at the self hosted instance', () => {
    config.IS_SELF_HOSTED = true
    config.API_URL = 'https://athena.example.com'

    getWorkflows().forEach((workflow) => {
      expect(workflow).toContain(
        'token: ${{ secrets.CODECOV_TOKEN }}\n          url: https://athena.example.com\n'
      )
    })
  })

  it('does not add a url on cloud', () => {
    config.IS_SELF_HOSTED = false

    getWorkflows().forEach((workflow) => {
      expect(workflow).not.toContain('url:')
    })
  })
})
