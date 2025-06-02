export const FUNDRAISING_STATUS = {
  live: 'Live',
  succeed: 'Succeed',
  failed: 'Failed',
  draft: 'Draft',
}

export const FUNDRAISING_STATUS_FILTERS = [
  {
    label: 'All',
    value: 'all',
  },
  ...Object.keys(FUNDRAISING_STATUS)
    .filter((status) => status !== 'deleted')
    .map((status) => ({
      label: FUNDRAISING_STATUS[status as keyof typeof FUNDRAISING_STATUS],
      value: status,
    })),
]
