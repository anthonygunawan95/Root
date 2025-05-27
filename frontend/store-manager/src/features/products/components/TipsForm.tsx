export default function TipsForm() {
  return (
    <div className="self-stretch p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex flex-col justify-start items-start gap-4 overflow-hidden">
      <div className="self-stretch justify-start text-zinc-800 text-xl font-bold leading-9">
        Predefined Tip Amounts
      </div>
      <div className="self-stretch flex flex-col justify-start items-start">
        <div className="w-[524px] justify-start text-zinc-800 text-base font-semibold leading-relaxed">
          Your fans will see suggested tip amounts
        </div>
        <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
          Predefined values of 10.000, 25.000, 50.000, and 100.000 IDR will
          appear below the custom amount field, so they can tip quickly with one
          tap.
        </div>
      </div>
    </div>
  )
}
