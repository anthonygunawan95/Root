import { useRef, useState, useEffect, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { Button, classNames } from '@setia/ui'
import {
  ProductStatus,
  ProductType,
  Store_Products,
} from '@/queries/generated/graphql'
import { tracker } from '@/utils/tracker'
import { useStoreState } from '@/state'
import EmptyProducts from './EmptyProduct'
import * as motion from 'motion/react-client'

const DEFAULT_DISPLAYED_PRODUCTS_COUNT = 5
export const ProductSection = () => {
  const { slug } = useParams()
  const { store, setSelectedProduct } = useStoreState()
  const [showAll, setShowAll] = useState(false)

  const filteredProducts = useMemo(
    () =>
      store?.products?.filter(
        (product) =>
          product.status === ProductStatus.Active &&
          ![
            ProductType.Fundraising,
            ProductType.Tips,
            ProductType.Calendar,
            ProductType.Qa,
          ].includes(product.type)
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
      className={classNames(
        'px-6 py-4  rounded-t-3xl z-30 relative text-white'
      )}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 1 } }}
    >
      <div className="grid grid-cols-2 gap-3 mb-3">
        {displayedProducts?.map((product) => (
          <ProductCard
            key={product.ID}
            product={product as Store_Products}
            onClick={handleClick}
            creatorSlug={slug || ''}
            className="first:col-span-2 first:max-h-[200px] w-full aspect-square"
          />
        ))}
        {filteredProducts?.length === 0 && <EmptyProducts />}
      </div>
      {shouldShowShowAllButton && (
        <Button
          onClick={() => setShowAll(true)}
          className="w-full col-span-2 rounded-xl text-white bg-[#333333]"
          size="xl"
          variant="primary"
          width="full"
          style={{
            backgroundColor: '#73DA7A',
          }}
        >
          <p className="text-base text-white">More</p>
        </Button>
      )}
    </motion.section>
  )
}

const ProductCard = ({
  product,
  onClick,
  creatorSlug,
  className,
}: {
  product: Store_Products
  onClick: (product: Store_Products) => void
  creatorSlug: string
  className?: string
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
      className={classNames(
        'flex flex-col overflow-hidden cursor-pointer w-full rounded-xl',
        className
      )}
      onClick={handleClick}
    >
      <div className="flex flex-col">
        <img
          src={product.imageURLs[0] || '/placeholder.svg'}
          alt={product.name}
          className="w-full aspect-square object-cover rounded-xl max-h-[200px]"
        />
      </div>
    </div>
  )
}
