import { ChevronDown, Info, Bookmark, Bell, ArrowRight } from "lucide-react";
import { useParams } from "react-router-dom";

import { useStore, useStoreState } from "@/state";
import { Button } from "@setia/ui";
import {
  CreateFundraisingContributionInput,
  CreateTipInput,
  Store_Products,
} from "@/queries/generated/graphql";

import SocialIcon from "./SocialIcon";
import Forms from "./Forms";
import { useFundraisingContributions } from "@/state/store/useFundraisingContributions";
import { useEffect } from "react";
import { useTips } from "@/state/store/useTips";

const ProductCard = ({ product }: { product: Store_Products }) => {
  const { setSelectedProduct } = useStoreState();
  const { imageURL, name, description } = product;

  const handleClick = () => {
    setSelectedProduct(product);
  };

  return (
    <div
      className="flex bg-white border border-[#eaecf0] rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
      onClick={handleClick}
    >
      <div className="w-20 h-full shrink-0 md:w-24 lg:w-28 p-2 rounded-md">
        <img
          src={imageURL || "/placeholder.svg"}
          alt={name}
          width={80}
          height={80}
          className="w-full h-28 object-cover rounded-md"
        />
      </div>
      <div className="p-3 md:p-4 flex-1">
        <h3 className="font-bold text-md md:text-lg lg:text-xl">{name}</h3>
        <p className="text-xs text-[#4b4b4b] mt-1 mb-2 md:text-sm md:mt-2 md:mb-3">
          {description}
        </p>
        <div className="flex justify-between items-center">
          <div className="text-xs font-bold md:text-sm p-0">
            Interested? Purchase now!
          </div>
          <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#282828] text-white flex items-center justify-center text-xs md:text-sm">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const StorePage = () => {
  const { slug } = useParams();
  const { selectedProduct } = useStoreState();

  const { store } = useStore();
  const products = store?.products || [];
  const user = store?.user || null;

  // TODO: EXAMPLE ONLY DELETE LATER
  const { createContribution } = useFundraisingContributions();
  useEffect(() => {
    const input: CreateFundraisingContributionInput = {
      amount: 100,
      campaignID: "8bd51533-1395-4451-9310-5c4f2751a396",
      isAnonymous: false,
      message: "Hello, world!",
      userEmail: "darren@rootnow.online",
    };
    createContribution(input);
  }, []);

  // TODO (TIPS): EXAMPLE ONLY DELETE LATER
  const { createTip } = useTips();
  useEffect(() => {
    const input: CreateTipInput = {
      amount: 100,
      isAnonymous: false,
      message: "Hello, world!",
      productID: "75a9502e-5b7e-4631-a9c8-6c95e6ae2e31",
      userEmail: "darrenmuliawan8@gmail.com",
      youtubeURL: "",
    };
    createTip(input);
  }, []);

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen pb-8 sm:max-w-2xl md:max-w-3xl lg:max-w-4xl">
      {/* Cover Image */}
      <div className="px-4 pt-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-0">
          <div className="inline-block bg-[#282828] text-white px-3 py-1 rounded-t-lg text-sm md:text-base">
            Rooting for you!
          </div>

          <Button className="flex items-center bg-white px-3 py-1 text-sm md:px-4 md:py-1.5 md:text-base mb-2">
            <Bell className="w-4 h-4 mr-1 md:w-5 md:h-5" />
            Subscribe
          </Button>
        </div>

        <div className="rounded-lg rounded-tl-none overflow-hidden bg-[#f9f9f9]">
          <div className="relative h-80 md:h-96 lg:h-[450px]">
            <img
              src="/placeholder.svg?height=400&width=400"
              alt={user?.fullName}
              className="object-cover w-full h-full"
            />

            {/* Social media icons */}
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
              <h1 className="text-3xl font-bold mb-1 md:text-4xl lg:text-5xl">
                {user?.fullName}
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl">
                {store?.description}
              </p>
              <p className="text-sm opacity-70 mt-1 md:text-base lg:mt-2">
                @{slug}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Check out digital products */}
      <div className="text-center my-6 md:my-8">
        <p className="font-bold md:text-lg">Check out</p>
        <p className="md:text-lg">my digital products</p>
        <ChevronDown className="mx-auto mt-2 w-5 h-5 text-[#9d9fa1] md:w-6 md:h-6" />
      </div>

      {/* Current products */}
      <div className="px-4 mb-8 md:px-6 lg:px-8 md:mb-12">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 md:mb-6">
          <h2 className="text-2xl font-bold lg:text-3xl">Current products</h2>
          <div className="bg-[#282828] text-white text-sm px-3 py-1 rounded-full mt-2 sm:mt-0">
            Total of {products.length} products by @{slug}
          </div>
        </div>

        {/* Product cards */}
        <div className="space-y-3 md:space-y-0 md:grid md:grid-cols-2 md:gap-4 lg:gap-6">
          {selectedProduct && <Forms />}
          {products.map((product) => (
            <ProductCard
              key={product.name}
              product={product as Store_Products}
            />
          ))}
        </div>
      </div>

      {/* Join the fun */}
      <div className="px-4 mb-8 md:px-6 lg:px-8 md:mb-12">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 md:mb-6">
          <h2 className="font-bold text-2xl lg:text-3xl">Join the fun!</h2>
          <div className="bg-[#282828] text-white text-sm px-3 py-1 rounded-full mt-2 sm:mt-0">
            Total of {products.length} products by @{slug}
          </div>
        </div>

        {/* Combined section with black background */}
        <div className="bg-[#282828] rounded-lg overflow-hidden p-4 md:p-5">
          {/* Mind Games directly on black background */}
          <div className="text-white mb-6 md:mb-8">
            <div className="flex items-center mb-2">
              <h3 className="text-lg font-bold md:text-xl">Mind Games</h3>
              <Bookmark className="ml-2 w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <p className="text-sm font-medium mb-2 md:text-base md:mb-3">
              A Brain Puzzle Board Game
            </p>
            <p className="text-xs text-gray-300 md:text-sm mb-4">
              A captivating board game that challenges your brain with fun
              puzzles and strategic mind games.
            </p>

            {/* Game board */}
            <div className="flex justify-center">
              <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 bg-[#a27035] rounded-md grid grid-cols-2 grid-rows-2 gap-2 p-2">
                <div className="bg-purple-500 rounded-md flex items-center justify-center">
                  <div className="w-1/2 h-1/2 bg-purple-300 rounded-full"></div>
                </div>
                <div className="bg-green-500 rounded-md flex items-center justify-center">
                  <div className="w-2/3 h-1/3 bg-green-300 rounded"></div>
                </div>
                <div className="bg-blue-500 rounded-md flex items-center justify-center">
                  <div className="w-1/3 h-2/3 bg-blue-300 rounded"></div>
                </div>
                <div className="bg-yellow-500 rounded-md flex items-center justify-center">
                  <div className="w-1/2 h-1/2 bg-yellow-300 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Fundraising Tracker with white background inside black container */}
          <div className="bg-white rounded-lg p-4 md:p-5">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2 md:mb-3">
              <h3 className="font-bold md:text-lg">Fundraising Tracker</h3>
              <span className="text-xs text-[#9d9fa1] mt-1 sm:mt-0 md:text-sm">
                Until 21 Oct 23
              </span>
            </div>

            <div className="h-2 md:h-3 bg-[#eaecf0] rounded-full mb-3 md:mb-4">
              <div className="h-full bg-[#a27035] rounded-full w-1/3"></div>
            </div>

            <div className="flex justify-between text-xs md:text-sm mb-3 md:mb-4">
              <div>
                <p className="text-[#9d9fa1]">Funds Raised</p>
                <p className="font-bold">USD 1,000,000</p>
              </div>
              <div className="text-right">
                <p className="text-[#9d9fa1]">Target Fund</p>
                <p className="font-bold">USD 3,000,000</p>
              </div>
            </div>

            <div className="flex gap-2 md:gap-3 justify-center items-center">
              <Button className="flex items-center justify-center rounded-md border border-[#eaecf0] px-3 py-2 text-sm md:text-base md:py-3 flex-1 hover:bg-[#f9f9f9] transition-colors">
                More Information
                <Info className="w-4 h-4 ml-1 md:w-5 md:h-5" />
              </Button>
              <Button className="flex items-center justify-center rounded-md bg-[#a27035] text-white px-3 py-2 text-sm md:text-base md:py-3 flex-1 sm:mt-0 hover:bg-[#b88040] transition-colors">
                Join Fund
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Update schedule */}
      <div className="px-4 mb-2 md:px-6 lg:px-8 md:mb-4">
        <div className="bg-[#282828] text-white text-sm text-center py-1 md:py-1.5 rounded-full">
          Update every Monday & Saturday
        </div>
      </div>

      {/* Recent updates */}
      <div className="px-4 mb-6 md:px-6 lg:px-8 md:mb-10">
        <h2 className="font-bold mb-4 text-2xl lg:text-3xl md:mb-6 text-center">
          Recent updates
        </h2>

        <div className="flex flex-col items-center">
          <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden mb-6">
            <img
              src="/placeholder.svg"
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

      {/* Footer */}
      <div className="px-4 md:px-6 lg:px-8 flex gap-2 md:gap-4">
        <Button className="flex-1 bg-[#a27035] text-white rounded-md py-3 font-medium md:py-4 md:text-lg">
          Subscribe
        </Button>
        <Button className="flex-1 border border-[#a27035] rounded-md py-3 font-medium md:py-4 md:text-lg">
          Tip
        </Button>
      </div>
    </div>
  );
};
