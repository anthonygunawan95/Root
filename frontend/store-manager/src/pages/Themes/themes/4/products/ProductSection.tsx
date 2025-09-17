import { useRef, useState, useEffect, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { Button, classNames } from '@setia/ui'
import {
  ProductStatus,
  ProductType,
  Store_Products,
} from '@/queries/generated/graphql'
import { useStore } from '@/features/store/hooks'
import EmptyProducts from './EmptyProduct'
import * as motion from 'motion/react-client'
import { withTimestamp } from '@/utils/function'

const DEFAULT_DISPLAYED_PRODUCTS_COUNT = 5
export const ProductSection = () => {
  const { slug } = useParams()
  const { store } = useStore()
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
  className,
}: {
  product: Store_Products
  className?: string
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const [hasBeenViewed, setHasBeenViewed] = useState(false)

  return (
    <div
      ref={cardRef}
      className={classNames(
        'flex flex-col overflow-hidden cursor-pointer w-full rounded-xl',
        className
      )}
    >
      <div className="flex flex-col">
        <img
          src={withTimestamp(product.imageURLs[0] || '/placeholder.svg')}
          alt={product.name}
          className="w-full aspect-square object-cover rounded-xl"
        />
      </div>
    </div>
  )
}
