import { Star } from 'lucide-react'

const items = [
  {
    key: 1,
    label: 'Strength Training Tips',
    description: 'Boost your strength with these essential t...',
  },
  {
    key: 2,
    label: 'Strength Training Tips',
    description: 'Boost your strength with these essential t...',
  },
  {
    key: 3,
    label: 'Strength Training Tips',
    description: 'Boost your strength with these essential t...',
  },
]

const ArticlesTips = () => {
  return (
    <>
      <div className="px-4 mb-2 md:px-6 lg:px-8 md:mb-4">
        <div className="bg-[#282828] text-white text-sm text-center py-1 md:py-1.5 rounded-full">
          Articles and Tips
        </div>
      </div>

      <div className="px-4 mb-6 md:px-6 lg:px-8 md:mb-4">
        <h2 className="font-bold mb-4 text-2xl lg:text-3xl md:mb-6 text-center">
          Featured
        </h2>
      </div>

      <div className="px-3 space-y-3 mb-6">
        {items.map((item) => (
          <div
            key={item.key}
            className="bg-white border border-[#eaecf0] rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex">
              <div className="p-3 flex-1">
                <h3 className="text-base font-bold">{item.label}</h3>
                <p className="text-xs text-gray-600 mt-0.5">
                  Boost your strength with these essential t...
                </p>
              </div>
              <div className="relative w-24 h-24">
                <div className="absolute top-1 right-1 bg-white rounded-full p-0.5">
                  <Star className="h-4 w-4 text-gray-400" />
                </div>
                <img
                  src="/placeholder.svg"
                  alt="Strength Training"
                  width={96}
                  height={96}
                  className="object-cover h-full"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default ArticlesTips
