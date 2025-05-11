import { ArrowDown, ArrowUp } from 'lucide-react'

export default function SortableHeader({
  column,
  label,
}: {
  column: any
  label: string
}) {
  return (
    <button
      onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
      className="flex items-center gap-1 text-left font-medium"
    >
      {label}
      {column.getIsSorted() === 'asc' && <ArrowUp className="w-4 h-4" />}
      {column.getIsSorted() === 'desc' && <ArrowDown className="w-4 h-4" />}
    </button>
  )
}
