import { ChevronDown, Bell, ArrowRight, Star } from "lucide-react";
import { useParams } from "react-router-dom";
import * as motion from "motion/react-client";

import { Button } from "@setia/ui";
import {
  Oauth_Users,
  Store_Products,
  Store_Stores,
} from "@/queries/generated/graphql";

import Fundraising from "./ThemeOne/Fundraising";
import Tip from "./ThemeOne/Tip";
import MeetingSection from "./ThemeOne/MeetingSection";
import QnASection from "./ThemeOne/QnASection";
import ArticlesTips from "./ThemeOne/ArticlesTips";
import EmptyProducts from "./EmptyProduct";
import SocialIcon from "./SocialIcon";

interface Props {
  store: Store_Stores;
  fundraising: Store_Products;
  tips: Store_Products;
  qa: Store_Products;
  calendar: Store_Products;
  products: Store_Products[];
  user: Oauth_Users;
}

const ProductCard = ({ product }: { product: Store_Products }) => {
  const { imageURL, name, shortDescription, ctaText } = product;

  return (
    <div className="flex bg-white border border-[#eaecf0] rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
      <div className="w-24 h-full shrink-0 p-2 rounded-md">
        <img
          src={imageURL || "/placeholder.svg"}
          alt={name}
          width={80}
          height={80}
          className="w-full h-28 object-cover rounded-md"
        />
      </div>
      <div className="p-3 flex-1">
        <h3 className="font-bold text-md">{name}</h3>
        <p className="text-xs text-[#4b4b4b] mt-1 mb-2">{shortDescription}</p>
        <div className="flex justify-between items-center">
          <div className="text-xs font-bold p-0">{ctaText}</div>
          <div className="w-5 h-5 rounded-full bg-[#282828] text-white flex items-center justify-center text-xs">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

const ThemeOne = ({
  store,
  fundraising,
  tips,
  qa,
  calendar,
  products,
  user,
}: Props) => {
  console.log("store.userprofile", store);
  if (!store) {
    return <div>Store not found</div>;
  }

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen pb-8">
      <div className="px-4 pt-4">
        <div className="flex justify-between items-center mb-0 h-8">
          <div className="inline-block bg-[#282828] text-white px-3 py-1 rounded-t-lg text-sm h-full">
            Rooting for you!
          </div>

          <Button className="flex items-center bg-white px-3 py-1 text-sm mb-2">
            <Bell className="w-4 h-4 mr-1" />
            Subscribe
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="rounded-lg rounded-tl-none overflow-hidden bg-[#f9f9f9]">
            <div className="relative h-80">
              <img
                src={
                  store.user.user_profiles?.[0]?.avatarURL ||
                  "/placeholder.svg?height=400&width=400"
                }
                alt={user?.fullName}
                className="object-cover w-full h-full"
              />

              <div className="absolute top-3 left-3 flex space-x-2">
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

              <div className="absolute bottom-0 left-0 w-full p-6 text-white bg-gradient-to-t from-black/70 to-transparent">
                <h1 className="text-3xl font-bold mb-1">{user?.fullName}</h1>
                <p className="text-lg">{store?.description}</p>
                <p className="text-sm opacity-70 mt-1">@{store.slug}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="text-center my-6">
        <p className="font-bold">Check out</p>
        <p className="">my digital products</p>
        <ChevronDown className="mx-auto mt-2 w-5 h-5 text-[#9d9fa1]" />
      </div>

      <div className="px-4 mb-2">
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <h2 className="text-2xl font-bold">Current products</h2>
        </div>
      </div>

      <div className="px-4 mb-2">
        <div className="bg-[#282828] text-white text-sm text-center py-1 rounded-full">
          Total of {products.length} products by @{store.slug}
        </div>
      </div>

      <div className="px-4 mb-8">
        <div className="space-y-3 grid">
          {products.map((product) => (
            <motion.div
              key={product.ID}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1, transition: { duration: 1 } }}
              viewport={{ amount: "some" }}
            >
              <ProductCard product={product as Store_Products} />
            </motion.div>
          ))}
          {products.length === 0 && <EmptyProducts />}
        </div>
      </div>

      <div className="px-4 mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4">
          <h2 className="font-bold text-2xl">Join the fun!</h2>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { duration: 1 } }}
        >
          <Fundraising fundraising={fundraising} />
        </motion.div>
      </div>

      {/* <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, transition: { duration: 1 } }}
      >
        <div className="px-4 mb-2 md:px-6 lg:px-8 md:mb-4">
          <div className="bg-[#282828] text-white text-sm text-center py-1 md:py-1.5 rounded-full">
            Update every Monday & Saturday
          </div>
        </div>

        <div className="px-4 mb-6 md:px-6 lg:px-8 md:mb-10">
          <h2 className="font-bold mb-4 text-2xl lg:text-3xl md:mb-6 text-center">
            Recent updates
          </h2>

          <div className="flex flex-col items-center">
            <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden mb-6">
              <img
                src={user.user_profile?.avatarURL || "/placeholder.svg"}
                alt={user?.fullName}
                width={400}
                height={400}
                className="object-cover w-full h-full"
              />
            </div>

            <div className="text-center w-full sm:max-w-2xl mx-auto">
              <h3 className="font-bold mb-1 md:text-lg">{store?.name}</h3>
              <p className="text-sm text-[#4b4b4b] mb-5 md:text-base lg:text-lg">
                {store?.description}
              </p>
            </div>
          </div>
        </div>
      </motion.div> */}

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, transition: { duration: 1 } }}
      >
        <MeetingSection calendar={calendar} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, transition: { duration: 1 } }}
      >
        <QnASection
          avatarURL={user?.user_profile?.avatarURL || "/placeholder.svg"}
          qa={qa}
        />
      </motion.div>

      {/* <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, transition: { duration: 1 } }}
      >
        <ArticlesTips />
      </motion.div> */}

      <Tip tip={tips} />
    </div>
  );
};

export default ThemeOne;
