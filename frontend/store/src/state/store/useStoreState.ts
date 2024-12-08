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

// payment
const _productTypeAtom = atom<"calendar">("calendar");
const _paymentPopupOpenAtom = atom<boolean>(false);
const _onSuccessPaymentAtom = atom<() => Promise<void> | null>();

export const useStoreState = () => {
  // selected product
  const [selectedProduct, setSelectedProduct] = useAtom(_selectedProductAtom);

  // calendar
  const [buyMeetingParams, setBuyMeetingParams] = useAtom(
    _buyMeetingParamsAtom
  );

  // payment
  const [productType, setProductType] = useAtom(_productTypeAtom);
  const [paymentPopupOpen, setPaymentPopupOpen] = useAtom(
    _paymentPopupOpenAtom
  );
  const [onSuccessPayment, setOnSuccessPayment] = useAtom(
    _onSuccessPaymentAtom
  );

  return {
    // selected product
    selectedProduct,
    setSelectedProduct,

    // calendar
    buyMeetingParams,
    setBuyMeetingParams,

    // payment
    productType,
    setProductType,
    paymentPopupOpen,
    setPaymentPopupOpen,
    onSuccessPayment,
    setOnSuccessPayment,
  };
};
