export const AnalyticsDailyVisitor = () => {
  return (
    <div className="self-stretch self-stretch p-4 bg-gray-200 rounded-3xl inline-flex flex-col justify-start items-start gap-6 overflow-hidden">
      <div className="self-stretch inline-flex justify-between items-start">
        <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
          Daily Visitors
        </div>
        <div className="inline-flex flex-col justify-start items-end gap-0.5 overflow-hidden">
          <div className="inline-flex justify-end items-center gap-1">
            <div className="w-5 h-5 relative overflow-hidden">
              <div className="w-4 h-2.5 left-[1.04px] top-[5.21px] absolute bg-green-700" />
            </div>
            <div className="justify-start text-zinc-800 text-sm font-bold font-['Inter'] leading-tight">
              +2.3k this week
            </div>
          </div>
          <div className="text-right justify-start text-zinc-800 text-xs font-normal font-['Inter'] leading-tight">
            Up 12% from last week
          </div>
        </div>
      </div>
      <div className="self-stretch flex-1 flex flex-col justify-start items-start gap-3">
        <div className="self-stretch flex-1 inline-flex justify-start items-start gap-2">
          <div className="w-4 h-44 inline-flex flex-col justify-between items-end">
            <div className="self-stretch text-center justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-tight">
              5k
            </div>
            <div className="self-stretch text-center justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-tight">
              4k
            </div>
            <div className="self-stretch text-center justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-tight">
              3k
            </div>
            <div className="self-stretch text-center justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-tight">
              2k
            </div>
            <div className="self-stretch text-center justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-tight">
              1k
            </div>
            <div className="self-stretch text-center justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-tight">
              0
            </div>
          </div>
          <div className="flex-1 self-stretch inline-flex flex-col justify-start items-start gap-2">
            <div className="self-stretch flex-1 relative flex flex-col justify-end items-center gap-[0px] overflow-hidden">
              <div className="h-40 left-0 top-0 absolute flex flex-col justify-between items-start">
                <div className="w-[477px] h-0 outline outline-1 outline-offset-[-0.50px] outline-stone-50"></div>
                <div className="w-[477px] h-0 outline outline-1 outline-offset-[-0.50px] outline-stone-50"></div>
                <div className="w-[477px] h-0 outline outline-1 outline-offset-[-0.50px] outline-stone-50"></div>
                <div className="w-[477px] h-0 outline outline-1 outline-offset-[-0.50px] outline-stone-50"></div>
                <div className="w-[477px] h-0 outline outline-1 outline-offset-[-0.50px] outline-stone-50"></div>
                <div className="w-[477px] h-0 outline outline-1 outline-offset-[-0.50px] outline-stone-50"></div>
              </div>
              <div className="w-[477px] h-40 origin-top-left rotate-180 opacity-30 mix-blend-multiply" />
              <div className="w-96 h-24 origin-top-left rotate-180 rounded-2xl outline outline-4 outline-offset-[-2px] outline-slate-400" />
              <div className="w-20 left-[127px] top-[38px] absolute flex flex-col justify-start items-center">
                <div className="px-3 py-2 bg-green-700 rounded-xl inline-flex justify-center items-center gap-2.5">
                  <div className="text-center justify-start text-gray-200 text-sm font-semibold font-['Inter'] leading-normal">
                    1,150
                  </div>
                </div>
                <div className="w-12 h-0 origin-top-left rotate-90 outline outline-2 outline-offset-[-1px] outline-green-700" />
                <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-gray-200" />
              </div>
            </div>
            <div className="self-stretch inline-flex justify-between items-center">
              <div className="w-8 text-center justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-tight">
                Mon
              </div>
              <div className="w-8 text-center justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-tight">
                Tue
              </div>
              <div className="w-8 text-center justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-tight">
                Wed
              </div>
              <div className="w-8 text-center justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-tight">
                Thu
              </div>
              <div className="w-8 text-center justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-tight">
                Fri
              </div>
              <div className="w-8 text-center justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-tight">
                Sat
              </div>
              <div className="w-8 text-center justify-start text-gray-500 text-xs font-normal font-['Inter'] leading-tight">
                Sun
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
