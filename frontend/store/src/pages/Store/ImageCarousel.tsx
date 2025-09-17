'use client'

import * as React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  classNames,
  type CarouselApi,
} from '@setia/ui'

export default function ImageCarousel({
  images,
  name,
}: {
  images: string[]
  name: string
}) {
  const [api, setApi] = React.useState<any>(null)
  const [selectedIndex, setSelectedIndex] = React.useState(0)

  React.useEffect(() => {
    if (!api) return

    const onSelect = () => setSelectedIndex(api.selectedScrollSnap())

    // fire once and then listen to changes
    onSelect()
    api.on('select', onSelect)

    return () => {
      api.off('select', onSelect)
    }
  }, [api])

  const goTo = (index: number) => api?.scrollTo(index)
  const canSlide = images.length > 1

  return (
    <div className="space-y-4">
      <Carousel
        setApi={setApi}
        opts={{ loop: true, align: 'start' }}
        className="w-full"
      >
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={index}>
              <img
                src={image || '/placeholder.svg'}
                alt={`${name}-${index}`}
                className="w-full aspect-[1] object-cover rounded-t-3xl"
                loading="lazy"
              />
            </CarouselItem>
          ))}
        </CarouselContent>

        {canSlide && (
          <>
            <CarouselPrevious className="left-0" />
            <CarouselNext className="right-0" />
          </>
        )}
      </Carousel>

      {canSlide && (
        <div className="flex items-center justify-center gap-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={classNames(
                'w-10 h-10 rounded-md overflow-hidden border-2 transition-all',
                selectedIndex === index
                  ? 'border-primary'
                  : 'border-transparent opacity-50 hover:opacity-80'
              )}
              aria-label={`Go to slide ${index + 1}`}
            >
              <img
                src={image || '/placeholder.svg'}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
