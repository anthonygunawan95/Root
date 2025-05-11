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
  const { imageURL, name, shortDescription, ctaText } = product

  return (
    <div className="flex gap-3 bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
      <div className="w-24 h-full p-3 rounded-md">
        <img
          src={imageURL || '/placeholder.svg'}
          alt={name}
          className="min-w-24 h-24 aspect-square object-cover rounded-lg"
        />
      </div>
      <div className="p-3 flex-1 flex flex-col justify-between">
        <div className="flex flex-col gap-0">
          <h3 className="font-bold text-md">{name}</h3>
          <p className="text-xs text-[#4b4b4b] mt-1 mb-2">{shortDescription}</p>
        </div>
        <div className="flex justify-between items-center">
          <div className="text-xs font-bold p-0">{ctaText}</div>
          <div className="w-5 h-5 rounded-full bg-[#282828] text-white flex items-center justify-center text-xs">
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
  console.log('store.userprofile', store)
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
            <div className="bg-[#282828] text-white px-4 py-1 rounded-t-2xl text-sm text-base h-full flex items-center justify-center">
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
                  src={
                    store.user.user_profiles[0]?.avatarURL ||
                    '/placeholder.svg?height=400&width=400'
                  }
                  alt={user?.fullName}
                  className="object-cover w-full h-full rounded-tl-none rounded-xl"
                />

                <div className="absolute top-3 left-1 flex space-x-2">
                  {user?.social_links.map((link) => (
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
                        <SocialIcon platform={link.platform} />
                      </a>
                    </div>
                  ))}
                </div>

                <div className="absolute bottom-0 left-0 w-full p-4 text-white bg-gradient-to-t from-black/70 to-transparent rounded-b-xl">
                  <h1 className="text-3xl font-bold mb-1 text-center">
                    {user?.fullName}
                  </h1>
                  <p className="text-lg text-center mb-8">
                    {store?.description}
                  </p>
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
            className="mx-auto mt-2 w-5 h-5 text-[#9d9fa1] w-6 h-6 animate-bounce duration-1000"
            onClick={() => smoothScrollToElement('current-products')}
          />
        </div>
      </div>

      {/** Current Products */}
      <section id="current-products" className="pt-4">
        <div className="px-4 mb-2 px-6 px-8 mb-6">
          <div className="flex flex-col flex-row justify-between items-center">
            <h2 className="font-bold text-3xl">Current products</h2>
          </div>
        </div>

        <div className="px-4 mb-5 px-6 px-8 mb-12">
          <div className="bg-[#282828] px-3 text-white text-sm text-center py-1.5 rounded-full">
            Total of{' '}
            <span className="font-bold">{products.length} products</span> by @
            {store.slug}
          </div>
        </div>

        <div className="px-4 mb-8 px-6 px-8 mb-12">
          <div className="space-y-3 space-y-0 grid gap-4 gap-6">
            {products.map((product) => (
              <motion.div
                key={product.ID}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1, transition: { duration: 1 } }}
                viewport={{ amount: 'some' }}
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
          <div className="flex flex-col flex-row justify-between items-center mb-4 mb-6">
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
