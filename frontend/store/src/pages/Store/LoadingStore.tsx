import { Bell } from "lucide-react";

export default function LoadingStore() {
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen pb-8 sm:max-w-2xl md:max-w-3xl lg:max-w-4xl">
      {/* Header with label and subscribe button */}
      <div className="px-4 pt-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-0">
          <div className="inline-block bg-gray-200 animate-pulse text-transparent px-3 py-1 rounded-t-lg text-sm md:text-base">
            Searching for you!
          </div>

          <div className="flex items-center bg-white border border-gray-200 rounded-full px-3 py-1 text-sm shadow-sm md:px-4 md:py-1.5 md:text-base">
            <Bell className="w-4 h-4 mr-1 md:w-5 md:h-5 text-gray-200" />
            <div className="w-16 h-4 bg-gray-200 animate-pulse rounded-full"></div>
          </div>
        </div>

        {/* Image container placeholder */}
        <div className="rounded-lg rounded-tl-none overflow-hidden bg-gray-100">
          <div className="relative h-80 md:h-96 lg:h-[450px] bg-gray-200 animate-pulse">
            {/* Social media icons placeholders */}
            <div className="absolute top-3 left-3 flex space-x-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 bg-gray-300 rounded-full"></div>
              ))}
            </div>

            {/* Profile info placeholder */}
            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-gray-300 to-transparent">
              <div className="h-8 w-48 bg-gray-300 animate-pulse mb-2 md:h-10 md:w-56 lg:h-12 lg:w-64 rounded"></div>
              <div className="h-6 w-36 bg-gray-300 animate-pulse mb-1 md:h-7 md:w-40 lg:h-8 lg:w-48 rounded"></div>
              <div className="h-4 w-24 bg-gray-300 animate-pulse mt-2 rounded"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Check out digital products */}
      <div className="text-center my-6 md:my-8">
        <div className="h-5 w-48 bg-gray-200 animate-pulse mx-auto rounded md:h-6 md:w-56"></div>
        <div className="h-5 w-5 bg-gray-200 animate-pulse mx-auto mt-2 rounded-full"></div>
      </div>

      {/* Current products */}
      <div className="px-4 mb-8 md:px-6 lg:px-8 md:mb-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 md:mb-6">
          <div className="h-7 w-40 bg-gray-200 animate-pulse rounded md:h-8 md:w-48 lg:h-9 lg:w-56"></div>
          <div className="h-4 w-36 bg-gray-200 animate-pulse rounded mt-1 sm:mt-0"></div>
        </div>

        {/* Product cards placeholders */}
        <div className="space-y-3 md:space-y-4 md:grid md:grid-cols-2 md:gap-4 lg:gap-6">
          {[...Array(4)].map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>

      {/* Join the fun */}
      <div className="px-4 mb-8 md:px-6 lg:px-8 md:mb-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 md:mb-6">
          <div className="h-7 w-32 bg-gray-200 animate-pulse rounded md:h-8 md:w-40 lg:h-9 lg:w-48"></div>
          <div className="h-5 w-40 bg-gray-200 animate-pulse rounded-full mt-1 sm:mt-0"></div>
        </div>

        {/* Combined section with black background */}
        <div className="bg-gray-800 rounded-lg overflow-hidden p-4 md:p-5">
          {/* Mind Games skeleton */}
          <div className="mb-6 md:mb-8">
            <div className="flex items-center mb-2">
              <div className="h-6 w-28 bg-gray-700 animate-pulse rounded md:h-7 md:w-32"></div>
              <div className="ml-2 w-5 h-5 md:w-6 md:h-6 bg-gray-700 rounded"></div>
            </div>
            <div className="h-5 w-48 bg-gray-700 animate-pulse rounded mb-2"></div>
            <div className="h-4 w-full bg-gray-700 animate-pulse rounded mb-4"></div>

            {/* Game board placeholder */}
            <div className="flex justify-center">
              <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 bg-gray-700 rounded-md grid grid-cols-2 grid-rows-2 gap-2 p-2">
                <div className="bg-gray-600 rounded-md"></div>
                <div className="bg-gray-600 rounded-md"></div>
                <div className="bg-gray-600 rounded-md"></div>
                <div className="bg-gray-600 rounded-md"></div>
              </div>
            </div>
          </div>

          {/* Fundraising Tracker skeleton */}
          <div className="bg-white rounded-lg p-4 md:p-5">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2 md:mb-3">
              <div className="h-6 w-36 bg-gray-200 animate-pulse rounded"></div>
              <div className="h-4 w-24 bg-gray-200 animate-pulse rounded mt-1 sm:mt-0"></div>
            </div>

            <div className="h-2 md:h-3 bg-gray-200 rounded-full mb-3 md:mb-4">
              <div className="h-full bg-gray-300 rounded-full w-1/3"></div>
            </div>

            <div className="flex justify-between mb-3 md:mb-4">
              <div>
                <div className="h-4 w-20 bg-gray-200 animate-pulse rounded mb-1"></div>
                <div className="h-5 w-24 bg-gray-200 animate-pulse rounded"></div>
              </div>
              <div className="text-right">
                <div className="h-4 w-20 bg-gray-200 animate-pulse rounded mb-1"></div>
                <div className="h-5 w-24 bg-gray-200 animate-pulse rounded"></div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
              <div className="flex-1 h-10 bg-gray-200 animate-pulse rounded-md"></div>
              <div className="flex-1 h-10 bg-gray-300 animate-pulse rounded-md mt-2 sm:mt-0"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Update schedule */}
      <div className="px-4 mb-2 md:px-6 lg:px-8 md:mb-4">
        <div className="h-5 bg-gray-200 animate-pulse rounded-full py-1 md:py-1.5"></div>
      </div>

      {/* Recent updates skeleton */}
      <div className="px-4 mb-8 md:px-6 lg:px-8 md:mb-12">
        <div className="h-7 w-40 bg-gray-200 animate-pulse rounded md:h-8 md:w-48 lg:h-9 lg:w-56 mx-auto mb-4 md:mb-6"></div>

        <div className="flex flex-col items-center">
          {/* Profile image placeholder */}
          <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full bg-gray-200 animate-pulse mb-6"></div>

          <div className="text-center mb-6 max-w-md mx-auto">
            <div className="h-5 w-64 bg-gray-200 animate-pulse rounded mx-auto mb-4"></div>
          </div>

          <div className="text-center max-w-2xl mx-auto">
            <div className="h-5 w-36 bg-gray-200 animate-pulse rounded mx-auto mb-1"></div>
            <div className="h-6 w-48 bg-gray-200 animate-pulse rounded mx-auto mb-4"></div>

            <div className="space-y-2 mb-5">
              <div className="h-4 w-full bg-gray-200 animate-pulse rounded"></div>
              <div className="h-4 w-full bg-gray-200 animate-pulse rounded"></div>
              <div className="h-4 w-full bg-gray-200 animate-pulse rounded"></div>
              <div className="h-4 w-3/4 bg-gray-200 animate-pulse rounded"></div>
            </div>

            <div className="h-5 w-56 bg-gray-200 animate-pulse rounded mx-auto"></div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 md:px-6 lg:px-8 flex flex-col sm:flex-row gap-2 md:gap-4">
        <div className="flex-1 h-12 bg-gray-300 animate-pulse rounded-md md:h-14"></div>
        <div className="flex-1 h-12 bg-gray-200 animate-pulse rounded-md mt-2 sm:mt-0 md:h-14"></div>
      </div>
    </div>
  )
};

function ProductCardSkeleton() {
  return (
    <div className="flex bg-white border border-gray-100 rounded-lg overflow-hidden">
      <div className="w-20 h-20 shrink-0 md:w-24 md:h-24 lg:w-28 lg:h-28 bg-gray-200 animate-pulse"></div>
      <div className="p-3 md:p-4 flex-1">
        <div className="h-4 w-24 bg-gray-200 animate-pulse rounded mb-2 md:mb-3"></div>
        <div className="h-3 w-full bg-gray-200 animate-pulse rounded mb-1"></div>
        <div className="h-3 w-5/6 bg-gray-200 animate-pulse rounded mb-2"></div>
        <div className="flex justify-between items-center">
          <div className="h-3 w-32 bg-gray-200 animate-pulse rounded"></div>
          <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-gray-200 animate-pulse"></div>
        </div>
      </div>
    </div>
  )
};

