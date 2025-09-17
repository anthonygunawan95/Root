import { ChevronDown, Bell, ArrowRight, Star } from 'lucide-react'
import { useParams } from 'react-router-dom'
import * as motion from 'motion/react-client'

import { Button, smoothScrollToElement } from '@setia/ui'
import {
  Oauth_Users,
  Store_Products,
  Store_Stores,
} from '@/queries/generated/graphql'

import Fundraising from './ThemeOne/Fundraising'
import Tip from './ThemeOne/Tip'
import MeetingSection from './ThemeOne/MeetingSection'
import QnASection from './ThemeOne/QnASection'
import ArticlesTips from './ThemeOne/ArticlesTips'
import EmptyProducts from './EmptyProduct'
import SocialIcon from './SocialIcon'
import { ChevronDoubleDownIcon } from '@heroicons/react/24/outline'
import { Tagline } from './ThemeOne/Tagline'
import { renderSocialIcons } from './utils'
import { withTimestamp } from '@/utils/function'

interface Props {
  store: Store_Stores
  fundraising: Store_Products
  tips: Store_Products
  qa: Store_Products
  calendar: Store_Products
  products: Store_Products[]
  user: Oauth_Users
}

const ProductCard = ({ product }: { product: Store_Products }) => {
  const { imageURLs, name, shortDescription, ctaText } = product

  return (
    <div className="flex flex-col w-full p-2 gap-0 border border-gray-200 rounded-xl hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex w-full">
        <div className="w-24 min-w-24">
          <img
            src={withTimestamp(imageURLs[0] || '/placeholder.svg')}
            alt={name}
            className="!w-24 min-w-24 h-24 aspect-square object-cover rounded-lg mt-0.5"
          />
        </div>
        <div className="pl-3 flex flex-col flex-1 min-w-0">
          <h3 className="font-bold text-md truncate">{name}</h3>
          <p className="text-xs text-[#4b4b4b] mt-1 mb-2">{shortDescription}</p>
        </div>
      </div>
      <div className="flex w-full">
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

const ThemeOne = ({
  store,
  fundraising,
  tips,
  qa,
  calendar,
  products,
  user,
}: Props) => {
  if (!store) {
    return <div>Store not found</div>
  }

  return (
    <div className="max-w-md mx-auto bg-white min-h-svh pb-8 ">
      {/** Hero Section */}
      <div className="flex h-[600px] flex-col w-full">
        <div className="px-4 pt-14 h-full  w-full relative">
          {/** Header */}
          <div className="flex justify-between items-center mb-0 h-10 absolute top-4">
            <div className="bg-[#282828] text-white px-4 py-1 rounded-t-2xl text-sm h-full flex items-center justify-center">
              <img src={'/root-text.svg'} />
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="h-full flex w-full"
          >
            <div className="rounded-2xl rounded-tl-none overflow-hidden bg-[#282828] p-1 w-full">
              <div className="relative h-full">
                <img
                  src={withTimestamp(
                    store.user.user_profiles[0]?.avatarURL ||
                      '/placeholder.svg?height=400&width=400'
                  )}
                  alt={user?.fullName}
                  className="object-cover w-full h-full rounded-tl-none rounded-xl"
                />

                <div className="absolute top-3 left-3 flex space-x-2">
                  {user.social_links.length > 2
                    ? renderSocialIcons(user.social_links)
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
                  <h1 className="text-3xl font-bold mb-1 text-center">
                    {user?.fullName}
                  </h1>
                  {store.tagline && <Tagline text={store.tagline} />}
                  <p className="text-sm opacity-70 mt-1">@{store.slug}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="py-4 flex flex-col items-center justify-center">
          <p className="font-bold text-lg">Check out</p>
          <p className="text-lg">my digital products</p>
          <ChevronDoubleDownIcon
            className="mx-auto mt-2 w-5 h-5 text-[#9d9fa1] animate-bounce duration-1000"
            onClick={() => smoothScrollToElement('current-products')}
          />
        </div>
      </div>

      {/** Current Products */}
      <section id="current-products" className="pt-4">
        <div className="px-4 mb-2">
          <div className="flex flex-col justify-between items-center">
            <h2 className="font-bold text-3xl">Current products</h2>
          </div>
        </div>

        <div className="px-4 mb-5">
          <div className="bg-[#282828] px-3 text-white text-sm text-center py-1.5 rounded-full">
            Total of{' '}
            <span className="font-bold">{products.length} products</span> by @
            {store.slug}
          </div>
        </div>

        <div className="px-4 mb-8 w-full">
          <div className="gap-4 w-full">
            {products.map((product) => (
              <motion.div
                key={product.ID}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1, transition: { duration: 1 } }}
                viewport={{ amount: 'some' }}
                className="w-full"
              >
                <ProductCard product={product as Store_Products} />
              </motion.div>
            ))}
            {products.length === 0 && <EmptyProducts />}
          </div>
        </div>
      </section>

      {/** Fundraising */}
      {fundraising && (
        <div className="px-4 my-16">
          <div className="flex flex-col justify-between items-center mb-4">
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

      {calendar && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { duration: 1 } }}
          className="my-16"
        >
          <MeetingSection calendar={calendar as Store_Products} />
        </motion.div>
      )}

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

      {tips && <Tip tip={tips as Store_Products} />}
    </div>
  )
}

export default ThemeOne
