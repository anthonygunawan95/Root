import { useStoreState } from '@/state'
import { useTracking } from '@/state/analytics/useTracking'
import { useBuyQnA } from '@/state/store/useBuyQnA'
import { getUserEmail } from '@/utils/userEmail'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { Button, classNames, formatCurrency, formatIDR, Input } from '@setia/ui'
import { XIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

interface QnAForm {
  email: string
  question: string
}

export const QnAForm = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    setPaymentPopupOpen,
    setBuyQnAParams,
    setProductType,
  } = useStoreState()
  const { buyQnA, loading } = useBuyQnA()
  const [formProduct, setFormProduct] = useState<QnAForm>({
    email: getUserEmail(), // prefill user email
    question: '',
  })

  // track product view
  const { trackProductView } = useTracking()
  useEffect(() => {
    const track = async () => {
      await trackProductView(selectedProduct?.ID)
    }

    track()
  }, [selectedProduct])

  const onSubmit = async () => {
    try {
      if (selectedProduct) {
        console.log('formProduct: ', formProduct)

        // if free, just buy it no payment needed
        if (showFree) {
          const success = await buyQnA({
            productID: selectedProduct.ID,
            email: formProduct.email,
            question: formProduct.question,
          })

          if (success) {
            setSelectedProduct(null)
          }
          return
        }

        setPaymentPopupOpen(true)
        setProductType('qa')
        setBuyQnAParams({
          productID: selectedProduct.ID,
          email: formProduct.email,
          question: formProduct.question,
        })
      }
    } catch (e) {
      console.log(e)
    }
  }

  const showDiscounted =
    selectedProduct &&
    selectedProduct.discount !== 0 &&
    selectedProduct.discount

  const showFree = selectedProduct && selectedProduct.price === 0
  console.log('free: ', showFree)

  if (!selectedProduct) return null

  return (
    <div className="bg-white rounded-t-3xl z-10 absolute max-h-[90dvh] w-screen bottom-0">
      {/** close button */}
      <Button
        className="absolute -top-12 right-1 bg-white rounded-full p-3 h-9 w-9 z-[102]"
        onClick={() => setSelectedProduct(null)}
      >
        <XIcon className="!w-4 !h-4 min-w-4 min-h-4" />
      </Button>{' '}
      <div className="relative rounded-t-3xl overflow-y-auto max-h-[calc(90dvh)] pb-[242px] w-full">
        {/** image  */}
        <img
          src={selectedProduct.imageURL || '/placeholder.svg'}
          alt={selectedProduct.name}
          className="w-full aspect-[1.5] object-cover rounded-t-3xl"
        />

        {/** header */}
        <div className="p-4 pb-0 flex flex-col gap-1">
          <p className="text-base text-black-700 font-bold">
            {selectedProduct.name}
          </p>
          <div className="flex flex-col items-start">
            <p
              className={classNames(
                'text-xl text-black font-bold hidden',
                showDiscounted && 'line-through text-black/40 text-base block'
              )}
            >
              {formatIDR(selectedProduct.price)}
            </p>
            <p
              className={classNames(
                'text-black font-bold text-xl flex flex-row items-center gap-2',
                showDiscounted && 'text-black text-2xl'
              )}
            >
              {showFree
                ? 'Free'
                : formatIDR(
                    ((100 - selectedProduct.discount) / 100) *
                      selectedProduct.price
                  )}
              <span
                className={classNames(
                  'text-sm bg-red-100 p-1 rounded-lg text-red-500 hidden',
                  showDiscounted && 'block'
                )}
              >
                -{selectedProduct.discount}%
              </span>
            </p>
          </div>
        </div>

        {/** description */}
        <div className="h-full p-4 overflow-auto">
          <p className="text-sm text-black-700">
            {selectedProduct.description}
          </p>
        </div>
        <div className="flex flex-col gap-2 px-4 fixed bg-white bottom-0 py-4 w-full">
          <textarea
            value={formProduct.question}
            onChange={(e) =>
              setFormProduct({ ...formProduct, question: e.target.value })
            }
            disabled={loading}
            placeholder="Type your question here..."
            rows={3}
            className="w-full border-neutral-300 rounded-xl border p-4"
          />
          <div className="flex flex-col gap-1">
            <Input
              type="email"
              value={formProduct.email}
              onChange={(e) =>
                setFormProduct({ ...formProduct, email: e.target.value })
              }
              disabled={loading}
              placeholder="Enter your email"
              width="full"
              inputSize="xl"
              className="rounded-xl !text-base"
            />
          </div>
          <Button
            variant="primary"
            width="full"
            size="xl"
            disabled={
              loading || formProduct.email === '' || formProduct.question === ''
            }
            loading={loading}
            onClick={() => onSubmit()}
            className="!rounded-xl !bg-[#A27035]"
          >
            <p className="text-base">{selectedProduct?.ctaText}</p>
          </Button>
        </div>
      </div>
    </div>
  )
}
