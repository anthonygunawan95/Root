import { X } from "lucide-react"

const EmptyProducts = () => {
  return (
    <div className="border-2 border-dashed border-[#eaecf0] rounded-lg p-4 md:p-8 flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 md:w-20 md:h-20 bg-[#f9f9f9] rounded-full flex items-center justify-center mb-4">
        <X className="w-8 h-8 md:w-10 md:h-10 text-[#9d9fa1]" />
      </div>
      <h3 className="text-lg font-bold md:text-xl mb-2">No products</h3>
    </div>
  )
}

export default EmptyProducts;