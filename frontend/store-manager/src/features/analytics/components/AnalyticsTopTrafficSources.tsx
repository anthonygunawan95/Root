export const AnalyticsTopTrafficSources = () => {
  return (
    <div className="self-stretch self-stretch p-4 relative bg-gray-200 rounded-3xl inline-flex flex-col justify-start items-center gap-6 overflow-hidden">
      <div className="self-stretch inline-flex justify-start items-start gap-3">
        <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
          Top Traffic Sources
        </div>
      </div>
      <div className="w-[502px] left-[16px] top-[84px] absolute inline-flex justify-between items-start">
        <div className="inline-flex flex-col justify-start items-start gap-4">
          <div className="self-stretch flex flex-col justify-start items-end gap-0.5">
            <div className="self-stretch inline-flex justify-start items-center gap-1">
              <div className="w-3 h-3 bg-green-800 rounded-full" />
              <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
                Instagram
              </div>
            </div>
            <div className="self-stretch justify-start text-zinc-800 text-lg font-bold font-['Inter'] leading-loose">
              37.5%
            </div>
          </div>
          <div className="self-stretch flex flex-col justify-start items-end gap-0.5">
            <div className="self-stretch inline-flex justify-start items-center gap-1">
              <div className="w-3 h-3 bg-green-700 rounded-full" />
              <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
                TikTok
              </div>
            </div>
            <div className="self-stretch justify-start text-zinc-800 text-lg font-bold font-['Inter'] leading-loose">
              25%
            </div>
          </div>
          <div className="self-stretch flex flex-col justify-start items-end gap-0.5">
            <div className="self-stretch inline-flex justify-start items-center gap-1">
              <div className="w-3 h-3 bg-green-400 rounded-full" />
              <div className="justify-start">
                <span className="text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
                  X{' '}
                </span>
              </div>
            </div>
            <div className="justify-start text-zinc-800 text-lg font-bold font-['Inter'] leading-loose">
              22.91%
            </div>
          </div>
        </div>
        <div className="inline-flex flex-col justify-start items-end gap-4">
          <div className="flex flex-col justify-start items-end gap-0.5">
            <div className="self-stretch inline-flex justify-end items-center gap-1">
              <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
                Youtube
              </div>
              <div className="w-3 h-3 bg-emerald-200 rounded-full" />
            </div>
            <div className="self-stretch text-right justify-start text-zinc-800 text-lg font-bold font-['Inter'] leading-loose">
              8.49%
            </div>
          </div>
          <div className="self-stretch flex flex-col justify-start items-end gap-0.5">
            <div className="self-stretch inline-flex justify-end items-center gap-1">
              <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
                Other
              </div>
              <div className="w-3 h-3 bg-green-100 rounded-full" />
            </div>
            <div className="self-stretch text-right justify-start text-zinc-800 text-lg font-bold font-['Inter'] leading-loose">
              6.12%
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
