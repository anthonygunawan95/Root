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

export default calculateFeeAmount;