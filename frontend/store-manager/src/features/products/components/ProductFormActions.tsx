import { Link } from 'react-router-dom'
import { Button } from '@setia/ui'
import useProductForm from '../hooks/useProductForm'
import DeleteProductDialog from './DeleteProductDialog'
import { Store_Products } from '@/queries/generated/graphql'

type Props = {
  handleSaveAndPublish: () => void
  handleSaveAsDraft: () => void
  form: ReturnType<typeof useProductForm>['form']
  product?: Store_Products
}

export default function ProductFormActions({
  handleSaveAndPublish,
  handleSaveAsDraft,
  form,
  product,
}: Props) {
  return (
    <div className="flex items-center gap-3">
      {/* todo: change to component */}

      <div className="inline-flex justify-start items-start gap-3">
        {product?.ID && (
          <DeleteProductDialog
            triggerComponent={
              <Button
                loading={form.formState.isSubmitting}
                className="px-5 py-2.5 bg-stone-50 rounded-[39px] flex justify-center items-center gap-1"
              >
                <div className="text-center justify-start text-gray-500 text-sm font-semibold leading-normal">
                  DELETE
                </div>
              </Button>
            }
            productID={product.ID}
          />
        )}

        {!product?.publishedAt && (
          <Button
            onClick={handleSaveAsDraft}
            loading={form.formState.isSubmitting}
            className="px-5 py-2.5 bg-gray-200 rounded-[39px] flex justify-center items-center gap-1"
          >
            <div className="text-center justify-start text-zinc-800 text-sm font-semibold leading-normal">
              SAVE AS DRAFT
            </div>
          </Button>
        )}

        <Button
          loading={form.formState.isSubmitting}
          onClick={handleSaveAndPublish}
          className="px-5 py-2.5 bg-green-700 rounded-[39px] flex justify-center items-center gap-1"
        >
          <div className="text-center justify-start text-stone-50 text-sm font-semibold leading-normal">
            SAVE & PUBLISH
          </div>
        </Button>
      </div>
    </div>
  )
}
