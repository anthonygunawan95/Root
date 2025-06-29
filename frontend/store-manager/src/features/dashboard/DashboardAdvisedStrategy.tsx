import { Card } from '@/pages/Home/Card'

export const DashboardAdvisedStrategy = () => {
  return (
    <Card className="gap-2">
      <div className="w-full flex items-center justify-between">
        <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
          Advised Strategy
        </div>
        <p className="text-primary-300">Powered by AI</p>
      </div>
      <p>
        Pick a niche, stay consistent, engage, repurpose, track, and adapt.
        Prioritize quality and monetize wisely! 🚀
      </p>
    </Card>
  )
}
