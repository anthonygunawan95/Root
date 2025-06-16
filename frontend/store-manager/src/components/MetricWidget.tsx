type Props = {
  label: string
  value: React.ReactNode
  additionalInfo?: React.ReactNode
  withCurrency?: boolean
}

export default function MetricWidget({
  label,
  value,
  additionalInfo,
  withCurrency,
}: Props) {
  return (
    <div className="p-4 bg-gray-200 rounded-3xl inline-flex flex-col justify-between items-start gap-6 overflow-hidden">
      <div className="self-stretch flex flex-col justify-start items-start gap-2">
        <div className="self-stretch justify-start">
          <span className="text-zinc-800 text-xl font-bold leading-9">
            {label}
          </span>
          {withCurrency && (
            <span className="text-zinc-800 text-xl font-normal leading-9 ml-1">
              (IDR)
            </span>
          )}
        </div>
        <div className="inline-flex justify-end items-center gap-1">
          {additionalInfo}
        </div>
      </div>
      <div className="text-left justify-start text-green-700 text-3xl font-bold leading-loose truncate w-full">
        {value}
      </div>
    </div>
  )
}
