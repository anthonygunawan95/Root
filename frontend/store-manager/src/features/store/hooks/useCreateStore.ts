import {
  useCreateStoreMutation,
  useIsStoreSlugAvailableLazyQuery,
  useStoreCategoriesLazyQuery,
} from '@/queries/generated/graphql'

export const useCreateStore = () => {
  const [createStore, { loading: isCreatingStore }] = useCreateStoreMutation()
  const [isStoreSlugAvailable, { loading: loadingCheckingStoreSlug }] =
    useIsStoreSlugAvailableLazyQuery()

  const [
    _getStoreCategories,
    { loading: loadingStoreCategories, data: storeCategories },
  ] = useStoreCategoriesLazyQuery()

  const onSubmitCreateStore = async (store: {
    name: string
    description: string
    slug: string
    categories: string[]
  }) => {
    try {
      await createStore({
        variables: {
          name: store.name,
          description: store.description,
          slug: store.slug,
          categories: store.categories,
        },
      })
    } catch (error) {
      console.error(error)
    }
  }

  const checkStoreSlugAvailability = async (slug: string) => {
    const { data } = await isStoreSlugAvailable({ variables: { slug } })
    return data?.isStoreSlugAvailable
  }

  const getStoreCategories = async () => {
    const { data } = await _getStoreCategories()
    return data?.storeCategories
  }

  return {
    createStore: onSubmitCreateStore,
    isLoading: isCreatingStore,
    checkStoreSlugAvailability,
    getStoreCategories,
    loadingCheckingStoreSlug,
    loadingStoreCategories,
    storeCategories,
  }
}
