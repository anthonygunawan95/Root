type Props<T> = {
  statuses: { label: string; value: string }[]
  handleStatusChange: (value: string) => void
  selectedStatus: string
  data?: T[]
  withCount?: boolean
  filterKey?: keyof T
}

export default function StatusFilter<T>({
  statuses,
  handleStatusChange,
  selectedStatus,
  data,
  withCount,
  filterKey = 'status' as keyof T,
}: Props<T>) {
  return (
    <div className="p-1.5 bg-gray-200 rounded-lg inline-flex justify-start items-start gap-2 w-fit">
      {statuses.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => handleStatusChange(value)}
          className={`px-4 py-1.5 rounded-lg flex justify-center items-center gap-1 ${
            value === selectedStatus
              ? 'bg-green-700 text-white'
              : 'bg-transparent text-gray-500'
          }`}
        >
          <div className="text-center justify-start flex gap-1">
            <span className="text-sm font-semibold leading-normal">
              {label}
            </span>
            {withCount && (
              <span className="text-slate-400 text-sm font-semibold leading-normal">
                {`· ${
                  data?.filter((item) => item[filterKey] === value).length
                }`}
              </span>
            )}
          </div>
        </button>
      ))}
    </div>
  )
}
