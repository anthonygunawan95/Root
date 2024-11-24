import { Product, Store_Products } from "@/queries/generated/graphql";
import { atom, useAtom } from "jotai";

// selected product
const _selectedProductAtom = atom<Store_Products | null>(null);

export const useStoreState = () => {
  // selected product
  const [selectedProduct, setSelectedProduct] = useAtom(_selectedProductAtom);

  return {
    // selected product
    selectedProduct,
    setSelectedProduct,
  };
};
