import { useParams } from "react-router-dom";
import { Button } from "@setia/ui";
import { useProducts } from "@/state";

export const StorePage = () => {
  const { products, loading, error } = useProducts();
  console.log("products: ", products);

  return (
    <div>
      <p className="text-white">TESSSSSSSSSSSSSTTTT</p>
      <Button>Test</Button>
    </div>
  );
};
