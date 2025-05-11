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
import { smoothScrollToElement } from '@setia/ui'
import { ChevronDoubleDownIcon } from '@heroicons/react/24/outline'

interface Props {
  store: Store_Stores
}

export const ThemeTwo = ({ store }: Props) => {
  const { slug } = useParams()
  const { selectedProduct, setSelectedProduct } = useStoreState()

  const filteredProducts = store?.products?.filter(
    (product) =>
      product.status === ProductStatus.Active &&
      !['fundraising', 'tips', 'calendar', 'qa'].includes(product.type)
  )

  const qa = store?.products?.find((val) => val.type === 'qa')
  const calendar = store?.products?.find((val) => val.type === 'calendar')
  const tip = store?.products?.find((val) => val.type === 'tips')

  const user = store?.user || null

  const handleClick = (product: Store_Products) => {
    setSelectedProduct(product)
  }

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-md sm:max-w-2xl md:max-w-3xl lg:max-w-4xl relative">
      <header className="flex justify-between items-center mx-auto w-full absolute top-0 left-0 right-0 z-10 p-4">
        <div>
          <img src="/root-white.svg" alt="root" className="w-20" />
        </div>
        <div className="flex space-x-4">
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
      </header>

      <main className="h-screen">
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
              <h2 className="text-4xl text-white italic font-['GentyDemo']">
                {user?.fullName}
              </h2>
              <ChevronDoubleDownIcon
                className="mx-auto mt-2 w-5 h-5 text-[#9d9fa1] md:w-6 md:h-6 animate-bounce duration-1000"
                onClick={() => smoothScrollToElement('current-products')}
              />
            </div>
          </section>

          {selectedProduct && <Forms />}
          <section
            id="current-products"
            className="px-4 py-6 md:py-12 lg:px-12 bg-[#282828] text-white rounded-t-3xl z-30 relative"
          >
            <div className="p-4 md:p-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold md:text-2xl">Products</h3>
                <span className="text-sm text-[#9d9fa1] md:text-base">
                  Total of {filteredProducts.length} products
                </span>
              </div>
            </div>

            <div className="space-y-4 mt-4 md:space-y-6">
              {filteredProducts.map((product) => (
                <div
                  className="flex bg-[#333333] rounded-lg border border-[#444444] overflow-hidden cursor-pointer"
                  onClick={() => handleClick(product as Store_Products)}
                >
                  <img
                    src="/placeholder.svg?height=100&width=100"
                    alt="Weight loss program"
                    width={100}
                    height={100}
                    className="w-24 h-24 object-cover"
                  />
                  <div className="p-3 flex-1">
                    <h4 className="font-semibold md:text-lg text-white">
                      {product.name}
                    </h4>
                    <p className="text-xs text-[#d9d9d9] my-1 md:text-sm md:my-2">
                      {product.shortDescription}
                    </p>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs md:text-sm text-[#d9d9d9]">
                        Interested? Purchase now!
                      </span>
                      <button className="bg-[#a27035] text-white rounded-full p-1 md:p-2">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {filteredProducts.length === 0 && <EmptyProducts />}
            </div>
          </section>

          {qa && (
            <QnASection
              avatarURL={user?.user_profile?.avatarURL || '/placeholder.svg'}
              qa={qa as Store_Products}
            />
          )}

          <section className="px-4 py-6 bg-[#282828] text-white md:p-8 lg:p-12">
            <h3 className="text-sm font-normal text-center md:text-base">
              {user?.fullName}'s current status
            </h3>
            <p className="text-xl font-semibold text-center italic mt-1 md:text-2xl">
              Feeling a little bit blue
            </p>

            <div className="flex justify-center gap-2 mt-4 md:gap-4">
              <img
                src="/placeholder.svg?height=60&width=60"
                alt="Status moment"
                width={60}
                height={60}
                className="w-14 h-14 rounded-lg object-cover md:w-16 md:h-16"
              />
              <img
                src="/placeholder.svg?height=60&width=60"
                alt="Status moment"
                width={60}
                height={60}
                className="w-14 h-14 rounded-lg object-cover md:w-16 md:h-16"
              />
              <img
                src="/placeholder.svg?height=60&width=60"
                alt="Status moment"
                width={60}
                height={60}
                className="w-14 h-14 rounded-lg object-cover md:w-16 md:h-16"
              />
              <img
                src="/placeholder.svg?height=60&width=60"
                alt="Status moment"
                width={60}
                height={60}
                className="w-14 h-14 rounded-lg object-cover md:w-16 md:h-16"
              />
            </div>
            <p className="text-xs text-center text-[#9d9fa1] mt-2 md:text-sm">
              Recent moments captured
            </p>
          </section>

          {calendar && <MeetingSection calendar={calendar as Store_Products} />}

          {tip && (
            <TipSection fullName={user?.fullName} tip={tip as Store_Products} />
          )}
        </div>
      </main>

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
    </div>
  )
}
