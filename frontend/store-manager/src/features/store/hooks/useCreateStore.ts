import { useCreateStoreMutation } from "@/queries/generated/graphql";

export const useCreateStore = () => {
  const [createStore, { loading: isCreatingStore }] = useCreateStoreMutation();

  const onSubmitCreateStore = async (store: {
    name: string;
    description: string;
    slug: string;
  }) => {
    createStore({
      variables: {
        name: store.name,
        description: store.description,
        slug: store.slug,
      },
    });
  };
  return {
    createStore: onSubmitCreateStore,
    isLoading: isCreatingStore,
  };
};
