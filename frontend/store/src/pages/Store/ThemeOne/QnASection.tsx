import { Store_Products } from "@/queries/generated/graphql";
import { useStoreState } from "@/state";
import { Button } from "@setia/ui";

interface Props {
  avatarURL: string;
  qa: Store_Products
}

const QnASection = ({ qa, avatarURL }: Props) => {
  const { setSelectedProduct } = useStoreState();

  return (
    <>
      <div className="px-4 mb-2 md:px-6 lg:px-8 md:mb-4">
        <div className="bg-[#282828] text-white text-sm text-center py-1 md:py-1.5 rounded-full">
          Paid QnA sessions
        </div>
      </div>

      <div className="px-4 mb-6 md:px-6 lg:px-8 md:mb-4">
        <h2 className="font-bold mb-4 text-2xl lg:text-3xl md:mb-6 text-center">
          Pay to stay slay!
        </h2>
      </div>

      <div className="px-4 mb-6 md:px-6 lg:px-8 md:mb-10">
        <div className="bg-zinc-800 rounded-2xl p-8 text-white">
          <div className="flex items-center gap-4">
            <div className="relative w-10 h-10 overflow-hidden rounded-full">
              <img src={avatarURL} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <h2 className="text-xl font-semibold">{qa.name}</h2>
          </div>

          <p className="mt-3 text-gray-300 text-md">
            {qa.description}
          </p>

          <Button className="w-full mt-3 bg-[#a27035] text-white text-sm p-4" onClick={() => setSelectedProduct(qa)}>
            {qa.ctaText}
          </Button>
        </div>
      </div>
    </>
  );
}
 
export default QnASection;