import React, { useRef, useState, useEffect } from 'react'
import { ChevronRight } from 'lucide-react'
import { useParams } from 'react-router-dom'

import {
  ProductStatus,
  Profile_Social_Links,
  Store_Products,
  Store_Stores,
} from '@/queries/generated/graphql'

import SocialIcon from './SocialIcon'
import QnASection from './/QnASection'
import TipSection from './/TipSection'
import { classNames } from '@setia/ui'
import { Tagline } from './/Tagline'
import { renderSocialIcons } from './/utils'
import Fundraising from './/Fundraising'
import * as motion from 'motion/react-client'
import { Footer } from './/Footer'
import { BetaProgramBanner } from './/BetaProgramBanner'
import { News } from './/News'
import { Links } from './/Links'
import { useStore } from '@/features/store/hooks'
import { withTimestamp } from '@/utils/function'

interface Props {
  store: Store_Stores
}

export const ThemeFive = () => {
  const { slug } = useParams()
  const { store } = useStore()

  const fundraising = store?.products?.filter(
    (val) => val.type === 'fundraising' && val.status === ProductStatus.Active
  )

  const qa = store?.products?.find(
    (val) => val.type === 'qa' && val.status === ProductStatus.Active
  )
  const calendar = store?.products?.find(
    (val) => val.type === 'calendar' && val.status === ProductStatus.Active
  )
  const tip = store?.products?.find(
    (val) => val.type === 'tips' && val.status === ProductStatus.Active
  )

  const user = store?.user || null

  return (
    <>
      <main className="h-screen overflow-y-auto bg-primary-200">
        <div className="flex flex-col bg-white max-w-md sm:max-w-2xl md:max-w-3xl lg:max-w-4xl relative">
          <header className="flex justify-between items-center mx-auto w-full absolute top-0 left-0 right-0 z-10 p-4">
            <div>
              <img src="/root-white.svg" alt="root" className="w-20" />
            </div>
            <div className="flex space-x-4">
              {user?.social_links?.length && user?.social_links?.length > 2
                ? renderSocialIcons(
                    user?.social_links as Profile_Social_Links[]
                  )
                : user?.social_links?.map((link) => (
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
        <div className="pt-20 px-4">
          <section className="relative h-full mb-12">
            <div className="mb-6 h-full flex flex-col items-start justify-start gap-4">
              <img
                src={withTimestamp(
                  user?.user_profile?.avatarURL || '/placeholder.svg'
                )}
                alt={user?.fullName}
                className="w-32 h-32 rounded-full object-cover"
              />
              <Tagline text={store?.tagline || ''} />
              <p className="text-white">{store?.description}</p>
            </div>
          </section>

          {/** Fundraising */}
          {fundraising && (
            <div className="">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1, transition: { duration: 1 } }}
              >
                <Fundraising fundraisings={fundraising as Store_Products[]} />
              </motion.div>
            </div>
          )}

          {/** News */}
          <News />

          {/** Products */}
          {/* <section
            id="current-products"
            className={classNames(
              'px-4 py-2 bg-[#282828] text-white rounded-t-3xl z-30 relative',
              !qa && 'pb-12 rounded-b-3xl'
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
          </section> */}

          {qa && (
            <QnASection
              avatarURL={user?.user_profile?.avatarURL || '/placeholder.svg'}
              qa={qa as Store_Products}
            />
          )}

          {/** Links */}
          <Links />

          {/** Tip */}
          {tip && (
            <TipSection
              fullName={user?.fullName || ''}
              tip={tip as Store_Products}
            />
          )}

          <Footer />
          <BetaProgramBanner />
        </div>
      </main>
    </>
  )
}
