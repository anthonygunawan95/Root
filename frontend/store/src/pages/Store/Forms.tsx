import { ProductType } from "@/queries/generated/graphql";

import { MeetingForm } from "./MeetingForm";
import { ContentForm } from "./ContentForm";
import { QnAForm } from "./QnAForm";
import { useStoreState } from "@/state";

const Forms = () => {
  const { selectedProduct } = useStoreState()

  if (!selectedProduct) {
    return null
  }

  return ( 
    <div className="fixed inset-0 z-10">
      <div className="fixed inset-0 bg-black/50 h-screen w-screen"></div>
      <div className="bg-white p-6 rounded-t-xl z-10 fixed w-screen bottom-0">
        {selectedProduct?.type === ProductType.Calendar && <MeetingForm />}
        {selectedProduct?.type === ProductType.Content && <ContentForm />}
        {selectedProduct?.type === ProductType.Qa && <QnAForm />}
      </div>
    </div>
  );
}
 
export default Forms;