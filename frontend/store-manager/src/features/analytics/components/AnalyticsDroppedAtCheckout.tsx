export const AnalyticsDroppedAtCheckout = () => {
  return (
    <div className="self-stretch h-full p-4 bg-gray-100 rounded-3xl inline-flex flex-col justify-between items-start overflow-hidden">
      <div className="self-stretch justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
        Dropped at Checkout
      </div>
      <div className="self-stretch flex flex-col justify-center items-start gap-0.5">
        <div className="justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-snug">
          abandonment
        </div>
        <div className="text-right justify-start text-green-700 text-4xl font-bold font-['Inter'] leading-10">
          52%
        </div>
      </div>
    </div>
  )
}
