import MetricWidget from '@/components/MetricWidget'
import PageHeading from '@/components/PageHeading'
import {
  TipsAggregateFragment,
  TipsFragment,
} from '@/queries/generated/graphql'
import { useAuthState } from '@/state'
import { formatThousandSeparator } from '@/utils/function'
import {
  DataTable,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@setia/ui'
import { tipsColumns } from './TipsColumns'

type Props = {
  tips: TipsFragment[]
  tipsAggregate: TipsAggregateFragment
}

export default function TipsList({ tips, tipsAggregate }: Props) {
  const { firstName } = useAuthState()

  // get max tips record by accumulating per user
  const maxTip = tips.reduce(
    (max, tip) => {
      // Skip anonymous tips
      if (tip.isAnonymous) return max

      // Accumulate amount per user
      const currentAmount = tips.reduce((sum, t) => {
        if (t.userEmail === tip.userEmail && !t.isAnonymous) {
          return sum + t.amount
        }
        return sum
      }, 0)

      // Update max if this user's total is higher
      if (currentAmount > max.amount) {
        return {
          amount: currentAmount,
          userEmail: tip.userEmail,
          isAnonymous: false,
        }
      }
      return max
    },
    { amount: 0, userEmail: '', isAnonymous: false }
  )

  // Count unique supporters + each anonymous tip
  const uniqueSupporters = tips.reduce(
    (acc, tip) => {
      if (tip.isAnonymous) {
        // Count each anonymous tip as a separate supporter
        acc.anonymousCount++
      } else {
        // Add unique email to set
        acc.emails.add(tip.userEmail)
      }
      return acc
    },
    {
      emails: new Set<string>(),
      anonymousCount: 0,
    }
  )

  const supporterCount =
    uniqueSupporters.emails.size + uniqueSupporters.anonymousCount

  return (
    <div className="p-6">
      <div className="text-black flex flex-col gap-8">
        <PageHeading
          title={`Hey ${firstName},`}
          subtitle="Check out the support from your fans"
        />

        <div className="grid grid-cols-4 gap-6">
          <MetricWidget
            label="Total Balance"
            withCurrency
            value={formatThousandSeparator(
              tipsAggregate.aggregate?.sum?.amount || 0
            )}
          />
          <MetricWidget
            label="Average Tip"
            withCurrency
            value={formatThousandSeparator(
              tipsAggregate.aggregate?.avg?.amount || 0
            )}
          />
          <MetricWidget label="Supporters" value={supporterCount} />
          <MetricWidget
            label="Top Supporter"
            additionalInfo={
              <span className="text-xs text-zinc-800">
                Donated IDR {formatThousandSeparator(maxTip.amount)}
              </span>
            }
            value={
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    {maxTip.isAnonymous ? 'Anonymous' : maxTip.userEmail}
                  </TooltipTrigger>
                  <TooltipContent className="max-w-80 bg-zinc-800 p-3">
                    <div className="self-stretch rounded-lg flex flex-col justify-start items-start">
                      <div className="self-stretch flex flex-col justify-start items-start gap-1 text-white">
                        {maxTip.isAnonymous ? 'Anonymous' : maxTip.userEmail}
                      </div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            }
          />
        </div>

        <DataTable data={tips} columns={tipsColumns} loading={false} />
      </div>
    </div>
  )
}
