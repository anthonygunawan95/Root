import { useRef, useState, useEffect, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { Button, classNames } from '@setia/ui'
import { ProductStatus, Store_Products } from '@/queries/generated/graphql'
import { tracker } from '@/utils/tracker'
import { useStoreState } from '@/state'
import EmptyProducts from './EmptyProduct'
import * as motion from 'motion/react-client'

const DEFAULT_DISPLAYED_PRODUCTS_COUNT = 3
export const ProductSection = () => {
  const { slug } = useParams()
  const { store, setSelectedProduct } = useStoreState()
  const [showAll, setShowAll] = useState(false)

  const filteredProducts = useMemo(
    () =>
      store?.products?.filter(
        (product) =>
          product.status === ProductStatus.Active &&
          !['fundraising', 'tips', 'calendar', 'qa'].includes(product.type)
      ),
    [store]
  )
  const sortedFilteredProducts = useMemo(
    () =>
      filteredProducts?.sort((a, b) => {
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      }),
    [filteredProducts]
  )
  const displayedProducts = useMemo(
    () =>
      showAll
        ? sortedFilteredProducts
        : sortedFilteredProducts?.slice(0, DEFAULT_DISPLAYED_PRODUCTS_COUNT),
    [sortedFilteredProducts, showAll]
  )
  const shouldShowShowAllButton = useMemo(
    () =>
      filteredProducts?.length &&
      filteredProducts?.length > DEFAULT_DISPLAYED_PRODUCTS_COUNT &&
      !showAll,
    [displayedProducts, showAll]
  )

  const handleClick = (product: Store_Products) => {
    setSelectedProduct(product)
  }
  return (
    <motion.section
      id="current-products"
      className={classNames('px-6 py-4  rounded-t-3xl z-30 relative')}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <div className="">
        <div className="flex flex-col justify-center items-center">
          <h3 className="text-2xl font-semibold">Featured Products</h3>
        </div>
      </div>

      <div className="space-y-4 mt-4 md:space-y-6 flex flex-col gap-4">
        {displayedProducts?.map((product) => (
          <ProductCard
            key={product.ID}
            product={product as Store_Products}
            onClick={handleClick}
            creatorSlug={slug || ''}
          />
        ))}
        {filteredProducts?.length === 0 && <EmptyProducts />}
        {shouldShowShowAllButton && (
          <Button
            onClick={() => setShowAll(true)}
            className="w-full rounded-full"
            size="lg"
            variant="primary"
            style={{
              backgroundColor: '#73DA7A',
            }}
          >
            <p className="text-base text-black">See All</p>
          </Button>
        )}
      </div>
    </motion.section>
  )
}

const ProductCard = ({
  product,
  onClick,
  creatorSlug,
}: {
  product: Store_Products
  onClick: (product: Store_Products) => void
  creatorSlug: string
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const [hasBeenViewed, setHasBeenViewed] = useState(false)

  const handleClick = () => {
    onClick(product)
    tracker.track('Product Click', {
      product_id: product.ID,
      product_name: product.name,
      product_type: product.type,
      creator_slug: creatorSlug,
    })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasBeenViewed) {
            tracker.track('Product View', {
              product_id: product.ID,
              product_name: product.name,
              product_type: product.type,
              creator_slug: creatorSlug,
            })
            setHasBeenViewed(true)
          }
        })
      },
      {
        threshold: 0.5, // Trigger when 50% of the card is visible
        rootMargin: '0px',
      }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current)
      }
    }
  }, [product.ID, product.name, product.type, hasBeenViewed, creatorSlug])

  return (
    <div
      ref={cardRef}
      className="flex flex-col overflow-hidden cursor-pointer w-full"
      onClick={handleClick}
    >
      <div className="flex flex-col">
        <img
          src={product.imageURLs[0] || '/placeholder.svg'}
          alt={product.name}
          className="w-full aspect-square object-cover rounded-3xl mb-4"
        />
        <div className="min-w-0">
          <h4 className="font-bold text-base text-black w-full">
            {product.name}
          </h4>
          <p className="text-sm text-black my-1">{product.shortDescription}</p>
        </div>
      </div>
    </div>
  )
}
