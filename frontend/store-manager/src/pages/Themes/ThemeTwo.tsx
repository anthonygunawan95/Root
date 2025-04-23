import { ChevronRight } from "lucide-react";
import { useParams } from "react-router-dom";

import {
  Oauth_Users,
  Store_Products,
  Store_Stores,
} from "@/queries/generated/graphql";

import SocialIcon from "./SocialIcon";
import QnASection from "./ThemeTwo/QnASection";
import MeetingSection from "./ThemeTwo/MeetingSection";
import TipSection from "./ThemeTwo/TipSection";
import EmptyProducts from "./EmptyProduct";

interface Props {
  store: Store_Stores;
  fundraising: Store_Products;
  tips: Store_Products;
  qa: Store_Products;
  calendar: Store_Products;
  products: Store_Products[];
  user: Oauth_Users;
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
    return <div>Store not found</div>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-md mx-auto">
      <header className="flex justify-between items-center p-4 mx-auto w-full">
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
        <div className="mx-auto">
          <section className="relative">
            <div className="mx-auto max-w-md mb-6">
              <img
                src={
                  store.user.user_profiles?.[0]?.avatarURL || "/placeholder.svg"
                }
                alt={user?.fullName}
                width={450}
                height={450}
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="text-center p-4">
              <h1 className="text-lg font-normal">Creating with</h1>
              <h2 className="text-3xl font-bold italic">{user?.fullName}</h2>
              <p className="text-sm mt-2">{store?.description}</p>
            </div>
          </section>

          <section className="px-4 py-6 bg-[#282828] text-white rounded-t-3xl">
            <div className="p-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold">Products</h3>
                <span className="text-sm text-[#9d9fa1]">
                  Total of {products.length} products
                </span>
              </div>
            </div>

            <div className="space-y-4 mt-4">
              {products.map((product) => (
                <div className="flex bg-[#333333] rounded-lg border border-[#444444] overflow-hidden cursor-pointer">
                  <img
                    src="/placeholder.svg?height=100&width=100"
                    alt="Weight loss program"
                    width={100}
                    height={100}
                    className="w-24 h-24 object-cover"
                  />
                  <div className="p-3 flex-1">
                    <h4 className="font-semibold text-white">{product.name}</h4>
                    <p className="text-xs text-[#d9d9d9] my-1">
                      {product.shortDescription}
                    </p>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs text-[#d9d9d9]">
                        Interested? Purchase now!
                      </span>
                      <button className="bg-[#a27035] text-white rounded-full p-1">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {products.length === 0 && <EmptyProducts />}
            </div>
          </section>

          <QnASection
            avatarURL={user?.user_profile?.avatarURL || "/placeholder.svg"}
            qa={qa as Store_Products}
          />

          <section className="px-4 py-6 bg-[#282828] text-white">
            <h3 className="text-sm font-normal text-center">
              {user?.fullName}'s current status
            </h3>
            <p className="text-xl font-semibold text-center italic mt-1">
              Feeling a little bit blue
            </p>

            <div className="flex justify-center gap-2 mt-4">
              <img
                src="/placeholder.svg?height=60&width=60"
                alt="Status moment"
                width={60}
                height={60}
                className="w-14 h-14 rounded-lg object-cover"
              />
              <img
                src="/placeholder.svg?height=60&width=60"
                alt="Status moment"
                width={60}
                height={60}
                className="w-14 h-14 rounded-lg object-cover"
              />
              <img
                src="/placeholder.svg?height=60&width=60"
                alt="Status moment"
                width={60}
                height={60}
                className="w-14 h-14 rounded-lg object-cover"
              />
              <img
                src="/placeholder.svg?height=60&width=60"
                alt="Status moment"
                width={60}
                height={60}
                className="w-14 h-14 rounded-lg object-cover"
              />
            </div>
            <p className="text-xs text-center text-[#9d9fa1] mt-2">
              Recent moments captured
            </p>
          </section>

          <MeetingSection calendar={calendar as Store_Products} />

          <TipSection fullName={user?.fullName} tip={tips as Store_Products} />
        </div>
      </main>

      <footer className="px-4 py-6 bg-[#282828] text-white rounded-t-3xl">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div>
            <span className="text-lg font-bold">root</span> for
          </div>
          <button className="border border-white rounded-full px-6 py-2 text-sm">
            Subscribe
          </button>
        </div>
      </footer>
    </div>
  );
};
