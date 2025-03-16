import { Product, Store_Products } from "@/queries/generated/graphql";
import { atom, useAtom } from "jotai";

// selected product
const _selectedProductAtom = atom<Store_Products | null>(null);

// calendar
const _buyMeetingParamsAtom = atom<{
  productID: string;
  date: string;
  email: string;
}>({
  productID: "",
  date: "",
  email: "",
});

// content
const _buyContentParamsAtom = atom<{
  productID: string;
  email: string;
}>({
  productID: "",
  email: "",
});

// qna
const _buyQnAParamsAtom = atom<{
  productID: string;
  email: string;
  question: string;
}>({
  productID: "",
  email: "",
  question: "",
});

// payment
const _productTypeAtom = atom<"calendar" | "content" | "qa">("calendar");
const _paymentPopupOpenAtom = atom<boolean>(false);
const _onSuccessPaymentAtom = atom<() => Promise<void> | null>();

export const useStoreState = () => {
  // selected product
  const [selectedProduct, setSelectedProduct] = useAtom(_selectedProductAtom);

  // calendar
  const [buyMeetingParams, setBuyMeetingParams] = useAtom(
    _buyMeetingParamsAtom
  );

  // content
  const [buyContentParams, setBuyContentParams] = useAtom(
    _buyContentParamsAtom
  );

  // payment
  const [productType, setProductType] = useAtom(_productTypeAtom);
  const [paymentPopupOpen, setPaymentPopupOpen] = useAtom(
    _paymentPopupOpenAtom
  );
  const [onSuccessPayment, setOnSuccessPayment] = useAtom(
    _onSuccessPaymentAtom
  );

  // qna
  const [buyQnAParams, setBuyQnAParams] = useAtom(_buyQnAParamsAtom);

  return {
    // selected product
    selectedProduct,
    setSelectedProduct,

    // calendar
    buyMeetingParams,
    setBuyMeetingParams,

    // content
    buyContentParams,
    setBuyContentParams,

    // payment
    productType,
    setProductType,
    paymentPopupOpen,
    setPaymentPopupOpen,
    onSuccessPayment,
    setOnSuccessPayment,

    // qna
    buyQnAParams,
    setBuyQnAParams,
  };
};
