import {
  CreateCalendarInput,
  CreateProductInput,
  UpdateCalendarInput,
  UpdateProductInput,
  useCreateCalendarProductMutation,
  useUpdateCalendarProductMutation,
} from '@/queries/generated/graphql'

export const useCalendarAvailability = () => {
  const [_createCalendarProduct] = useCreateCalendarProductMutation()
  const [_updateCalendarProduct] = useUpdateCalendarProductMutation()

  const createCalendarProduct = async ({
    productInput,
    calendarInput,
  }: {
    productInput: CreateProductInput
    calendarInput: CreateCalendarInput
  }) => {
    try {
      const response = await _createCalendarProduct({
        variables: {
          productInput,
          calendarInput,
        },
      })
      return response.data?.createCalendarProduct
    } catch (e) {
      console.log('create product error: ', e)
    }
  }

  const updateCalendarProduct = async ({
    productInput,
    calendarInput,
  }: {
    productInput: UpdateProductInput
    calendarInput: UpdateCalendarInput
  }) => {
    try {
      const response = await _updateCalendarProduct({
        variables: {
          productInput: productInput,
          calendarInput,
        },
      })
      return response.data?.updateCalendarProduct
    } catch (e) {
      console.log('create product error: ', e)
    }
  }

  return {
    createCalendarProduct,
    updateCalendarProduct,
  }
}
