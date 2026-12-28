import config from 'config'

import SilentNetworkErrorWrapper from 'layouts/shared/SilentNetworkErrorWrapper'

import AnnouncementBanner from './AnnouncementBanner'
import BundleFeedbackBanner from './BundleFeedbackBanner'
import OktaBanners from './OktaBanners'
import ProPlanFeedbackBanner from './ProPlanFeedbackBanner'
import TeamPlanFeedbackBanner from './TeamPlanFeedbackBanner'
import TokenlessBanner from './TokenlessBanner'
import TrialBanner from './TrialBanner'

const GlobalTopBanners: React.FC = () => {
  return (
    <SilentNetworkErrorWrapper>
      <div className="[&>*:last-child]:block">
        {config.IS_SELF_HOSTED ? null : (
          <SilentNetworkErrorWrapper>
            <AnnouncementBanner />
          </SilentNetworkErrorWrapper>
        )}

        <SilentNetworkErrorWrapper>
          <OktaBanners />
        </SilentNetworkErrorWrapper>

        <SilentNetworkErrorWrapper>
          <TrialBanner />
        </SilentNetworkErrorWrapper>

        {config.IS_SELF_HOSTED ? null : (
          <>
            <SilentNetworkErrorWrapper>
              <TeamPlanFeedbackBanner />
            </SilentNetworkErrorWrapper>

            <SilentNetworkErrorWrapper>
              <ProPlanFeedbackBanner />
            </SilentNetworkErrorWrapper>

            <SilentNetworkErrorWrapper>
              <BundleFeedbackBanner />
            </SilentNetworkErrorWrapper>
          </>
        )}

        <SilentNetworkErrorWrapper>
          <TokenlessBanner />
        </SilentNetworkErrorWrapper>
      </div>
    </SilentNetworkErrorWrapper>
  )
}

export default GlobalTopBanners
