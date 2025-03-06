import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  BigInt: { input: any; output: any; }
  DateTime: { input: any; output: any; }
  JSON: { input: any; output: any; }
  JSONObject: { input: any; output: any; }
  Time: { input: any; output: any; }
  Upload: { input: any; output: any; }
};

export type Mutation = {
  __typename?: 'Mutation';
  buyContent: Scalars['Boolean']['output'];
  buyMeeting: Scalars['Boolean']['output'];
  createProduct: Scalars['Boolean']['output'];
  createStore: Scalars['Boolean']['output'];
  deleteProduct: Scalars['Boolean']['output'];
  updateCalendarAvailability: Scalars['Boolean']['output'];
  updateProduct: Scalars['Boolean']['output'];
  updateStore: Scalars['Boolean']['output'];
  uploadPayPerViewContent: PayPerViewContent;
};


export type MutationBuyContentArgs = {
  email: Scalars['String']['input'];
  productID: Scalars['String']['input'];
};


export type MutationBuyMeetingArgs = {
  date: Scalars['DateTime']['input'];
  email: Scalars['String']['input'];
  productID: Scalars['String']['input'];
};


export type MutationCreateProductArgs = {
  ctaEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  ctaText?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  imageURL?: InputMaybe<Scalars['String']['input']>;
  index?: InputMaybe<Scalars['Int']['input']>;
  isActive: Scalars['Boolean']['input'];
  metadata?: InputMaybe<Scalars['JSON']['input']>;
  name: Scalars['String']['input'];
  price: Scalars['Float']['input'];
  storeID: Scalars['String']['input'];
  type: Scalars['String']['input'];
};


export type MutationCreateStoreArgs = {
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
};


export type MutationDeleteProductArgs = {
  ID: Scalars['String']['input'];
};


export type MutationUpdateCalendarAvailabilityArgs = {
  productID: Scalars['String']['input'];
  rrulePattern: Scalars['String']['input'];
  slotDuration: Scalars['Int']['input'];
};


export type MutationUpdateProductArgs = {
  ID: Scalars['String']['input'];
  ctaEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  ctaText?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  imageURL?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  metadata?: InputMaybe<Scalars['JSON']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
};


export type MutationUpdateStoreArgs = {
  description?: InputMaybe<Scalars['String']['input']>;
  imageURL?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  socials?: InputMaybe<SocialLinkInputs>;
  storeID: Scalars['String']['input'];
};


export type MutationUploadPayPerViewContentArgs = {
  file: Scalars['Upload']['input'];
  productID: Scalars['String']['input'];
};

export type PayPerViewContent = {
  __typename?: 'PayPerViewContent';
  fileURL: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  productID: Scalars['ID']['output'];
};

export type Product = {
  __typename?: 'Product';
  createdAt: Scalars['DateTime']['output'];
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isActive?: Maybe<Scalars['Boolean']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  name: Scalars['String']['output'];
  price: Scalars['Float']['output'];
  storeID: Scalars['ID']['output'];
  type: ProductType;
  updatedAt: Scalars['DateTime']['output'];
};

export enum ProductType {
  Calendar = 'calendar',
  Chat = 'chat',
  Content = 'content',
  Course = 'course',
  Qa = 'qa'
}

export type Query = {
  __typename?: 'Query';
  availableTimeSlots: Array<Scalars['DateTime']['output']>;
  payPerViewContent: PayPerViewContent;
  ping: Scalars['String']['output'];
  product: Product;
  products: Array<Product>;
  store: Store;
  whoami: User;
};


export type QueryAvailableTimeSlotsArgs = {
  date: Scalars['DateTime']['input'];
  productID: Scalars['String']['input'];
};


export type QueryPayPerViewContentArgs = {
  productID: Scalars['String']['input'];
};


export type QueryProductArgs = {
  ID: Scalars['String']['input'];
};


export type QueryProductsArgs = {
  slug: Scalars['String']['input'];
};


export type QueryStoreArgs = {
  slug: Scalars['String']['input'];
};

export type SocialLinkInput = {
  id: Scalars['ID']['input'];
  isActive: Scalars['Boolean']['input'];
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  platform: Scalars['String']['input'];
  url: Scalars['String']['input'];
  username: Scalars['String']['input'];
};

export type SocialLinkInputs = {
  socials?: InputMaybe<Array<InputMaybe<SocialLinkInput>>>;
};

export type Store = {
  __typename?: 'Store';
  createdAt: Scalars['DateTime']['output'];
  creatorID: Scalars['ID']['output'];
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isActive?: Maybe<Scalars['Boolean']['output']>;
  name: Scalars['String']['output'];
  settings?: Maybe<Scalars['JSON']['output']>;
  slug: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type User = {
  __typename?: 'User';
  email: Scalars['String']['output'];
  fullName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  onboarded?: Maybe<Scalars['Boolean']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  role: Scalars['String']['output'];
};

export enum UserRole {
  Creator = 'creator',
  User = 'user'
}

export type CreateProductMutationVariables = Exact<{
  isActive: Scalars['Boolean']['input'];
  name: Scalars['String']['input'];
  price: Scalars['Float']['input'];
  storeId: Scalars['String']['input'];
  type: Scalars['String']['input'];
  ctaEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  ctaText?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  index?: InputMaybe<Scalars['Int']['input']>;
  metadata?: InputMaybe<Scalars['JSON']['input']>;
}>;


export type CreateProductMutation = { __typename?: 'Mutation', createProduct: boolean };

export type DeleteProductMutationVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type DeleteProductMutation = { __typename?: 'Mutation', deleteProduct: boolean };

export type PayPerViewContentFragment = { __typename?: 'PayPerViewContent', id: string, productID: string, fileURL: string };

export type PayPerViewContentQueryVariables = Exact<{
  productID: Scalars['String']['input'];
}>;


export type PayPerViewContentQuery = { __typename?: 'Query', payPerViewContent: { __typename?: 'PayPerViewContent', id: string, productID: string, fileURL: string } };

export type UpdateCalendarAvailabilityMutationVariables = Exact<{
  productID: Scalars['String']['input'];
  rrulePattern: Scalars['String']['input'];
  slotDuration: Scalars['Int']['input'];
}>;


export type UpdateCalendarAvailabilityMutation = { __typename?: 'Mutation', updateCalendarAvailability: boolean };

export type UpdateProductMutationVariables = Exact<{
  id: Scalars['String']['input'];
  ctaEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  ctaText?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  metadata?: InputMaybe<Scalars['JSON']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
}>;


export type UpdateProductMutation = { __typename?: 'Mutation', updateProduct: boolean };

export type UpdateStoreMutationVariables = Exact<{
  storeId: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  socials?: InputMaybe<SocialLinkInputs>;
}>;


export type UpdateStoreMutation = { __typename?: 'Mutation', updateStore: boolean };

export type UploadPayPerViewContentMutationVariables = Exact<{
  productID: Scalars['String']['input'];
  file: Scalars['Upload']['input'];
}>;


export type UploadPayPerViewContentMutation = { __typename?: 'Mutation', uploadPayPerViewContent: { __typename?: 'PayPerViewContent', id: string, productID: string, fileURL: string } };

export type WhoamiQueryVariables = Exact<{ [key: string]: never; }>;


export type WhoamiQuery = { __typename?: 'Query', whoami: { __typename?: 'User', id: string, email: string, fullName: string, role: string, phoneNumber?: string | null, onboarded?: boolean | null } };

export const PayPerViewContentFragmentDoc = gql`
    fragment PayPerViewContent on PayPerViewContent {
  id
  productID
  fileURL
}
    `;
export const CreateProductDocument = gql`
    mutation CreateProduct($isActive: Boolean!, $name: String!, $price: Float!, $storeId: String!, $type: String!, $ctaEnabled: Boolean, $ctaText: String, $description: String, $imageUrl: String, $index: Int, $metadata: JSON) {
  createProduct(
    isActive: $isActive
    name: $name
    price: $price
    storeID: $storeId
    type: $type
    ctaEnabled: $ctaEnabled
    ctaText: $ctaText
    description: $description
    imageURL: $imageUrl
    index: $index
    metadata: $metadata
  )
}
    `;
export type CreateProductMutationFn = Apollo.MutationFunction<CreateProductMutation, CreateProductMutationVariables>;

/**
 * __useCreateProductMutation__
 *
 * To run a mutation, you first call `useCreateProductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateProductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createProductMutation, { data, loading, error }] = useCreateProductMutation({
 *   variables: {
 *      isActive: // value for 'isActive'
 *      name: // value for 'name'
 *      price: // value for 'price'
 *      storeId: // value for 'storeId'
 *      type: // value for 'type'
 *      ctaEnabled: // value for 'ctaEnabled'
 *      ctaText: // value for 'ctaText'
 *      description: // value for 'description'
 *      imageUrl: // value for 'imageUrl'
 *      index: // value for 'index'
 *      metadata: // value for 'metadata'
 *   },
 * });
 */
export function useCreateProductMutation(baseOptions?: Apollo.MutationHookOptions<CreateProductMutation, CreateProductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateProductMutation, CreateProductMutationVariables>(CreateProductDocument, options);
      }
export type CreateProductMutationHookResult = ReturnType<typeof useCreateProductMutation>;
export type CreateProductMutationResult = Apollo.MutationResult<CreateProductMutation>;
export type CreateProductMutationOptions = Apollo.BaseMutationOptions<CreateProductMutation, CreateProductMutationVariables>;
export const DeleteProductDocument = gql`
    mutation DeleteProduct($id: String!) {
  deleteProduct(ID: $id)
}
    `;
export type DeleteProductMutationFn = Apollo.MutationFunction<DeleteProductMutation, DeleteProductMutationVariables>;

/**
 * __useDeleteProductMutation__
 *
 * To run a mutation, you first call `useDeleteProductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteProductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteProductMutation, { data, loading, error }] = useDeleteProductMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeleteProductMutation(baseOptions?: Apollo.MutationHookOptions<DeleteProductMutation, DeleteProductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteProductMutation, DeleteProductMutationVariables>(DeleteProductDocument, options);
      }
export type DeleteProductMutationHookResult = ReturnType<typeof useDeleteProductMutation>;
export type DeleteProductMutationResult = Apollo.MutationResult<DeleteProductMutation>;
export type DeleteProductMutationOptions = Apollo.BaseMutationOptions<DeleteProductMutation, DeleteProductMutationVariables>;
export const PayPerViewContentDocument = gql`
    query PayPerViewContent($productID: String!) {
  payPerViewContent(productID: $productID) {
    ...PayPerViewContent
  }
}
    ${PayPerViewContentFragmentDoc}`;

/**
 * __usePayPerViewContentQuery__
 *
 * To run a query within a React component, call `usePayPerViewContentQuery` and pass it any options that fit your needs.
 * When your component renders, `usePayPerViewContentQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePayPerViewContentQuery({
 *   variables: {
 *      productID: // value for 'productID'
 *   },
 * });
 */
export function usePayPerViewContentQuery(baseOptions: Apollo.QueryHookOptions<PayPerViewContentQuery, PayPerViewContentQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<PayPerViewContentQuery, PayPerViewContentQueryVariables>(PayPerViewContentDocument, options);
      }
export function usePayPerViewContentLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<PayPerViewContentQuery, PayPerViewContentQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<PayPerViewContentQuery, PayPerViewContentQueryVariables>(PayPerViewContentDocument, options);
        }
export type PayPerViewContentQueryHookResult = ReturnType<typeof usePayPerViewContentQuery>;
export type PayPerViewContentLazyQueryHookResult = ReturnType<typeof usePayPerViewContentLazyQuery>;
export type PayPerViewContentQueryResult = Apollo.QueryResult<PayPerViewContentQuery, PayPerViewContentQueryVariables>;
export const UpdateCalendarAvailabilityDocument = gql`
    mutation UpdateCalendarAvailability($productID: String!, $rrulePattern: String!, $slotDuration: Int!) {
  updateCalendarAvailability(
    productID: $productID
    rrulePattern: $rrulePattern
    slotDuration: $slotDuration
  )
}
    `;
export type UpdateCalendarAvailabilityMutationFn = Apollo.MutationFunction<UpdateCalendarAvailabilityMutation, UpdateCalendarAvailabilityMutationVariables>;

/**
 * __useUpdateCalendarAvailabilityMutation__
 *
 * To run a mutation, you first call `useUpdateCalendarAvailabilityMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateCalendarAvailabilityMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateCalendarAvailabilityMutation, { data, loading, error }] = useUpdateCalendarAvailabilityMutation({
 *   variables: {
 *      productID: // value for 'productID'
 *      rrulePattern: // value for 'rrulePattern'
 *      slotDuration: // value for 'slotDuration'
 *   },
 * });
 */
export function useUpdateCalendarAvailabilityMutation(baseOptions?: Apollo.MutationHookOptions<UpdateCalendarAvailabilityMutation, UpdateCalendarAvailabilityMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateCalendarAvailabilityMutation, UpdateCalendarAvailabilityMutationVariables>(UpdateCalendarAvailabilityDocument, options);
      }
export type UpdateCalendarAvailabilityMutationHookResult = ReturnType<typeof useUpdateCalendarAvailabilityMutation>;
export type UpdateCalendarAvailabilityMutationResult = Apollo.MutationResult<UpdateCalendarAvailabilityMutation>;
export type UpdateCalendarAvailabilityMutationOptions = Apollo.BaseMutationOptions<UpdateCalendarAvailabilityMutation, UpdateCalendarAvailabilityMutationVariables>;
export const UpdateProductDocument = gql`
    mutation UpdateProduct($id: String!, $ctaEnabled: Boolean, $ctaText: String, $description: String, $imageUrl: String, $isActive: Boolean, $metadata: JSON, $name: String, $price: Float) {
  updateProduct(
    ID: $id
    ctaEnabled: $ctaEnabled
    ctaText: $ctaText
    description: $description
    imageURL: $imageUrl
    isActive: $isActive
    metadata: $metadata
    name: $name
    price: $price
  )
}
    `;
export type UpdateProductMutationFn = Apollo.MutationFunction<UpdateProductMutation, UpdateProductMutationVariables>;

/**
 * __useUpdateProductMutation__
 *
 * To run a mutation, you first call `useUpdateProductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateProductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateProductMutation, { data, loading, error }] = useUpdateProductMutation({
 *   variables: {
 *      id: // value for 'id'
 *      ctaEnabled: // value for 'ctaEnabled'
 *      ctaText: // value for 'ctaText'
 *      description: // value for 'description'
 *      imageUrl: // value for 'imageUrl'
 *      isActive: // value for 'isActive'
 *      metadata: // value for 'metadata'
 *      name: // value for 'name'
 *      price: // value for 'price'
 *   },
 * });
 */
export function useUpdateProductMutation(baseOptions?: Apollo.MutationHookOptions<UpdateProductMutation, UpdateProductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateProductMutation, UpdateProductMutationVariables>(UpdateProductDocument, options);
      }
export type UpdateProductMutationHookResult = ReturnType<typeof useUpdateProductMutation>;
export type UpdateProductMutationResult = Apollo.MutationResult<UpdateProductMutation>;
export type UpdateProductMutationOptions = Apollo.BaseMutationOptions<UpdateProductMutation, UpdateProductMutationVariables>;
export const UpdateStoreDocument = gql`
    mutation UpdateStore($storeId: String!, $description: String, $imageUrl: String, $isActive: Boolean, $name: String, $slug: String, $socials: SocialLinkInputs) {
  updateStore(
    storeID: $storeId
    description: $description
    imageURL: $imageUrl
    isActive: $isActive
    name: $name
    slug: $slug
    socials: $socials
  )
}
    `;
export type UpdateStoreMutationFn = Apollo.MutationFunction<UpdateStoreMutation, UpdateStoreMutationVariables>;

/**
 * __useUpdateStoreMutation__
 *
 * To run a mutation, you first call `useUpdateStoreMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateStoreMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateStoreMutation, { data, loading, error }] = useUpdateStoreMutation({
 *   variables: {
 *      storeId: // value for 'storeId'
 *      description: // value for 'description'
 *      imageUrl: // value for 'imageUrl'
 *      isActive: // value for 'isActive'
 *      name: // value for 'name'
 *      slug: // value for 'slug'
 *      socials: // value for 'socials'
 *   },
 * });
 */
export function useUpdateStoreMutation(baseOptions?: Apollo.MutationHookOptions<UpdateStoreMutation, UpdateStoreMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateStoreMutation, UpdateStoreMutationVariables>(UpdateStoreDocument, options);
      }
export type UpdateStoreMutationHookResult = ReturnType<typeof useUpdateStoreMutation>;
export type UpdateStoreMutationResult = Apollo.MutationResult<UpdateStoreMutation>;
export type UpdateStoreMutationOptions = Apollo.BaseMutationOptions<UpdateStoreMutation, UpdateStoreMutationVariables>;
export const UploadPayPerViewContentDocument = gql`
    mutation UploadPayPerViewContent($productID: String!, $file: Upload!) {
  uploadPayPerViewContent(productID: $productID, file: $file) {
    id
    productID
    fileURL
  }
}
    `;
export type UploadPayPerViewContentMutationFn = Apollo.MutationFunction<UploadPayPerViewContentMutation, UploadPayPerViewContentMutationVariables>;

/**
 * __useUploadPayPerViewContentMutation__
 *
 * To run a mutation, you first call `useUploadPayPerViewContentMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUploadPayPerViewContentMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [uploadPayPerViewContentMutation, { data, loading, error }] = useUploadPayPerViewContentMutation({
 *   variables: {
 *      productID: // value for 'productID'
 *      file: // value for 'file'
 *   },
 * });
 */
export function useUploadPayPerViewContentMutation(baseOptions?: Apollo.MutationHookOptions<UploadPayPerViewContentMutation, UploadPayPerViewContentMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UploadPayPerViewContentMutation, UploadPayPerViewContentMutationVariables>(UploadPayPerViewContentDocument, options);
      }
export type UploadPayPerViewContentMutationHookResult = ReturnType<typeof useUploadPayPerViewContentMutation>;
export type UploadPayPerViewContentMutationResult = Apollo.MutationResult<UploadPayPerViewContentMutation>;
export type UploadPayPerViewContentMutationOptions = Apollo.BaseMutationOptions<UploadPayPerViewContentMutation, UploadPayPerViewContentMutationVariables>;
export const WhoamiDocument = gql`
    query whoami {
  whoami {
    id
    email
    fullName
    role
    phoneNumber
    onboarded
  }
}
    `;

/**
 * __useWhoamiQuery__
 *
 * To run a query within a React component, call `useWhoamiQuery` and pass it any options that fit your needs.
 * When your component renders, `useWhoamiQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useWhoamiQuery({
 *   variables: {
 *   },
 * });
 */
export function useWhoamiQuery(baseOptions?: Apollo.QueryHookOptions<WhoamiQuery, WhoamiQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<WhoamiQuery, WhoamiQueryVariables>(WhoamiDocument, options);
      }
export function useWhoamiLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<WhoamiQuery, WhoamiQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<WhoamiQuery, WhoamiQueryVariables>(WhoamiDocument, options);
        }
export type WhoamiQueryHookResult = ReturnType<typeof useWhoamiQuery>;
export type WhoamiLazyQueryHookResult = ReturnType<typeof useWhoamiLazyQuery>;
export type WhoamiQueryResult = Apollo.QueryResult<WhoamiQuery, WhoamiQueryVariables>;