import { useState } from "react";

import {
  Button,
  classNames,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@setia/ui";

interface PaymentMethod {
  method: string
  fee: {
    type: 'percentage' | 'fixed'
    value: number
  }
}

const paymentMethods: PaymentMethod[] = [
  { method: 'BCA', fee: { type: 'fixed', value: 4000 } },
  { method: 'MANDIRI', fee: { type: 'fixed', value: 4000 } },
  { method: 'BNI', fee: { type: 'fixed', value: 4000 } },
  { method: 'BRI', fee: { type: 'fixed', value: 4000 } },
  { method: 'PERMATA', fee: { type: 'fixed', value: 4000 } },
  { method: 'QRIS', fee: { type: 'percentage', value: 0.07 } },
]

const calculateFeeAmount = (price: number, fee?: { type: 'percentage' | 'fixed'; value: number }) => {
  const feeTotal = fee
    ? fee.type === 'percentage'
      ? price * fee.value
      : fee.value
    : 0;

  return {
    feeTotal: feeTotal.toFixed(0),
    totalAmount: (price + feeTotal).toFixed(0),
  };
};

interface Props {
  enabled: boolean;
  text?: string| null;
  loading: boolean;
  price: number;
  handleClick: (payment: string, totalAmount: number) => void;
}

const TriggerPayment = ({ enabled, text, loading, price, handleClick }: Props) => {
  const [payment, setPayment] = useState<PaymentMethod>(paymentMethods[0]);

  const { feeTotal, totalAmount } = calculateFeeAmount(price, payment?.fee);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          className={classNames(
            "bg-black text-white uppercase",
            "hover:bg-white hover:text-black",
            enabled ? "" : "hidden"
          )}
          size="lg"
        >
          {text}
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Choose payment method</DialogTitle>
          <DialogDescription>
            Choose the payment method that best suits your needs.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {paymentMethods.map(({ method }, index) => (
              <div 
                key={method}
                className={
                  classNames(
                    "flex items-center space-x-2 border rounded-md p-2 cursor-pointer hover:bg-neutral-100",
                    payment.method === method ? "bg-neutral-100" : ""
                  )
                }
                onClick={() => setPayment(paymentMethods[index])}
              >
                {method}
              </div>
            ))}
          </div>
          <div className="flex flex-col text-sm">
            <div>Payment Method: {payment.method}</div>
            <div>Fee: {feeTotal}</div>
            <div>Total Amount: {totalAmount}</div>
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="primary"
            className="w-full"
            disabled={loading}
            onClick={() => handleClick(payment.method, parseInt(totalAmount))}
          >
            {loading? "Processing..." : "Pay"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
 
export default TriggerPayment;