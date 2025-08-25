import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@setia/ui'

export default function ImageCarousel({
  images,
  name,
}: {
  images: string[]
  name: string
}) {
  return (
    <Carousel>
      <CarouselContent>
        {images.map((image: string, index: number) => (
          <CarouselItem key={index}>
            <img
              src={image || '/placeholder.svg'}
              alt={name + index}
              className="w-full aspect-[1] object-cover rounded-t-3xl"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      {images.length > 1 && (
        <>
          <CarouselPrevious className="left-0" />
          <CarouselNext className="right-0" />
        </>
      )}
    </Carousel>
  )
}
