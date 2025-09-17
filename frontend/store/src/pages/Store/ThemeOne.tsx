import React, { useRef, useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import * as motion from 'motion/react-client'
import { ChevronDown, Bell, ArrowRight, Star } from 'lucide-react'
import { Button, smoothScrollToElement } from '@setia/ui'
import {
  ProductStatus,
  Profile_Social_Links,
  Store_Products,
  Store_Stores,
} from '@/queries/generated/graphql'
import { useStoreState } from '@/state'

import SocialIcon from './SocialIcon'
import Forms from './Forms'
import Fundraising from './ThemeOne/Fundraising'
import Tip from './ThemeOne/Tip'
import MeetingSection from './ThemeOne/MeetingSection'
import QnASection from './ThemeOne/QnASection'
import ArticlesTips from './ThemeOne/ArticlesTips'
import EmptyProducts from './EmptyProduct'
import Calendar from './Calendar'
import { ChevronDoubleDownIcon } from '@heroicons/react/24/outline'

import { Tagline } from './ThemeOne/Tagline'
import { renderSocialIcons } from './utils'
import { tracker } from '@/utils/tracker'
import { BetaProgramBanner } from './BetaProgramBanner'

interface Props {
  store: Store_Stores
}

const ProductCard = ({
  product,
  creatorSlug,
}: {
  product: Store_Products
  creatorSlug: string
}) => {
  const { setSelectedProduct } = useStoreState()
  const { imageURLs, name, shortDescription, ctaText } = product
  const cardRef = useRef<HTMLDivElement>(null)
  const [hasBeenViewed, setHasBeenViewed] = useState(false)

  const handleClick = () => {
    setSelectedProduct(product)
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
      className="flex flex-col p-2 gap-0 bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
      onClick={handleClick}
    >
      <div className="flex">
        <img
          src={imageURLs[0] || '/placeholder.svg'}
          alt={name}
          className="!w-24 min-w-24 h-24 aspect-square object-cover rounded-lg mt-0.5"
        />
        <div className="min-w-0 pl-3">
          <h3 className="font-bold text-md md:text-lg lg:text-xl truncate">
            {name}
          </h3>
          <p className="text-xs text-[#4b4b4b] mt-1 mb-2 md:text-sm md:mt-2 md:mb-3">
            {shortDescription}
          </p>
        </div>
      </div>
      <div className="flex">
        <div className="w-24 min-w-24" />
        <div className="p-3 pb-2 min-w-0 w-full flex justify-between items-center">
          <div className="text-xs font-bold md:text-sm p-0">{ctaText}</div>
          <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#282828] text-white flex items-center justify-center text-xs md:text-sm">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  )
}

const ThemeOne = ({ store }: Props) => {
  const { slug } = useParams()

  const filteredProducts = store?.products?.filter(
    (product) =>
      product.status === ProductStatus.Active &&
      !['fundraising', 'tips', 'calendar', 'qa'].includes(product.type)
  )
  const sortedFilteredProducts = filteredProducts.sort((a, b) => {
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  })
  const user = store?.user || null

  const fundraising = store?.products?.find(
    (val) => val.type === 'fundraising' && val.status === ProductStatus.Active
  )
  const tip = store?.products?.find(
    (val) => val.type === 'tips' && val.status === ProductStatus.Active
  )
  const qa = store?.products?.find(
    (val) => val.type === 'qa' && val.status === ProductStatus.Active
  )
  const calendars = store?.products?.filter(
    (val) => val.type === 'calendar' && val.status === ProductStatus.Active
  )

  const { selectedProduct } = useStoreState()
  const whatsapp = user?.whatsapps[0] || null
  const email = user?.emails[0] || null
  const discord = user?.discords[0] || null
  // viewport height
  useEffect(() => {
    // Function to update CSS custom property for viewport height
    const setVH = () => {
      const vh = window.innerHeight * 0.01
      document.documentElement.style.setProperty('--vh', `${vh}px`)
    }

    // Set the value on initial load
    setVH()

    // Update the value on resize
    window.addEventListener('resize', setVH)

    // Clean up
    return () => window.removeEventListener('resize', setVH)
  }, [])

  return (
    <>
      <div className="max-w-md mx-auto bg-white min-h-svh pb-8 sm:max-w-2xl md:max-w-3xl lg:max-w-4xl">
        {/** Hero Section */}
        <div className="flex h-svh flex-col md:h-[500px] lg:h-[600px]  w-full">
          <div className="px-4 pt-4 pb-10 md:px-6 lg:px-8 h-full  md:h-96 lg:h-[450px] w-full relative">
            {/** Header */}
            <div className="flex justify-between items-center mb-0 h-10  w-full">
              <div className="bg-[#282828] text-white px-4 py-1 rounded-t-2xl text-sm md:text-base h-full flex items-center justify-center w-full">
                <img src={'/root-text.svg'} />
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="h-full flex w-full"
            >
              <div className="rounded-2xl rounded-tl-none rounded-tr-none overflow-hidden bg-[#282828] p-1 w-full">
                <div className="relative h-full">
                  <img
                    src={
                      store.user.user_profile?.avatarURL ||
                      '/placeholder.svg?height=400&width=400'
                    }
                    alt={user?.fullName}
                    className="object-cover w-full h-full rounded-tl-none rounded-xl"
                  />

                  <div className="absolute top-3 left-3 flex space-x-2">
                    {user.social_links.length > 2
                      ? renderSocialIcons(
                          user.social_links,
                          whatsapp,
                          email,
                          discord
                        )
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
                              <SocialIcon
                                platform={link.platform}
                                url={link.url}
                              />
                            </a>
                          </div>
                        ))}
                  </div>

                  <div className="absolute bottom-0 left-0 w-full p-4 text-white bg-gradient-to-t from-black/70 to-transparent rounded-b-xl">
                    <h1 className="text-4xl font-bold mb- text-center">
                      {user?.fullName}
                    </h1>
                    {store.tagline && <Tagline text={store.tagline} />}
                    <p className="text-sm opacity-70 mt-1 md:text-base lg:mt-2">
                      @{slug}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="py-4 flex flex-col items-center justify-center">
            <p className="font-bold md:text-lg">Check out</p>
            <p className="md:text-lg">my digital products</p>
            <ChevronDoubleDownIcon
              className="mx-auto mt-2 w-5 h-5 text-[#9d9fa1] md:w-6 md:h-6 animate-bounce duration-1000"
              onClick={() => smoothScrollToElement('current-products')}
            />
          </div>
        </div>

        {/** Current Products */}
        <section id="current-products" className="pt-4">
          <div className="px-4 mb-2 md:px-6 lg:px-8 md:mb-6">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <h2 className="font-bold text-3xl">Current products</h2>
            </div>
          </div>

          <div className="px-4 mb-5 md:px-6 lg:px-8 md:mb-12">
            <div className="bg-[#282828] px-3 text-white text-sm text-center py-1.5 rounded-full">
              Total of{' '}
              <span className="font-bold">
                {filteredProducts.length} products
              </span>{' '}
              by @{slug}
            </div>
          </div>

          <div className="px-4 mb-8 md:px-6 lg:px-8 md:mb-12 flex flex-col gap-2">
            {selectedProduct && <Forms />}
            {sortedFilteredProducts.map((product) => (
              <motion.div
                key={product.ID}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1, transition: { duration: 1 } }}
                viewport={{ amount: 'some' }}
              >
                <ProductCard
                  product={product as Store_Products}
                  creatorSlug={slug || ''}
                />
              </motion.div>
            ))}
            {filteredProducts.length === 0 && <EmptyProducts />}
          </div>
        </section>

        {/** Fundraising */}
        {fundraising && (
          <div className="px-4 my-16">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-4 md:mb-6">
              <h2 className="font-bold text-3xl">Join the fun!</h2>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1, transition: { duration: 1 } }}
            >
              <Fundraising fundraising={fundraising as Store_Products} />
            </motion.div>
          </div>
        )}

        {calendars &&
          calendars.map((calendar) => (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1, transition: { duration: 1 } }}
              className="my-16"
            >
              <MeetingSection calendar={calendar as Store_Products} />
            </motion.div>
          ))}

        {qa && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1, transition: { duration: 1 } }}
            className="my-16"
          >
            <QnASection
              avatarURL={user?.user_profile?.avatarURL || '/placeholder.svg'}
              qa={qa as Store_Products}
            />
          </motion.div>
        )}

        {tip && <Tip tip={tip as Store_Products} />}
      </div>
      <BetaProgramBanner />
    </>
  )
}

export default ThemeOne
