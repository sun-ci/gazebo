import config from 'config'

import A from 'ui/A'

const ExampleBlurb = () => {
  if (config.IS_SELF_HOSTED) {
    return (
      <div data-testid="example-blurb">
        &#128193; View a{' '}
        <A
          to={{ pageName: 'codecovExampleJSGHAWorkflow' }}
          isExternal
          hook="codecov-workflow-intro"
        >
          GitHub Actions workflow example
        </A>{' '}
        or{' '}
        <A
          to={{ pageName: 'codecovExampleJSSunCIWorkflow' }}
          isExternal
          hook="codecov-sun-ci-workflow-intro"
        >
          .sun-ci.yml example
        </A>
        .
      </div>
    )
  }

  return (
    <div data-testid="example-blurb">
      &#128193; View a{' '}
      <A
        to={{ pageName: 'codecovExampleJSCircleCIWorkflow' }}
        isExternal
        hook="codecov-workflow-intro"
      >
        JavaScript config.yml example
      </A>{' '}
      and see{' '}
      <A
        to={{ pageName: 'codecovExampleJSCircleCIWorkflowSteps' }}
        isExternal
        hook="codecov-cli-intro"
      >
        the setup on CircleCI
      </A>
      .
    </div>
  )
}

export default ExampleBlurb
