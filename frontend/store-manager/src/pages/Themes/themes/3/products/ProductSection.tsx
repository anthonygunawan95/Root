import { useRef, useState, useEffect, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { Button, classNames } from '@setia/ui'
import { ProductStatus, Store_Products } from '@/queries/generated/graphql'
import { useStore } from '@/features/store/hooks'
import EmptyProducts from './EmptyProduct'
import * as motion from 'motion/react-client'
import { withTimestamp } from '@/utils/function'

const DEFAULT_DISPLAYED_PRODUCTS_COUNT = 3
export const ProductSection = () => {
  const { slug } = useParams()
  const { store } = useStore()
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
    [filteredProducts, showAll]
  )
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
          <ProductCard key={product.ID} product={product as Store_Products} />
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

const ProductCard = ({ product }: { product: Store_Products }) => {
  const cardRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={cardRef}
      className="flex flex-col overflow-hidden cursor-pointer w-full"
    >
      <div className="flex flex-col">
        <img
          src={withTimestamp(product.imageURLs[0] || '/placeholder.svg')}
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
