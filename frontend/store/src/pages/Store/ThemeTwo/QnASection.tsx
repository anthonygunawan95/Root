import { Store_Products } from "@/queries/generated/graphql";
import { useStoreState } from "@/state";

interface Props {
  avatarURL: string;
  qa: Store_Products
}

const QnASection = ({ qa, avatarURL }: Props) => {
  const { setSelectedProduct } = useStoreState();

  return (
    <section className="bg-[#282828] w-full px-4 py-6 text-white md:p-8 lg:p-12">
      <h3 className="font-semibold text-center text-xl">
        Pay to stay slay!
      </h3>
      <p className="text-sm text-center text-[#9d9fa1] md:text-base">
        Paid Q&A session 💬💬
      </p>

      <div className="flex h-24 items-center gap-3 mt-4 bg-white p-3 rounded-xl md:p-4 border border-[#444444]">
        <img
          src={avatarURL}
          alt={qa.name}
          width={50}
          height={50}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <p className="text-lg font-medium md:text-base text-[#282828]">
            {qa?.name}
          </p>
          <p className="text-xs text-[#282828] md:text-sm">
            {qa?.description}
          </p>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          className="w-full mx-3 mt-[-10px] bg-[#a27035] text-white py-2 rounded-lg md:py-3 md:text-base md:font-medium"
          onClick={() => setSelectedProduct(qa)}
        >
          {qa?.ctaText}
        </button>
      </div>
    </section>
  );
}
 
export default QnASection;