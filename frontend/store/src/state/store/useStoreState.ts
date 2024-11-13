import { Product } from "@/queries/generated/graphql";
import { atom, useAtom } from "jotai";

// selected product
const _selectedProductAtom = atom<Product | null>(null);

export const useStoreState = () => {
  // selected product
  const [selectedProduct, setSelectedProduct] = useAtom(_selectedProductAtom);

  return {
    // selected product
    selectedProduct,
    setSelectedProduct,
  };
};
