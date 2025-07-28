import { useAtomValue } from 'jotai'
import { Button, classNames, smoothScrollToElement } from '@setia/ui'
import { useMemo } from 'react'
import { useStore } from '@/features/store/hooks'

export const Greetings = () => {
  const { store } = useStore()

  const name = store?.user?.fullName || ''

  const fullNameFontSize = useMemo(() => {
    if (name.length <= 18) {
      return 'text-5xl'
    } else if (name.length <= 24) {
      return 'text-4xl'
    } else if (name.length <= 30) {
      return 'text-3xl'
    } else {
      return 'text-2xl'
    }
  }, [name])

  const firstName = useMemo(() => {
    return name.split(' ')[0]
  }, [name])

  const lastName = useMemo(() => {
    return name.split(' ')[1] || ''
  }, [name])

  if (!store) return null

  return (
    <section className="w-full flex flex-col items-center justify-between gap-12 py-12 pb-4">
      <div className="flex flex-col gap-6 items-center justify-center">
        <div className="flex flex-col items-center justify-center gap-2">
          <p className={classNames('text-4xl font-bold', fullNameFontSize)}>
            {firstName}
          </p>
          <p className={classNames('text-4xl font-bold', fullNameFontSize)}>
            {lastName}
          </p>
        </div>
        <p className="text-sm text-center text-white/70 max-w-[320px]">
          {store.description || ''}
        </p>
      </div>
    </section>
  )
}
