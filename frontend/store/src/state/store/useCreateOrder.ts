import { useState } from "react";
import { toast } from "@setia/ui";

const useCreateOrder = () => {
  const [loading, setLoading] = useState(false);

  const createOrder = async (data: any) => {
    setLoading(true);
    try {
      const payload = {
        amount: data.totalAmount,
        external_id: data.ID,
        payment_method: data.payment,
        user_id: "fca1c052-efeb-4dcb-8bed-942fa2130b26"
      }

      const response = await fetch("http://localhost:9999/api/create-payment", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      const json = await response.json();
      
      window.location.href = json.data;
    } catch(e) {
      toast({ title: 'Failed to create order' });
    } finally {
      setLoading(false);
    }
  };

  return {
    createOrder,
    loading,
  };
};

export default useCreateOrder;