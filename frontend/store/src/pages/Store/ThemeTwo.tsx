import { ChevronRight } from "lucide-react";
import { useParams } from "react-router-dom";

import { Store_Products, Store_Stores } from "@/queries/generated/graphql";

import { useStoreState } from "@/state";

import SocialIcon from "./SocialIcon";
import Forms from "./Forms";

interface Props {
  store: Store_Stores;
}

export const ThemeTwo = ({ store }: Props) => {
  const { slug } = useParams();
  const { selectedProduct, setSelectedProduct } = useStoreState();

  const publishedProducts = store?.products?.filter((val) => val.isActive);
  const products = publishedProducts || [];
  const user = store?.user || null;

  const handleClick = (product: Store_Products) => {
    setSelectedProduct(product);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="flex justify-between items-center p-4 max-w-7xl mx-auto w-full">
        <div className="text-2xl font-bold">root</div>
        <div className="flex space-x-4">
          {user?.social_links.map((link) => (
            <div
              key={`${link.username}-${link.platform}`}
              className={link.isActive ? "" : "hidden"}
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

      <main className="flex-1">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <section className="relative p-4 md:py-12">
            <div className="mx-auto max-w-md mb-6">
              <img
                src="/placeholder.svg?height=400&width=400"
                alt={user?.fullName}
                width={400}
                height={400}
                className="w-full h-auto"
              />
            </div>

            <div className="text-center md:text-center">
              <h1 className="text-lg font-normal md:text-xl lg:text-2xl">
                Creating with
              </h1>
              <h2 className="text-3xl font-bold italic md:text-4xl lg:text-5xl">
                {user?.fullName}
              </h2>
              <p className="text-sm mt-2 md:mt-4 md:text-base">
                {store?.description}
              </p>
            </div>
          </section>

          {selectedProduct && <Forms />}
          {/* Products Section */}
          <section className="px-4 py-6 md:py-12 lg:px-12 bg-[#282828] text-white rounded-t-3xl">
            <div className="p-4 md:p-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold md:text-2xl">Products</h3>
                <span className="text-sm text-[#9d9fa1] md:text-base">
                  Total of {products.length} products
                </span>
              </div>
            </div>

            <div className="space-y-4 mt-4 md:space-y-6">
              {products.map((product) => (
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
            </div>
          </section>

          {/* Q&A Section */}
          <section className="px-4 py-6 bg-[#282828] text-white md:p-8 lg:p-12">
            <h3 className="font-semibold text-center md:text-xl">
              Pay to stay slay!
            </h3>
            <p className="text-sm text-center text-[#9d9fa1] md:text-base">
              Paid Q&A session 💬💬
            </p>

            <div className="flex items-center gap-3 mt-4 bg-white p-3 rounded-lg md:p-4 border border-[#444444]">
              <img
                src="/placeholder.svg?height=50&width=50"
                alt="Putri Marino avatar"
                width={50}
                height={50}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium md:text-base text-[#282828]">
                  Need any help?
                </p>
                <p className="text-xs text-[#282828] md:text-sm">
                  Start discussion together with Putri Marino by asking your
                  question directly!
                </p>
              </div>
            </div>

            <button className="w-full bg-[#a27035] text-white py-2 rounded-lg mt-3 md:py-3 md:text-base md:font-medium">
              Start asking your question!
            </button>
          </section>

          {/* Status Section */}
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

          {/* Booking Section */}
          <section className="px-4 py-6 bg-[#282828] text-white md:p-8 lg:p-12 rounded-b-3xl mb-4">
            <h3 className="font-semibold text-center md:text-xl">
              Book a meeting now!
            </h3>
            <p className="text-sm text-center text-[#9d9fa1] md:text-base">
              When are you available?
            </p>

            <div className="flex gap-2 mt-4 md:gap-4">
              <div className="flex-1 border border-[#444444] bg-white rounded-lg p-3 text-center">
                <span className="text-lg font-medium md:text-xl text-[#282828]">
                  10
                </span>
                <div className="text-xs text-[#282828] md:text-sm">Day</div>
              </div>
              <div className="flex-1 border border-[#444444] bg-white rounded-lg p-3 text-center">
                <span className="text-lg font-medium md:text-xl text-[#282828]">
                  Apr
                </span>
                <div className="text-xs text-[#282828] md:text-sm">Month</div>
              </div>
              <div className="flex-1 border border-[#444444] bg-white rounded-lg p-3 text-center">
                <span className="text-lg font-medium md:text-xl text-[#282828]">
                  25
                </span>
                <div className="text-xs text-[#282828] md:text-sm">Year</div>
              </div>
            </div>

            <div className="border border-[#444444] bg-white rounded-lg p-3 text-center mt-3">
              <span className="text-lg font-medium md:text-xl text-[#282828]">
                10:30 PM — 11:00 PM
              </span>
              <div className="text-xs text-[#282828] md:text-sm">Time</div>
            </div>
          </section>

          {/* Tipping Section */}
          <section className="px-4 py-6 md:p-8 lg:p-12">
            <h3 className="text-xl font-bold italic text-center md:text-2xl">
              Start tipping for
            </h3>
            <h2 className="text-3xl font-bold italic text-center md:text-4xl">
              {user?.fullName}
            </h2>

            <p className="text-sm text-center text-[#4b4b4b] mt-2 md:text-base">
              Tip amount (in IDR)
            </p>

            <div className="grid grid-cols-3 gap-2 mt-3 md:gap-4">
              <button className="border border-[#d9d9d9] rounded-full py-2 text-sm md:py-3 md:text-base">
                25.000
              </button>
              <button className="border border-[#d9d9d9] rounded-full py-2 text-sm md:py-3 md:text-base">
                50.000
              </button>
              <button className="border border-[#d9d9d9] rounded-full py-2 text-sm md:py-3 md:text-base">
                100.000
              </button>
              <button className="border border-[#d9d9d9] rounded-full py-2 text-sm md:py-3 md:text-base">
                250.000
              </button>
              <button className="border border-[#d9d9d9] rounded-full py-2 text-sm md:py-3 md:text-base">
                500.000
              </button>
              <button className="border border-[#d9d9d9] rounded-full py-2 text-sm md:py-3 md:text-base">
                Custom
              </button>
            </div>

            <div className="border border-[#d9d9d9] rounded-lg p-3 mt-4 md:p-4">
              <p className="text-sm text-[#9d9fa1] md:text-base">Message</p>
            </div>

            <button className="w-full bg-[#a27035] text-white py-3 rounded-lg mt-4 font-medium md:py-4 md:text-base">
              Submit Tip
            </button>
          </section>
        </div>
      </main>

      {/* Footer */}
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
  );
};
