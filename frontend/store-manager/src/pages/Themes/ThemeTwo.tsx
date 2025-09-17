import { ChevronRight } from 'lucide-react'
import { useParams } from 'react-router-dom'

import {
  Oauth_Users,
  Store_Products,
  Store_Stores,
} from '@/queries/generated/graphql'

import SocialIcon from './SocialIcon'
import QnASection from './ThemeTwo/QnASection'
import MeetingSection from './ThemeTwo/MeetingSection'
import TipSection from './ThemeTwo/TipSection'
import EmptyProducts from './EmptyProduct'
import { Tagline } from './ThemeTwo/Tagline'
import { ChevronDoubleDownIcon } from '@heroicons/react/24/outline'
import { smoothScrollToElement } from '@setia/ui'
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

export const ThemeTwo = ({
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
    <div className="flex flex-col min-h-svh bg-white max-w-md relative">
      <header className="flex justify-between items-center mx-auto w-full absolute top-0 left-0 right-0 z-10 p-4">
        <div>
          <img src="/root-white.svg" alt="root" className="w-20" />
        </div>
        <div className="flex space-x-4">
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
                    <SocialIcon platform={link.platform} url={link.url} />
                  </a>
                </div>
              ))}
        </div>
      </header>

      <main className="h-[600px]">
        <div className="h-full">
          <section className="relative h-full">
            <div className="mx-auto max-w-md mb-6 h-full">
              <img
                src={withTimestamp(
                  user?.user_profiles[0]?.avatarURL || '/placeholder.svg'
                )}
                alt={user?.fullName}
                className="w-full h-[620px] object-cover"
              />
            </div>

            <div className="text-center p-4 pb-6 absolute z-20 bottom-0 left-0 right-0 flex flex-col gap-4">
              <h1 className="text-2xl font-normal text-[#d9d9d9]">
                Creating with
              </h1>
              <h2 className="text-4xl text-white italic pacifico">
                {user?.fullName}
              </h2>
              <Tagline text={store?.tagline || ''} />
              <ChevronDoubleDownIcon
                className="mx-auto mt-2 w-5 h-5 text-[#9d9fa1] animate-bounce duration-1000"
                onClick={() => smoothScrollToElement('current-products')}
              />
            </div>
          </section>

          <section
            id="current-products"
            className="px-4 py-2 bg-[#282828] text-white rounded-t-3xl z-30 relative"
          >
            <div className="p-4">
              <div className="flex flex-col justify-center items-center">
                <h3 className="text-xl font-semibold">Products</h3>
                <span className="text-base text-[#9d9fa1]">
                  Total of {products.length} products
                </span>
              </div>
            </div>

            <div className="space-y-4 mt-4">
              {products.map((product) => (
                <div className="flex flex-col bg-white p-2 rounded-lg border border-[#444444] overflow-hidden cursor-pointer w-full">
                  <div className="flex">
                    <img
                      src={withTimestamp(
                        product.imageURLs[0] || '/placeholder.svg'
                      )}
                      alt="Weight loss program"
                      className="w-24 h-24 object-cover rounded-lg mt-0.5"
                    />
                    <div className="min-w-0 pl-3">
                      <h4 className="font-bold text-base text-black truncate w-full">
                        {product.name} {product.name} {product.name}{' '}
                        {product.name}
                      </h4>
                      <p className="text-xs text-black my-1">
                        {product.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="w-24 min-w-24" />
                    <div className="p-3 min-w-0 w-full">
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-black font-bold">
                          {product.ctaText || 'Interested? Purchase now!'}
                        </span>
                        <button className="bg-[#a27035] text-white rounded-full p-1">
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {products.length === 0 && <EmptyProducts />}
            </div>
          </section>

          {qa && (
            <QnASection
              avatarURL={user?.user_profile?.avatarURL || '/placeholder.svg'}
              qa={qa as Store_Products}
            />
          )}

          {calendar && <MeetingSection calendar={calendar as Store_Products} />}

          {tips && (
            <TipSection
              fullName={user?.fullName}
              tip={tips as Store_Products}
            />
          )}
        </div>
      </main>

      <footer className="px-4 py-6 bg-[#282828] text-white rounded-t-3xl">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div>
            <span className="text-lg font-bold">root</span> for
            <br />
            <span className="text-sm">@{store.slug}</span>
          </div>
          <button className="border border-white rounded-full px-6 py-2 text-sm">
            Subscribe
          </button>
        </div>
      </footer>
    </div>
  )
}
