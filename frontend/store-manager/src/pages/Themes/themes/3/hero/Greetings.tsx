import { useAtomValue } from 'jotai'
import { Button, classNames, smoothScrollToElement } from '@setia/ui'
import { useMemo } from 'react'
import { useStore } from '@/features/store/hooks'

export const Greetings = () => {
  const { store } = useStore()

  const name = store?.user?.fullName || ''

  const fullNameFontSize = useMemo(() => {
    if (name.length <= 18) {
      return 'text-4xl'
    } else if (name.length <= 24) {
      return 'text-3xl'
    } else if (name.length <= 30) {
      return 'text-2xl'
    } else {
      return 'text-xl'
    }
  }, [name])

  if (!store) return null

  return (
    <section className="w-full flex flex-col items-center justify-between gap-12 py-12">
      <div className="flex flex-col gap-4 items-center justify-center">
        <h1 className="text-2xl font-normal text-black">Hey 👋 I’m</h1>
        <p
          className={classNames(
            'text-4xl font-bold pacifico',
            fullNameFontSize
          )}
        >
          {name}
        </p>
        <p className="text-2xl text-black text-center mx-2">
          {store.tagline || ''}
        </p>
      </div>
      <div className="flex flex-col gap-4 items-center justify-between w-full px-6">
        <Button
          variant="primary"
          size="lg"
          className="rounded-full w-full"
          style={{
            backgroundColor: '#73DA7A',
          }}
          onClick={() => smoothScrollToElement('current-products')}
        >
          <p className="text-black">Get to Know Better</p>
        </Button>
      </div>
    </section>
  )
}
