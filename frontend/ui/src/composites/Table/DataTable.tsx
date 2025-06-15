import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  PaginationState,
  SortingState,
  useReactTable,
} from '@tanstack/react-table'
import { useState } from 'react'
import {
  Button,
  Loading,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../primitives'
import { classNames } from '../../utility'
import {
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline'

interface Props {
  data?: any[]
  columns: ColumnDef<any, any>[]
  loading?: boolean
  columnVisibility?: Record<string, boolean>
  pagination?: boolean
  pageSize?: number
  tableRowClassName?: string
  paginationClassName?: string
}

export const DataTable = (props: Props) => {
  const {
    data,
    columns,
    loading,
    columnVisibility,
    pagination = true,
    pageSize = 10,
    tableRowClassName,
    paginationClassName,
  } = props

  // sort
  const [sorting, setSorting] = useState<SortingState>([])

  // filter
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  // row selection
  const [rowSelection, setRowSelection] = useState({})

  // pagination
  const [_pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: pageSize,
  })

  // table instance
  const table = useReactTable<any>({
    data: data || [],
    columns: columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    columnResizeMode: 'onChange',
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
      rowSelection,
      columnVisibility,
      pagination: _pagination,
    },
  })

  // pagination
  const isLastPage = !table.getCanNextPage()
  const isFirstPage = !table.getCanPreviousPage()
  const currentPage = table.getState().pagination.pageIndex
  const itemsPerPage = table.getState().pagination.pageSize
  const totalItems = data?.length || 0

  /**
	 * scenario 1:
		current page = 1, max page = 10, then show 1 2 3 4 5

		scenario 2:
		current page = 3, max page = 10, then show 1 2 3 4 5

		scenario 3:
		current page = 4, max page = 10, then show 2 3 4 5 6, 4 will be in the middle

		scenario 4:
		current page = 7, max page = 10, then show 5 6 7 8 9, 7 will be in the middle

		scenario 5:
		current page = 9. max page = 10, then show 6 7 8 9 10, 9 will not be in the middle since it's not possible because the list must be at least 5
	 */
  const getVisiblePages = () => {
    const totalVisiblePages = 5

    // Handle cases where the total pages are less than the total visible pages
    const maxPage = table.getPageCount()
    if (maxPage <= totalVisiblePages) {
      return Array.from({ length: maxPage }, (_, i) => i + 1)
    }

    // Scenario 1, 2, and 3: Current page is among the first 3
    if (currentPage + 1 <= 3) {
      return Array.from({ length: totalVisiblePages }, (_, i) => i + 1)
    }

    // Scenario 5, and similar cases: Current page is among the last 3
    if (currentPage + 1 >= maxPage - 2) {
      return Array.from(
        { length: totalVisiblePages },
        (_, i) => maxPage - 4 + i
      )
    }

    // All other scenarios: Current page is somewhere in the middle
    return Array.from(
      { length: totalVisiblePages },
      (_, i) => currentPage + 1 - 2 + i
    )
  }

  return (
    <div className="rounded-xl border-gray-200 overflow-hidden">
      <Table className="table-fixed w-full rounded-xl">
        <TableHeader className="bg-gray-200 text-gray-500 px-3 py-4 rounded-xl">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="px-3 border-none">
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead
                    key={header.id}
                    className="px-6 py-4"
                    style={{ width: header.getSize() }}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody className="relative">
          {loading ? (
            <TableRow className="">
              <TableCell
                colSpan={table.getVisibleLeafColumns().length}
                className="h-12 text-center"
              >
                <div className="flex w-full items-center justify-center gap-2">
                  <Loading className="h-4 w-4 mr-0" />
                  Retrieving data...
                </div>
              </TableCell>
            </TableRow>
          ) : table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row, index) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && 'selected'}
                className={classNames(
                  'border-b border-b-gray-200',
                  tableRowClassName
                )}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className="px-6 py-4"
                    style={{ width: cell.column.getSize() }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={table.getVisibleLeafColumns().length}
                className="h-12 text-center"
              >
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {pagination && (
        <div
          className={classNames(
            'flex items-center justify-between w-full px-6 py-4',
            data?.length === 0 && 'hidden',
            paginationClassName
          )}
        >
          {/* <button
          className={classNames(
            'mr-2 cursor-pointer rounded-full p-2',
            isFirstPage ? 'cursor-default opacity-30' : ''
          )}
          disabled={isFirstPage}
          onClick={table.firstPage}
        >
          <ChevronDoubleLeftIcon className="h-4 w-4" />
        </button> */}
          <Button
            variant="outline"
            disabled={isFirstPage}
            onClick={table.previousPage}
          >
            Previous
          </Button>
          {/* <div className="flex">
          {getVisiblePages().map((page, i) => (
            <button
              key={`${page}-${i}`}
              className={`hover:bg-primary-300 mr-2  rounded-full px-4 py-2 ${
                table.getState().pagination.pageIndex + 1 === page
                  ? 'bg-primary-200 hover:bg-primary-200 text-white'
                  : 'text-white'
              }`}
              onClick={() => table.setPageIndex(page - 1)}
              disabled={table.getState().pagination.pageIndex + 1 === page}
            >
              {page}
            </button>
          ))}
        </div> */}

          <span className="text-sm text-gray-500">
            {`Page ${
              table.getState().pagination.pageIndex + 1
            } of ${table.getPageCount()}`}
          </span>

          <Button
            variant="outline"
            disabled={isLastPage}
            onClick={table.nextPage}
          >
            Next
          </Button>
          {/* <button
          className={classNames(
            'mr-2 cursor-pointer rounded-full p-2',
            isLastPage ? 'cursor-default opacity-30' : ''
          )}
          disabled={isLastPage}
          onClick={table.lastPage}
        >
          <ChevronDoubleRightIcon className="h-4 w-4" />
        </button> */}
        </div>
      )}
    </div>
  )
}
