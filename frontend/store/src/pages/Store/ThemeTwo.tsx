import React, { useRef, useState, useEffect } from 'react'
import { ChevronRight } from 'lucide-react'
import { useParams } from 'react-router-dom'

import {
  ProductStatus,
  Store_Products,
  Store_Stores,
} from '@/queries/generated/graphql'

import { useStoreState } from '@/state'

import SocialIcon from './SocialIcon'
import Forms from './Forms'
import QnASection from './ThemeTwo/QnASection'
import MeetingSection from './ThemeTwo/MeetingSection'
import TipSection from './ThemeTwo/TipSection'
import EmptyProducts from './EmptyProduct'
import { classNames, smoothScrollToElement } from '@setia/ui'
import { ChevronDoubleDownIcon } from '@heroicons/react/24/outline'
import { Tagline } from './ThemeTwo/Tagline'
import { renderSocialIcons } from './utils'
import { tracker } from '@/utils/tracker'
import { BetaProgramBanner } from './BetaProgramBanner'
import { FundraisingSection } from './ThemeTwo/fundraising/FundraisingSection'

interface Props {
  store: Store_Stores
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
      className="flex flex-col bg-white p-2 rounded-lg border border-[#444444] overflow-hidden cursor-pointer w-full"
      onClick={handleClick}
    >
      <div className="flex">
        <img
          src={product.imageURLs[0] || '/placeholder.svg'}
          alt={product.name}
          className="w-24 h-24 object-cover rounded-lg mt-0.5"
        />
        <div className="min-w-0 pl-3">
          <h4 className="font-bold text-base text-black truncate w-full">
            {product.name}
          </h4>
          <p className="text-xs text-black my-1">{product.shortDescription}</p>
        </div>
      </div>
      <div className="flex">
        <div className="w-24 min-w-24" />
        <div className="p-3 min-w-0 w-full">
          <div className="flex justify-between items-center mt-1">
            <span className="text-xs text-black font-bold">
              {product.ctaText || 'Interested? Purchase now!'}
            </span>
            <button className="bg-[#a27035] text-white rounded-full p-1 md:p-2">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export const ThemeTwo = ({ store }: Props) => {
  const { slug } = useParams()
  const { selectedProduct, setSelectedProduct } = useStoreState()

  const filteredProducts = store?.products?.filter(
    (product) =>
      product.status === ProductStatus.Active &&
      !['fundraising', 'tips', 'calendar', 'qa'].includes(product.type)
  )
  const sortedFilteredProducts = filteredProducts.sort((a, b) => {
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  })

  const qa = store?.products?.find(
    (val) => val.type === 'qa' && val.status === ProductStatus.Active
  )
  const calendars = store?.products?.filter(
    (val) => val.type === 'calendar' && val.status === ProductStatus.Active
  )
  const tip = store?.products?.find(
    (val) => val.type === 'tips' && val.status === ProductStatus.Active
  )

  const fundraising = store?.products?.find(
    (val) => val.type === 'fundraising' && val.status === ProductStatus.Active
  )

  const user = store?.user || null

  const whatsapp = user?.whatsapps[0] || null
  const email = user?.emails[0] || null
  const discord = user?.discords[0] || null
  const handleClick = (product: Store_Products) => {
    setSelectedProduct(product)
  }

  return (
    <>
      <main className="h-screen overflow-y-auto">
        <div className="flex flex-col bg-white max-w-md sm:max-w-2xl md:max-w-3xl lg:max-w-4xl relative">
          <header className="flex justify-between items-center mx-auto w-full absolute top-0 left-0 right-0 z-10 p-4">
            <div>
              <img src="/root-white.svg" alt="root" className="w-20" />
            </div>
            <div className="flex space-x-4">
              {user.social_links.length > 2
                ? renderSocialIcons(user.social_links, whatsapp, email, discord)
                : user?.social_links.map((link) => (
                    <div
                      key={`${link.username}-${link.platform}`}
                      className={link.isActive ? '' : 'hidden'}
                    >
                      <a
                        href={link.url!}
                        target="_blank"
                        rel="noreferrer"
                        className="text-black hover:opacity-60 transition-all"
                      >
                        <SocialIcon platform={link.platform} url={link.url} />
                      </a>
                    </div>
                  ))}
            </div>
          </header>
        </div>
        <div className="h-full">
          <section className="relative h-full">
            <div className="mx-auto max-w-md mb-6 h-full">
              <img
                src={user?.user_profile?.avatarURL || '/placeholder.svg'}
                alt={user?.fullName}
                className="w-full h-[105vh] object-cover"
              />
            </div>

            <div className="text-center md:text-center p-4 pb-12 md:py-12 absolute z-20 bottom-0 left-0 right-0 flex flex-col gap-4">
              <h1 className="text-2xl font-normal text-[#d9d9d9]">
                Creating with
              </h1>
              <h2 className="text-4xl text-white italic pacifico">
                {user?.fullName}
              </h2>
              <Tagline text={store?.tagline || ''} />
              <ChevronDoubleDownIcon
                className="mx-auto mt-2 w-5 h-5 text-[#9d9fa1] md:w-6 md:h-6 animate-bounce duration-1000"
                onClick={() => smoothScrollToElement('current-products')}
              />
            </div>
          </section>

          {selectedProduct && <Forms />}
          <section
            id="current-products"
            className={classNames(
              'px-4 py-2 bg-[#282828] text-white rounded-t-3xl z-30 relative',
              !fundraising && 'pb-12 rounded-b-3xl'
            )}
          >
            <div className="p-4">
              <div className="flex flex-col justify-center items-center">
                <h3 className="text-xl font-semibold">Products</h3>
                <span className="text-base text-[#9d9fa1]">
                  Total of {filteredProducts.length} products
                </span>
              </div>
            </div>

            <div className="space-y-4 mt-4 md:space-y-6 flex flex-col gap-4">
              {sortedFilteredProducts.map((product) => (
                <ProductCard
                  key={product.ID}
                  product={product as Store_Products}
                  onClick={handleClick}
                  creatorSlug={slug || ''}
                />
              ))}
              {filteredProducts.length === 0 && <EmptyProducts />}
            </div>
          </section>

          <FundraisingSection />

          {qa && (
            <QnASection
              avatarURL={user?.user_profile?.avatarURL || '/placeholder.svg'}
              qa={qa as Store_Products}
            />
          )}

          {calendars &&
            calendars.map((calendar) => (
              <MeetingSection calendar={calendar as Store_Products} />
            ))}

          {tip && (
            <TipSection fullName={user?.fullName} tip={tip as Store_Products} />
          )}

          <footer className="px-4 py-6 bg-[#282828] text-white rounded-t-3xl">
            <div className="flex justify-between items-center max-w-7xl mx-auto">
              <div>
                <span className="text-lg font-bold md:text-xl">root</span> for
                <br className="md:hidden" />
                <span className="text-sm md:text-base md:ml-2">@{slug}</span>
              </div>
              <button className="border border-white rounded-full px-6 py-2 text-sm md:px-8 md:py-3 md:text-base">
                Subscribe
              </button>
            </div>
          </footer>
          <BetaProgramBanner />
        </div>
      </main>
    </>
  )
}
