import { useMemo } from 'react'
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  Button,
  Calendar,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@setia/ui'
import { CalendarIcon, ChevronDown } from 'lucide-react'
import { format } from 'date-fns'
import StatusFilter from '@/components/StatusFilter'
import { useEarningsState } from '../hooks/useEarningsState'
import { PaymentStatus } from '@/queries/generated/graphql'
import { DateRange } from 'react-day-picker'

export const ProjectEarningsTimeframe = () => {
  const {
    selectedTimeframe,
    setSelectedTimeframe,
    customDateRange,
    setCustomDateRange,
    filterMode,
    setFilterMode,
    orderStatus,
    setOrderStatus,
  } = useEarningsState()

  const timeframes = [
    { label: 'Last 7 Days', value: '7' },
    { label: 'Last 2 Weeks', value: '14' },
    { label: 'Last 30 Days', value: '30' },
    { label: 'All Time', value: 'all' },
  ]

  const statuses = [
    { label: 'All Status', value: 'all' },
    ...Object.values(PaymentStatus).map((s) => ({
      label: s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(),
      value: s,
    })),
  ]

  const formattedRange = useMemo(() => {
    if (customDateRange?.from && customDateRange?.to) {
      return `${format(customDateRange.from, 'dd MMM yyyy')} - ${format(
        customDateRange.to,
        'dd MMM yyyy'
      )}`
    }
    if (customDateRange?.from)
      return format(customDateRange.from, 'dd MMM yyyy')
    return 'Custom Date'
  }, [customDateRange])

  return (
    <div className="flex items-center justify-between">
      <StatusFilter
        statuses={timeframes}
        selectedStatus={selectedTimeframe}
        handleStatusChange={(v) => {
          setSelectedTimeframe(v)
          setFilterMode('preset')
        }}
        data={[]}
      />

      <div className="flex items-center gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button className="rounded-lg text-sm px-4 py-2 gap-2 bg-white border-neutral-200 border">
              <CalendarIcon className="h-4 w-4" />
              {formattedRange}
              <ChevronDown className="h-4 w-4" />
            </Button>
          </PopoverTrigger>

          {/* wider content, no clipping */}
          <PopoverContent
            align="center"
            sideOffset={8}
            className="relative left-[-20px] bg-white p-4 rounded-xl shadow-xl border w-[580px] overflow-visible"
          >
            <Calendar
              mode="range"
              numberOfMonths={2}
              showOutsideDays
              selected={customDateRange}
              onSelect={(range: DateRange | undefined) => {
                setCustomDateRange(range)
                setFilterMode('custom')
              }}
              /* make two months lay out cleanly and un-dim the second month */
              className="rdp-two-months"
              classNames={{
                months: 'flex gap-6',
                month: 'space-y-4',
                caption: 'flex justify-between items-center px-2',
                caption_label: 'text-sm font-medium',
                nav: 'flex items-center gap-1',
                table: 'w-full border-collapse',
                head_row: 'flex',
                head_cell: 'w-9 text-xs text-muted-foreground',
                row: 'flex w-full mt-2',
                cell: 'w-9 h-9 text-center',
                day: 'w-9 h-9 p-0 aria-selected:opacity-100',
                day_selected: 'bg-foreground text-background',
                day_today: 'font-medium',
                day_outside: 'text-muted-foreground/50',
              }}
            />

            <div className="flex justify-end gap-2 mt-3">
              <Button
                variant="ghost"
                onClick={() => {
                  setCustomDateRange(undefined)
                  setFilterMode('preset')
                }}
              >
                Clear
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        <Select value={orderStatus} onValueChange={setOrderStatus}>
          <SelectTrigger className="w-[150px] rounded-lg text-sm px-4 py-2">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            {statuses.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
