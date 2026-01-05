import { Card } from '@/pages/Home/Card'
import { formatThousandSeparator } from '@/utils/function'
import { usePayments } from '../earnings/hooks/usePayments'
import { useEffect, useMemo } from 'react'
import { formatIDR } from '@setia/ui'
import { ProductType } from '@/queries/generated/graphql'

export const DashboardMostPopular = () => {
  const { getPaymentOrders, paymentOrdersData } = usePayments()

  useEffect(() => {
    getPaymentOrders(30)
  }, [])

  const topProduct = useMemo(() => {
    // Group orders by product and sum their amounts
    const completedOrders = paymentOrdersData?.orders?.filter(
      (order) => order.paymentStatus === 'completed'
    )

    const productSales = completedOrders?.reduce((acc, order) => {
      const productName = order.product.name
      if (!acc[productName]) {
        acc[productName] = {
          product: order.product,
          totalAmount: 0,
          orderCount: 0,
        }
      }
      ;(
        acc as Record<
          string,
          { product: string; totalAmount: number; orderCount: number }
        >
      )[productName].totalAmount += Number(order.amount)
      ;(
        acc as Record<
          string,
          { product: string; totalAmount: number; orderCount: number }
        >
      )[productName].orderCount += 1
      return acc
    }, {} as Record<string, { product: any; totalAmount: number; orderCount: number }>)

    // Find the best seller (highest total amount)
    const bestSeller = Object.values(productSales || {}).sort(
      (a, b) => b.totalAmount - a.totalAmount
    )[0]

    return bestSeller
  }, [paymentOrdersData])

  const convertType = (type: string) => {
    if (type === ProductType.Calendar) return '1-on-1 Meeting'
    if (type === ProductType.Chat) return 'Chat'
    if (type === ProductType.Content) return 'Exclusive Content'
    if (type === ProductType.Fundraising) return 'Fundraising'
    if (type === ProductType.Tips) return 'Tips'
    if (type === ProductType.Qa) return 'Q&A'
    return type
  }

  if (!topProduct) return null
  return (
    <Card className="gap-6 flex flex-col justify-between">
      <div className="w-full flex items-center justify-between">
        <div className="justify-start text-zinc-800 text-xl font-bold font-['Inter'] leading-9">
          Your Top Product
        </div>
      </div>
      <div className="flex flex-col gap-2 w-full">
        <img
          src={topProduct?.product.imageURLs[0] || '/placeholder.svg'}
          className="rounded-xl max-w-20 aspect-square"
        />
        <p className="text-xl font-bold">{topProduct?.product.name}</p>
        <p>{convertType(topProduct?.product.type)}</p>
      </div>
      <div className="grid grid-cols-2 gap-4 w-full text-primary-300">
        <div className="flex flex-col gap-0 w-full">
          <p className="text-3xl font-bold">
            {formatIDR(topProduct.totalAmount)}
          </p>
          <p className="text-base text-black">Total Sales</p>
        </div>
        <div className="flex flex-col gap-0 w-full">
          <p className="text-3xl font-bold">
            {formatThousandSeparator(topProduct.orderCount)}
          </p>
          <p className="text-base text-black">Total Orders</p>
        </div>
      </div>
    </Card>
  )
}
