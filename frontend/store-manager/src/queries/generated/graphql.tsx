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
  _text: { input: any; output: any; }
  bigint: { input: any; output: any; }
  date: { input: any; output: any; }
  fee_taker: { input: any; output: any; }
  fundraising_status: { input: any; output: any; }
  jsonb: { input: any; output: any; }
  numeric: { input: any; output: any; }
  payment_status: { input: any; output: any; }
  product_status: { input: any; output: any; }
  product_type: { input: any; output: any; }
  timestamp: { input: any; output: any; }
  timestamptz: { input: any; output: any; }
  user_role: { input: any; output: any; }
  uuid: { input: any; output: any; }
};

export type AnalyticsContributor = {
  __typename?: 'AnalyticsContributor';
  amount: Scalars['Int']['output'];
  email: Scalars['String']['output'];
};

export type Answer = {
  __typename?: 'Answer';
  answerText: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  creatorID: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  questionID: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type BankAccount = {
  __typename?: 'BankAccount';
  accountNumber: Scalars['String']['output'];
  bankCode: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
  userID: Scalars['ID']['output'];
};

/** Boolean expression to compare columns of type "Boolean". All fields are combined with logical 'AND'. */
export type Boolean_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['Boolean']['input']>;
  _gt?: InputMaybe<Scalars['Boolean']['input']>;
  _gte?: InputMaybe<Scalars['Boolean']['input']>;
  _in?: InputMaybe<Array<Scalars['Boolean']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Boolean']['input']>;
  _lte?: InputMaybe<Scalars['Boolean']['input']>;
  _neq?: InputMaybe<Scalars['Boolean']['input']>;
  _nin?: InputMaybe<Array<Scalars['Boolean']['input']>>;
};

export type BuyQnAInput = {
  isPublic?: InputMaybe<Scalars['Boolean']['input']>;
  productID: Scalars['ID']['input'];
  questionText: Scalars['String']['input'];
  userEmail: Scalars['String']['input'];
};

export type CampaignCategory = {
  __typename?: 'CampaignCategory';
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type CampaignUpdate = {
  __typename?: 'CampaignUpdate';
  campaignID: Scalars['ID']['output'];
  content: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type Category = {
  __typename?: 'Category';
  displayValue: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  value: Scalars['String']['output'];
};

export type ClickLinkInput = {
  linkID: Scalars['ID']['input'];
};

export type CreateAnswerInput = {
  answerText: Scalars['String']['input'];
  questionID: Scalars['ID']['input'];
};

export type CreateBankAccountInput = {
  accountNumber: Scalars['String']['input'];
  bankCode: Scalars['String']['input'];
};

export type CreateCalendarInput = {
  availabilityJson: Scalars['JSON']['input'];
  endDate: Scalars['DateTime']['input'];
  slotDuration: Scalars['Int']['input'];
  startDate: Scalars['DateTime']['input'];
  timezone: Scalars['String']['input'];
};

export type CreateCampaignUpdateInput = {
  campaignID: Scalars['ID']['input'];
  content: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type CreateFundraisingCampaignInput = {
  deadline?: InputMaybe<Scalars['DateTime']['input']>;
  goalAmount: Scalars['Float']['input'];
  status: FundraisingStatus;
  title: Scalars['String']['input'];
};

export type CreateFundraisingContributionInput = {
  amount: Scalars['Int']['input'];
  campaignID: Scalars['ID']['input'];
  isAnonymous: Scalars['Boolean']['input'];
  message: Scalars['String']['input'];
  userEmail: Scalars['String']['input'];
};

export type CreateLinkInput = {
  link: Scalars['String']['input'];
};

export type CreateProductInput = {
  ctaEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  ctaText?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['JSON']['input']>;
  discount?: InputMaybe<Scalars['Int']['input']>;
  index?: InputMaybe<Scalars['Int']['input']>;
  metadata?: InputMaybe<Scalars['JSON']['input']>;
  name: Scalars['String']['input'];
  price?: InputMaybe<Scalars['Float']['input']>;
  shortDescription?: InputMaybe<Scalars['String']['input']>;
  status: Scalars['String']['input'];
  storeID: Scalars['String']['input'];
  type: Scalars['String']['input'];
};

export type CreateTipInput = {
  amount: Scalars['Int']['input'];
  isAnonymous: Scalars['Boolean']['input'];
  message: Scalars['String']['input'];
  productID: Scalars['ID']['input'];
  userEmail: Scalars['String']['input'];
  youtubeURL?: InputMaybe<Scalars['String']['input']>;
};

export type CreateWithdrawalInput = {
  amount: Scalars['Int']['input'];
  bankAccountID: Scalars['ID']['input'];
  status: Scalars['String']['input'];
};

export type CreatorAnalytics = {
  __typename?: 'CreatorAnalytics';
  contributors: Array<AnalyticsContributor>;
  orders: Scalars['Int']['output'];
  productViews: Scalars['Int']['output'];
  revenues: Scalars['Int']['output'];
  storeViews: Scalars['Int']['output'];
};

export enum FeeTaker {
  Creator = 'creator',
  Supporter = 'supporter'
}

export type FundraisingCampaign = {
  __typename?: 'FundraisingCampaign';
  category?: Maybe<CampaignCategory>;
  contributions?: Maybe<Array<FundraisingContribution>>;
  createdAt: Scalars['DateTime']['output'];
  currentAmount: Scalars['Float']['output'];
  deadline?: Maybe<Scalars['DateTime']['output']>;
  goalAmount: Scalars['Float']['output'];
  id: Scalars['ID']['output'];
  productID: Scalars['ID']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type FundraisingContribution = {
  __typename?: 'FundraisingContribution';
  amount: Scalars['Int']['output'];
  campaignID: Scalars['ID']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  isAnonymous: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  userEmail: Scalars['String']['output'];
};

export enum FundraisingStatus {
  Deleted = 'deleted',
  Draft = 'draft',
  Failed = 'failed',
  Live = 'live',
  Succeed = 'succeed'
}

/** Boolean expression to compare columns of type "Int". All fields are combined with logical 'AND'. */
export type Int_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['Int']['input']>;
  _gt?: InputMaybe<Scalars['Int']['input']>;
  _gte?: InputMaybe<Scalars['Int']['input']>;
  _in?: InputMaybe<Array<Scalars['Int']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['Int']['input']>;
  _lte?: InputMaybe<Scalars['Int']['input']>;
  _neq?: InputMaybe<Scalars['Int']['input']>;
  _nin?: InputMaybe<Array<Scalars['Int']['input']>>;
};

export type Mutation = {
  __typename?: 'Mutation';
  buyContent: Scalars['Boolean']['output'];
  buyMeeting: Scalars['Boolean']['output'];
  buyQnA: Scalars['Boolean']['output'];
  createAnswer: Answer;
  createBankAccount: BankAccount;
  createCalendarProduct: Product;
  createCampaignUpdate: CampaignUpdate;
  createFundraisingContribution: FundraisingContribution;
  createFundraisingProduct: Product;
  createLinkProduct: Product;
  createProduct: Product;
  createStore: Scalars['Boolean']['output'];
  createTip: Scalars['Boolean']['output'];
  createWithdrawal: Withdrawal;
  deleteProduct: Scalars['Boolean']['output'];
  registerReferral: Scalars['Boolean']['output'];
  rejectQuestion: Question;
  updateBankAccount: BankAccount;
  updateCalendarBookingStatus: Scalars['Boolean']['output'];
  updateCalendarProduct: Product;
  updateFundraisingCampaignStatus: Scalars['Boolean']['output'];
  updateFundraisingProduct: Product;
  updateLinkProduct: Product;
  updateProduct: Product;
  updateProductStatus: Scalars['Boolean']['output'];
  updateQuestionPublicity: Scalars['Boolean']['output'];
  updateStore: Scalars['Boolean']['output'];
  updateStoreProfile: Scalars['Boolean']['output'];
  updateTheme: Scalars['Boolean']['output'];
  updateWithdrawalStatus: Withdrawal;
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


export type MutationBuyQnAArgs = {
  input: BuyQnAInput;
};


export type MutationCreateAnswerArgs = {
  input: CreateAnswerInput;
};


export type MutationCreateBankAccountArgs = {
  input: CreateBankAccountInput;
};


export type MutationCreateCalendarProductArgs = {
  calendarInput: CreateCalendarInput;
  productInput: CreateProductInput;
};


export type MutationCreateCampaignUpdateArgs = {
  input: CreateCampaignUpdateInput;
};


export type MutationCreateFundraisingContributionArgs = {
  input: CreateFundraisingContributionInput;
};


export type MutationCreateFundraisingProductArgs = {
  fundraisingInput: CreateFundraisingCampaignInput;
  productInput: CreateProductInput;
};


export type MutationCreateLinkProductArgs = {
  linkInput: CreateLinkInput;
  productInput: CreateProductInput;
};


export type MutationCreateProductArgs = {
  input: CreateProductInput;
};


export type MutationCreateStoreArgs = {
  categories: Array<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  slug: Scalars['String']['input'];
};


export type MutationCreateTipArgs = {
  input: CreateTipInput;
};


export type MutationCreateWithdrawalArgs = {
  input: CreateWithdrawalInput;
};


export type MutationDeleteProductArgs = {
  ID: Scalars['String']['input'];
};


export type MutationRegisterReferralArgs = {
  code: Scalars['String']['input'];
};


export type MutationRejectQuestionArgs = {
  input: RejectQuestionInput;
};


export type MutationUpdateBankAccountArgs = {
  input: UpdateBankAccountInput;
};


export type MutationUpdateCalendarBookingStatusArgs = {
  bookingID: Scalars['String']['input'];
  reasonRejected?: InputMaybe<Scalars['String']['input']>;
  status: Scalars['String']['input'];
};


export type MutationUpdateCalendarProductArgs = {
  calendarInput: UpdateCalendarInput;
  productInput: UpdateProductInput;
};


export type MutationUpdateFundraisingCampaignStatusArgs = {
  campaignID: Scalars['String']['input'];
  status: Scalars['String']['input'];
};


export type MutationUpdateFundraisingProductArgs = {
  fundraisingInput: UpdateFundraisingCampaignInput;
  productInput: UpdateProductInput;
};


export type MutationUpdateLinkProductArgs = {
  linkInput: UpdateLinkInput;
  productInput: UpdateProductInput;
};


export type MutationUpdateProductArgs = {
  input: UpdateProductInput;
};


export type MutationUpdateProductStatusArgs = {
  ID: Scalars['String']['input'];
  status: Scalars['String']['input'];
};


export type MutationUpdateQuestionPublicityArgs = {
  isPublic: Scalars['Boolean']['input'];
  questionID: Scalars['String']['input'];
};


export type MutationUpdateStoreArgs = {
  description?: InputMaybe<Scalars['String']['input']>;
  discord?: InputMaybe<SocialLinkDiscordInput>;
  email?: InputMaybe<SocialLinkEmailInput>;
  imageURL?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  slug: Scalars['String']['input'];
  socials?: InputMaybe<SocialLinkInputs>;
  storeID: Scalars['String']['input'];
  whatsapp?: InputMaybe<SocialLinkWhatsappInput>;
};


export type MutationUpdateStoreProfileArgs = {
  input: UpdateStoreProfileInput;
};


export type MutationUpdateThemeArgs = {
  storeID: Scalars['String']['input'];
  themeID: Scalars['String']['input'];
};


export type MutationUpdateWithdrawalStatusArgs = {
  input: UpdateWithdrawalStatusInput;
};


export type MutationUploadPayPerViewContentArgs = {
  contentInput: PayPerViewContentInput;
};

export type Order = {
  __typename?: 'Order';
  amount: Scalars['Int']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  paymentStatus: PaymentStatus;
  product: Product;
  productType: ProductType;
  userEmail: Scalars['String']['output'];
};

export type PayPerViewContent = {
  __typename?: 'PayPerViewContent';
  fileURL: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  productID: Scalars['ID']['output'];
  stock?: Maybe<Scalars['Int']['output']>;
};

export type PayPerViewContentInput = {
  file: Scalars['Upload']['input'];
  productID: Scalars['ID']['input'];
  stock?: InputMaybe<Scalars['Int']['input']>;
};

export enum PaymentStatus {
  Completed = 'completed',
  Failed = 'failed',
  Pending = 'pending',
  Processing = 'processing',
  Refunded = 'refunded'
}

export type Product = {
  __typename?: 'Product';
  createdAt: Scalars['DateTime']['output'];
  description?: Maybe<Scalars['JSON']['output']>;
  discount?: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  imageURLs: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  name: Scalars['String']['output'];
  price?: Maybe<Scalars['Float']['output']>;
  publishedAt?: Maybe<Scalars['DateTime']['output']>;
  shortDescription?: Maybe<Scalars['String']['output']>;
  status: ProductStatus;
  storeID: Scalars['ID']['output'];
  type: ProductType;
  updatedAt: Scalars['DateTime']['output'];
};

export enum ProductStatus {
  Active = 'active',
  Deleted = 'deleted',
  Draft = 'draft',
  Inactive = 'inactive'
}

export enum ProductType {
  Calendar = 'calendar',
  Chat = 'chat',
  Content = 'content',
  Course = 'course',
  Fundraising = 'fundraising',
  Link = 'link',
  Qa = 'qa',
  Request = 'request',
  Tips = 'tips'
}

export type ProductView = {
  __typename?: 'ProductView';
  clicks: Scalars['Int']['output'];
  product: Product;
  revenue: Scalars['Int']['output'];
  totalPurchases: Scalars['Int']['output'];
  views: Scalars['Int']['output'];
};

export type ProductWithTips = {
  __typename?: 'ProductWithTips';
  createdAt: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  tips?: Maybe<Array<Tip>>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type Query = {
  __typename?: 'Query';
  availableTimeSlots: Array<Scalars['DateTime']['output']>;
  balance: Scalars['Int']['output'];
  bankAccounts: Array<BankAccount>;
  campaignCategories: Array<CampaignCategory>;
  categories: Array<Category>;
  contentURL: Scalars['String']['output'];
  creatorAnalytics: CreatorAnalytics;
  creatorFundraisingCampaigns: Array<FundraisingCampaign>;
  creatorQuestions: Array<Question>;
  creatorTips: Array<ProductWithTips>;
  isStoreSlugAvailable: Scalars['Boolean']['output'];
  orders: Array<Order>;
  payPerViewContent: PayPerViewContent;
  ping: Scalars['String']['output'];
  product: Product;
  productViews: Array<ProductView>;
  products: Array<Product>;
  referralCode: Scalars['String']['output'];
  referralCodeByStoreSlug: Scalars['String']['output'];
  store: Store;
  storeCategories: Array<StoreCategory>;
  storeViews: Array<StoreView>;
  updateProfile: Scalars['Boolean']['output'];
  whoami: User;
  withdrawals: Array<Withdrawal>;
};


export type QueryAvailableTimeSlotsArgs = {
  date: Scalars['DateTime']['input'];
  productID: Scalars['String']['input'];
};


export type QueryContentUrlArgs = {
  email: Scalars['String']['input'];
  orderID: Scalars['String']['input'];
};


export type QueryIsStoreSlugAvailableArgs = {
  slug: Scalars['String']['input'];
  storeID?: InputMaybe<Scalars['String']['input']>;
};


export type QueryOrdersArgs = {
  endDate: Scalars['DateTime']['input'];
  startDate: Scalars['DateTime']['input'];
};


export type QueryPayPerViewContentArgs = {
  productID: Scalars['String']['input'];
};


export type QueryProductArgs = {
  ID: Scalars['String']['input'];
};


export type QueryProductViewsArgs = {
  period: Scalars['Int']['input'];
};


export type QueryProductsArgs = {
  slug: Scalars['String']['input'];
};


export type QueryReferralCodeByStoreSlugArgs = {
  slug: Scalars['String']['input'];
};


export type QueryStoreArgs = {
  slug: Scalars['String']['input'];
};


export type QueryStoreCategoriesArgs = {
  storeID: Scalars['String']['input'];
};


export type QueryStoreViewsArgs = {
  period: Scalars['Int']['input'];
};


export type QueryUpdateProfileArgs = {
  fullName: Scalars['String']['input'];
  phoneNumber: Scalars['String']['input'];
};


export type QueryWithdrawalsArgs = {
  period?: InputMaybe<Scalars['Int']['input']>;
};

export type Question = {
  __typename?: 'Question';
  answer?: Maybe<Answer>;
  createdAt: Scalars['DateTime']['output'];
  creatorID: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isPublic: Scalars['Boolean']['output'];
  productID: Scalars['ID']['output'];
  questionText: Scalars['String']['output'];
  reasonRejected?: Maybe<Scalars['String']['output']>;
  status: QuestionStatus;
  updatedAt: Scalars['DateTime']['output'];
  userEmail: Scalars['String']['output'];
};

export enum QuestionStatus {
  Answered = 'ANSWERED',
  Expired = 'EXPIRED',
  Pending = 'PENDING',
  Rejected = 'REJECTED'
}

export type RejectQuestionInput = {
  questionID: Scalars['ID']['input'];
  reasonRejected: Scalars['String']['input'];
};

export type ServiceFeeInput = {
  ID: Scalars['ID']['input'];
  feeTaker: FeeTaker;
  productType: ProductType;
};

export type SocialLinkDiscordInput = {
  id: Scalars['ID']['input'];
  isActive: Scalars['Boolean']['input'];
  url: Scalars['String']['input'];
};

export type SocialLinkEmailInput = {
  email: Scalars['String']['input'];
  id: Scalars['ID']['input'];
  isActive: Scalars['Boolean']['input'];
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

export type SocialLinkWhatsappInput = {
  id: Scalars['ID']['input'];
  isActive: Scalars['Boolean']['input'];
  number: Scalars['String']['input'];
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

export type StoreCategory = {
  __typename?: 'StoreCategory';
  category: Scalars['String']['output'];
  id: Scalars['ID']['output'];
};

export type StoreView = {
  __typename?: 'StoreView';
  ID: Scalars['String']['output'];
  browser?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  creatorID: Scalars['String']['output'];
  date: Scalars['DateTime']['output'];
  device?: Maybe<Scalars['String']['output']>;
  durationSeconds?: Maybe<Scalars['Int']['output']>;
  mixpanelDeviceID?: Maybe<Scalars['String']['output']>;
  mpInsertID?: Maybe<Scalars['String']['output']>;
  os?: Maybe<Scalars['String']['output']>;
  referrer?: Maybe<Scalars['String']['output']>;
  referringDomain?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
  storeID: Scalars['String']['output'];
  url?: Maybe<Scalars['String']['output']>;
  viewedAt: Scalars['DateTime']['output'];
};

/** Boolean expression to compare columns of type "String". All fields are combined with logical 'AND'. */
export type String_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['String']['input']>;
  _gt?: InputMaybe<Scalars['String']['input']>;
  _gte?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given case-insensitive pattern */
  _ilike?: InputMaybe<Scalars['String']['input']>;
  _in?: InputMaybe<Array<Scalars['String']['input']>>;
  /** does the column match the given POSIX regular expression, case insensitive */
  _iregex?: InputMaybe<Scalars['String']['input']>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  /** does the column match the given pattern */
  _like?: InputMaybe<Scalars['String']['input']>;
  _lt?: InputMaybe<Scalars['String']['input']>;
  _lte?: InputMaybe<Scalars['String']['input']>;
  _neq?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given case-insensitive pattern */
  _nilike?: InputMaybe<Scalars['String']['input']>;
  _nin?: InputMaybe<Array<Scalars['String']['input']>>;
  /** does the column NOT match the given POSIX regular expression, case insensitive */
  _niregex?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given pattern */
  _nlike?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given POSIX regular expression, case sensitive */
  _nregex?: InputMaybe<Scalars['String']['input']>;
  /** does the column NOT match the given SQL regular expression */
  _nsimilar?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given POSIX regular expression, case sensitive */
  _regex?: InputMaybe<Scalars['String']['input']>;
  /** does the column match the given SQL regular expression */
  _similar?: InputMaybe<Scalars['String']['input']>;
};

export type Tip = {
  __typename?: 'Tip';
  amount: Scalars['Int']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  isAnonymous: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
  productID: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
  userEmail: Scalars['String']['output'];
  youtubeURL?: Maybe<Scalars['String']['output']>;
};

export type UpdateBankAccountInput = {
  accountNumber: Scalars['String']['input'];
  bankCode: Scalars['String']['input'];
  id: Scalars['ID']['input'];
};

export type UpdateCalendarInput = {
  availabilityJson: Scalars['JSON']['input'];
  endDate: Scalars['DateTime']['input'];
  productID: Scalars['String']['input'];
  slotDuration: Scalars['Int']['input'];
  startDate: Scalars['DateTime']['input'];
  timezone: Scalars['String']['input'];
};

export type UpdateFundraisingCampaignInput = {
  deadline?: InputMaybe<Scalars['DateTime']['input']>;
  goalAmount?: InputMaybe<Scalars['Float']['input']>;
  id: Scalars['ID']['input'];
  status?: InputMaybe<FundraisingStatus>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateLinkInput = {
  link: Scalars['String']['input'];
  productID: Scalars['ID']['input'];
};

export type UpdateProductInput = {
  ID: Scalars['String']['input'];
  ctaEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  ctaText?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['JSON']['input']>;
  discount?: InputMaybe<Scalars['Int']['input']>;
  metadata?: InputMaybe<Scalars['JSON']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  shortDescription?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateStoreProfileInput = {
  avatarURL?: InputMaybe<Scalars['String']['input']>;
  categories?: InputMaybe<Array<Scalars['String']['input']>>;
  description?: InputMaybe<Scalars['String']['input']>;
  discord?: InputMaybe<SocialLinkDiscordInput>;
  email?: InputMaybe<SocialLinkEmailInput>;
  serviceFees?: InputMaybe<Array<InputMaybe<ServiceFeeInput>>>;
  slug: Scalars['String']['input'];
  socials?: InputMaybe<Array<InputMaybe<SocialLinkInput>>>;
  storeID: Scalars['String']['input'];
  storeName: Scalars['String']['input'];
  tagline?: InputMaybe<Scalars['String']['input']>;
  thankyouMessage?: InputMaybe<Scalars['String']['input']>;
  whatsapp?: InputMaybe<SocialLinkWhatsappInput>;
};

export type UpdateWithdrawalStatusInput = {
  id: Scalars['ID']['input'];
  status: Scalars['String']['input'];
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

export type Withdrawal = {
  __typename?: 'Withdrawal';
  amount: Scalars['Int']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  status: Scalars['String']['output'];
  userID: Scalars['ID']['output'];
};

/** Boolean expression to compare columns of type "_text". All fields are combined with logical 'AND'. */
export type _Text_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['_text']['input']>;
  _gt?: InputMaybe<Scalars['_text']['input']>;
  _gte?: InputMaybe<Scalars['_text']['input']>;
  _in?: InputMaybe<Array<Scalars['_text']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['_text']['input']>;
  _lte?: InputMaybe<Scalars['_text']['input']>;
  _neq?: InputMaybe<Scalars['_text']['input']>;
  _nin?: InputMaybe<Array<Scalars['_text']['input']>>;
};

/** columns and relationships of "analytics.daily_store_metrics" */
export type Analytics_Daily_Store_Metrics = {
  __typename?: 'analytics_daily_store_metrics';
  ID: Scalars['uuid']['output'];
  clicks: Scalars['Int']['output'];
  createdAt: Scalars['timestamptz']['output'];
  creatorID: Scalars['String']['output'];
  date: Scalars['timestamptz']['output'];
  orders: Scalars['Int']['output'];
  revenues: Scalars['numeric']['output'];
  views: Scalars['Int']['output'];
};

/** aggregated selection of "analytics.daily_store_metrics" */
export type Analytics_Daily_Store_Metrics_Aggregate = {
  __typename?: 'analytics_daily_store_metrics_aggregate';
  aggregate?: Maybe<Analytics_Daily_Store_Metrics_Aggregate_Fields>;
  nodes: Array<Analytics_Daily_Store_Metrics>;
};

/** aggregate fields of "analytics.daily_store_metrics" */
export type Analytics_Daily_Store_Metrics_Aggregate_Fields = {
  __typename?: 'analytics_daily_store_metrics_aggregate_fields';
  avg?: Maybe<Analytics_Daily_Store_Metrics_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Analytics_Daily_Store_Metrics_Max_Fields>;
  min?: Maybe<Analytics_Daily_Store_Metrics_Min_Fields>;
  stddev?: Maybe<Analytics_Daily_Store_Metrics_Stddev_Fields>;
  stddev_pop?: Maybe<Analytics_Daily_Store_Metrics_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Analytics_Daily_Store_Metrics_Stddev_Samp_Fields>;
  sum?: Maybe<Analytics_Daily_Store_Metrics_Sum_Fields>;
  var_pop?: Maybe<Analytics_Daily_Store_Metrics_Var_Pop_Fields>;
  var_samp?: Maybe<Analytics_Daily_Store_Metrics_Var_Samp_Fields>;
  variance?: Maybe<Analytics_Daily_Store_Metrics_Variance_Fields>;
};


/** aggregate fields of "analytics.daily_store_metrics" */
export type Analytics_Daily_Store_Metrics_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Analytics_Daily_Store_Metrics_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Analytics_Daily_Store_Metrics_Avg_Fields = {
  __typename?: 'analytics_daily_store_metrics_avg_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "analytics.daily_store_metrics". All fields are combined with a logical 'AND'. */
export type Analytics_Daily_Store_Metrics_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Analytics_Daily_Store_Metrics_Bool_Exp>>;
  _not?: InputMaybe<Analytics_Daily_Store_Metrics_Bool_Exp>;
  _or?: InputMaybe<Array<Analytics_Daily_Store_Metrics_Bool_Exp>>;
  clicks?: InputMaybe<Int_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  date?: InputMaybe<Timestamptz_Comparison_Exp>;
  orders?: InputMaybe<Int_Comparison_Exp>;
  revenues?: InputMaybe<Numeric_Comparison_Exp>;
  views?: InputMaybe<Int_Comparison_Exp>;
};

/** unique or primary key constraints on table "analytics.daily_store_metrics" */
export enum Analytics_Daily_Store_Metrics_Constraint {
  /** unique or primary key constraint on columns "ID" */
  DailyStoreMetricsIdKey = 'daily_store_metrics_ID_key',
  /** unique or primary key constraint on columns "creatorID", "ID" */
  DailyStoreMetricsPkey = 'daily_store_metrics_pkey'
}

/** input type for incrementing numeric columns in table "analytics.daily_store_metrics" */
export type Analytics_Daily_Store_Metrics_Inc_Input = {
  clicks?: InputMaybe<Scalars['Int']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['numeric']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "analytics.daily_store_metrics" */
export type Analytics_Daily_Store_Metrics_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  clicks?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['timestamptz']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['numeric']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate max on columns */
export type Analytics_Daily_Store_Metrics_Max_Fields = {
  __typename?: 'analytics_daily_store_metrics_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  clicks?: Maybe<Scalars['Int']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  date?: Maybe<Scalars['timestamptz']['output']>;
  orders?: Maybe<Scalars['Int']['output']>;
  revenues?: Maybe<Scalars['numeric']['output']>;
  views?: Maybe<Scalars['Int']['output']>;
};

/** aggregate min on columns */
export type Analytics_Daily_Store_Metrics_Min_Fields = {
  __typename?: 'analytics_daily_store_metrics_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  clicks?: Maybe<Scalars['Int']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  date?: Maybe<Scalars['timestamptz']['output']>;
  orders?: Maybe<Scalars['Int']['output']>;
  revenues?: Maybe<Scalars['numeric']['output']>;
  views?: Maybe<Scalars['Int']['output']>;
};

/** response of any mutation on the table "analytics.daily_store_metrics" */
export type Analytics_Daily_Store_Metrics_Mutation_Response = {
  __typename?: 'analytics_daily_store_metrics_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Analytics_Daily_Store_Metrics>;
};

/** on_conflict condition type for table "analytics.daily_store_metrics" */
export type Analytics_Daily_Store_Metrics_On_Conflict = {
  constraint: Analytics_Daily_Store_Metrics_Constraint;
  update_columns?: Array<Analytics_Daily_Store_Metrics_Update_Column>;
  where?: InputMaybe<Analytics_Daily_Store_Metrics_Bool_Exp>;
};

/** Ordering options when selecting data from "analytics.daily_store_metrics". */
export type Analytics_Daily_Store_Metrics_Order_By = {
  ID?: InputMaybe<Order_By>;
  clicks?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  date?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
};

/** primary key columns input for table: analytics.daily_store_metrics */
export type Analytics_Daily_Store_Metrics_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
  creatorID: Scalars['String']['input'];
};

/** select columns of table "analytics.daily_store_metrics" */
export enum Analytics_Daily_Store_Metrics_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Clicks = 'clicks',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Date = 'date',
  /** column name */
  Orders = 'orders',
  /** column name */
  Revenues = 'revenues',
  /** column name */
  Views = 'views'
}

/** input type for updating data in table "analytics.daily_store_metrics" */
export type Analytics_Daily_Store_Metrics_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  clicks?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['timestamptz']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['numeric']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate stddev on columns */
export type Analytics_Daily_Store_Metrics_Stddev_Fields = {
  __typename?: 'analytics_daily_store_metrics_stddev_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Analytics_Daily_Store_Metrics_Stddev_Pop_Fields = {
  __typename?: 'analytics_daily_store_metrics_stddev_pop_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Analytics_Daily_Store_Metrics_Stddev_Samp_Fields = {
  __typename?: 'analytics_daily_store_metrics_stddev_samp_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "analytics_daily_store_metrics" */
export type Analytics_Daily_Store_Metrics_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Analytics_Daily_Store_Metrics_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Analytics_Daily_Store_Metrics_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  clicks?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['timestamptz']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['numeric']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate sum on columns */
export type Analytics_Daily_Store_Metrics_Sum_Fields = {
  __typename?: 'analytics_daily_store_metrics_sum_fields';
  clicks?: Maybe<Scalars['Int']['output']>;
  orders?: Maybe<Scalars['Int']['output']>;
  revenues?: Maybe<Scalars['numeric']['output']>;
  views?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "analytics.daily_store_metrics" */
export enum Analytics_Daily_Store_Metrics_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Clicks = 'clicks',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Date = 'date',
  /** column name */
  Orders = 'orders',
  /** column name */
  Revenues = 'revenues',
  /** column name */
  Views = 'views'
}

export type Analytics_Daily_Store_Metrics_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Analytics_Daily_Store_Metrics_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Analytics_Daily_Store_Metrics_Set_Input>;
  /** filter the rows which have to be updated */
  where: Analytics_Daily_Store_Metrics_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Analytics_Daily_Store_Metrics_Var_Pop_Fields = {
  __typename?: 'analytics_daily_store_metrics_var_pop_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Analytics_Daily_Store_Metrics_Var_Samp_Fields = {
  __typename?: 'analytics_daily_store_metrics_var_samp_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Analytics_Daily_Store_Metrics_Variance_Fields = {
  __typename?: 'analytics_daily_store_metrics_variance_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "analytics.mixpanel_export_jobs" */
export type Analytics_Mixpanel_Export_Jobs = {
  __typename?: 'analytics_mixpanel_export_jobs';
  ID: Scalars['Int']['output'];
  timestamp: Scalars['timestamptz']['output'];
};

/** aggregated selection of "analytics.mixpanel_export_jobs" */
export type Analytics_Mixpanel_Export_Jobs_Aggregate = {
  __typename?: 'analytics_mixpanel_export_jobs_aggregate';
  aggregate?: Maybe<Analytics_Mixpanel_Export_Jobs_Aggregate_Fields>;
  nodes: Array<Analytics_Mixpanel_Export_Jobs>;
};

/** aggregate fields of "analytics.mixpanel_export_jobs" */
export type Analytics_Mixpanel_Export_Jobs_Aggregate_Fields = {
  __typename?: 'analytics_mixpanel_export_jobs_aggregate_fields';
  avg?: Maybe<Analytics_Mixpanel_Export_Jobs_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Analytics_Mixpanel_Export_Jobs_Max_Fields>;
  min?: Maybe<Analytics_Mixpanel_Export_Jobs_Min_Fields>;
  stddev?: Maybe<Analytics_Mixpanel_Export_Jobs_Stddev_Fields>;
  stddev_pop?: Maybe<Analytics_Mixpanel_Export_Jobs_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Analytics_Mixpanel_Export_Jobs_Stddev_Samp_Fields>;
  sum?: Maybe<Analytics_Mixpanel_Export_Jobs_Sum_Fields>;
  var_pop?: Maybe<Analytics_Mixpanel_Export_Jobs_Var_Pop_Fields>;
  var_samp?: Maybe<Analytics_Mixpanel_Export_Jobs_Var_Samp_Fields>;
  variance?: Maybe<Analytics_Mixpanel_Export_Jobs_Variance_Fields>;
};


/** aggregate fields of "analytics.mixpanel_export_jobs" */
export type Analytics_Mixpanel_Export_Jobs_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Analytics_Mixpanel_Export_Jobs_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Analytics_Mixpanel_Export_Jobs_Avg_Fields = {
  __typename?: 'analytics_mixpanel_export_jobs_avg_fields';
  ID?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "analytics.mixpanel_export_jobs". All fields are combined with a logical 'AND'. */
export type Analytics_Mixpanel_Export_Jobs_Bool_Exp = {
  ID?: InputMaybe<Int_Comparison_Exp>;
  _and?: InputMaybe<Array<Analytics_Mixpanel_Export_Jobs_Bool_Exp>>;
  _not?: InputMaybe<Analytics_Mixpanel_Export_Jobs_Bool_Exp>;
  _or?: InputMaybe<Array<Analytics_Mixpanel_Export_Jobs_Bool_Exp>>;
  timestamp?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "analytics.mixpanel_export_jobs" */
export enum Analytics_Mixpanel_Export_Jobs_Constraint {
  /** unique or primary key constraint on columns "ID" */
  MixpanelExporterRunPkey = 'mixpanel_exporter_run_pkey'
}

/** input type for incrementing numeric columns in table "analytics.mixpanel_export_jobs" */
export type Analytics_Mixpanel_Export_Jobs_Inc_Input = {
  ID?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "analytics.mixpanel_export_jobs" */
export type Analytics_Mixpanel_Export_Jobs_Insert_Input = {
  ID?: InputMaybe<Scalars['Int']['input']>;
  timestamp?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Analytics_Mixpanel_Export_Jobs_Max_Fields = {
  __typename?: 'analytics_mixpanel_export_jobs_max_fields';
  ID?: Maybe<Scalars['Int']['output']>;
  timestamp?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Analytics_Mixpanel_Export_Jobs_Min_Fields = {
  __typename?: 'analytics_mixpanel_export_jobs_min_fields';
  ID?: Maybe<Scalars['Int']['output']>;
  timestamp?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "analytics.mixpanel_export_jobs" */
export type Analytics_Mixpanel_Export_Jobs_Mutation_Response = {
  __typename?: 'analytics_mixpanel_export_jobs_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Analytics_Mixpanel_Export_Jobs>;
};

/** on_conflict condition type for table "analytics.mixpanel_export_jobs" */
export type Analytics_Mixpanel_Export_Jobs_On_Conflict = {
  constraint: Analytics_Mixpanel_Export_Jobs_Constraint;
  update_columns?: Array<Analytics_Mixpanel_Export_Jobs_Update_Column>;
  where?: InputMaybe<Analytics_Mixpanel_Export_Jobs_Bool_Exp>;
};

/** Ordering options when selecting data from "analytics.mixpanel_export_jobs". */
export type Analytics_Mixpanel_Export_Jobs_Order_By = {
  ID?: InputMaybe<Order_By>;
  timestamp?: InputMaybe<Order_By>;
};

/** primary key columns input for table: analytics.mixpanel_export_jobs */
export type Analytics_Mixpanel_Export_Jobs_Pk_Columns_Input = {
  ID: Scalars['Int']['input'];
};

/** select columns of table "analytics.mixpanel_export_jobs" */
export enum Analytics_Mixpanel_Export_Jobs_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Timestamp = 'timestamp'
}

/** input type for updating data in table "analytics.mixpanel_export_jobs" */
export type Analytics_Mixpanel_Export_Jobs_Set_Input = {
  ID?: InputMaybe<Scalars['Int']['input']>;
  timestamp?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Analytics_Mixpanel_Export_Jobs_Stddev_Fields = {
  __typename?: 'analytics_mixpanel_export_jobs_stddev_fields';
  ID?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Analytics_Mixpanel_Export_Jobs_Stddev_Pop_Fields = {
  __typename?: 'analytics_mixpanel_export_jobs_stddev_pop_fields';
  ID?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Analytics_Mixpanel_Export_Jobs_Stddev_Samp_Fields = {
  __typename?: 'analytics_mixpanel_export_jobs_stddev_samp_fields';
  ID?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "analytics_mixpanel_export_jobs" */
export type Analytics_Mixpanel_Export_Jobs_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Analytics_Mixpanel_Export_Jobs_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Analytics_Mixpanel_Export_Jobs_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['Int']['input']>;
  timestamp?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Analytics_Mixpanel_Export_Jobs_Sum_Fields = {
  __typename?: 'analytics_mixpanel_export_jobs_sum_fields';
  ID?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "analytics.mixpanel_export_jobs" */
export enum Analytics_Mixpanel_Export_Jobs_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Timestamp = 'timestamp'
}

export type Analytics_Mixpanel_Export_Jobs_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Analytics_Mixpanel_Export_Jobs_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Analytics_Mixpanel_Export_Jobs_Set_Input>;
  /** filter the rows which have to be updated */
  where: Analytics_Mixpanel_Export_Jobs_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Analytics_Mixpanel_Export_Jobs_Var_Pop_Fields = {
  __typename?: 'analytics_mixpanel_export_jobs_var_pop_fields';
  ID?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Analytics_Mixpanel_Export_Jobs_Var_Samp_Fields = {
  __typename?: 'analytics_mixpanel_export_jobs_var_samp_fields';
  ID?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Analytics_Mixpanel_Export_Jobs_Variance_Fields = {
  __typename?: 'analytics_mixpanel_export_jobs_variance_fields';
  ID?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "analytics.monthly_store_metrics" */
export type Analytics_Monthly_Store_Metrics = {
  __typename?: 'analytics_monthly_store_metrics';
  ID: Scalars['uuid']['output'];
  clicks: Scalars['Int']['output'];
  createdAt: Scalars['timestamptz']['output'];
  creatorID: Scalars['String']['output'];
  month: Scalars['Int']['output'];
  orders: Scalars['Int']['output'];
  revenues: Scalars['Int']['output'];
  views: Scalars['Int']['output'];
  year: Scalars['Int']['output'];
};

/** aggregated selection of "analytics.monthly_store_metrics" */
export type Analytics_Monthly_Store_Metrics_Aggregate = {
  __typename?: 'analytics_monthly_store_metrics_aggregate';
  aggregate?: Maybe<Analytics_Monthly_Store_Metrics_Aggregate_Fields>;
  nodes: Array<Analytics_Monthly_Store_Metrics>;
};

/** aggregate fields of "analytics.monthly_store_metrics" */
export type Analytics_Monthly_Store_Metrics_Aggregate_Fields = {
  __typename?: 'analytics_monthly_store_metrics_aggregate_fields';
  avg?: Maybe<Analytics_Monthly_Store_Metrics_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Analytics_Monthly_Store_Metrics_Max_Fields>;
  min?: Maybe<Analytics_Monthly_Store_Metrics_Min_Fields>;
  stddev?: Maybe<Analytics_Monthly_Store_Metrics_Stddev_Fields>;
  stddev_pop?: Maybe<Analytics_Monthly_Store_Metrics_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Analytics_Monthly_Store_Metrics_Stddev_Samp_Fields>;
  sum?: Maybe<Analytics_Monthly_Store_Metrics_Sum_Fields>;
  var_pop?: Maybe<Analytics_Monthly_Store_Metrics_Var_Pop_Fields>;
  var_samp?: Maybe<Analytics_Monthly_Store_Metrics_Var_Samp_Fields>;
  variance?: Maybe<Analytics_Monthly_Store_Metrics_Variance_Fields>;
};


/** aggregate fields of "analytics.monthly_store_metrics" */
export type Analytics_Monthly_Store_Metrics_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Analytics_Monthly_Store_Metrics_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Analytics_Monthly_Store_Metrics_Avg_Fields = {
  __typename?: 'analytics_monthly_store_metrics_avg_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  month?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  year?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "analytics.monthly_store_metrics". All fields are combined with a logical 'AND'. */
export type Analytics_Monthly_Store_Metrics_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Analytics_Monthly_Store_Metrics_Bool_Exp>>;
  _not?: InputMaybe<Analytics_Monthly_Store_Metrics_Bool_Exp>;
  _or?: InputMaybe<Array<Analytics_Monthly_Store_Metrics_Bool_Exp>>;
  clicks?: InputMaybe<Int_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  month?: InputMaybe<Int_Comparison_Exp>;
  orders?: InputMaybe<Int_Comparison_Exp>;
  revenues?: InputMaybe<Int_Comparison_Exp>;
  views?: InputMaybe<Int_Comparison_Exp>;
  year?: InputMaybe<Int_Comparison_Exp>;
};

/** unique or primary key constraints on table "analytics.monthly_store_metrics" */
export enum Analytics_Monthly_Store_Metrics_Constraint {
  /** unique or primary key constraint on columns "ID" */
  MonthlyStoreMetricsIdKey = 'monthly_store_metrics_ID_key',
  /** unique or primary key constraint on columns "creatorID", "ID" */
  MonthlyStoreMetricsPkey = 'monthly_store_metrics_pkey'
}

/** input type for incrementing numeric columns in table "analytics.monthly_store_metrics" */
export type Analytics_Monthly_Store_Metrics_Inc_Input = {
  clicks?: InputMaybe<Scalars['Int']['input']>;
  month?: InputMaybe<Scalars['Int']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['Int']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
  year?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "analytics.monthly_store_metrics" */
export type Analytics_Monthly_Store_Metrics_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  clicks?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  month?: InputMaybe<Scalars['Int']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['Int']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
  year?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate max on columns */
export type Analytics_Monthly_Store_Metrics_Max_Fields = {
  __typename?: 'analytics_monthly_store_metrics_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  clicks?: Maybe<Scalars['Int']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  month?: Maybe<Scalars['Int']['output']>;
  orders?: Maybe<Scalars['Int']['output']>;
  revenues?: Maybe<Scalars['Int']['output']>;
  views?: Maybe<Scalars['Int']['output']>;
  year?: Maybe<Scalars['Int']['output']>;
};

/** aggregate min on columns */
export type Analytics_Monthly_Store_Metrics_Min_Fields = {
  __typename?: 'analytics_monthly_store_metrics_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  clicks?: Maybe<Scalars['Int']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  month?: Maybe<Scalars['Int']['output']>;
  orders?: Maybe<Scalars['Int']['output']>;
  revenues?: Maybe<Scalars['Int']['output']>;
  views?: Maybe<Scalars['Int']['output']>;
  year?: Maybe<Scalars['Int']['output']>;
};

/** response of any mutation on the table "analytics.monthly_store_metrics" */
export type Analytics_Monthly_Store_Metrics_Mutation_Response = {
  __typename?: 'analytics_monthly_store_metrics_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Analytics_Monthly_Store_Metrics>;
};

/** on_conflict condition type for table "analytics.monthly_store_metrics" */
export type Analytics_Monthly_Store_Metrics_On_Conflict = {
  constraint: Analytics_Monthly_Store_Metrics_Constraint;
  update_columns?: Array<Analytics_Monthly_Store_Metrics_Update_Column>;
  where?: InputMaybe<Analytics_Monthly_Store_Metrics_Bool_Exp>;
};

/** Ordering options when selecting data from "analytics.monthly_store_metrics". */
export type Analytics_Monthly_Store_Metrics_Order_By = {
  ID?: InputMaybe<Order_By>;
  clicks?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  month?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
  year?: InputMaybe<Order_By>;
};

/** primary key columns input for table: analytics.monthly_store_metrics */
export type Analytics_Monthly_Store_Metrics_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
  creatorID: Scalars['String']['input'];
};

/** select columns of table "analytics.monthly_store_metrics" */
export enum Analytics_Monthly_Store_Metrics_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Clicks = 'clicks',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Month = 'month',
  /** column name */
  Orders = 'orders',
  /** column name */
  Revenues = 'revenues',
  /** column name */
  Views = 'views',
  /** column name */
  Year = 'year'
}

/** input type for updating data in table "analytics.monthly_store_metrics" */
export type Analytics_Monthly_Store_Metrics_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  clicks?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  month?: InputMaybe<Scalars['Int']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['Int']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
  year?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate stddev on columns */
export type Analytics_Monthly_Store_Metrics_Stddev_Fields = {
  __typename?: 'analytics_monthly_store_metrics_stddev_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  month?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  year?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Analytics_Monthly_Store_Metrics_Stddev_Pop_Fields = {
  __typename?: 'analytics_monthly_store_metrics_stddev_pop_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  month?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  year?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Analytics_Monthly_Store_Metrics_Stddev_Samp_Fields = {
  __typename?: 'analytics_monthly_store_metrics_stddev_samp_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  month?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  year?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "analytics_monthly_store_metrics" */
export type Analytics_Monthly_Store_Metrics_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Analytics_Monthly_Store_Metrics_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Analytics_Monthly_Store_Metrics_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  clicks?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  month?: InputMaybe<Scalars['Int']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['Int']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
  year?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate sum on columns */
export type Analytics_Monthly_Store_Metrics_Sum_Fields = {
  __typename?: 'analytics_monthly_store_metrics_sum_fields';
  clicks?: Maybe<Scalars['Int']['output']>;
  month?: Maybe<Scalars['Int']['output']>;
  orders?: Maybe<Scalars['Int']['output']>;
  revenues?: Maybe<Scalars['Int']['output']>;
  views?: Maybe<Scalars['Int']['output']>;
  year?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "analytics.monthly_store_metrics" */
export enum Analytics_Monthly_Store_Metrics_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Clicks = 'clicks',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Month = 'month',
  /** column name */
  Orders = 'orders',
  /** column name */
  Revenues = 'revenues',
  /** column name */
  Views = 'views',
  /** column name */
  Year = 'year'
}

export type Analytics_Monthly_Store_Metrics_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Analytics_Monthly_Store_Metrics_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Analytics_Monthly_Store_Metrics_Set_Input>;
  /** filter the rows which have to be updated */
  where: Analytics_Monthly_Store_Metrics_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Analytics_Monthly_Store_Metrics_Var_Pop_Fields = {
  __typename?: 'analytics_monthly_store_metrics_var_pop_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  month?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  year?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Analytics_Monthly_Store_Metrics_Var_Samp_Fields = {
  __typename?: 'analytics_monthly_store_metrics_var_samp_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  month?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  year?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Analytics_Monthly_Store_Metrics_Variance_Fields = {
  __typename?: 'analytics_monthly_store_metrics_variance_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  month?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  year?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "analytics.product_clicks" */
export type Analytics_Product_Clicks = {
  __typename?: 'analytics_product_clicks';
  ID: Scalars['uuid']['output'];
  browser: Scalars['String']['output'];
  city: Scalars['String']['output'];
  country: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  creatorID: Scalars['String']['output'];
  date: Scalars['date']['output'];
  device: Scalars['String']['output'];
  mixpanelDeviceID: Scalars['String']['output'];
  mpInsertID: Scalars['String']['output'];
  os: Scalars['String']['output'];
  productID: Scalars['uuid']['output'];
  productName: Scalars['String']['output'];
  productType: Scalars['String']['output'];
  referringDomain: Scalars['String']['output'];
  region: Scalars['String']['output'];
  screenHeight: Scalars['Int']['output'];
  screenWidth: Scalars['Int']['output'];
  url: Scalars['String']['output'];
  viewedAt: Scalars['timestamptz']['output'];
};

/** aggregated selection of "analytics.product_clicks" */
export type Analytics_Product_Clicks_Aggregate = {
  __typename?: 'analytics_product_clicks_aggregate';
  aggregate?: Maybe<Analytics_Product_Clicks_Aggregate_Fields>;
  nodes: Array<Analytics_Product_Clicks>;
};

/** aggregate fields of "analytics.product_clicks" */
export type Analytics_Product_Clicks_Aggregate_Fields = {
  __typename?: 'analytics_product_clicks_aggregate_fields';
  avg?: Maybe<Analytics_Product_Clicks_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Analytics_Product_Clicks_Max_Fields>;
  min?: Maybe<Analytics_Product_Clicks_Min_Fields>;
  stddev?: Maybe<Analytics_Product_Clicks_Stddev_Fields>;
  stddev_pop?: Maybe<Analytics_Product_Clicks_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Analytics_Product_Clicks_Stddev_Samp_Fields>;
  sum?: Maybe<Analytics_Product_Clicks_Sum_Fields>;
  var_pop?: Maybe<Analytics_Product_Clicks_Var_Pop_Fields>;
  var_samp?: Maybe<Analytics_Product_Clicks_Var_Samp_Fields>;
  variance?: Maybe<Analytics_Product_Clicks_Variance_Fields>;
};


/** aggregate fields of "analytics.product_clicks" */
export type Analytics_Product_Clicks_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Analytics_Product_Clicks_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Analytics_Product_Clicks_Avg_Fields = {
  __typename?: 'analytics_product_clicks_avg_fields';
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "analytics.product_clicks". All fields are combined with a logical 'AND'. */
export type Analytics_Product_Clicks_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Analytics_Product_Clicks_Bool_Exp>>;
  _not?: InputMaybe<Analytics_Product_Clicks_Bool_Exp>;
  _or?: InputMaybe<Array<Analytics_Product_Clicks_Bool_Exp>>;
  browser?: InputMaybe<String_Comparison_Exp>;
  city?: InputMaybe<String_Comparison_Exp>;
  country?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  date?: InputMaybe<Date_Comparison_Exp>;
  device?: InputMaybe<String_Comparison_Exp>;
  mixpanelDeviceID?: InputMaybe<String_Comparison_Exp>;
  mpInsertID?: InputMaybe<String_Comparison_Exp>;
  os?: InputMaybe<String_Comparison_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  productName?: InputMaybe<String_Comparison_Exp>;
  productType?: InputMaybe<String_Comparison_Exp>;
  referringDomain?: InputMaybe<String_Comparison_Exp>;
  region?: InputMaybe<String_Comparison_Exp>;
  screenHeight?: InputMaybe<Int_Comparison_Exp>;
  screenWidth?: InputMaybe<Int_Comparison_Exp>;
  url?: InputMaybe<String_Comparison_Exp>;
  viewedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "analytics.product_clicks" */
export enum Analytics_Product_Clicks_Constraint {
  /** unique or primary key constraint on columns "ID" */
  ProductClicksPkey = 'product_clicks_pkey'
}

/** input type for incrementing numeric columns in table "analytics.product_clicks" */
export type Analytics_Product_Clicks_Inc_Input = {
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "analytics.product_clicks" */
export type Analytics_Product_Clicks_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  browser?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  device?: InputMaybe<Scalars['String']['input']>;
  mixpanelDeviceID?: InputMaybe<Scalars['String']['input']>;
  mpInsertID?: InputMaybe<Scalars['String']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  productName?: InputMaybe<Scalars['String']['input']>;
  productType?: InputMaybe<Scalars['String']['input']>;
  referringDomain?: InputMaybe<Scalars['String']['input']>;
  region?: InputMaybe<Scalars['String']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  viewedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Analytics_Product_Clicks_Max_Fields = {
  __typename?: 'analytics_product_clicks_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  browser?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  date?: Maybe<Scalars['date']['output']>;
  device?: Maybe<Scalars['String']['output']>;
  mixpanelDeviceID?: Maybe<Scalars['String']['output']>;
  mpInsertID?: Maybe<Scalars['String']['output']>;
  os?: Maybe<Scalars['String']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  productName?: Maybe<Scalars['String']['output']>;
  productType?: Maybe<Scalars['String']['output']>;
  referringDomain?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  viewedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Analytics_Product_Clicks_Min_Fields = {
  __typename?: 'analytics_product_clicks_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  browser?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  date?: Maybe<Scalars['date']['output']>;
  device?: Maybe<Scalars['String']['output']>;
  mixpanelDeviceID?: Maybe<Scalars['String']['output']>;
  mpInsertID?: Maybe<Scalars['String']['output']>;
  os?: Maybe<Scalars['String']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  productName?: Maybe<Scalars['String']['output']>;
  productType?: Maybe<Scalars['String']['output']>;
  referringDomain?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  viewedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "analytics.product_clicks" */
export type Analytics_Product_Clicks_Mutation_Response = {
  __typename?: 'analytics_product_clicks_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Analytics_Product_Clicks>;
};

/** on_conflict condition type for table "analytics.product_clicks" */
export type Analytics_Product_Clicks_On_Conflict = {
  constraint: Analytics_Product_Clicks_Constraint;
  update_columns?: Array<Analytics_Product_Clicks_Update_Column>;
  where?: InputMaybe<Analytics_Product_Clicks_Bool_Exp>;
};

/** Ordering options when selecting data from "analytics.product_clicks". */
export type Analytics_Product_Clicks_Order_By = {
  ID?: InputMaybe<Order_By>;
  browser?: InputMaybe<Order_By>;
  city?: InputMaybe<Order_By>;
  country?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  date?: InputMaybe<Order_By>;
  device?: InputMaybe<Order_By>;
  mixpanelDeviceID?: InputMaybe<Order_By>;
  mpInsertID?: InputMaybe<Order_By>;
  os?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  productName?: InputMaybe<Order_By>;
  productType?: InputMaybe<Order_By>;
  referringDomain?: InputMaybe<Order_By>;
  region?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  viewedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: analytics.product_clicks */
export type Analytics_Product_Clicks_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "analytics.product_clicks" */
export enum Analytics_Product_Clicks_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Browser = 'browser',
  /** column name */
  City = 'city',
  /** column name */
  Country = 'country',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Date = 'date',
  /** column name */
  Device = 'device',
  /** column name */
  MixpanelDeviceId = 'mixpanelDeviceID',
  /** column name */
  MpInsertId = 'mpInsertID',
  /** column name */
  Os = 'os',
  /** column name */
  ProductId = 'productID',
  /** column name */
  ProductName = 'productName',
  /** column name */
  ProductType = 'productType',
  /** column name */
  ReferringDomain = 'referringDomain',
  /** column name */
  Region = 'region',
  /** column name */
  ScreenHeight = 'screenHeight',
  /** column name */
  ScreenWidth = 'screenWidth',
  /** column name */
  Url = 'url',
  /** column name */
  ViewedAt = 'viewedAt'
}

/** input type for updating data in table "analytics.product_clicks" */
export type Analytics_Product_Clicks_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  browser?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  device?: InputMaybe<Scalars['String']['input']>;
  mixpanelDeviceID?: InputMaybe<Scalars['String']['input']>;
  mpInsertID?: InputMaybe<Scalars['String']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  productName?: InputMaybe<Scalars['String']['input']>;
  productType?: InputMaybe<Scalars['String']['input']>;
  referringDomain?: InputMaybe<Scalars['String']['input']>;
  region?: InputMaybe<Scalars['String']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  viewedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Analytics_Product_Clicks_Stddev_Fields = {
  __typename?: 'analytics_product_clicks_stddev_fields';
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Analytics_Product_Clicks_Stddev_Pop_Fields = {
  __typename?: 'analytics_product_clicks_stddev_pop_fields';
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Analytics_Product_Clicks_Stddev_Samp_Fields = {
  __typename?: 'analytics_product_clicks_stddev_samp_fields';
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "analytics_product_clicks" */
export type Analytics_Product_Clicks_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Analytics_Product_Clicks_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Analytics_Product_Clicks_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  browser?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  device?: InputMaybe<Scalars['String']['input']>;
  mixpanelDeviceID?: InputMaybe<Scalars['String']['input']>;
  mpInsertID?: InputMaybe<Scalars['String']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  productName?: InputMaybe<Scalars['String']['input']>;
  productType?: InputMaybe<Scalars['String']['input']>;
  referringDomain?: InputMaybe<Scalars['String']['input']>;
  region?: InputMaybe<Scalars['String']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  viewedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Analytics_Product_Clicks_Sum_Fields = {
  __typename?: 'analytics_product_clicks_sum_fields';
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "analytics.product_clicks" */
export enum Analytics_Product_Clicks_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Browser = 'browser',
  /** column name */
  City = 'city',
  /** column name */
  Country = 'country',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Date = 'date',
  /** column name */
  Device = 'device',
  /** column name */
  MixpanelDeviceId = 'mixpanelDeviceID',
  /** column name */
  MpInsertId = 'mpInsertID',
  /** column name */
  Os = 'os',
  /** column name */
  ProductId = 'productID',
  /** column name */
  ProductName = 'productName',
  /** column name */
  ProductType = 'productType',
  /** column name */
  ReferringDomain = 'referringDomain',
  /** column name */
  Region = 'region',
  /** column name */
  ScreenHeight = 'screenHeight',
  /** column name */
  ScreenWidth = 'screenWidth',
  /** column name */
  Url = 'url',
  /** column name */
  ViewedAt = 'viewedAt'
}

export type Analytics_Product_Clicks_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Analytics_Product_Clicks_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Analytics_Product_Clicks_Set_Input>;
  /** filter the rows which have to be updated */
  where: Analytics_Product_Clicks_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Analytics_Product_Clicks_Var_Pop_Fields = {
  __typename?: 'analytics_product_clicks_var_pop_fields';
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Analytics_Product_Clicks_Var_Samp_Fields = {
  __typename?: 'analytics_product_clicks_var_samp_fields';
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Analytics_Product_Clicks_Variance_Fields = {
  __typename?: 'analytics_product_clicks_variance_fields';
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "analytics.product_purchases" */
export type Analytics_Product_Purchases = {
  __typename?: 'analytics_product_purchases';
  ID: Scalars['uuid']['output'];
  amount: Scalars['Int']['output'];
  browser: Scalars['String']['output'];
  city: Scalars['String']['output'];
  country: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  creatorID: Scalars['String']['output'];
  date: Scalars['date']['output'];
  device: Scalars['String']['output'];
  isFree: Scalars['Boolean']['output'];
  mixpanelDeviceID: Scalars['String']['output'];
  mpInsertID: Scalars['String']['output'];
  os: Scalars['String']['output'];
  productID: Scalars['uuid']['output'];
  productName: Scalars['String']['output'];
  productType: Scalars['String']['output'];
  referringDomain: Scalars['String']['output'];
  region: Scalars['String']['output'];
  screenHeight: Scalars['Int']['output'];
  screenWidth: Scalars['Int']['output'];
  url: Scalars['String']['output'];
  viewedAt: Scalars['timestamptz']['output'];
};

/** aggregated selection of "analytics.product_purchases" */
export type Analytics_Product_Purchases_Aggregate = {
  __typename?: 'analytics_product_purchases_aggregate';
  aggregate?: Maybe<Analytics_Product_Purchases_Aggregate_Fields>;
  nodes: Array<Analytics_Product_Purchases>;
};

/** aggregate fields of "analytics.product_purchases" */
export type Analytics_Product_Purchases_Aggregate_Fields = {
  __typename?: 'analytics_product_purchases_aggregate_fields';
  avg?: Maybe<Analytics_Product_Purchases_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Analytics_Product_Purchases_Max_Fields>;
  min?: Maybe<Analytics_Product_Purchases_Min_Fields>;
  stddev?: Maybe<Analytics_Product_Purchases_Stddev_Fields>;
  stddev_pop?: Maybe<Analytics_Product_Purchases_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Analytics_Product_Purchases_Stddev_Samp_Fields>;
  sum?: Maybe<Analytics_Product_Purchases_Sum_Fields>;
  var_pop?: Maybe<Analytics_Product_Purchases_Var_Pop_Fields>;
  var_samp?: Maybe<Analytics_Product_Purchases_Var_Samp_Fields>;
  variance?: Maybe<Analytics_Product_Purchases_Variance_Fields>;
};


/** aggregate fields of "analytics.product_purchases" */
export type Analytics_Product_Purchases_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Analytics_Product_Purchases_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Analytics_Product_Purchases_Avg_Fields = {
  __typename?: 'analytics_product_purchases_avg_fields';
  amount?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "analytics.product_purchases". All fields are combined with a logical 'AND'. */
export type Analytics_Product_Purchases_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Analytics_Product_Purchases_Bool_Exp>>;
  _not?: InputMaybe<Analytics_Product_Purchases_Bool_Exp>;
  _or?: InputMaybe<Array<Analytics_Product_Purchases_Bool_Exp>>;
  amount?: InputMaybe<Int_Comparison_Exp>;
  browser?: InputMaybe<String_Comparison_Exp>;
  city?: InputMaybe<String_Comparison_Exp>;
  country?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  date?: InputMaybe<Date_Comparison_Exp>;
  device?: InputMaybe<String_Comparison_Exp>;
  isFree?: InputMaybe<Boolean_Comparison_Exp>;
  mixpanelDeviceID?: InputMaybe<String_Comparison_Exp>;
  mpInsertID?: InputMaybe<String_Comparison_Exp>;
  os?: InputMaybe<String_Comparison_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  productName?: InputMaybe<String_Comparison_Exp>;
  productType?: InputMaybe<String_Comparison_Exp>;
  referringDomain?: InputMaybe<String_Comparison_Exp>;
  region?: InputMaybe<String_Comparison_Exp>;
  screenHeight?: InputMaybe<Int_Comparison_Exp>;
  screenWidth?: InputMaybe<Int_Comparison_Exp>;
  url?: InputMaybe<String_Comparison_Exp>;
  viewedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "analytics.product_purchases" */
export enum Analytics_Product_Purchases_Constraint {
  /** unique or primary key constraint on columns "ID" */
  ProductPurchasesPkey = 'product_purchases_pkey'
}

/** input type for incrementing numeric columns in table "analytics.product_purchases" */
export type Analytics_Product_Purchases_Inc_Input = {
  amount?: InputMaybe<Scalars['Int']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "analytics.product_purchases" */
export type Analytics_Product_Purchases_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['Int']['input']>;
  browser?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  device?: InputMaybe<Scalars['String']['input']>;
  isFree?: InputMaybe<Scalars['Boolean']['input']>;
  mixpanelDeviceID?: InputMaybe<Scalars['String']['input']>;
  mpInsertID?: InputMaybe<Scalars['String']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  productName?: InputMaybe<Scalars['String']['input']>;
  productType?: InputMaybe<Scalars['String']['input']>;
  referringDomain?: InputMaybe<Scalars['String']['input']>;
  region?: InputMaybe<Scalars['String']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  viewedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Analytics_Product_Purchases_Max_Fields = {
  __typename?: 'analytics_product_purchases_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  amount?: Maybe<Scalars['Int']['output']>;
  browser?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  date?: Maybe<Scalars['date']['output']>;
  device?: Maybe<Scalars['String']['output']>;
  mixpanelDeviceID?: Maybe<Scalars['String']['output']>;
  mpInsertID?: Maybe<Scalars['String']['output']>;
  os?: Maybe<Scalars['String']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  productName?: Maybe<Scalars['String']['output']>;
  productType?: Maybe<Scalars['String']['output']>;
  referringDomain?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  viewedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Analytics_Product_Purchases_Min_Fields = {
  __typename?: 'analytics_product_purchases_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  amount?: Maybe<Scalars['Int']['output']>;
  browser?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  date?: Maybe<Scalars['date']['output']>;
  device?: Maybe<Scalars['String']['output']>;
  mixpanelDeviceID?: Maybe<Scalars['String']['output']>;
  mpInsertID?: Maybe<Scalars['String']['output']>;
  os?: Maybe<Scalars['String']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  productName?: Maybe<Scalars['String']['output']>;
  productType?: Maybe<Scalars['String']['output']>;
  referringDomain?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  viewedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "analytics.product_purchases" */
export type Analytics_Product_Purchases_Mutation_Response = {
  __typename?: 'analytics_product_purchases_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Analytics_Product_Purchases>;
};

/** on_conflict condition type for table "analytics.product_purchases" */
export type Analytics_Product_Purchases_On_Conflict = {
  constraint: Analytics_Product_Purchases_Constraint;
  update_columns?: Array<Analytics_Product_Purchases_Update_Column>;
  where?: InputMaybe<Analytics_Product_Purchases_Bool_Exp>;
};

/** Ordering options when selecting data from "analytics.product_purchases". */
export type Analytics_Product_Purchases_Order_By = {
  ID?: InputMaybe<Order_By>;
  amount?: InputMaybe<Order_By>;
  browser?: InputMaybe<Order_By>;
  city?: InputMaybe<Order_By>;
  country?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  date?: InputMaybe<Order_By>;
  device?: InputMaybe<Order_By>;
  isFree?: InputMaybe<Order_By>;
  mixpanelDeviceID?: InputMaybe<Order_By>;
  mpInsertID?: InputMaybe<Order_By>;
  os?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  productName?: InputMaybe<Order_By>;
  productType?: InputMaybe<Order_By>;
  referringDomain?: InputMaybe<Order_By>;
  region?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  viewedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: analytics.product_purchases */
export type Analytics_Product_Purchases_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "analytics.product_purchases" */
export enum Analytics_Product_Purchases_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Amount = 'amount',
  /** column name */
  Browser = 'browser',
  /** column name */
  City = 'city',
  /** column name */
  Country = 'country',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Date = 'date',
  /** column name */
  Device = 'device',
  /** column name */
  IsFree = 'isFree',
  /** column name */
  MixpanelDeviceId = 'mixpanelDeviceID',
  /** column name */
  MpInsertId = 'mpInsertID',
  /** column name */
  Os = 'os',
  /** column name */
  ProductId = 'productID',
  /** column name */
  ProductName = 'productName',
  /** column name */
  ProductType = 'productType',
  /** column name */
  ReferringDomain = 'referringDomain',
  /** column name */
  Region = 'region',
  /** column name */
  ScreenHeight = 'screenHeight',
  /** column name */
  ScreenWidth = 'screenWidth',
  /** column name */
  Url = 'url',
  /** column name */
  ViewedAt = 'viewedAt'
}

/** input type for updating data in table "analytics.product_purchases" */
export type Analytics_Product_Purchases_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['Int']['input']>;
  browser?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  device?: InputMaybe<Scalars['String']['input']>;
  isFree?: InputMaybe<Scalars['Boolean']['input']>;
  mixpanelDeviceID?: InputMaybe<Scalars['String']['input']>;
  mpInsertID?: InputMaybe<Scalars['String']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  productName?: InputMaybe<Scalars['String']['input']>;
  productType?: InputMaybe<Scalars['String']['input']>;
  referringDomain?: InputMaybe<Scalars['String']['input']>;
  region?: InputMaybe<Scalars['String']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  viewedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Analytics_Product_Purchases_Stddev_Fields = {
  __typename?: 'analytics_product_purchases_stddev_fields';
  amount?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Analytics_Product_Purchases_Stddev_Pop_Fields = {
  __typename?: 'analytics_product_purchases_stddev_pop_fields';
  amount?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Analytics_Product_Purchases_Stddev_Samp_Fields = {
  __typename?: 'analytics_product_purchases_stddev_samp_fields';
  amount?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "analytics_product_purchases" */
export type Analytics_Product_Purchases_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Analytics_Product_Purchases_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Analytics_Product_Purchases_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['Int']['input']>;
  browser?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  device?: InputMaybe<Scalars['String']['input']>;
  isFree?: InputMaybe<Scalars['Boolean']['input']>;
  mixpanelDeviceID?: InputMaybe<Scalars['String']['input']>;
  mpInsertID?: InputMaybe<Scalars['String']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  productName?: InputMaybe<Scalars['String']['input']>;
  productType?: InputMaybe<Scalars['String']['input']>;
  referringDomain?: InputMaybe<Scalars['String']['input']>;
  region?: InputMaybe<Scalars['String']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  viewedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Analytics_Product_Purchases_Sum_Fields = {
  __typename?: 'analytics_product_purchases_sum_fields';
  amount?: Maybe<Scalars['Int']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "analytics.product_purchases" */
export enum Analytics_Product_Purchases_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Amount = 'amount',
  /** column name */
  Browser = 'browser',
  /** column name */
  City = 'city',
  /** column name */
  Country = 'country',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Date = 'date',
  /** column name */
  Device = 'device',
  /** column name */
  IsFree = 'isFree',
  /** column name */
  MixpanelDeviceId = 'mixpanelDeviceID',
  /** column name */
  MpInsertId = 'mpInsertID',
  /** column name */
  Os = 'os',
  /** column name */
  ProductId = 'productID',
  /** column name */
  ProductName = 'productName',
  /** column name */
  ProductType = 'productType',
  /** column name */
  ReferringDomain = 'referringDomain',
  /** column name */
  Region = 'region',
  /** column name */
  ScreenHeight = 'screenHeight',
  /** column name */
  ScreenWidth = 'screenWidth',
  /** column name */
  Url = 'url',
  /** column name */
  ViewedAt = 'viewedAt'
}

export type Analytics_Product_Purchases_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Analytics_Product_Purchases_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Analytics_Product_Purchases_Set_Input>;
  /** filter the rows which have to be updated */
  where: Analytics_Product_Purchases_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Analytics_Product_Purchases_Var_Pop_Fields = {
  __typename?: 'analytics_product_purchases_var_pop_fields';
  amount?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Analytics_Product_Purchases_Var_Samp_Fields = {
  __typename?: 'analytics_product_purchases_var_samp_fields';
  amount?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Analytics_Product_Purchases_Variance_Fields = {
  __typename?: 'analytics_product_purchases_variance_fields';
  amount?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "analytics.product_views" */
export type Analytics_Product_Views = {
  __typename?: 'analytics_product_views';
  ID: Scalars['uuid']['output'];
  browser?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['timestamptz']['output'];
  creatorID: Scalars['String']['output'];
  date: Scalars['date']['output'];
  device?: Maybe<Scalars['String']['output']>;
  durationSeconds?: Maybe<Scalars['Int']['output']>;
  ipAddress: Scalars['String']['output'];
  mixpanelDeviceID?: Maybe<Scalars['String']['output']>;
  mpInsertID?: Maybe<Scalars['String']['output']>;
  os?: Maybe<Scalars['String']['output']>;
  productID: Scalars['uuid']['output'];
  productName?: Maybe<Scalars['String']['output']>;
  productType?: Maybe<Scalars['String']['output']>;
  referrer?: Maybe<Scalars['String']['output']>;
  referringDomain?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userAgent: Scalars['String']['output'];
  viewedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregated selection of "analytics.product_views" */
export type Analytics_Product_Views_Aggregate = {
  __typename?: 'analytics_product_views_aggregate';
  aggregate?: Maybe<Analytics_Product_Views_Aggregate_Fields>;
  nodes: Array<Analytics_Product_Views>;
};

export type Analytics_Product_Views_Aggregate_Bool_Exp = {
  count?: InputMaybe<Analytics_Product_Views_Aggregate_Bool_Exp_Count>;
};

export type Analytics_Product_Views_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Analytics_Product_Views_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Analytics_Product_Views_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "analytics.product_views" */
export type Analytics_Product_Views_Aggregate_Fields = {
  __typename?: 'analytics_product_views_aggregate_fields';
  avg?: Maybe<Analytics_Product_Views_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Analytics_Product_Views_Max_Fields>;
  min?: Maybe<Analytics_Product_Views_Min_Fields>;
  stddev?: Maybe<Analytics_Product_Views_Stddev_Fields>;
  stddev_pop?: Maybe<Analytics_Product_Views_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Analytics_Product_Views_Stddev_Samp_Fields>;
  sum?: Maybe<Analytics_Product_Views_Sum_Fields>;
  var_pop?: Maybe<Analytics_Product_Views_Var_Pop_Fields>;
  var_samp?: Maybe<Analytics_Product_Views_Var_Samp_Fields>;
  variance?: Maybe<Analytics_Product_Views_Variance_Fields>;
};


/** aggregate fields of "analytics.product_views" */
export type Analytics_Product_Views_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Analytics_Product_Views_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "analytics.product_views" */
export type Analytics_Product_Views_Aggregate_Order_By = {
  avg?: InputMaybe<Analytics_Product_Views_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Analytics_Product_Views_Max_Order_By>;
  min?: InputMaybe<Analytics_Product_Views_Min_Order_By>;
  stddev?: InputMaybe<Analytics_Product_Views_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Analytics_Product_Views_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Analytics_Product_Views_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Analytics_Product_Views_Sum_Order_By>;
  var_pop?: InputMaybe<Analytics_Product_Views_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Analytics_Product_Views_Var_Samp_Order_By>;
  variance?: InputMaybe<Analytics_Product_Views_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "analytics.product_views" */
export type Analytics_Product_Views_Arr_Rel_Insert_Input = {
  data: Array<Analytics_Product_Views_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Analytics_Product_Views_On_Conflict>;
};

/** aggregate avg on columns */
export type Analytics_Product_Views_Avg_Fields = {
  __typename?: 'analytics_product_views_avg_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "analytics.product_views" */
export type Analytics_Product_Views_Avg_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "analytics.product_views". All fields are combined with a logical 'AND'. */
export type Analytics_Product_Views_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Analytics_Product_Views_Bool_Exp>>;
  _not?: InputMaybe<Analytics_Product_Views_Bool_Exp>;
  _or?: InputMaybe<Array<Analytics_Product_Views_Bool_Exp>>;
  browser?: InputMaybe<String_Comparison_Exp>;
  city?: InputMaybe<String_Comparison_Exp>;
  country?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  date?: InputMaybe<Date_Comparison_Exp>;
  device?: InputMaybe<String_Comparison_Exp>;
  durationSeconds?: InputMaybe<Int_Comparison_Exp>;
  ipAddress?: InputMaybe<String_Comparison_Exp>;
  mixpanelDeviceID?: InputMaybe<String_Comparison_Exp>;
  mpInsertID?: InputMaybe<String_Comparison_Exp>;
  os?: InputMaybe<String_Comparison_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  productName?: InputMaybe<String_Comparison_Exp>;
  productType?: InputMaybe<String_Comparison_Exp>;
  referrer?: InputMaybe<String_Comparison_Exp>;
  referringDomain?: InputMaybe<String_Comparison_Exp>;
  region?: InputMaybe<String_Comparison_Exp>;
  screenHeight?: InputMaybe<Int_Comparison_Exp>;
  screenWidth?: InputMaybe<Int_Comparison_Exp>;
  url?: InputMaybe<String_Comparison_Exp>;
  userAgent?: InputMaybe<String_Comparison_Exp>;
  viewedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "analytics.product_views" */
export enum Analytics_Product_Views_Constraint {
  /** unique or primary key constraint on columns "ID" */
  ProductViewsPkey = 'product_views_pkey'
}

/** input type for incrementing numeric columns in table "analytics.product_views" */
export type Analytics_Product_Views_Inc_Input = {
  durationSeconds?: InputMaybe<Scalars['Int']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "analytics.product_views" */
export type Analytics_Product_Views_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  browser?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  device?: InputMaybe<Scalars['String']['input']>;
  durationSeconds?: InputMaybe<Scalars['Int']['input']>;
  ipAddress?: InputMaybe<Scalars['String']['input']>;
  mixpanelDeviceID?: InputMaybe<Scalars['String']['input']>;
  mpInsertID?: InputMaybe<Scalars['String']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  productName?: InputMaybe<Scalars['String']['input']>;
  productType?: InputMaybe<Scalars['String']['input']>;
  referrer?: InputMaybe<Scalars['String']['input']>;
  referringDomain?: InputMaybe<Scalars['String']['input']>;
  region?: InputMaybe<Scalars['String']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  userAgent?: InputMaybe<Scalars['String']['input']>;
  viewedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Analytics_Product_Views_Max_Fields = {
  __typename?: 'analytics_product_views_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  browser?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  date?: Maybe<Scalars['date']['output']>;
  device?: Maybe<Scalars['String']['output']>;
  durationSeconds?: Maybe<Scalars['Int']['output']>;
  ipAddress?: Maybe<Scalars['String']['output']>;
  mixpanelDeviceID?: Maybe<Scalars['String']['output']>;
  mpInsertID?: Maybe<Scalars['String']['output']>;
  os?: Maybe<Scalars['String']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  productName?: Maybe<Scalars['String']['output']>;
  productType?: Maybe<Scalars['String']['output']>;
  referrer?: Maybe<Scalars['String']['output']>;
  referringDomain?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userAgent?: Maybe<Scalars['String']['output']>;
  viewedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by max() on columns of table "analytics.product_views" */
export type Analytics_Product_Views_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  browser?: InputMaybe<Order_By>;
  city?: InputMaybe<Order_By>;
  country?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  date?: InputMaybe<Order_By>;
  device?: InputMaybe<Order_By>;
  durationSeconds?: InputMaybe<Order_By>;
  ipAddress?: InputMaybe<Order_By>;
  mixpanelDeviceID?: InputMaybe<Order_By>;
  mpInsertID?: InputMaybe<Order_By>;
  os?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  productName?: InputMaybe<Order_By>;
  productType?: InputMaybe<Order_By>;
  referrer?: InputMaybe<Order_By>;
  referringDomain?: InputMaybe<Order_By>;
  region?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  userAgent?: InputMaybe<Order_By>;
  viewedAt?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Analytics_Product_Views_Min_Fields = {
  __typename?: 'analytics_product_views_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  browser?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  date?: Maybe<Scalars['date']['output']>;
  device?: Maybe<Scalars['String']['output']>;
  durationSeconds?: Maybe<Scalars['Int']['output']>;
  ipAddress?: Maybe<Scalars['String']['output']>;
  mixpanelDeviceID?: Maybe<Scalars['String']['output']>;
  mpInsertID?: Maybe<Scalars['String']['output']>;
  os?: Maybe<Scalars['String']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  productName?: Maybe<Scalars['String']['output']>;
  productType?: Maybe<Scalars['String']['output']>;
  referrer?: Maybe<Scalars['String']['output']>;
  referringDomain?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userAgent?: Maybe<Scalars['String']['output']>;
  viewedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by min() on columns of table "analytics.product_views" */
export type Analytics_Product_Views_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  browser?: InputMaybe<Order_By>;
  city?: InputMaybe<Order_By>;
  country?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  date?: InputMaybe<Order_By>;
  device?: InputMaybe<Order_By>;
  durationSeconds?: InputMaybe<Order_By>;
  ipAddress?: InputMaybe<Order_By>;
  mixpanelDeviceID?: InputMaybe<Order_By>;
  mpInsertID?: InputMaybe<Order_By>;
  os?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  productName?: InputMaybe<Order_By>;
  productType?: InputMaybe<Order_By>;
  referrer?: InputMaybe<Order_By>;
  referringDomain?: InputMaybe<Order_By>;
  region?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  userAgent?: InputMaybe<Order_By>;
  viewedAt?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "analytics.product_views" */
export type Analytics_Product_Views_Mutation_Response = {
  __typename?: 'analytics_product_views_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Analytics_Product_Views>;
};

/** on_conflict condition type for table "analytics.product_views" */
export type Analytics_Product_Views_On_Conflict = {
  constraint: Analytics_Product_Views_Constraint;
  update_columns?: Array<Analytics_Product_Views_Update_Column>;
  where?: InputMaybe<Analytics_Product_Views_Bool_Exp>;
};

/** Ordering options when selecting data from "analytics.product_views". */
export type Analytics_Product_Views_Order_By = {
  ID?: InputMaybe<Order_By>;
  browser?: InputMaybe<Order_By>;
  city?: InputMaybe<Order_By>;
  country?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  date?: InputMaybe<Order_By>;
  device?: InputMaybe<Order_By>;
  durationSeconds?: InputMaybe<Order_By>;
  ipAddress?: InputMaybe<Order_By>;
  mixpanelDeviceID?: InputMaybe<Order_By>;
  mpInsertID?: InputMaybe<Order_By>;
  os?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  productName?: InputMaybe<Order_By>;
  productType?: InputMaybe<Order_By>;
  referrer?: InputMaybe<Order_By>;
  referringDomain?: InputMaybe<Order_By>;
  region?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  userAgent?: InputMaybe<Order_By>;
  viewedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: analytics.product_views */
export type Analytics_Product_Views_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "analytics.product_views" */
export enum Analytics_Product_Views_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Browser = 'browser',
  /** column name */
  City = 'city',
  /** column name */
  Country = 'country',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Date = 'date',
  /** column name */
  Device = 'device',
  /** column name */
  DurationSeconds = 'durationSeconds',
  /** column name */
  IpAddress = 'ipAddress',
  /** column name */
  MixpanelDeviceId = 'mixpanelDeviceID',
  /** column name */
  MpInsertId = 'mpInsertID',
  /** column name */
  Os = 'os',
  /** column name */
  ProductId = 'productID',
  /** column name */
  ProductName = 'productName',
  /** column name */
  ProductType = 'productType',
  /** column name */
  Referrer = 'referrer',
  /** column name */
  ReferringDomain = 'referringDomain',
  /** column name */
  Region = 'region',
  /** column name */
  ScreenHeight = 'screenHeight',
  /** column name */
  ScreenWidth = 'screenWidth',
  /** column name */
  Url = 'url',
  /** column name */
  UserAgent = 'userAgent',
  /** column name */
  ViewedAt = 'viewedAt'
}

/** input type for updating data in table "analytics.product_views" */
export type Analytics_Product_Views_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  browser?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  device?: InputMaybe<Scalars['String']['input']>;
  durationSeconds?: InputMaybe<Scalars['Int']['input']>;
  ipAddress?: InputMaybe<Scalars['String']['input']>;
  mixpanelDeviceID?: InputMaybe<Scalars['String']['input']>;
  mpInsertID?: InputMaybe<Scalars['String']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  productName?: InputMaybe<Scalars['String']['input']>;
  productType?: InputMaybe<Scalars['String']['input']>;
  referrer?: InputMaybe<Scalars['String']['input']>;
  referringDomain?: InputMaybe<Scalars['String']['input']>;
  region?: InputMaybe<Scalars['String']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  userAgent?: InputMaybe<Scalars['String']['input']>;
  viewedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Analytics_Product_Views_Stddev_Fields = {
  __typename?: 'analytics_product_views_stddev_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "analytics.product_views" */
export type Analytics_Product_Views_Stddev_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Analytics_Product_Views_Stddev_Pop_Fields = {
  __typename?: 'analytics_product_views_stddev_pop_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "analytics.product_views" */
export type Analytics_Product_Views_Stddev_Pop_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Analytics_Product_Views_Stddev_Samp_Fields = {
  __typename?: 'analytics_product_views_stddev_samp_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "analytics.product_views" */
export type Analytics_Product_Views_Stddev_Samp_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "analytics_product_views" */
export type Analytics_Product_Views_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Analytics_Product_Views_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Analytics_Product_Views_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  browser?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  device?: InputMaybe<Scalars['String']['input']>;
  durationSeconds?: InputMaybe<Scalars['Int']['input']>;
  ipAddress?: InputMaybe<Scalars['String']['input']>;
  mixpanelDeviceID?: InputMaybe<Scalars['String']['input']>;
  mpInsertID?: InputMaybe<Scalars['String']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  productName?: InputMaybe<Scalars['String']['input']>;
  productType?: InputMaybe<Scalars['String']['input']>;
  referrer?: InputMaybe<Scalars['String']['input']>;
  referringDomain?: InputMaybe<Scalars['String']['input']>;
  region?: InputMaybe<Scalars['String']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  userAgent?: InputMaybe<Scalars['String']['input']>;
  viewedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Analytics_Product_Views_Sum_Fields = {
  __typename?: 'analytics_product_views_sum_fields';
  durationSeconds?: Maybe<Scalars['Int']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
};

/** order by sum() on columns of table "analytics.product_views" */
export type Analytics_Product_Views_Sum_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** update columns of table "analytics.product_views" */
export enum Analytics_Product_Views_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Browser = 'browser',
  /** column name */
  City = 'city',
  /** column name */
  Country = 'country',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Date = 'date',
  /** column name */
  Device = 'device',
  /** column name */
  DurationSeconds = 'durationSeconds',
  /** column name */
  IpAddress = 'ipAddress',
  /** column name */
  MixpanelDeviceId = 'mixpanelDeviceID',
  /** column name */
  MpInsertId = 'mpInsertID',
  /** column name */
  Os = 'os',
  /** column name */
  ProductId = 'productID',
  /** column name */
  ProductName = 'productName',
  /** column name */
  ProductType = 'productType',
  /** column name */
  Referrer = 'referrer',
  /** column name */
  ReferringDomain = 'referringDomain',
  /** column name */
  Region = 'region',
  /** column name */
  ScreenHeight = 'screenHeight',
  /** column name */
  ScreenWidth = 'screenWidth',
  /** column name */
  Url = 'url',
  /** column name */
  UserAgent = 'userAgent',
  /** column name */
  ViewedAt = 'viewedAt'
}

export type Analytics_Product_Views_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Analytics_Product_Views_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Analytics_Product_Views_Set_Input>;
  /** filter the rows which have to be updated */
  where: Analytics_Product_Views_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Analytics_Product_Views_Var_Pop_Fields = {
  __typename?: 'analytics_product_views_var_pop_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "analytics.product_views" */
export type Analytics_Product_Views_Var_Pop_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Analytics_Product_Views_Var_Samp_Fields = {
  __typename?: 'analytics_product_views_var_samp_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "analytics.product_views" */
export type Analytics_Product_Views_Var_Samp_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Analytics_Product_Views_Variance_Fields = {
  __typename?: 'analytics_product_views_variance_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "analytics.product_views" */
export type Analytics_Product_Views_Variance_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** columns and relationships of "analytics.store_metrics" */
export type Analytics_Store_Metrics = {
  __typename?: 'analytics_store_metrics';
  ID: Scalars['uuid']['output'];
  clicks?: Maybe<Scalars['Int']['output']>;
  creatorID: Scalars['String']['output'];
  metrics?: Maybe<Scalars['jsonb']['output']>;
  orders?: Maybe<Scalars['Int']['output']>;
  revenues?: Maybe<Scalars['numeric']['output']>;
  storeID: Scalars['uuid']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  views?: Maybe<Scalars['Int']['output']>;
};


/** columns and relationships of "analytics.store_metrics" */
export type Analytics_Store_MetricsMetricsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "analytics.store_metrics" */
export type Analytics_Store_Metrics_Aggregate = {
  __typename?: 'analytics_store_metrics_aggregate';
  aggregate?: Maybe<Analytics_Store_Metrics_Aggregate_Fields>;
  nodes: Array<Analytics_Store_Metrics>;
};

export type Analytics_Store_Metrics_Aggregate_Bool_Exp = {
  count?: InputMaybe<Analytics_Store_Metrics_Aggregate_Bool_Exp_Count>;
};

export type Analytics_Store_Metrics_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Analytics_Store_Metrics_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Analytics_Store_Metrics_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "analytics.store_metrics" */
export type Analytics_Store_Metrics_Aggregate_Fields = {
  __typename?: 'analytics_store_metrics_aggregate_fields';
  avg?: Maybe<Analytics_Store_Metrics_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Analytics_Store_Metrics_Max_Fields>;
  min?: Maybe<Analytics_Store_Metrics_Min_Fields>;
  stddev?: Maybe<Analytics_Store_Metrics_Stddev_Fields>;
  stddev_pop?: Maybe<Analytics_Store_Metrics_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Analytics_Store_Metrics_Stddev_Samp_Fields>;
  sum?: Maybe<Analytics_Store_Metrics_Sum_Fields>;
  var_pop?: Maybe<Analytics_Store_Metrics_Var_Pop_Fields>;
  var_samp?: Maybe<Analytics_Store_Metrics_Var_Samp_Fields>;
  variance?: Maybe<Analytics_Store_Metrics_Variance_Fields>;
};


/** aggregate fields of "analytics.store_metrics" */
export type Analytics_Store_Metrics_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Analytics_Store_Metrics_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Aggregate_Order_By = {
  avg?: InputMaybe<Analytics_Store_Metrics_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Analytics_Store_Metrics_Max_Order_By>;
  min?: InputMaybe<Analytics_Store_Metrics_Min_Order_By>;
  stddev?: InputMaybe<Analytics_Store_Metrics_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Analytics_Store_Metrics_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Analytics_Store_Metrics_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Analytics_Store_Metrics_Sum_Order_By>;
  var_pop?: InputMaybe<Analytics_Store_Metrics_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Analytics_Store_Metrics_Var_Samp_Order_By>;
  variance?: InputMaybe<Analytics_Store_Metrics_Variance_Order_By>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Analytics_Store_Metrics_Append_Input = {
  metrics?: InputMaybe<Scalars['jsonb']['input']>;
};

/** input type for inserting array relation for remote table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Arr_Rel_Insert_Input = {
  data: Array<Analytics_Store_Metrics_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Analytics_Store_Metrics_On_Conflict>;
};

/** aggregate avg on columns */
export type Analytics_Store_Metrics_Avg_Fields = {
  __typename?: 'analytics_store_metrics_avg_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Avg_Order_By = {
  clicks?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "analytics.store_metrics". All fields are combined with a logical 'AND'. */
export type Analytics_Store_Metrics_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Analytics_Store_Metrics_Bool_Exp>>;
  _not?: InputMaybe<Analytics_Store_Metrics_Bool_Exp>;
  _or?: InputMaybe<Array<Analytics_Store_Metrics_Bool_Exp>>;
  clicks?: InputMaybe<Int_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  metrics?: InputMaybe<Jsonb_Comparison_Exp>;
  orders?: InputMaybe<Int_Comparison_Exp>;
  revenues?: InputMaybe<Numeric_Comparison_Exp>;
  storeID?: InputMaybe<Uuid_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  views?: InputMaybe<Int_Comparison_Exp>;
};

/** unique or primary key constraints on table "analytics.store_metrics" */
export enum Analytics_Store_Metrics_Constraint {
  /** unique or primary key constraint on columns "ID" */
  StoreMetricsPkey = 'store_metrics_pkey',
  /** unique or primary key constraint on columns "storeID", "updatedAt" */
  StoreMetricsStoreidDateKey = 'store_metrics_storeid_date_key'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Analytics_Store_Metrics_Delete_At_Path_Input = {
  metrics?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Analytics_Store_Metrics_Delete_Elem_Input = {
  metrics?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Analytics_Store_Metrics_Delete_Key_Input = {
  metrics?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Inc_Input = {
  clicks?: InputMaybe<Scalars['Int']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['numeric']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  clicks?: InputMaybe<Scalars['Int']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  metrics?: InputMaybe<Scalars['jsonb']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['numeric']['input']>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate max on columns */
export type Analytics_Store_Metrics_Max_Fields = {
  __typename?: 'analytics_store_metrics_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  clicks?: Maybe<Scalars['Int']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  orders?: Maybe<Scalars['Int']['output']>;
  revenues?: Maybe<Scalars['numeric']['output']>;
  storeID?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  views?: Maybe<Scalars['Int']['output']>;
};

/** order by max() on columns of table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  clicks?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  storeID?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Analytics_Store_Metrics_Min_Fields = {
  __typename?: 'analytics_store_metrics_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  clicks?: Maybe<Scalars['Int']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  orders?: Maybe<Scalars['Int']['output']>;
  revenues?: Maybe<Scalars['numeric']['output']>;
  storeID?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  views?: Maybe<Scalars['Int']['output']>;
};

/** order by min() on columns of table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  clicks?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  storeID?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Mutation_Response = {
  __typename?: 'analytics_store_metrics_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Analytics_Store_Metrics>;
};

/** on_conflict condition type for table "analytics.store_metrics" */
export type Analytics_Store_Metrics_On_Conflict = {
  constraint: Analytics_Store_Metrics_Constraint;
  update_columns?: Array<Analytics_Store_Metrics_Update_Column>;
  where?: InputMaybe<Analytics_Store_Metrics_Bool_Exp>;
};

/** Ordering options when selecting data from "analytics.store_metrics". */
export type Analytics_Store_Metrics_Order_By = {
  ID?: InputMaybe<Order_By>;
  clicks?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  metrics?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  storeID?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
};

/** primary key columns input for table: analytics.store_metrics */
export type Analytics_Store_Metrics_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Analytics_Store_Metrics_Prepend_Input = {
  metrics?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "analytics.store_metrics" */
export enum Analytics_Store_Metrics_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Clicks = 'clicks',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Metrics = 'metrics',
  /** column name */
  Orders = 'orders',
  /** column name */
  Revenues = 'revenues',
  /** column name */
  StoreId = 'storeID',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  Views = 'views'
}

/** input type for updating data in table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  clicks?: InputMaybe<Scalars['Int']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  metrics?: InputMaybe<Scalars['jsonb']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['numeric']['input']>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate stddev on columns */
export type Analytics_Store_Metrics_Stddev_Fields = {
  __typename?: 'analytics_store_metrics_stddev_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Stddev_Order_By = {
  clicks?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Analytics_Store_Metrics_Stddev_Pop_Fields = {
  __typename?: 'analytics_store_metrics_stddev_pop_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Stddev_Pop_Order_By = {
  clicks?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Analytics_Store_Metrics_Stddev_Samp_Fields = {
  __typename?: 'analytics_store_metrics_stddev_samp_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Stddev_Samp_Order_By = {
  clicks?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "analytics_store_metrics" */
export type Analytics_Store_Metrics_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Analytics_Store_Metrics_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Analytics_Store_Metrics_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  clicks?: InputMaybe<Scalars['Int']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  metrics?: InputMaybe<Scalars['jsonb']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['numeric']['input']>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
};

/** aggregate sum on columns */
export type Analytics_Store_Metrics_Sum_Fields = {
  __typename?: 'analytics_store_metrics_sum_fields';
  clicks?: Maybe<Scalars['Int']['output']>;
  orders?: Maybe<Scalars['Int']['output']>;
  revenues?: Maybe<Scalars['numeric']['output']>;
  views?: Maybe<Scalars['Int']['output']>;
};

/** order by sum() on columns of table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Sum_Order_By = {
  clicks?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
};

/** update columns of table "analytics.store_metrics" */
export enum Analytics_Store_Metrics_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Clicks = 'clicks',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Metrics = 'metrics',
  /** column name */
  Orders = 'orders',
  /** column name */
  Revenues = 'revenues',
  /** column name */
  StoreId = 'storeID',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  Views = 'views'
}

export type Analytics_Store_Metrics_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Analytics_Store_Metrics_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Analytics_Store_Metrics_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Analytics_Store_Metrics_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Analytics_Store_Metrics_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Analytics_Store_Metrics_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Analytics_Store_Metrics_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Analytics_Store_Metrics_Set_Input>;
  /** filter the rows which have to be updated */
  where: Analytics_Store_Metrics_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Analytics_Store_Metrics_Var_Pop_Fields = {
  __typename?: 'analytics_store_metrics_var_pop_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Var_Pop_Order_By = {
  clicks?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Analytics_Store_Metrics_Var_Samp_Fields = {
  __typename?: 'analytics_store_metrics_var_samp_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Var_Samp_Order_By = {
  clicks?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Analytics_Store_Metrics_Variance_Fields = {
  __typename?: 'analytics_store_metrics_variance_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "analytics.store_metrics" */
export type Analytics_Store_Metrics_Variance_Order_By = {
  clicks?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
};

/** columns and relationships of "analytics.store_views" */
export type Analytics_Store_Views = {
  __typename?: 'analytics_store_views';
  ID: Scalars['uuid']['output'];
  browser?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  creatorID: Scalars['String']['output'];
  date: Scalars['date']['output'];
  device?: Maybe<Scalars['String']['output']>;
  durationSeconds?: Maybe<Scalars['Int']['output']>;
  ipAddress: Scalars['String']['output'];
  mixpanelDeviceID?: Maybe<Scalars['String']['output']>;
  mpInsertID?: Maybe<Scalars['String']['output']>;
  os?: Maybe<Scalars['String']['output']>;
  referrer?: Maybe<Scalars['String']['output']>;
  referringDomain?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
  storeID: Scalars['uuid']['output'];
  url?: Maybe<Scalars['String']['output']>;
  userAgent: Scalars['String']['output'];
  viewedAt: Scalars['timestamptz']['output'];
};

/** aggregated selection of "analytics.store_views" */
export type Analytics_Store_Views_Aggregate = {
  __typename?: 'analytics_store_views_aggregate';
  aggregate?: Maybe<Analytics_Store_Views_Aggregate_Fields>;
  nodes: Array<Analytics_Store_Views>;
};

export type Analytics_Store_Views_Aggregate_Bool_Exp = {
  count?: InputMaybe<Analytics_Store_Views_Aggregate_Bool_Exp_Count>;
};

export type Analytics_Store_Views_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Analytics_Store_Views_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Analytics_Store_Views_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "analytics.store_views" */
export type Analytics_Store_Views_Aggregate_Fields = {
  __typename?: 'analytics_store_views_aggregate_fields';
  avg?: Maybe<Analytics_Store_Views_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Analytics_Store_Views_Max_Fields>;
  min?: Maybe<Analytics_Store_Views_Min_Fields>;
  stddev?: Maybe<Analytics_Store_Views_Stddev_Fields>;
  stddev_pop?: Maybe<Analytics_Store_Views_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Analytics_Store_Views_Stddev_Samp_Fields>;
  sum?: Maybe<Analytics_Store_Views_Sum_Fields>;
  var_pop?: Maybe<Analytics_Store_Views_Var_Pop_Fields>;
  var_samp?: Maybe<Analytics_Store_Views_Var_Samp_Fields>;
  variance?: Maybe<Analytics_Store_Views_Variance_Fields>;
};


/** aggregate fields of "analytics.store_views" */
export type Analytics_Store_Views_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Analytics_Store_Views_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "analytics.store_views" */
export type Analytics_Store_Views_Aggregate_Order_By = {
  avg?: InputMaybe<Analytics_Store_Views_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Analytics_Store_Views_Max_Order_By>;
  min?: InputMaybe<Analytics_Store_Views_Min_Order_By>;
  stddev?: InputMaybe<Analytics_Store_Views_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Analytics_Store_Views_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Analytics_Store_Views_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Analytics_Store_Views_Sum_Order_By>;
  var_pop?: InputMaybe<Analytics_Store_Views_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Analytics_Store_Views_Var_Samp_Order_By>;
  variance?: InputMaybe<Analytics_Store_Views_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "analytics.store_views" */
export type Analytics_Store_Views_Arr_Rel_Insert_Input = {
  data: Array<Analytics_Store_Views_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Analytics_Store_Views_On_Conflict>;
};

/** aggregate avg on columns */
export type Analytics_Store_Views_Avg_Fields = {
  __typename?: 'analytics_store_views_avg_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "analytics.store_views" */
export type Analytics_Store_Views_Avg_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "analytics.store_views". All fields are combined with a logical 'AND'. */
export type Analytics_Store_Views_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Analytics_Store_Views_Bool_Exp>>;
  _not?: InputMaybe<Analytics_Store_Views_Bool_Exp>;
  _or?: InputMaybe<Array<Analytics_Store_Views_Bool_Exp>>;
  browser?: InputMaybe<String_Comparison_Exp>;
  city?: InputMaybe<String_Comparison_Exp>;
  country?: InputMaybe<String_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  date?: InputMaybe<Date_Comparison_Exp>;
  device?: InputMaybe<String_Comparison_Exp>;
  durationSeconds?: InputMaybe<Int_Comparison_Exp>;
  ipAddress?: InputMaybe<String_Comparison_Exp>;
  mixpanelDeviceID?: InputMaybe<String_Comparison_Exp>;
  mpInsertID?: InputMaybe<String_Comparison_Exp>;
  os?: InputMaybe<String_Comparison_Exp>;
  referrer?: InputMaybe<String_Comparison_Exp>;
  referringDomain?: InputMaybe<String_Comparison_Exp>;
  region?: InputMaybe<String_Comparison_Exp>;
  screenHeight?: InputMaybe<Int_Comparison_Exp>;
  screenWidth?: InputMaybe<Int_Comparison_Exp>;
  storeID?: InputMaybe<Uuid_Comparison_Exp>;
  url?: InputMaybe<String_Comparison_Exp>;
  userAgent?: InputMaybe<String_Comparison_Exp>;
  viewedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "analytics.store_views" */
export enum Analytics_Store_Views_Constraint {
  /** unique or primary key constraint on columns "ID" */
  StoreViewsPkey = 'store_views_pkey'
}

/** input type for incrementing numeric columns in table "analytics.store_views" */
export type Analytics_Store_Views_Inc_Input = {
  durationSeconds?: InputMaybe<Scalars['Int']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "analytics.store_views" */
export type Analytics_Store_Views_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  browser?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  device?: InputMaybe<Scalars['String']['input']>;
  durationSeconds?: InputMaybe<Scalars['Int']['input']>;
  ipAddress?: InputMaybe<Scalars['String']['input']>;
  mixpanelDeviceID?: InputMaybe<Scalars['String']['input']>;
  mpInsertID?: InputMaybe<Scalars['String']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  referrer?: InputMaybe<Scalars['String']['input']>;
  referringDomain?: InputMaybe<Scalars['String']['input']>;
  region?: InputMaybe<Scalars['String']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  userAgent?: InputMaybe<Scalars['String']['input']>;
  viewedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Analytics_Store_Views_Max_Fields = {
  __typename?: 'analytics_store_views_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  browser?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  date?: Maybe<Scalars['date']['output']>;
  device?: Maybe<Scalars['String']['output']>;
  durationSeconds?: Maybe<Scalars['Int']['output']>;
  ipAddress?: Maybe<Scalars['String']['output']>;
  mixpanelDeviceID?: Maybe<Scalars['String']['output']>;
  mpInsertID?: Maybe<Scalars['String']['output']>;
  os?: Maybe<Scalars['String']['output']>;
  referrer?: Maybe<Scalars['String']['output']>;
  referringDomain?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
  storeID?: Maybe<Scalars['uuid']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userAgent?: Maybe<Scalars['String']['output']>;
  viewedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by max() on columns of table "analytics.store_views" */
export type Analytics_Store_Views_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  browser?: InputMaybe<Order_By>;
  city?: InputMaybe<Order_By>;
  country?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  date?: InputMaybe<Order_By>;
  device?: InputMaybe<Order_By>;
  durationSeconds?: InputMaybe<Order_By>;
  ipAddress?: InputMaybe<Order_By>;
  mixpanelDeviceID?: InputMaybe<Order_By>;
  mpInsertID?: InputMaybe<Order_By>;
  os?: InputMaybe<Order_By>;
  referrer?: InputMaybe<Order_By>;
  referringDomain?: InputMaybe<Order_By>;
  region?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
  storeID?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  userAgent?: InputMaybe<Order_By>;
  viewedAt?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Analytics_Store_Views_Min_Fields = {
  __typename?: 'analytics_store_views_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  browser?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  date?: Maybe<Scalars['date']['output']>;
  device?: Maybe<Scalars['String']['output']>;
  durationSeconds?: Maybe<Scalars['Int']['output']>;
  ipAddress?: Maybe<Scalars['String']['output']>;
  mixpanelDeviceID?: Maybe<Scalars['String']['output']>;
  mpInsertID?: Maybe<Scalars['String']['output']>;
  os?: Maybe<Scalars['String']['output']>;
  referrer?: Maybe<Scalars['String']['output']>;
  referringDomain?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
  storeID?: Maybe<Scalars['uuid']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userAgent?: Maybe<Scalars['String']['output']>;
  viewedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by min() on columns of table "analytics.store_views" */
export type Analytics_Store_Views_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  browser?: InputMaybe<Order_By>;
  city?: InputMaybe<Order_By>;
  country?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  date?: InputMaybe<Order_By>;
  device?: InputMaybe<Order_By>;
  durationSeconds?: InputMaybe<Order_By>;
  ipAddress?: InputMaybe<Order_By>;
  mixpanelDeviceID?: InputMaybe<Order_By>;
  mpInsertID?: InputMaybe<Order_By>;
  os?: InputMaybe<Order_By>;
  referrer?: InputMaybe<Order_By>;
  referringDomain?: InputMaybe<Order_By>;
  region?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
  storeID?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  userAgent?: InputMaybe<Order_By>;
  viewedAt?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "analytics.store_views" */
export type Analytics_Store_Views_Mutation_Response = {
  __typename?: 'analytics_store_views_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Analytics_Store_Views>;
};

/** on_conflict condition type for table "analytics.store_views" */
export type Analytics_Store_Views_On_Conflict = {
  constraint: Analytics_Store_Views_Constraint;
  update_columns?: Array<Analytics_Store_Views_Update_Column>;
  where?: InputMaybe<Analytics_Store_Views_Bool_Exp>;
};

/** Ordering options when selecting data from "analytics.store_views". */
export type Analytics_Store_Views_Order_By = {
  ID?: InputMaybe<Order_By>;
  browser?: InputMaybe<Order_By>;
  city?: InputMaybe<Order_By>;
  country?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  date?: InputMaybe<Order_By>;
  device?: InputMaybe<Order_By>;
  durationSeconds?: InputMaybe<Order_By>;
  ipAddress?: InputMaybe<Order_By>;
  mixpanelDeviceID?: InputMaybe<Order_By>;
  mpInsertID?: InputMaybe<Order_By>;
  os?: InputMaybe<Order_By>;
  referrer?: InputMaybe<Order_By>;
  referringDomain?: InputMaybe<Order_By>;
  region?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
  storeID?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  userAgent?: InputMaybe<Order_By>;
  viewedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: analytics.store_views */
export type Analytics_Store_Views_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "analytics.store_views" */
export enum Analytics_Store_Views_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Browser = 'browser',
  /** column name */
  City = 'city',
  /** column name */
  Country = 'country',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Date = 'date',
  /** column name */
  Device = 'device',
  /** column name */
  DurationSeconds = 'durationSeconds',
  /** column name */
  IpAddress = 'ipAddress',
  /** column name */
  MixpanelDeviceId = 'mixpanelDeviceID',
  /** column name */
  MpInsertId = 'mpInsertID',
  /** column name */
  Os = 'os',
  /** column name */
  Referrer = 'referrer',
  /** column name */
  ReferringDomain = 'referringDomain',
  /** column name */
  Region = 'region',
  /** column name */
  ScreenHeight = 'screenHeight',
  /** column name */
  ScreenWidth = 'screenWidth',
  /** column name */
  StoreId = 'storeID',
  /** column name */
  Url = 'url',
  /** column name */
  UserAgent = 'userAgent',
  /** column name */
  ViewedAt = 'viewedAt'
}

/** input type for updating data in table "analytics.store_views" */
export type Analytics_Store_Views_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  browser?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  device?: InputMaybe<Scalars['String']['input']>;
  durationSeconds?: InputMaybe<Scalars['Int']['input']>;
  ipAddress?: InputMaybe<Scalars['String']['input']>;
  mixpanelDeviceID?: InputMaybe<Scalars['String']['input']>;
  mpInsertID?: InputMaybe<Scalars['String']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  referrer?: InputMaybe<Scalars['String']['input']>;
  referringDomain?: InputMaybe<Scalars['String']['input']>;
  region?: InputMaybe<Scalars['String']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  userAgent?: InputMaybe<Scalars['String']['input']>;
  viewedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Analytics_Store_Views_Stddev_Fields = {
  __typename?: 'analytics_store_views_stddev_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "analytics.store_views" */
export type Analytics_Store_Views_Stddev_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Analytics_Store_Views_Stddev_Pop_Fields = {
  __typename?: 'analytics_store_views_stddev_pop_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "analytics.store_views" */
export type Analytics_Store_Views_Stddev_Pop_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Analytics_Store_Views_Stddev_Samp_Fields = {
  __typename?: 'analytics_store_views_stddev_samp_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "analytics.store_views" */
export type Analytics_Store_Views_Stddev_Samp_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "analytics_store_views" */
export type Analytics_Store_Views_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Analytics_Store_Views_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Analytics_Store_Views_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  browser?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  device?: InputMaybe<Scalars['String']['input']>;
  durationSeconds?: InputMaybe<Scalars['Int']['input']>;
  ipAddress?: InputMaybe<Scalars['String']['input']>;
  mixpanelDeviceID?: InputMaybe<Scalars['String']['input']>;
  mpInsertID?: InputMaybe<Scalars['String']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  referrer?: InputMaybe<Scalars['String']['input']>;
  referringDomain?: InputMaybe<Scalars['String']['input']>;
  region?: InputMaybe<Scalars['String']['input']>;
  screenHeight?: InputMaybe<Scalars['Int']['input']>;
  screenWidth?: InputMaybe<Scalars['Int']['input']>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  userAgent?: InputMaybe<Scalars['String']['input']>;
  viewedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Analytics_Store_Views_Sum_Fields = {
  __typename?: 'analytics_store_views_sum_fields';
  durationSeconds?: Maybe<Scalars['Int']['output']>;
  screenHeight?: Maybe<Scalars['Int']['output']>;
  screenWidth?: Maybe<Scalars['Int']['output']>;
};

/** order by sum() on columns of table "analytics.store_views" */
export type Analytics_Store_Views_Sum_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** update columns of table "analytics.store_views" */
export enum Analytics_Store_Views_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Browser = 'browser',
  /** column name */
  City = 'city',
  /** column name */
  Country = 'country',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Date = 'date',
  /** column name */
  Device = 'device',
  /** column name */
  DurationSeconds = 'durationSeconds',
  /** column name */
  IpAddress = 'ipAddress',
  /** column name */
  MixpanelDeviceId = 'mixpanelDeviceID',
  /** column name */
  MpInsertId = 'mpInsertID',
  /** column name */
  Os = 'os',
  /** column name */
  Referrer = 'referrer',
  /** column name */
  ReferringDomain = 'referringDomain',
  /** column name */
  Region = 'region',
  /** column name */
  ScreenHeight = 'screenHeight',
  /** column name */
  ScreenWidth = 'screenWidth',
  /** column name */
  StoreId = 'storeID',
  /** column name */
  Url = 'url',
  /** column name */
  UserAgent = 'userAgent',
  /** column name */
  ViewedAt = 'viewedAt'
}

export type Analytics_Store_Views_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Analytics_Store_Views_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Analytics_Store_Views_Set_Input>;
  /** filter the rows which have to be updated */
  where: Analytics_Store_Views_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Analytics_Store_Views_Var_Pop_Fields = {
  __typename?: 'analytics_store_views_var_pop_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "analytics.store_views" */
export type Analytics_Store_Views_Var_Pop_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Analytics_Store_Views_Var_Samp_Fields = {
  __typename?: 'analytics_store_views_var_samp_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "analytics.store_views" */
export type Analytics_Store_Views_Var_Samp_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Analytics_Store_Views_Variance_Fields = {
  __typename?: 'analytics_store_views_variance_fields';
  durationSeconds?: Maybe<Scalars['Float']['output']>;
  screenHeight?: Maybe<Scalars['Float']['output']>;
  screenWidth?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "analytics.store_views" */
export type Analytics_Store_Views_Variance_Order_By = {
  durationSeconds?: InputMaybe<Order_By>;
  screenHeight?: InputMaybe<Order_By>;
  screenWidth?: InputMaybe<Order_By>;
};

/** columns and relationships of "analytics.weekly_store_metrics" */
export type Analytics_Weekly_Store_Metrics = {
  __typename?: 'analytics_weekly_store_metrics';
  ID: Scalars['uuid']['output'];
  clicks: Scalars['Int']['output'];
  createdAt: Scalars['timestamptz']['output'];
  creatorID: Scalars['String']['output'];
  orders: Scalars['Int']['output'];
  revenues: Scalars['numeric']['output'];
  views: Scalars['Int']['output'];
  weekNumber: Scalars['Int']['output'];
  weekStartDate: Scalars['timestamptz']['output'];
};

/** aggregated selection of "analytics.weekly_store_metrics" */
export type Analytics_Weekly_Store_Metrics_Aggregate = {
  __typename?: 'analytics_weekly_store_metrics_aggregate';
  aggregate?: Maybe<Analytics_Weekly_Store_Metrics_Aggregate_Fields>;
  nodes: Array<Analytics_Weekly_Store_Metrics>;
};

/** aggregate fields of "analytics.weekly_store_metrics" */
export type Analytics_Weekly_Store_Metrics_Aggregate_Fields = {
  __typename?: 'analytics_weekly_store_metrics_aggregate_fields';
  avg?: Maybe<Analytics_Weekly_Store_Metrics_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Analytics_Weekly_Store_Metrics_Max_Fields>;
  min?: Maybe<Analytics_Weekly_Store_Metrics_Min_Fields>;
  stddev?: Maybe<Analytics_Weekly_Store_Metrics_Stddev_Fields>;
  stddev_pop?: Maybe<Analytics_Weekly_Store_Metrics_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Analytics_Weekly_Store_Metrics_Stddev_Samp_Fields>;
  sum?: Maybe<Analytics_Weekly_Store_Metrics_Sum_Fields>;
  var_pop?: Maybe<Analytics_Weekly_Store_Metrics_Var_Pop_Fields>;
  var_samp?: Maybe<Analytics_Weekly_Store_Metrics_Var_Samp_Fields>;
  variance?: Maybe<Analytics_Weekly_Store_Metrics_Variance_Fields>;
};


/** aggregate fields of "analytics.weekly_store_metrics" */
export type Analytics_Weekly_Store_Metrics_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Analytics_Weekly_Store_Metrics_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Analytics_Weekly_Store_Metrics_Avg_Fields = {
  __typename?: 'analytics_weekly_store_metrics_avg_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  weekNumber?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "analytics.weekly_store_metrics". All fields are combined with a logical 'AND'. */
export type Analytics_Weekly_Store_Metrics_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Analytics_Weekly_Store_Metrics_Bool_Exp>>;
  _not?: InputMaybe<Analytics_Weekly_Store_Metrics_Bool_Exp>;
  _or?: InputMaybe<Array<Analytics_Weekly_Store_Metrics_Bool_Exp>>;
  clicks?: InputMaybe<Int_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  orders?: InputMaybe<Int_Comparison_Exp>;
  revenues?: InputMaybe<Numeric_Comparison_Exp>;
  views?: InputMaybe<Int_Comparison_Exp>;
  weekNumber?: InputMaybe<Int_Comparison_Exp>;
  weekStartDate?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "analytics.weekly_store_metrics" */
export enum Analytics_Weekly_Store_Metrics_Constraint {
  /** unique or primary key constraint on columns "ID" */
  WeeklyStoreMetricsIdKey = 'weekly_store_metrics_ID_key',
  /** unique or primary key constraint on columns "creatorID", "ID" */
  WeeklyStoreMetricsPkey = 'weekly_store_metrics_pkey'
}

/** input type for incrementing numeric columns in table "analytics.weekly_store_metrics" */
export type Analytics_Weekly_Store_Metrics_Inc_Input = {
  clicks?: InputMaybe<Scalars['Int']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['numeric']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
  weekNumber?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "analytics.weekly_store_metrics" */
export type Analytics_Weekly_Store_Metrics_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  clicks?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['numeric']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
  weekNumber?: InputMaybe<Scalars['Int']['input']>;
  weekStartDate?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Analytics_Weekly_Store_Metrics_Max_Fields = {
  __typename?: 'analytics_weekly_store_metrics_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  clicks?: Maybe<Scalars['Int']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  orders?: Maybe<Scalars['Int']['output']>;
  revenues?: Maybe<Scalars['numeric']['output']>;
  views?: Maybe<Scalars['Int']['output']>;
  weekNumber?: Maybe<Scalars['Int']['output']>;
  weekStartDate?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Analytics_Weekly_Store_Metrics_Min_Fields = {
  __typename?: 'analytics_weekly_store_metrics_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  clicks?: Maybe<Scalars['Int']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  orders?: Maybe<Scalars['Int']['output']>;
  revenues?: Maybe<Scalars['numeric']['output']>;
  views?: Maybe<Scalars['Int']['output']>;
  weekNumber?: Maybe<Scalars['Int']['output']>;
  weekStartDate?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "analytics.weekly_store_metrics" */
export type Analytics_Weekly_Store_Metrics_Mutation_Response = {
  __typename?: 'analytics_weekly_store_metrics_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Analytics_Weekly_Store_Metrics>;
};

/** on_conflict condition type for table "analytics.weekly_store_metrics" */
export type Analytics_Weekly_Store_Metrics_On_Conflict = {
  constraint: Analytics_Weekly_Store_Metrics_Constraint;
  update_columns?: Array<Analytics_Weekly_Store_Metrics_Update_Column>;
  where?: InputMaybe<Analytics_Weekly_Store_Metrics_Bool_Exp>;
};

/** Ordering options when selecting data from "analytics.weekly_store_metrics". */
export type Analytics_Weekly_Store_Metrics_Order_By = {
  ID?: InputMaybe<Order_By>;
  clicks?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  orders?: InputMaybe<Order_By>;
  revenues?: InputMaybe<Order_By>;
  views?: InputMaybe<Order_By>;
  weekNumber?: InputMaybe<Order_By>;
  weekStartDate?: InputMaybe<Order_By>;
};

/** primary key columns input for table: analytics.weekly_store_metrics */
export type Analytics_Weekly_Store_Metrics_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
  creatorID: Scalars['String']['input'];
};

/** select columns of table "analytics.weekly_store_metrics" */
export enum Analytics_Weekly_Store_Metrics_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Clicks = 'clicks',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Orders = 'orders',
  /** column name */
  Revenues = 'revenues',
  /** column name */
  Views = 'views',
  /** column name */
  WeekNumber = 'weekNumber',
  /** column name */
  WeekStartDate = 'weekStartDate'
}

/** input type for updating data in table "analytics.weekly_store_metrics" */
export type Analytics_Weekly_Store_Metrics_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  clicks?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['numeric']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
  weekNumber?: InputMaybe<Scalars['Int']['input']>;
  weekStartDate?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Analytics_Weekly_Store_Metrics_Stddev_Fields = {
  __typename?: 'analytics_weekly_store_metrics_stddev_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  weekNumber?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Analytics_Weekly_Store_Metrics_Stddev_Pop_Fields = {
  __typename?: 'analytics_weekly_store_metrics_stddev_pop_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  weekNumber?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Analytics_Weekly_Store_Metrics_Stddev_Samp_Fields = {
  __typename?: 'analytics_weekly_store_metrics_stddev_samp_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  weekNumber?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "analytics_weekly_store_metrics" */
export type Analytics_Weekly_Store_Metrics_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Analytics_Weekly_Store_Metrics_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Analytics_Weekly_Store_Metrics_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  clicks?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  orders?: InputMaybe<Scalars['Int']['input']>;
  revenues?: InputMaybe<Scalars['numeric']['input']>;
  views?: InputMaybe<Scalars['Int']['input']>;
  weekNumber?: InputMaybe<Scalars['Int']['input']>;
  weekStartDate?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Analytics_Weekly_Store_Metrics_Sum_Fields = {
  __typename?: 'analytics_weekly_store_metrics_sum_fields';
  clicks?: Maybe<Scalars['Int']['output']>;
  orders?: Maybe<Scalars['Int']['output']>;
  revenues?: Maybe<Scalars['numeric']['output']>;
  views?: Maybe<Scalars['Int']['output']>;
  weekNumber?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "analytics.weekly_store_metrics" */
export enum Analytics_Weekly_Store_Metrics_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Clicks = 'clicks',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Orders = 'orders',
  /** column name */
  Revenues = 'revenues',
  /** column name */
  Views = 'views',
  /** column name */
  WeekNumber = 'weekNumber',
  /** column name */
  WeekStartDate = 'weekStartDate'
}

export type Analytics_Weekly_Store_Metrics_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Analytics_Weekly_Store_Metrics_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Analytics_Weekly_Store_Metrics_Set_Input>;
  /** filter the rows which have to be updated */
  where: Analytics_Weekly_Store_Metrics_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Analytics_Weekly_Store_Metrics_Var_Pop_Fields = {
  __typename?: 'analytics_weekly_store_metrics_var_pop_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  weekNumber?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Analytics_Weekly_Store_Metrics_Var_Samp_Fields = {
  __typename?: 'analytics_weekly_store_metrics_var_samp_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  weekNumber?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Analytics_Weekly_Store_Metrics_Variance_Fields = {
  __typename?: 'analytics_weekly_store_metrics_variance_fields';
  clicks?: Maybe<Scalars['Float']['output']>;
  orders?: Maybe<Scalars['Float']['output']>;
  revenues?: Maybe<Scalars['Float']['output']>;
  views?: Maybe<Scalars['Float']['output']>;
  weekNumber?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to compare columns of type "bigint". All fields are combined with logical 'AND'. */
export type Bigint_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['bigint']['input']>;
  _gt?: InputMaybe<Scalars['bigint']['input']>;
  _gte?: InputMaybe<Scalars['bigint']['input']>;
  _in?: InputMaybe<Array<Scalars['bigint']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['bigint']['input']>;
  _lte?: InputMaybe<Scalars['bigint']['input']>;
  _neq?: InputMaybe<Scalars['bigint']['input']>;
  _nin?: InputMaybe<Array<Scalars['bigint']['input']>>;
};

/** columns and relationships of "calendar.availability" */
export type Calendar_Availability = {
  __typename?: 'calendar_availability';
  availabilityJson: Scalars['jsonb']['output'];
  createdAt: Scalars['timestamptz']['output'];
  endDate: Scalars['timestamptz']['output'];
  /** An object relationship */
  product: Store_Products;
  productID: Scalars['uuid']['output'];
  rrulePattern?: Maybe<Scalars['String']['output']>;
  slotDuration: Scalars['Int']['output'];
  startDate: Scalars['timestamptz']['output'];
  timezone?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};


/** columns and relationships of "calendar.availability" */
export type Calendar_AvailabilityAvailabilityJsonArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "calendar.availability" */
export type Calendar_Availability_Aggregate = {
  __typename?: 'calendar_availability_aggregate';
  aggregate?: Maybe<Calendar_Availability_Aggregate_Fields>;
  nodes: Array<Calendar_Availability>;
};

/** aggregate fields of "calendar.availability" */
export type Calendar_Availability_Aggregate_Fields = {
  __typename?: 'calendar_availability_aggregate_fields';
  avg?: Maybe<Calendar_Availability_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Calendar_Availability_Max_Fields>;
  min?: Maybe<Calendar_Availability_Min_Fields>;
  stddev?: Maybe<Calendar_Availability_Stddev_Fields>;
  stddev_pop?: Maybe<Calendar_Availability_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Calendar_Availability_Stddev_Samp_Fields>;
  sum?: Maybe<Calendar_Availability_Sum_Fields>;
  var_pop?: Maybe<Calendar_Availability_Var_Pop_Fields>;
  var_samp?: Maybe<Calendar_Availability_Var_Samp_Fields>;
  variance?: Maybe<Calendar_Availability_Variance_Fields>;
};


/** aggregate fields of "calendar.availability" */
export type Calendar_Availability_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Calendar_Availability_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Calendar_Availability_Append_Input = {
  availabilityJson?: InputMaybe<Scalars['jsonb']['input']>;
};

/** aggregate avg on columns */
export type Calendar_Availability_Avg_Fields = {
  __typename?: 'calendar_availability_avg_fields';
  slotDuration?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "calendar.availability". All fields are combined with a logical 'AND'. */
export type Calendar_Availability_Bool_Exp = {
  _and?: InputMaybe<Array<Calendar_Availability_Bool_Exp>>;
  _not?: InputMaybe<Calendar_Availability_Bool_Exp>;
  _or?: InputMaybe<Array<Calendar_Availability_Bool_Exp>>;
  availabilityJson?: InputMaybe<Jsonb_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  endDate?: InputMaybe<Timestamptz_Comparison_Exp>;
  product?: InputMaybe<Store_Products_Bool_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  rrulePattern?: InputMaybe<String_Comparison_Exp>;
  slotDuration?: InputMaybe<Int_Comparison_Exp>;
  startDate?: InputMaybe<Timestamptz_Comparison_Exp>;
  timezone?: InputMaybe<String_Comparison_Exp>;
  updated_at?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "calendar.availability" */
export enum Calendar_Availability_Constraint {
  /** unique or primary key constraint on columns "productID" */
  AvailabilityPkey = 'availability_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Calendar_Availability_Delete_At_Path_Input = {
  availabilityJson?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Calendar_Availability_Delete_Elem_Input = {
  availabilityJson?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Calendar_Availability_Delete_Key_Input = {
  availabilityJson?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "calendar.availability" */
export type Calendar_Availability_Inc_Input = {
  slotDuration?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "calendar.availability" */
export type Calendar_Availability_Insert_Input = {
  availabilityJson?: InputMaybe<Scalars['jsonb']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  endDate?: InputMaybe<Scalars['timestamptz']['input']>;
  product?: InputMaybe<Store_Products_Obj_Rel_Insert_Input>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  rrulePattern?: InputMaybe<Scalars['String']['input']>;
  slotDuration?: InputMaybe<Scalars['Int']['input']>;
  startDate?: InputMaybe<Scalars['timestamptz']['input']>;
  timezone?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Calendar_Availability_Max_Fields = {
  __typename?: 'calendar_availability_max_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  endDate?: Maybe<Scalars['timestamptz']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  rrulePattern?: Maybe<Scalars['String']['output']>;
  slotDuration?: Maybe<Scalars['Int']['output']>;
  startDate?: Maybe<Scalars['timestamptz']['output']>;
  timezone?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Calendar_Availability_Min_Fields = {
  __typename?: 'calendar_availability_min_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  endDate?: Maybe<Scalars['timestamptz']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  rrulePattern?: Maybe<Scalars['String']['output']>;
  slotDuration?: Maybe<Scalars['Int']['output']>;
  startDate?: Maybe<Scalars['timestamptz']['output']>;
  timezone?: Maybe<Scalars['String']['output']>;
  updated_at?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "calendar.availability" */
export type Calendar_Availability_Mutation_Response = {
  __typename?: 'calendar_availability_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Calendar_Availability>;
};

/** input type for inserting object relation for remote table "calendar.availability" */
export type Calendar_Availability_Obj_Rel_Insert_Input = {
  data: Calendar_Availability_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Calendar_Availability_On_Conflict>;
};

/** on_conflict condition type for table "calendar.availability" */
export type Calendar_Availability_On_Conflict = {
  constraint: Calendar_Availability_Constraint;
  update_columns?: Array<Calendar_Availability_Update_Column>;
  where?: InputMaybe<Calendar_Availability_Bool_Exp>;
};

/** Ordering options when selecting data from "calendar.availability". */
export type Calendar_Availability_Order_By = {
  availabilityJson?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  endDate?: InputMaybe<Order_By>;
  product?: InputMaybe<Store_Products_Order_By>;
  productID?: InputMaybe<Order_By>;
  rrulePattern?: InputMaybe<Order_By>;
  slotDuration?: InputMaybe<Order_By>;
  startDate?: InputMaybe<Order_By>;
  timezone?: InputMaybe<Order_By>;
  updated_at?: InputMaybe<Order_By>;
};

/** primary key columns input for table: calendar.availability */
export type Calendar_Availability_Pk_Columns_Input = {
  productID: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Calendar_Availability_Prepend_Input = {
  availabilityJson?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "calendar.availability" */
export enum Calendar_Availability_Select_Column {
  /** column name */
  AvailabilityJson = 'availabilityJson',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  EndDate = 'endDate',
  /** column name */
  ProductId = 'productID',
  /** column name */
  RrulePattern = 'rrulePattern',
  /** column name */
  SlotDuration = 'slotDuration',
  /** column name */
  StartDate = 'startDate',
  /** column name */
  Timezone = 'timezone',
  /** column name */
  UpdatedAt = 'updated_at'
}

/** input type for updating data in table "calendar.availability" */
export type Calendar_Availability_Set_Input = {
  availabilityJson?: InputMaybe<Scalars['jsonb']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  endDate?: InputMaybe<Scalars['timestamptz']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  rrulePattern?: InputMaybe<Scalars['String']['input']>;
  slotDuration?: InputMaybe<Scalars['Int']['input']>;
  startDate?: InputMaybe<Scalars['timestamptz']['input']>;
  timezone?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Calendar_Availability_Stddev_Fields = {
  __typename?: 'calendar_availability_stddev_fields';
  slotDuration?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Calendar_Availability_Stddev_Pop_Fields = {
  __typename?: 'calendar_availability_stddev_pop_fields';
  slotDuration?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Calendar_Availability_Stddev_Samp_Fields = {
  __typename?: 'calendar_availability_stddev_samp_fields';
  slotDuration?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "calendar_availability" */
export type Calendar_Availability_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Calendar_Availability_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Calendar_Availability_Stream_Cursor_Value_Input = {
  availabilityJson?: InputMaybe<Scalars['jsonb']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  endDate?: InputMaybe<Scalars['timestamptz']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  rrulePattern?: InputMaybe<Scalars['String']['input']>;
  slotDuration?: InputMaybe<Scalars['Int']['input']>;
  startDate?: InputMaybe<Scalars['timestamptz']['input']>;
  timezone?: InputMaybe<Scalars['String']['input']>;
  updated_at?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Calendar_Availability_Sum_Fields = {
  __typename?: 'calendar_availability_sum_fields';
  slotDuration?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "calendar.availability" */
export enum Calendar_Availability_Update_Column {
  /** column name */
  AvailabilityJson = 'availabilityJson',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  EndDate = 'endDate',
  /** column name */
  ProductId = 'productID',
  /** column name */
  RrulePattern = 'rrulePattern',
  /** column name */
  SlotDuration = 'slotDuration',
  /** column name */
  StartDate = 'startDate',
  /** column name */
  Timezone = 'timezone',
  /** column name */
  UpdatedAt = 'updated_at'
}

export type Calendar_Availability_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Calendar_Availability_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Calendar_Availability_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Calendar_Availability_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Calendar_Availability_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Calendar_Availability_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Calendar_Availability_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Calendar_Availability_Set_Input>;
  /** filter the rows which have to be updated */
  where: Calendar_Availability_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Calendar_Availability_Var_Pop_Fields = {
  __typename?: 'calendar_availability_var_pop_fields';
  slotDuration?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Calendar_Availability_Var_Samp_Fields = {
  __typename?: 'calendar_availability_var_samp_fields';
  slotDuration?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Calendar_Availability_Variance_Fields = {
  __typename?: 'calendar_availability_variance_fields';
  slotDuration?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "calendar.bookings" */
export type Calendar_Bookings = {
  __typename?: 'calendar_bookings';
  ID: Scalars['uuid']['output'];
  createdAt: Scalars['timestamptz']['output'];
  end: Scalars['timestamptz']['output'];
  googleMeetURL?: Maybe<Scalars['String']['output']>;
  index: Scalars['Int']['output'];
  /** An object relationship */
  product: Store_Products;
  productID: Scalars['uuid']['output'];
  reasonRejected?: Maybe<Scalars['String']['output']>;
  start: Scalars['timestamptz']['output'];
  status: Scalars['String']['output'];
  userEmail: Scalars['String']['output'];
  userID?: Maybe<Scalars['String']['output']>;
};

/** aggregated selection of "calendar.bookings" */
export type Calendar_Bookings_Aggregate = {
  __typename?: 'calendar_bookings_aggregate';
  aggregate?: Maybe<Calendar_Bookings_Aggregate_Fields>;
  nodes: Array<Calendar_Bookings>;
};

export type Calendar_Bookings_Aggregate_Bool_Exp = {
  count?: InputMaybe<Calendar_Bookings_Aggregate_Bool_Exp_Count>;
};

export type Calendar_Bookings_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Calendar_Bookings_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Calendar_Bookings_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "calendar.bookings" */
export type Calendar_Bookings_Aggregate_Fields = {
  __typename?: 'calendar_bookings_aggregate_fields';
  avg?: Maybe<Calendar_Bookings_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Calendar_Bookings_Max_Fields>;
  min?: Maybe<Calendar_Bookings_Min_Fields>;
  stddev?: Maybe<Calendar_Bookings_Stddev_Fields>;
  stddev_pop?: Maybe<Calendar_Bookings_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Calendar_Bookings_Stddev_Samp_Fields>;
  sum?: Maybe<Calendar_Bookings_Sum_Fields>;
  var_pop?: Maybe<Calendar_Bookings_Var_Pop_Fields>;
  var_samp?: Maybe<Calendar_Bookings_Var_Samp_Fields>;
  variance?: Maybe<Calendar_Bookings_Variance_Fields>;
};


/** aggregate fields of "calendar.bookings" */
export type Calendar_Bookings_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Calendar_Bookings_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "calendar.bookings" */
export type Calendar_Bookings_Aggregate_Order_By = {
  avg?: InputMaybe<Calendar_Bookings_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Calendar_Bookings_Max_Order_By>;
  min?: InputMaybe<Calendar_Bookings_Min_Order_By>;
  stddev?: InputMaybe<Calendar_Bookings_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Calendar_Bookings_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Calendar_Bookings_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Calendar_Bookings_Sum_Order_By>;
  var_pop?: InputMaybe<Calendar_Bookings_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Calendar_Bookings_Var_Samp_Order_By>;
  variance?: InputMaybe<Calendar_Bookings_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "calendar.bookings" */
export type Calendar_Bookings_Arr_Rel_Insert_Input = {
  data: Array<Calendar_Bookings_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Calendar_Bookings_On_Conflict>;
};

/** aggregate avg on columns */
export type Calendar_Bookings_Avg_Fields = {
  __typename?: 'calendar_bookings_avg_fields';
  index?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "calendar.bookings" */
export type Calendar_Bookings_Avg_Order_By = {
  index?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "calendar.bookings". All fields are combined with a logical 'AND'. */
export type Calendar_Bookings_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Calendar_Bookings_Bool_Exp>>;
  _not?: InputMaybe<Calendar_Bookings_Bool_Exp>;
  _or?: InputMaybe<Array<Calendar_Bookings_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  end?: InputMaybe<Timestamptz_Comparison_Exp>;
  googleMeetURL?: InputMaybe<String_Comparison_Exp>;
  index?: InputMaybe<Int_Comparison_Exp>;
  product?: InputMaybe<Store_Products_Bool_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  reasonRejected?: InputMaybe<String_Comparison_Exp>;
  start?: InputMaybe<Timestamptz_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  userEmail?: InputMaybe<String_Comparison_Exp>;
  userID?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "calendar.bookings" */
export enum Calendar_Bookings_Constraint {
  /** unique or primary key constraint on columns "ID" */
  BookingsPkey = 'bookings_pkey'
}

/** input type for incrementing numeric columns in table "calendar.bookings" */
export type Calendar_Bookings_Inc_Input = {
  index?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "calendar.bookings" */
export type Calendar_Bookings_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  end?: InputMaybe<Scalars['timestamptz']['input']>;
  googleMeetURL?: InputMaybe<Scalars['String']['input']>;
  index?: InputMaybe<Scalars['Int']['input']>;
  product?: InputMaybe<Store_Products_Obj_Rel_Insert_Input>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  reasonRejected?: InputMaybe<Scalars['String']['input']>;
  start?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Calendar_Bookings_Max_Fields = {
  __typename?: 'calendar_bookings_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  end?: Maybe<Scalars['timestamptz']['output']>;
  googleMeetURL?: Maybe<Scalars['String']['output']>;
  index?: Maybe<Scalars['Int']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  reasonRejected?: Maybe<Scalars['String']['output']>;
  start?: Maybe<Scalars['timestamptz']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  userEmail?: Maybe<Scalars['String']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "calendar.bookings" */
export type Calendar_Bookings_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  end?: InputMaybe<Order_By>;
  googleMeetURL?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  reasonRejected?: InputMaybe<Order_By>;
  start?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Calendar_Bookings_Min_Fields = {
  __typename?: 'calendar_bookings_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  end?: Maybe<Scalars['timestamptz']['output']>;
  googleMeetURL?: Maybe<Scalars['String']['output']>;
  index?: Maybe<Scalars['Int']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  reasonRejected?: Maybe<Scalars['String']['output']>;
  start?: Maybe<Scalars['timestamptz']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  userEmail?: Maybe<Scalars['String']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "calendar.bookings" */
export type Calendar_Bookings_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  end?: InputMaybe<Order_By>;
  googleMeetURL?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  reasonRejected?: InputMaybe<Order_By>;
  start?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "calendar.bookings" */
export type Calendar_Bookings_Mutation_Response = {
  __typename?: 'calendar_bookings_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Calendar_Bookings>;
};

/** on_conflict condition type for table "calendar.bookings" */
export type Calendar_Bookings_On_Conflict = {
  constraint: Calendar_Bookings_Constraint;
  update_columns?: Array<Calendar_Bookings_Update_Column>;
  where?: InputMaybe<Calendar_Bookings_Bool_Exp>;
};

/** Ordering options when selecting data from "calendar.bookings". */
export type Calendar_Bookings_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  end?: InputMaybe<Order_By>;
  googleMeetURL?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  product?: InputMaybe<Store_Products_Order_By>;
  productID?: InputMaybe<Order_By>;
  reasonRejected?: InputMaybe<Order_By>;
  start?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** primary key columns input for table: calendar.bookings */
export type Calendar_Bookings_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "calendar.bookings" */
export enum Calendar_Bookings_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  End = 'end',
  /** column name */
  GoogleMeetUrl = 'googleMeetURL',
  /** column name */
  Index = 'index',
  /** column name */
  ProductId = 'productID',
  /** column name */
  ReasonRejected = 'reasonRejected',
  /** column name */
  Start = 'start',
  /** column name */
  Status = 'status',
  /** column name */
  UserEmail = 'userEmail',
  /** column name */
  UserId = 'userID'
}

/** input type for updating data in table "calendar.bookings" */
export type Calendar_Bookings_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  end?: InputMaybe<Scalars['timestamptz']['input']>;
  googleMeetURL?: InputMaybe<Scalars['String']['input']>;
  index?: InputMaybe<Scalars['Int']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  reasonRejected?: InputMaybe<Scalars['String']['input']>;
  start?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Calendar_Bookings_Stddev_Fields = {
  __typename?: 'calendar_bookings_stddev_fields';
  index?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "calendar.bookings" */
export type Calendar_Bookings_Stddev_Order_By = {
  index?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Calendar_Bookings_Stddev_Pop_Fields = {
  __typename?: 'calendar_bookings_stddev_pop_fields';
  index?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "calendar.bookings" */
export type Calendar_Bookings_Stddev_Pop_Order_By = {
  index?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Calendar_Bookings_Stddev_Samp_Fields = {
  __typename?: 'calendar_bookings_stddev_samp_fields';
  index?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "calendar.bookings" */
export type Calendar_Bookings_Stddev_Samp_Order_By = {
  index?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "calendar_bookings" */
export type Calendar_Bookings_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Calendar_Bookings_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Calendar_Bookings_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  end?: InputMaybe<Scalars['timestamptz']['input']>;
  googleMeetURL?: InputMaybe<Scalars['String']['input']>;
  index?: InputMaybe<Scalars['Int']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  reasonRejected?: InputMaybe<Scalars['String']['input']>;
  start?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Calendar_Bookings_Sum_Fields = {
  __typename?: 'calendar_bookings_sum_fields';
  index?: Maybe<Scalars['Int']['output']>;
};

/** order by sum() on columns of table "calendar.bookings" */
export type Calendar_Bookings_Sum_Order_By = {
  index?: InputMaybe<Order_By>;
};

/** update columns of table "calendar.bookings" */
export enum Calendar_Bookings_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  End = 'end',
  /** column name */
  GoogleMeetUrl = 'googleMeetURL',
  /** column name */
  Index = 'index',
  /** column name */
  ProductId = 'productID',
  /** column name */
  ReasonRejected = 'reasonRejected',
  /** column name */
  Start = 'start',
  /** column name */
  Status = 'status',
  /** column name */
  UserEmail = 'userEmail',
  /** column name */
  UserId = 'userID'
}

export type Calendar_Bookings_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Calendar_Bookings_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Calendar_Bookings_Set_Input>;
  /** filter the rows which have to be updated */
  where: Calendar_Bookings_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Calendar_Bookings_Var_Pop_Fields = {
  __typename?: 'calendar_bookings_var_pop_fields';
  index?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "calendar.bookings" */
export type Calendar_Bookings_Var_Pop_Order_By = {
  index?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Calendar_Bookings_Var_Samp_Fields = {
  __typename?: 'calendar_bookings_var_samp_fields';
  index?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "calendar.bookings" */
export type Calendar_Bookings_Var_Samp_Order_By = {
  index?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Calendar_Bookings_Variance_Fields = {
  __typename?: 'calendar_bookings_variance_fields';
  index?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "calendar.bookings" */
export type Calendar_Bookings_Variance_Order_By = {
  index?: InputMaybe<Order_By>;
};

/** columns and relationships of "calendar.exceptions" */
export type Calendar_Exceptions = {
  __typename?: 'calendar_exceptions';
  createdAt: Scalars['timestamptz']['output'];
  end: Scalars['timestamptz']['output'];
  /** An object relationship */
  product: Store_Products;
  productID: Scalars['uuid']['output'];
  start: Scalars['timestamptz']['output'];
  type: Scalars['String']['output'];
};

/** aggregated selection of "calendar.exceptions" */
export type Calendar_Exceptions_Aggregate = {
  __typename?: 'calendar_exceptions_aggregate';
  aggregate?: Maybe<Calendar_Exceptions_Aggregate_Fields>;
  nodes: Array<Calendar_Exceptions>;
};

/** aggregate fields of "calendar.exceptions" */
export type Calendar_Exceptions_Aggregate_Fields = {
  __typename?: 'calendar_exceptions_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Calendar_Exceptions_Max_Fields>;
  min?: Maybe<Calendar_Exceptions_Min_Fields>;
};


/** aggregate fields of "calendar.exceptions" */
export type Calendar_Exceptions_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Calendar_Exceptions_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "calendar.exceptions". All fields are combined with a logical 'AND'. */
export type Calendar_Exceptions_Bool_Exp = {
  _and?: InputMaybe<Array<Calendar_Exceptions_Bool_Exp>>;
  _not?: InputMaybe<Calendar_Exceptions_Bool_Exp>;
  _or?: InputMaybe<Array<Calendar_Exceptions_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  end?: InputMaybe<Timestamptz_Comparison_Exp>;
  product?: InputMaybe<Store_Products_Bool_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  start?: InputMaybe<Timestamptz_Comparison_Exp>;
  type?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "calendar.exceptions" */
export enum Calendar_Exceptions_Constraint {
  /** unique or primary key constraint on columns "productID" */
  ExceptionsPkey = 'exceptions_pkey'
}

/** input type for inserting data into table "calendar.exceptions" */
export type Calendar_Exceptions_Insert_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  end?: InputMaybe<Scalars['timestamptz']['input']>;
  product?: InputMaybe<Store_Products_Obj_Rel_Insert_Input>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  start?: InputMaybe<Scalars['timestamptz']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Calendar_Exceptions_Max_Fields = {
  __typename?: 'calendar_exceptions_max_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  end?: Maybe<Scalars['timestamptz']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  start?: Maybe<Scalars['timestamptz']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Calendar_Exceptions_Min_Fields = {
  __typename?: 'calendar_exceptions_min_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  end?: Maybe<Scalars['timestamptz']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  start?: Maybe<Scalars['timestamptz']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "calendar.exceptions" */
export type Calendar_Exceptions_Mutation_Response = {
  __typename?: 'calendar_exceptions_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Calendar_Exceptions>;
};

/** input type for inserting object relation for remote table "calendar.exceptions" */
export type Calendar_Exceptions_Obj_Rel_Insert_Input = {
  data: Calendar_Exceptions_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Calendar_Exceptions_On_Conflict>;
};

/** on_conflict condition type for table "calendar.exceptions" */
export type Calendar_Exceptions_On_Conflict = {
  constraint: Calendar_Exceptions_Constraint;
  update_columns?: Array<Calendar_Exceptions_Update_Column>;
  where?: InputMaybe<Calendar_Exceptions_Bool_Exp>;
};

/** Ordering options when selecting data from "calendar.exceptions". */
export type Calendar_Exceptions_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  end?: InputMaybe<Order_By>;
  product?: InputMaybe<Store_Products_Order_By>;
  productID?: InputMaybe<Order_By>;
  start?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
};

/** primary key columns input for table: calendar.exceptions */
export type Calendar_Exceptions_Pk_Columns_Input = {
  productID: Scalars['uuid']['input'];
};

/** select columns of table "calendar.exceptions" */
export enum Calendar_Exceptions_Select_Column {
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  End = 'end',
  /** column name */
  ProductId = 'productID',
  /** column name */
  Start = 'start',
  /** column name */
  Type = 'type'
}

/** input type for updating data in table "calendar.exceptions" */
export type Calendar_Exceptions_Set_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  end?: InputMaybe<Scalars['timestamptz']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  start?: InputMaybe<Scalars['timestamptz']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "calendar_exceptions" */
export type Calendar_Exceptions_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Calendar_Exceptions_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Calendar_Exceptions_Stream_Cursor_Value_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  end?: InputMaybe<Scalars['timestamptz']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  start?: InputMaybe<Scalars['timestamptz']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "calendar.exceptions" */
export enum Calendar_Exceptions_Update_Column {
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  End = 'end',
  /** column name */
  ProductId = 'productID',
  /** column name */
  Start = 'start',
  /** column name */
  Type = 'type'
}

export type Calendar_Exceptions_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Calendar_Exceptions_Set_Input>;
  /** filter the rows which have to be updated */
  where: Calendar_Exceptions_Bool_Exp;
};

/** columns and relationships of "content.course_details" */
export type Content_Course_Details = {
  __typename?: 'content_course_details';
  ID: Scalars['uuid']['output'];
  /** An array relationship */
  course_sections: Array<Content_Course_Sections>;
  /** An aggregate relationship */
  course_sections_aggregate: Content_Course_Sections_Aggregate;
  description?: Maybe<Scalars['String']['output']>;
  duration?: Maybe<Scalars['Int']['output']>;
  level?: Maybe<Scalars['String']['output']>;
  productID: Scalars['uuid']['output'];
  /** An object relationship */
  store: Store_Stores;
  title: Scalars['String']['output'];
};


/** columns and relationships of "content.course_details" */
export type Content_Course_DetailsCourse_SectionsArgs = {
  distinct_on?: InputMaybe<Array<Content_Course_Sections_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Course_Sections_Order_By>>;
  where?: InputMaybe<Content_Course_Sections_Bool_Exp>;
};


/** columns and relationships of "content.course_details" */
export type Content_Course_DetailsCourse_Sections_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Content_Course_Sections_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Course_Sections_Order_By>>;
  where?: InputMaybe<Content_Course_Sections_Bool_Exp>;
};

/** aggregated selection of "content.course_details" */
export type Content_Course_Details_Aggregate = {
  __typename?: 'content_course_details_aggregate';
  aggregate?: Maybe<Content_Course_Details_Aggregate_Fields>;
  nodes: Array<Content_Course_Details>;
};

export type Content_Course_Details_Aggregate_Bool_Exp = {
  count?: InputMaybe<Content_Course_Details_Aggregate_Bool_Exp_Count>;
};

export type Content_Course_Details_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Content_Course_Details_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Content_Course_Details_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "content.course_details" */
export type Content_Course_Details_Aggregate_Fields = {
  __typename?: 'content_course_details_aggregate_fields';
  avg?: Maybe<Content_Course_Details_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Content_Course_Details_Max_Fields>;
  min?: Maybe<Content_Course_Details_Min_Fields>;
  stddev?: Maybe<Content_Course_Details_Stddev_Fields>;
  stddev_pop?: Maybe<Content_Course_Details_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Content_Course_Details_Stddev_Samp_Fields>;
  sum?: Maybe<Content_Course_Details_Sum_Fields>;
  var_pop?: Maybe<Content_Course_Details_Var_Pop_Fields>;
  var_samp?: Maybe<Content_Course_Details_Var_Samp_Fields>;
  variance?: Maybe<Content_Course_Details_Variance_Fields>;
};


/** aggregate fields of "content.course_details" */
export type Content_Course_Details_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Content_Course_Details_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "content.course_details" */
export type Content_Course_Details_Aggregate_Order_By = {
  avg?: InputMaybe<Content_Course_Details_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Content_Course_Details_Max_Order_By>;
  min?: InputMaybe<Content_Course_Details_Min_Order_By>;
  stddev?: InputMaybe<Content_Course_Details_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Content_Course_Details_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Content_Course_Details_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Content_Course_Details_Sum_Order_By>;
  var_pop?: InputMaybe<Content_Course_Details_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Content_Course_Details_Var_Samp_Order_By>;
  variance?: InputMaybe<Content_Course_Details_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "content.course_details" */
export type Content_Course_Details_Arr_Rel_Insert_Input = {
  data: Array<Content_Course_Details_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Content_Course_Details_On_Conflict>;
};

/** aggregate avg on columns */
export type Content_Course_Details_Avg_Fields = {
  __typename?: 'content_course_details_avg_fields';
  duration?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "content.course_details" */
export type Content_Course_Details_Avg_Order_By = {
  duration?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "content.course_details". All fields are combined with a logical 'AND'. */
export type Content_Course_Details_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Content_Course_Details_Bool_Exp>>;
  _not?: InputMaybe<Content_Course_Details_Bool_Exp>;
  _or?: InputMaybe<Array<Content_Course_Details_Bool_Exp>>;
  course_sections?: InputMaybe<Content_Course_Sections_Bool_Exp>;
  course_sections_aggregate?: InputMaybe<Content_Course_Sections_Aggregate_Bool_Exp>;
  description?: InputMaybe<String_Comparison_Exp>;
  duration?: InputMaybe<Int_Comparison_Exp>;
  level?: InputMaybe<String_Comparison_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  store?: InputMaybe<Store_Stores_Bool_Exp>;
  title?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "content.course_details" */
export enum Content_Course_Details_Constraint {
  /** unique or primary key constraint on columns "ID" */
  CourseDetailsPkey = 'course_details_pkey'
}

/** input type for incrementing numeric columns in table "content.course_details" */
export type Content_Course_Details_Inc_Input = {
  duration?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "content.course_details" */
export type Content_Course_Details_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  course_sections?: InputMaybe<Content_Course_Sections_Arr_Rel_Insert_Input>;
  description?: InputMaybe<Scalars['String']['input']>;
  duration?: InputMaybe<Scalars['Int']['input']>;
  level?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  store?: InputMaybe<Store_Stores_Obj_Rel_Insert_Input>;
  title?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Content_Course_Details_Max_Fields = {
  __typename?: 'content_course_details_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  duration?: Maybe<Scalars['Int']['output']>;
  level?: Maybe<Scalars['String']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "content.course_details" */
export type Content_Course_Details_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  duration?: InputMaybe<Order_By>;
  level?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Content_Course_Details_Min_Fields = {
  __typename?: 'content_course_details_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  duration?: Maybe<Scalars['Int']['output']>;
  level?: Maybe<Scalars['String']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "content.course_details" */
export type Content_Course_Details_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  duration?: InputMaybe<Order_By>;
  level?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "content.course_details" */
export type Content_Course_Details_Mutation_Response = {
  __typename?: 'content_course_details_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Content_Course_Details>;
};

/** input type for inserting object relation for remote table "content.course_details" */
export type Content_Course_Details_Obj_Rel_Insert_Input = {
  data: Content_Course_Details_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Content_Course_Details_On_Conflict>;
};

/** on_conflict condition type for table "content.course_details" */
export type Content_Course_Details_On_Conflict = {
  constraint: Content_Course_Details_Constraint;
  update_columns?: Array<Content_Course_Details_Update_Column>;
  where?: InputMaybe<Content_Course_Details_Bool_Exp>;
};

/** Ordering options when selecting data from "content.course_details". */
export type Content_Course_Details_Order_By = {
  ID?: InputMaybe<Order_By>;
  course_sections_aggregate?: InputMaybe<Content_Course_Sections_Aggregate_Order_By>;
  description?: InputMaybe<Order_By>;
  duration?: InputMaybe<Order_By>;
  level?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  store?: InputMaybe<Store_Stores_Order_By>;
  title?: InputMaybe<Order_By>;
};

/** primary key columns input for table: content.course_details */
export type Content_Course_Details_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "content.course_details" */
export enum Content_Course_Details_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Description = 'description',
  /** column name */
  Duration = 'duration',
  /** column name */
  Level = 'level',
  /** column name */
  ProductId = 'productID',
  /** column name */
  Title = 'title'
}

/** input type for updating data in table "content.course_details" */
export type Content_Course_Details_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  duration?: InputMaybe<Scalars['Int']['input']>;
  level?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Content_Course_Details_Stddev_Fields = {
  __typename?: 'content_course_details_stddev_fields';
  duration?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "content.course_details" */
export type Content_Course_Details_Stddev_Order_By = {
  duration?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Content_Course_Details_Stddev_Pop_Fields = {
  __typename?: 'content_course_details_stddev_pop_fields';
  duration?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "content.course_details" */
export type Content_Course_Details_Stddev_Pop_Order_By = {
  duration?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Content_Course_Details_Stddev_Samp_Fields = {
  __typename?: 'content_course_details_stddev_samp_fields';
  duration?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "content.course_details" */
export type Content_Course_Details_Stddev_Samp_Order_By = {
  duration?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "content_course_details" */
export type Content_Course_Details_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Content_Course_Details_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Content_Course_Details_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  duration?: InputMaybe<Scalars['Int']['input']>;
  level?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Content_Course_Details_Sum_Fields = {
  __typename?: 'content_course_details_sum_fields';
  duration?: Maybe<Scalars['Int']['output']>;
};

/** order by sum() on columns of table "content.course_details" */
export type Content_Course_Details_Sum_Order_By = {
  duration?: InputMaybe<Order_By>;
};

/** update columns of table "content.course_details" */
export enum Content_Course_Details_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Description = 'description',
  /** column name */
  Duration = 'duration',
  /** column name */
  Level = 'level',
  /** column name */
  ProductId = 'productID',
  /** column name */
  Title = 'title'
}

export type Content_Course_Details_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Content_Course_Details_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Content_Course_Details_Set_Input>;
  /** filter the rows which have to be updated */
  where: Content_Course_Details_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Content_Course_Details_Var_Pop_Fields = {
  __typename?: 'content_course_details_var_pop_fields';
  duration?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "content.course_details" */
export type Content_Course_Details_Var_Pop_Order_By = {
  duration?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Content_Course_Details_Var_Samp_Fields = {
  __typename?: 'content_course_details_var_samp_fields';
  duration?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "content.course_details" */
export type Content_Course_Details_Var_Samp_Order_By = {
  duration?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Content_Course_Details_Variance_Fields = {
  __typename?: 'content_course_details_variance_fields';
  duration?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "content.course_details" */
export type Content_Course_Details_Variance_Order_By = {
  duration?: InputMaybe<Order_By>;
};

/** columns and relationships of "content.course_sections" */
export type Content_Course_Sections = {
  __typename?: 'content_course_sections';
  ID: Scalars['uuid']['output'];
  contentURL?: Maybe<Scalars['String']['output']>;
  courseID: Scalars['uuid']['output'];
  /** An object relationship */
  course_detail: Content_Course_Details;
  orderIndex: Scalars['Int']['output'];
  title: Scalars['String']['output'];
};

/** aggregated selection of "content.course_sections" */
export type Content_Course_Sections_Aggregate = {
  __typename?: 'content_course_sections_aggregate';
  aggregate?: Maybe<Content_Course_Sections_Aggregate_Fields>;
  nodes: Array<Content_Course_Sections>;
};

export type Content_Course_Sections_Aggregate_Bool_Exp = {
  count?: InputMaybe<Content_Course_Sections_Aggregate_Bool_Exp_Count>;
};

export type Content_Course_Sections_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Content_Course_Sections_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Content_Course_Sections_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "content.course_sections" */
export type Content_Course_Sections_Aggregate_Fields = {
  __typename?: 'content_course_sections_aggregate_fields';
  avg?: Maybe<Content_Course_Sections_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Content_Course_Sections_Max_Fields>;
  min?: Maybe<Content_Course_Sections_Min_Fields>;
  stddev?: Maybe<Content_Course_Sections_Stddev_Fields>;
  stddev_pop?: Maybe<Content_Course_Sections_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Content_Course_Sections_Stddev_Samp_Fields>;
  sum?: Maybe<Content_Course_Sections_Sum_Fields>;
  var_pop?: Maybe<Content_Course_Sections_Var_Pop_Fields>;
  var_samp?: Maybe<Content_Course_Sections_Var_Samp_Fields>;
  variance?: Maybe<Content_Course_Sections_Variance_Fields>;
};


/** aggregate fields of "content.course_sections" */
export type Content_Course_Sections_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Content_Course_Sections_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "content.course_sections" */
export type Content_Course_Sections_Aggregate_Order_By = {
  avg?: InputMaybe<Content_Course_Sections_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Content_Course_Sections_Max_Order_By>;
  min?: InputMaybe<Content_Course_Sections_Min_Order_By>;
  stddev?: InputMaybe<Content_Course_Sections_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Content_Course_Sections_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Content_Course_Sections_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Content_Course_Sections_Sum_Order_By>;
  var_pop?: InputMaybe<Content_Course_Sections_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Content_Course_Sections_Var_Samp_Order_By>;
  variance?: InputMaybe<Content_Course_Sections_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "content.course_sections" */
export type Content_Course_Sections_Arr_Rel_Insert_Input = {
  data: Array<Content_Course_Sections_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Content_Course_Sections_On_Conflict>;
};

/** aggregate avg on columns */
export type Content_Course_Sections_Avg_Fields = {
  __typename?: 'content_course_sections_avg_fields';
  orderIndex?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "content.course_sections" */
export type Content_Course_Sections_Avg_Order_By = {
  orderIndex?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "content.course_sections". All fields are combined with a logical 'AND'. */
export type Content_Course_Sections_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Content_Course_Sections_Bool_Exp>>;
  _not?: InputMaybe<Content_Course_Sections_Bool_Exp>;
  _or?: InputMaybe<Array<Content_Course_Sections_Bool_Exp>>;
  contentURL?: InputMaybe<String_Comparison_Exp>;
  courseID?: InputMaybe<Uuid_Comparison_Exp>;
  course_detail?: InputMaybe<Content_Course_Details_Bool_Exp>;
  orderIndex?: InputMaybe<Int_Comparison_Exp>;
  title?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "content.course_sections" */
export enum Content_Course_Sections_Constraint {
  /** unique or primary key constraint on columns "ID" */
  CourseSectionsPkey = 'course_sections_pkey'
}

/** input type for incrementing numeric columns in table "content.course_sections" */
export type Content_Course_Sections_Inc_Input = {
  orderIndex?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "content.course_sections" */
export type Content_Course_Sections_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  contentURL?: InputMaybe<Scalars['String']['input']>;
  courseID?: InputMaybe<Scalars['uuid']['input']>;
  course_detail?: InputMaybe<Content_Course_Details_Obj_Rel_Insert_Input>;
  orderIndex?: InputMaybe<Scalars['Int']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Content_Course_Sections_Max_Fields = {
  __typename?: 'content_course_sections_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  contentURL?: Maybe<Scalars['String']['output']>;
  courseID?: Maybe<Scalars['uuid']['output']>;
  orderIndex?: Maybe<Scalars['Int']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "content.course_sections" */
export type Content_Course_Sections_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  contentURL?: InputMaybe<Order_By>;
  courseID?: InputMaybe<Order_By>;
  orderIndex?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Content_Course_Sections_Min_Fields = {
  __typename?: 'content_course_sections_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  contentURL?: Maybe<Scalars['String']['output']>;
  courseID?: Maybe<Scalars['uuid']['output']>;
  orderIndex?: Maybe<Scalars['Int']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "content.course_sections" */
export type Content_Course_Sections_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  contentURL?: InputMaybe<Order_By>;
  courseID?: InputMaybe<Order_By>;
  orderIndex?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "content.course_sections" */
export type Content_Course_Sections_Mutation_Response = {
  __typename?: 'content_course_sections_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Content_Course_Sections>;
};

/** on_conflict condition type for table "content.course_sections" */
export type Content_Course_Sections_On_Conflict = {
  constraint: Content_Course_Sections_Constraint;
  update_columns?: Array<Content_Course_Sections_Update_Column>;
  where?: InputMaybe<Content_Course_Sections_Bool_Exp>;
};

/** Ordering options when selecting data from "content.course_sections". */
export type Content_Course_Sections_Order_By = {
  ID?: InputMaybe<Order_By>;
  contentURL?: InputMaybe<Order_By>;
  courseID?: InputMaybe<Order_By>;
  course_detail?: InputMaybe<Content_Course_Details_Order_By>;
  orderIndex?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
};

/** primary key columns input for table: content.course_sections */
export type Content_Course_Sections_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "content.course_sections" */
export enum Content_Course_Sections_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  ContentUrl = 'contentURL',
  /** column name */
  CourseId = 'courseID',
  /** column name */
  OrderIndex = 'orderIndex',
  /** column name */
  Title = 'title'
}

/** input type for updating data in table "content.course_sections" */
export type Content_Course_Sections_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  contentURL?: InputMaybe<Scalars['String']['input']>;
  courseID?: InputMaybe<Scalars['uuid']['input']>;
  orderIndex?: InputMaybe<Scalars['Int']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Content_Course_Sections_Stddev_Fields = {
  __typename?: 'content_course_sections_stddev_fields';
  orderIndex?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "content.course_sections" */
export type Content_Course_Sections_Stddev_Order_By = {
  orderIndex?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Content_Course_Sections_Stddev_Pop_Fields = {
  __typename?: 'content_course_sections_stddev_pop_fields';
  orderIndex?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "content.course_sections" */
export type Content_Course_Sections_Stddev_Pop_Order_By = {
  orderIndex?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Content_Course_Sections_Stddev_Samp_Fields = {
  __typename?: 'content_course_sections_stddev_samp_fields';
  orderIndex?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "content.course_sections" */
export type Content_Course_Sections_Stddev_Samp_Order_By = {
  orderIndex?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "content_course_sections" */
export type Content_Course_Sections_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Content_Course_Sections_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Content_Course_Sections_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  contentURL?: InputMaybe<Scalars['String']['input']>;
  courseID?: InputMaybe<Scalars['uuid']['input']>;
  orderIndex?: InputMaybe<Scalars['Int']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Content_Course_Sections_Sum_Fields = {
  __typename?: 'content_course_sections_sum_fields';
  orderIndex?: Maybe<Scalars['Int']['output']>;
};

/** order by sum() on columns of table "content.course_sections" */
export type Content_Course_Sections_Sum_Order_By = {
  orderIndex?: InputMaybe<Order_By>;
};

/** update columns of table "content.course_sections" */
export enum Content_Course_Sections_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  ContentUrl = 'contentURL',
  /** column name */
  CourseId = 'courseID',
  /** column name */
  OrderIndex = 'orderIndex',
  /** column name */
  Title = 'title'
}

export type Content_Course_Sections_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Content_Course_Sections_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Content_Course_Sections_Set_Input>;
  /** filter the rows which have to be updated */
  where: Content_Course_Sections_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Content_Course_Sections_Var_Pop_Fields = {
  __typename?: 'content_course_sections_var_pop_fields';
  orderIndex?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "content.course_sections" */
export type Content_Course_Sections_Var_Pop_Order_By = {
  orderIndex?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Content_Course_Sections_Var_Samp_Fields = {
  __typename?: 'content_course_sections_var_samp_fields';
  orderIndex?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "content.course_sections" */
export type Content_Course_Sections_Var_Samp_Order_By = {
  orderIndex?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Content_Course_Sections_Variance_Fields = {
  __typename?: 'content_course_sections_variance_fields';
  orderIndex?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "content.course_sections" */
export type Content_Course_Sections_Variance_Order_By = {
  orderIndex?: InputMaybe<Order_By>;
};

/** columns and relationships of "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content = {
  __typename?: 'content_pay_per_view_content';
  ID: Scalars['uuid']['output'];
  createdAt: Scalars['timestamp']['output'];
  fileURL: Scalars['String']['output'];
  index: Scalars['Int']['output'];
  /** An object relationship */
  product: Store_Products;
  productID: Scalars['uuid']['output'];
  stock?: Maybe<Scalars['Int']['output']>;
  updatedAt: Scalars['timestamptz']['output'];
};

/** aggregated selection of "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Aggregate = {
  __typename?: 'content_pay_per_view_content_aggregate';
  aggregate?: Maybe<Content_Pay_Per_View_Content_Aggregate_Fields>;
  nodes: Array<Content_Pay_Per_View_Content>;
};

export type Content_Pay_Per_View_Content_Aggregate_Bool_Exp = {
  count?: InputMaybe<Content_Pay_Per_View_Content_Aggregate_Bool_Exp_Count>;
};

export type Content_Pay_Per_View_Content_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Content_Pay_Per_View_Content_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Content_Pay_Per_View_Content_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Aggregate_Fields = {
  __typename?: 'content_pay_per_view_content_aggregate_fields';
  avg?: Maybe<Content_Pay_Per_View_Content_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Content_Pay_Per_View_Content_Max_Fields>;
  min?: Maybe<Content_Pay_Per_View_Content_Min_Fields>;
  stddev?: Maybe<Content_Pay_Per_View_Content_Stddev_Fields>;
  stddev_pop?: Maybe<Content_Pay_Per_View_Content_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Content_Pay_Per_View_Content_Stddev_Samp_Fields>;
  sum?: Maybe<Content_Pay_Per_View_Content_Sum_Fields>;
  var_pop?: Maybe<Content_Pay_Per_View_Content_Var_Pop_Fields>;
  var_samp?: Maybe<Content_Pay_Per_View_Content_Var_Samp_Fields>;
  variance?: Maybe<Content_Pay_Per_View_Content_Variance_Fields>;
};


/** aggregate fields of "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Content_Pay_Per_View_Content_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Aggregate_Order_By = {
  avg?: InputMaybe<Content_Pay_Per_View_Content_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Content_Pay_Per_View_Content_Max_Order_By>;
  min?: InputMaybe<Content_Pay_Per_View_Content_Min_Order_By>;
  stddev?: InputMaybe<Content_Pay_Per_View_Content_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Content_Pay_Per_View_Content_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Content_Pay_Per_View_Content_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Content_Pay_Per_View_Content_Sum_Order_By>;
  var_pop?: InputMaybe<Content_Pay_Per_View_Content_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Content_Pay_Per_View_Content_Var_Samp_Order_By>;
  variance?: InputMaybe<Content_Pay_Per_View_Content_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Arr_Rel_Insert_Input = {
  data: Array<Content_Pay_Per_View_Content_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Content_Pay_Per_View_Content_On_Conflict>;
};

/** aggregate avg on columns */
export type Content_Pay_Per_View_Content_Avg_Fields = {
  __typename?: 'content_pay_per_view_content_avg_fields';
  index?: Maybe<Scalars['Float']['output']>;
  stock?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Avg_Order_By = {
  index?: InputMaybe<Order_By>;
  stock?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "content.pay_per_view_content". All fields are combined with a logical 'AND'. */
export type Content_Pay_Per_View_Content_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Content_Pay_Per_View_Content_Bool_Exp>>;
  _not?: InputMaybe<Content_Pay_Per_View_Content_Bool_Exp>;
  _or?: InputMaybe<Array<Content_Pay_Per_View_Content_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamp_Comparison_Exp>;
  fileURL?: InputMaybe<String_Comparison_Exp>;
  index?: InputMaybe<Int_Comparison_Exp>;
  product?: InputMaybe<Store_Products_Bool_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  stock?: InputMaybe<Int_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "content.pay_per_view_content" */
export enum Content_Pay_Per_View_Content_Constraint {
  /** unique or primary key constraint on columns "ID" */
  PayPerViewContentPkey = 'pay_per_view_content_pkey',
  /** unique or primary key constraint on columns "productID" */
  PayPerViewContentProductId = 'pay_per_view_content_product_id'
}

/** input type for incrementing numeric columns in table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Inc_Input = {
  index?: InputMaybe<Scalars['Int']['input']>;
  stock?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamp']['input']>;
  fileURL?: InputMaybe<Scalars['String']['input']>;
  index?: InputMaybe<Scalars['Int']['input']>;
  product?: InputMaybe<Store_Products_Obj_Rel_Insert_Input>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  stock?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Content_Pay_Per_View_Content_Max_Fields = {
  __typename?: 'content_pay_per_view_content_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamp']['output']>;
  fileURL?: Maybe<Scalars['String']['output']>;
  index?: Maybe<Scalars['Int']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  stock?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by max() on columns of table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  fileURL?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  stock?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Content_Pay_Per_View_Content_Min_Fields = {
  __typename?: 'content_pay_per_view_content_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamp']['output']>;
  fileURL?: Maybe<Scalars['String']['output']>;
  index?: Maybe<Scalars['Int']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  stock?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by min() on columns of table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  fileURL?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  stock?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Mutation_Response = {
  __typename?: 'content_pay_per_view_content_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Content_Pay_Per_View_Content>;
};

/** on_conflict condition type for table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_On_Conflict = {
  constraint: Content_Pay_Per_View_Content_Constraint;
  update_columns?: Array<Content_Pay_Per_View_Content_Update_Column>;
  where?: InputMaybe<Content_Pay_Per_View_Content_Bool_Exp>;
};

/** Ordering options when selecting data from "content.pay_per_view_content". */
export type Content_Pay_Per_View_Content_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  fileURL?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  product?: InputMaybe<Store_Products_Order_By>;
  productID?: InputMaybe<Order_By>;
  stock?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: content.pay_per_view_content */
export type Content_Pay_Per_View_Content_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "content.pay_per_view_content" */
export enum Content_Pay_Per_View_Content_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  FileUrl = 'fileURL',
  /** column name */
  Index = 'index',
  /** column name */
  ProductId = 'productID',
  /** column name */
  Stock = 'stock',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** input type for updating data in table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamp']['input']>;
  fileURL?: InputMaybe<Scalars['String']['input']>;
  index?: InputMaybe<Scalars['Int']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  stock?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Content_Pay_Per_View_Content_Stddev_Fields = {
  __typename?: 'content_pay_per_view_content_stddev_fields';
  index?: Maybe<Scalars['Float']['output']>;
  stock?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Stddev_Order_By = {
  index?: InputMaybe<Order_By>;
  stock?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Content_Pay_Per_View_Content_Stddev_Pop_Fields = {
  __typename?: 'content_pay_per_view_content_stddev_pop_fields';
  index?: Maybe<Scalars['Float']['output']>;
  stock?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Stddev_Pop_Order_By = {
  index?: InputMaybe<Order_By>;
  stock?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Content_Pay_Per_View_Content_Stddev_Samp_Fields = {
  __typename?: 'content_pay_per_view_content_stddev_samp_fields';
  index?: Maybe<Scalars['Float']['output']>;
  stock?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Stddev_Samp_Order_By = {
  index?: InputMaybe<Order_By>;
  stock?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "content_pay_per_view_content" */
export type Content_Pay_Per_View_Content_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Content_Pay_Per_View_Content_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Content_Pay_Per_View_Content_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamp']['input']>;
  fileURL?: InputMaybe<Scalars['String']['input']>;
  index?: InputMaybe<Scalars['Int']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  stock?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Content_Pay_Per_View_Content_Sum_Fields = {
  __typename?: 'content_pay_per_view_content_sum_fields';
  index?: Maybe<Scalars['Int']['output']>;
  stock?: Maybe<Scalars['Int']['output']>;
};

/** order by sum() on columns of table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Sum_Order_By = {
  index?: InputMaybe<Order_By>;
  stock?: InputMaybe<Order_By>;
};

/** update columns of table "content.pay_per_view_content" */
export enum Content_Pay_Per_View_Content_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  FileUrl = 'fileURL',
  /** column name */
  Index = 'index',
  /** column name */
  ProductId = 'productID',
  /** column name */
  Stock = 'stock',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type Content_Pay_Per_View_Content_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Content_Pay_Per_View_Content_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Content_Pay_Per_View_Content_Set_Input>;
  /** filter the rows which have to be updated */
  where: Content_Pay_Per_View_Content_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Content_Pay_Per_View_Content_Var_Pop_Fields = {
  __typename?: 'content_pay_per_view_content_var_pop_fields';
  index?: Maybe<Scalars['Float']['output']>;
  stock?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Var_Pop_Order_By = {
  index?: InputMaybe<Order_By>;
  stock?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Content_Pay_Per_View_Content_Var_Samp_Fields = {
  __typename?: 'content_pay_per_view_content_var_samp_fields';
  index?: Maybe<Scalars['Float']['output']>;
  stock?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Var_Samp_Order_By = {
  index?: InputMaybe<Order_By>;
  stock?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Content_Pay_Per_View_Content_Variance_Fields = {
  __typename?: 'content_pay_per_view_content_variance_fields';
  index?: Maybe<Scalars['Float']['output']>;
  stock?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "content.pay_per_view_content" */
export type Content_Pay_Per_View_Content_Variance_Order_By = {
  index?: InputMaybe<Order_By>;
  stock?: InputMaybe<Order_By>;
};

/** ordering argument of a cursor */
export enum Cursor_Ordering {
  /** ascending ordering of the cursor */
  Asc = 'ASC',
  /** descending ordering of the cursor */
  Desc = 'DESC'
}

/** Boolean expression to compare columns of type "date". All fields are combined with logical 'AND'. */
export type Date_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['date']['input']>;
  _gt?: InputMaybe<Scalars['date']['input']>;
  _gte?: InputMaybe<Scalars['date']['input']>;
  _in?: InputMaybe<Array<Scalars['date']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['date']['input']>;
  _lte?: InputMaybe<Scalars['date']['input']>;
  _neq?: InputMaybe<Scalars['date']['input']>;
  _nin?: InputMaybe<Array<Scalars['date']['input']>>;
};

/** Boolean expression to compare columns of type "fee_taker". All fields are combined with logical 'AND'. */
export type Fee_Taker_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['fee_taker']['input']>;
  _gt?: InputMaybe<Scalars['fee_taker']['input']>;
  _gte?: InputMaybe<Scalars['fee_taker']['input']>;
  _in?: InputMaybe<Array<Scalars['fee_taker']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['fee_taker']['input']>;
  _lte?: InputMaybe<Scalars['fee_taker']['input']>;
  _neq?: InputMaybe<Scalars['fee_taker']['input']>;
  _nin?: InputMaybe<Array<Scalars['fee_taker']['input']>>;
};

/** columns and relationships of "fundraising.campaign_categories" */
export type Fundraising_Campaign_Categories = {
  __typename?: 'fundraising_campaign_categories';
  ID: Scalars['uuid']['output'];
  /** An array relationship */
  campaign_category_relations: Array<Fundraising_Campaign_Category_Relations>;
  /** An aggregate relationship */
  campaign_category_relations_aggregate: Fundraising_Campaign_Category_Relations_Aggregate;
  createdAt: Scalars['timestamptz']['output'];
  description: Scalars['String']['output'];
  name: Scalars['String']['output'];
  updatedAt: Scalars['timestamptz']['output'];
};


/** columns and relationships of "fundraising.campaign_categories" */
export type Fundraising_Campaign_CategoriesCampaign_Category_RelationsArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
};


/** columns and relationships of "fundraising.campaign_categories" */
export type Fundraising_Campaign_CategoriesCampaign_Category_Relations_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
};

/** aggregated selection of "fundraising.campaign_categories" */
export type Fundraising_Campaign_Categories_Aggregate = {
  __typename?: 'fundraising_campaign_categories_aggregate';
  aggregate?: Maybe<Fundraising_Campaign_Categories_Aggregate_Fields>;
  nodes: Array<Fundraising_Campaign_Categories>;
};

/** aggregate fields of "fundraising.campaign_categories" */
export type Fundraising_Campaign_Categories_Aggregate_Fields = {
  __typename?: 'fundraising_campaign_categories_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Fundraising_Campaign_Categories_Max_Fields>;
  min?: Maybe<Fundraising_Campaign_Categories_Min_Fields>;
};


/** aggregate fields of "fundraising.campaign_categories" */
export type Fundraising_Campaign_Categories_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Fundraising_Campaign_Categories_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "fundraising.campaign_categories". All fields are combined with a logical 'AND'. */
export type Fundraising_Campaign_Categories_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Fundraising_Campaign_Categories_Bool_Exp>>;
  _not?: InputMaybe<Fundraising_Campaign_Categories_Bool_Exp>;
  _or?: InputMaybe<Array<Fundraising_Campaign_Categories_Bool_Exp>>;
  campaign_category_relations?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
  campaign_category_relations_aggregate?: InputMaybe<Fundraising_Campaign_Category_Relations_Aggregate_Bool_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  description?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "fundraising.campaign_categories" */
export enum Fundraising_Campaign_Categories_Constraint {
  /** unique or primary key constraint on columns "ID" */
  CampaignCategoriesPkey = 'campaign_categories_pkey'
}

/** input type for inserting data into table "fundraising.campaign_categories" */
export type Fundraising_Campaign_Categories_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  campaign_category_relations?: InputMaybe<Fundraising_Campaign_Category_Relations_Arr_Rel_Insert_Input>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Fundraising_Campaign_Categories_Max_Fields = {
  __typename?: 'fundraising_campaign_categories_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Fundraising_Campaign_Categories_Min_Fields = {
  __typename?: 'fundraising_campaign_categories_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "fundraising.campaign_categories" */
export type Fundraising_Campaign_Categories_Mutation_Response = {
  __typename?: 'fundraising_campaign_categories_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Fundraising_Campaign_Categories>;
};

/** input type for inserting object relation for remote table "fundraising.campaign_categories" */
export type Fundraising_Campaign_Categories_Obj_Rel_Insert_Input = {
  data: Fundraising_Campaign_Categories_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Fundraising_Campaign_Categories_On_Conflict>;
};

/** on_conflict condition type for table "fundraising.campaign_categories" */
export type Fundraising_Campaign_Categories_On_Conflict = {
  constraint: Fundraising_Campaign_Categories_Constraint;
  update_columns?: Array<Fundraising_Campaign_Categories_Update_Column>;
  where?: InputMaybe<Fundraising_Campaign_Categories_Bool_Exp>;
};

/** Ordering options when selecting data from "fundraising.campaign_categories". */
export type Fundraising_Campaign_Categories_Order_By = {
  ID?: InputMaybe<Order_By>;
  campaign_category_relations_aggregate?: InputMaybe<Fundraising_Campaign_Category_Relations_Aggregate_Order_By>;
  createdAt?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: fundraising.campaign_categories */
export type Fundraising_Campaign_Categories_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "fundraising.campaign_categories" */
export enum Fundraising_Campaign_Categories_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Description = 'description',
  /** column name */
  Name = 'name',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** input type for updating data in table "fundraising.campaign_categories" */
export type Fundraising_Campaign_Categories_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "fundraising_campaign_categories" */
export type Fundraising_Campaign_Categories_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Fundraising_Campaign_Categories_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Fundraising_Campaign_Categories_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "fundraising.campaign_categories" */
export enum Fundraising_Campaign_Categories_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Description = 'description',
  /** column name */
  Name = 'name',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type Fundraising_Campaign_Categories_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Fundraising_Campaign_Categories_Set_Input>;
  /** filter the rows which have to be updated */
  where: Fundraising_Campaign_Categories_Bool_Exp;
};

/** columns and relationships of "fundraising.campaign_category_relations" */
export type Fundraising_Campaign_Category_Relations = {
  __typename?: 'fundraising_campaign_category_relations';
  /** An object relationship */
  campaign: Fundraising_Campaigns;
  campaignID: Scalars['uuid']['output'];
  /** An object relationship */
  campaign_category: Fundraising_Campaign_Categories;
  categoryID: Scalars['uuid']['output'];
};

/** aggregated selection of "fundraising.campaign_category_relations" */
export type Fundraising_Campaign_Category_Relations_Aggregate = {
  __typename?: 'fundraising_campaign_category_relations_aggregate';
  aggregate?: Maybe<Fundraising_Campaign_Category_Relations_Aggregate_Fields>;
  nodes: Array<Fundraising_Campaign_Category_Relations>;
};

export type Fundraising_Campaign_Category_Relations_Aggregate_Bool_Exp = {
  count?: InputMaybe<Fundraising_Campaign_Category_Relations_Aggregate_Bool_Exp_Count>;
};

export type Fundraising_Campaign_Category_Relations_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "fundraising.campaign_category_relations" */
export type Fundraising_Campaign_Category_Relations_Aggregate_Fields = {
  __typename?: 'fundraising_campaign_category_relations_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Fundraising_Campaign_Category_Relations_Max_Fields>;
  min?: Maybe<Fundraising_Campaign_Category_Relations_Min_Fields>;
};


/** aggregate fields of "fundraising.campaign_category_relations" */
export type Fundraising_Campaign_Category_Relations_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "fundraising.campaign_category_relations" */
export type Fundraising_Campaign_Category_Relations_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Fundraising_Campaign_Category_Relations_Max_Order_By>;
  min?: InputMaybe<Fundraising_Campaign_Category_Relations_Min_Order_By>;
};

/** input type for inserting array relation for remote table "fundraising.campaign_category_relations" */
export type Fundraising_Campaign_Category_Relations_Arr_Rel_Insert_Input = {
  data: Array<Fundraising_Campaign_Category_Relations_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Fundraising_Campaign_Category_Relations_On_Conflict>;
};

/** Boolean expression to filter rows from the table "fundraising.campaign_category_relations". All fields are combined with a logical 'AND'. */
export type Fundraising_Campaign_Category_Relations_Bool_Exp = {
  _and?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Bool_Exp>>;
  _not?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
  _or?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Bool_Exp>>;
  campaign?: InputMaybe<Fundraising_Campaigns_Bool_Exp>;
  campaignID?: InputMaybe<Uuid_Comparison_Exp>;
  campaign_category?: InputMaybe<Fundraising_Campaign_Categories_Bool_Exp>;
  categoryID?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "fundraising.campaign_category_relations" */
export enum Fundraising_Campaign_Category_Relations_Constraint {
  /** unique or primary key constraint on columns "campaignID", "categoryID" */
  CampaignCategoryRelationsPkey = 'campaign_category_relations_pkey'
}

/** input type for inserting data into table "fundraising.campaign_category_relations" */
export type Fundraising_Campaign_Category_Relations_Insert_Input = {
  campaign?: InputMaybe<Fundraising_Campaigns_Obj_Rel_Insert_Input>;
  campaignID?: InputMaybe<Scalars['uuid']['input']>;
  campaign_category?: InputMaybe<Fundraising_Campaign_Categories_Obj_Rel_Insert_Input>;
  categoryID?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Fundraising_Campaign_Category_Relations_Max_Fields = {
  __typename?: 'fundraising_campaign_category_relations_max_fields';
  campaignID?: Maybe<Scalars['uuid']['output']>;
  categoryID?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "fundraising.campaign_category_relations" */
export type Fundraising_Campaign_Category_Relations_Max_Order_By = {
  campaignID?: InputMaybe<Order_By>;
  categoryID?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Fundraising_Campaign_Category_Relations_Min_Fields = {
  __typename?: 'fundraising_campaign_category_relations_min_fields';
  campaignID?: Maybe<Scalars['uuid']['output']>;
  categoryID?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "fundraising.campaign_category_relations" */
export type Fundraising_Campaign_Category_Relations_Min_Order_By = {
  campaignID?: InputMaybe<Order_By>;
  categoryID?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "fundraising.campaign_category_relations" */
export type Fundraising_Campaign_Category_Relations_Mutation_Response = {
  __typename?: 'fundraising_campaign_category_relations_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Fundraising_Campaign_Category_Relations>;
};

/** on_conflict condition type for table "fundraising.campaign_category_relations" */
export type Fundraising_Campaign_Category_Relations_On_Conflict = {
  constraint: Fundraising_Campaign_Category_Relations_Constraint;
  update_columns?: Array<Fundraising_Campaign_Category_Relations_Update_Column>;
  where?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
};

/** Ordering options when selecting data from "fundraising.campaign_category_relations". */
export type Fundraising_Campaign_Category_Relations_Order_By = {
  campaign?: InputMaybe<Fundraising_Campaigns_Order_By>;
  campaignID?: InputMaybe<Order_By>;
  campaign_category?: InputMaybe<Fundraising_Campaign_Categories_Order_By>;
  categoryID?: InputMaybe<Order_By>;
};

/** primary key columns input for table: fundraising.campaign_category_relations */
export type Fundraising_Campaign_Category_Relations_Pk_Columns_Input = {
  campaignID: Scalars['uuid']['input'];
  categoryID: Scalars['uuid']['input'];
};

/** select columns of table "fundraising.campaign_category_relations" */
export enum Fundraising_Campaign_Category_Relations_Select_Column {
  /** column name */
  CampaignId = 'campaignID',
  /** column name */
  CategoryId = 'categoryID'
}

/** input type for updating data in table "fundraising.campaign_category_relations" */
export type Fundraising_Campaign_Category_Relations_Set_Input = {
  campaignID?: InputMaybe<Scalars['uuid']['input']>;
  categoryID?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "fundraising_campaign_category_relations" */
export type Fundraising_Campaign_Category_Relations_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Fundraising_Campaign_Category_Relations_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Fundraising_Campaign_Category_Relations_Stream_Cursor_Value_Input = {
  campaignID?: InputMaybe<Scalars['uuid']['input']>;
  categoryID?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "fundraising.campaign_category_relations" */
export enum Fundraising_Campaign_Category_Relations_Update_Column {
  /** column name */
  CampaignId = 'campaignID',
  /** column name */
  CategoryId = 'categoryID'
}

export type Fundraising_Campaign_Category_Relations_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Fundraising_Campaign_Category_Relations_Set_Input>;
  /** filter the rows which have to be updated */
  where: Fundraising_Campaign_Category_Relations_Bool_Exp;
};

/** columns and relationships of "fundraising.campaign_updates" */
export type Fundraising_Campaign_Updates = {
  __typename?: 'fundraising_campaign_updates';
  ID: Scalars['uuid']['output'];
  /** An object relationship */
  campaign: Fundraising_Campaigns;
  campaignID: Scalars['uuid']['output'];
  content: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['timestamptz']['output'];
};

/** aggregated selection of "fundraising.campaign_updates" */
export type Fundraising_Campaign_Updates_Aggregate = {
  __typename?: 'fundraising_campaign_updates_aggregate';
  aggregate?: Maybe<Fundraising_Campaign_Updates_Aggregate_Fields>;
  nodes: Array<Fundraising_Campaign_Updates>;
};

export type Fundraising_Campaign_Updates_Aggregate_Bool_Exp = {
  count?: InputMaybe<Fundraising_Campaign_Updates_Aggregate_Bool_Exp_Count>;
};

export type Fundraising_Campaign_Updates_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Fundraising_Campaign_Updates_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Fundraising_Campaign_Updates_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "fundraising.campaign_updates" */
export type Fundraising_Campaign_Updates_Aggregate_Fields = {
  __typename?: 'fundraising_campaign_updates_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Fundraising_Campaign_Updates_Max_Fields>;
  min?: Maybe<Fundraising_Campaign_Updates_Min_Fields>;
};


/** aggregate fields of "fundraising.campaign_updates" */
export type Fundraising_Campaign_Updates_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Fundraising_Campaign_Updates_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "fundraising.campaign_updates" */
export type Fundraising_Campaign_Updates_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Fundraising_Campaign_Updates_Max_Order_By>;
  min?: InputMaybe<Fundraising_Campaign_Updates_Min_Order_By>;
};

/** input type for inserting array relation for remote table "fundraising.campaign_updates" */
export type Fundraising_Campaign_Updates_Arr_Rel_Insert_Input = {
  data: Array<Fundraising_Campaign_Updates_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Fundraising_Campaign_Updates_On_Conflict>;
};

/** Boolean expression to filter rows from the table "fundraising.campaign_updates". All fields are combined with a logical 'AND'. */
export type Fundraising_Campaign_Updates_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Fundraising_Campaign_Updates_Bool_Exp>>;
  _not?: InputMaybe<Fundraising_Campaign_Updates_Bool_Exp>;
  _or?: InputMaybe<Array<Fundraising_Campaign_Updates_Bool_Exp>>;
  campaign?: InputMaybe<Fundraising_Campaigns_Bool_Exp>;
  campaignID?: InputMaybe<Uuid_Comparison_Exp>;
  content?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  title?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "fundraising.campaign_updates" */
export enum Fundraising_Campaign_Updates_Constraint {
  /** unique or primary key constraint on columns "ID" */
  CampaignUpdatesPkey = 'campaign_updates_pkey'
}

/** input type for inserting data into table "fundraising.campaign_updates" */
export type Fundraising_Campaign_Updates_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  campaign?: InputMaybe<Fundraising_Campaigns_Obj_Rel_Insert_Input>;
  campaignID?: InputMaybe<Scalars['uuid']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Fundraising_Campaign_Updates_Max_Fields = {
  __typename?: 'fundraising_campaign_updates_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  campaignID?: Maybe<Scalars['uuid']['output']>;
  content?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by max() on columns of table "fundraising.campaign_updates" */
export type Fundraising_Campaign_Updates_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  campaignID?: InputMaybe<Order_By>;
  content?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Fundraising_Campaign_Updates_Min_Fields = {
  __typename?: 'fundraising_campaign_updates_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  campaignID?: Maybe<Scalars['uuid']['output']>;
  content?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by min() on columns of table "fundraising.campaign_updates" */
export type Fundraising_Campaign_Updates_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  campaignID?: InputMaybe<Order_By>;
  content?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "fundraising.campaign_updates" */
export type Fundraising_Campaign_Updates_Mutation_Response = {
  __typename?: 'fundraising_campaign_updates_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Fundraising_Campaign_Updates>;
};

/** on_conflict condition type for table "fundraising.campaign_updates" */
export type Fundraising_Campaign_Updates_On_Conflict = {
  constraint: Fundraising_Campaign_Updates_Constraint;
  update_columns?: Array<Fundraising_Campaign_Updates_Update_Column>;
  where?: InputMaybe<Fundraising_Campaign_Updates_Bool_Exp>;
};

/** Ordering options when selecting data from "fundraising.campaign_updates". */
export type Fundraising_Campaign_Updates_Order_By = {
  ID?: InputMaybe<Order_By>;
  campaign?: InputMaybe<Fundraising_Campaigns_Order_By>;
  campaignID?: InputMaybe<Order_By>;
  content?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: fundraising.campaign_updates */
export type Fundraising_Campaign_Updates_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "fundraising.campaign_updates" */
export enum Fundraising_Campaign_Updates_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CampaignId = 'campaignID',
  /** column name */
  Content = 'content',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Title = 'title',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** input type for updating data in table "fundraising.campaign_updates" */
export type Fundraising_Campaign_Updates_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  campaignID?: InputMaybe<Scalars['uuid']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "fundraising_campaign_updates" */
export type Fundraising_Campaign_Updates_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Fundraising_Campaign_Updates_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Fundraising_Campaign_Updates_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  campaignID?: InputMaybe<Scalars['uuid']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "fundraising.campaign_updates" */
export enum Fundraising_Campaign_Updates_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CampaignId = 'campaignID',
  /** column name */
  Content = 'content',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Title = 'title',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type Fundraising_Campaign_Updates_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Fundraising_Campaign_Updates_Set_Input>;
  /** filter the rows which have to be updated */
  where: Fundraising_Campaign_Updates_Bool_Exp;
};

/** columns and relationships of "fundraising.campaigns" */
export type Fundraising_Campaigns = {
  __typename?: 'fundraising_campaigns';
  ID: Scalars['uuid']['output'];
  amount: Scalars['bigint']['output'];
  /** An array relationship */
  campaign_category_relations: Array<Fundraising_Campaign_Category_Relations>;
  /** An aggregate relationship */
  campaign_category_relations_aggregate: Fundraising_Campaign_Category_Relations_Aggregate;
  /** An array relationship */
  campaign_updates: Array<Fundraising_Campaign_Updates>;
  /** An aggregate relationship */
  campaign_updates_aggregate: Fundraising_Campaign_Updates_Aggregate;
  /** An array relationship */
  contributions: Array<Fundraising_Contributions>;
  /** An aggregate relationship */
  contributions_aggregate: Fundraising_Contributions_Aggregate;
  createdAt: Scalars['timestamptz']['output'];
  creatorID: Scalars['String']['output'];
  deadline?: Maybe<Scalars['timestamptz']['output']>;
  /** An object relationship */
  product: Store_Products;
  productID: Scalars['uuid']['output'];
  status: Scalars['fundraising_status']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  /** An object relationship */
  user: Oauth_Users;
};


/** columns and relationships of "fundraising.campaigns" */
export type Fundraising_CampaignsCampaign_Category_RelationsArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
};


/** columns and relationships of "fundraising.campaigns" */
export type Fundraising_CampaignsCampaign_Category_Relations_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
};


/** columns and relationships of "fundraising.campaigns" */
export type Fundraising_CampaignsCampaign_UpdatesArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Updates_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Updates_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Updates_Bool_Exp>;
};


/** columns and relationships of "fundraising.campaigns" */
export type Fundraising_CampaignsCampaign_Updates_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Updates_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Updates_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Updates_Bool_Exp>;
};


/** columns and relationships of "fundraising.campaigns" */
export type Fundraising_CampaignsContributionsArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Contributions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Contributions_Order_By>>;
  where?: InputMaybe<Fundraising_Contributions_Bool_Exp>;
};


/** columns and relationships of "fundraising.campaigns" */
export type Fundraising_CampaignsContributions_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Contributions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Contributions_Order_By>>;
  where?: InputMaybe<Fundraising_Contributions_Bool_Exp>;
};

/** aggregated selection of "fundraising.campaigns" */
export type Fundraising_Campaigns_Aggregate = {
  __typename?: 'fundraising_campaigns_aggregate';
  aggregate?: Maybe<Fundraising_Campaigns_Aggregate_Fields>;
  nodes: Array<Fundraising_Campaigns>;
};

/** aggregate fields of "fundraising.campaigns" */
export type Fundraising_Campaigns_Aggregate_Fields = {
  __typename?: 'fundraising_campaigns_aggregate_fields';
  avg?: Maybe<Fundraising_Campaigns_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Fundraising_Campaigns_Max_Fields>;
  min?: Maybe<Fundraising_Campaigns_Min_Fields>;
  stddev?: Maybe<Fundraising_Campaigns_Stddev_Fields>;
  stddev_pop?: Maybe<Fundraising_Campaigns_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Fundraising_Campaigns_Stddev_Samp_Fields>;
  sum?: Maybe<Fundraising_Campaigns_Sum_Fields>;
  var_pop?: Maybe<Fundraising_Campaigns_Var_Pop_Fields>;
  var_samp?: Maybe<Fundraising_Campaigns_Var_Samp_Fields>;
  variance?: Maybe<Fundraising_Campaigns_Variance_Fields>;
};


/** aggregate fields of "fundraising.campaigns" */
export type Fundraising_Campaigns_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Fundraising_Campaigns_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Fundraising_Campaigns_Avg_Fields = {
  __typename?: 'fundraising_campaigns_avg_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "fundraising.campaigns". All fields are combined with a logical 'AND'. */
export type Fundraising_Campaigns_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Fundraising_Campaigns_Bool_Exp>>;
  _not?: InputMaybe<Fundraising_Campaigns_Bool_Exp>;
  _or?: InputMaybe<Array<Fundraising_Campaigns_Bool_Exp>>;
  amount?: InputMaybe<Bigint_Comparison_Exp>;
  campaign_category_relations?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
  campaign_category_relations_aggregate?: InputMaybe<Fundraising_Campaign_Category_Relations_Aggregate_Bool_Exp>;
  campaign_updates?: InputMaybe<Fundraising_Campaign_Updates_Bool_Exp>;
  campaign_updates_aggregate?: InputMaybe<Fundraising_Campaign_Updates_Aggregate_Bool_Exp>;
  contributions?: InputMaybe<Fundraising_Contributions_Bool_Exp>;
  contributions_aggregate?: InputMaybe<Fundraising_Contributions_Aggregate_Bool_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  deadline?: InputMaybe<Timestamptz_Comparison_Exp>;
  product?: InputMaybe<Store_Products_Bool_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  status?: InputMaybe<Fundraising_Status_Comparison_Exp>;
  title?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  user?: InputMaybe<Oauth_Users_Bool_Exp>;
};

/** unique or primary key constraints on table "fundraising.campaigns" */
export enum Fundraising_Campaigns_Constraint {
  /** unique or primary key constraint on columns "ID" */
  CampaignsPkey = 'campaigns_pkey',
  /** unique or primary key constraint on columns "productID" */
  CampaignsProductIdKey = 'campaigns_productID_key'
}

/** input type for incrementing numeric columns in table "fundraising.campaigns" */
export type Fundraising_Campaigns_Inc_Input = {
  amount?: InputMaybe<Scalars['bigint']['input']>;
};

/** input type for inserting data into table "fundraising.campaigns" */
export type Fundraising_Campaigns_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['bigint']['input']>;
  campaign_category_relations?: InputMaybe<Fundraising_Campaign_Category_Relations_Arr_Rel_Insert_Input>;
  campaign_updates?: InputMaybe<Fundraising_Campaign_Updates_Arr_Rel_Insert_Input>;
  contributions?: InputMaybe<Fundraising_Contributions_Arr_Rel_Insert_Input>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  deadline?: InputMaybe<Scalars['timestamptz']['input']>;
  product?: InputMaybe<Store_Products_Obj_Rel_Insert_Input>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  status?: InputMaybe<Scalars['fundraising_status']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  user?: InputMaybe<Oauth_Users_Obj_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Fundraising_Campaigns_Max_Fields = {
  __typename?: 'fundraising_campaigns_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  amount?: Maybe<Scalars['bigint']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  deadline?: Maybe<Scalars['timestamptz']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  status?: Maybe<Scalars['fundraising_status']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Fundraising_Campaigns_Min_Fields = {
  __typename?: 'fundraising_campaigns_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  amount?: Maybe<Scalars['bigint']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  deadline?: Maybe<Scalars['timestamptz']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  status?: Maybe<Scalars['fundraising_status']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "fundraising.campaigns" */
export type Fundraising_Campaigns_Mutation_Response = {
  __typename?: 'fundraising_campaigns_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Fundraising_Campaigns>;
};

/** input type for inserting object relation for remote table "fundraising.campaigns" */
export type Fundraising_Campaigns_Obj_Rel_Insert_Input = {
  data: Fundraising_Campaigns_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Fundraising_Campaigns_On_Conflict>;
};

/** on_conflict condition type for table "fundraising.campaigns" */
export type Fundraising_Campaigns_On_Conflict = {
  constraint: Fundraising_Campaigns_Constraint;
  update_columns?: Array<Fundraising_Campaigns_Update_Column>;
  where?: InputMaybe<Fundraising_Campaigns_Bool_Exp>;
};

/** Ordering options when selecting data from "fundraising.campaigns". */
export type Fundraising_Campaigns_Order_By = {
  ID?: InputMaybe<Order_By>;
  amount?: InputMaybe<Order_By>;
  campaign_category_relations_aggregate?: InputMaybe<Fundraising_Campaign_Category_Relations_Aggregate_Order_By>;
  campaign_updates_aggregate?: InputMaybe<Fundraising_Campaign_Updates_Aggregate_Order_By>;
  contributions_aggregate?: InputMaybe<Fundraising_Contributions_Aggregate_Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  deadline?: InputMaybe<Order_By>;
  product?: InputMaybe<Store_Products_Order_By>;
  productID?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  title?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  user?: InputMaybe<Oauth_Users_Order_By>;
};

/** primary key columns input for table: fundraising.campaigns */
export type Fundraising_Campaigns_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "fundraising.campaigns" */
export enum Fundraising_Campaigns_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Amount = 'amount',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Deadline = 'deadline',
  /** column name */
  ProductId = 'productID',
  /** column name */
  Status = 'status',
  /** column name */
  Title = 'title',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** input type for updating data in table "fundraising.campaigns" */
export type Fundraising_Campaigns_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['bigint']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  deadline?: InputMaybe<Scalars['timestamptz']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  status?: InputMaybe<Scalars['fundraising_status']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Fundraising_Campaigns_Stddev_Fields = {
  __typename?: 'fundraising_campaigns_stddev_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Fundraising_Campaigns_Stddev_Pop_Fields = {
  __typename?: 'fundraising_campaigns_stddev_pop_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Fundraising_Campaigns_Stddev_Samp_Fields = {
  __typename?: 'fundraising_campaigns_stddev_samp_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "fundraising_campaigns" */
export type Fundraising_Campaigns_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Fundraising_Campaigns_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Fundraising_Campaigns_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['bigint']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  deadline?: InputMaybe<Scalars['timestamptz']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  status?: InputMaybe<Scalars['fundraising_status']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Fundraising_Campaigns_Sum_Fields = {
  __typename?: 'fundraising_campaigns_sum_fields';
  amount?: Maybe<Scalars['bigint']['output']>;
};

/** update columns of table "fundraising.campaigns" */
export enum Fundraising_Campaigns_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Amount = 'amount',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Deadline = 'deadline',
  /** column name */
  ProductId = 'productID',
  /** column name */
  Status = 'status',
  /** column name */
  Title = 'title',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type Fundraising_Campaigns_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Fundraising_Campaigns_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Fundraising_Campaigns_Set_Input>;
  /** filter the rows which have to be updated */
  where: Fundraising_Campaigns_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Fundraising_Campaigns_Var_Pop_Fields = {
  __typename?: 'fundraising_campaigns_var_pop_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Fundraising_Campaigns_Var_Samp_Fields = {
  __typename?: 'fundraising_campaigns_var_samp_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Fundraising_Campaigns_Variance_Fields = {
  __typename?: 'fundraising_campaigns_variance_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "fundraising.contributions" */
export type Fundraising_Contributions = {
  __typename?: 'fundraising_contributions';
  ID: Scalars['uuid']['output'];
  amount: Scalars['Int']['output'];
  /** An object relationship */
  campaign: Fundraising_Campaigns;
  campaignID: Scalars['uuid']['output'];
  createdAt: Scalars['timestamptz']['output'];
  isAnonymous: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  userEmail: Scalars['String']['output'];
};

/** aggregated selection of "fundraising.contributions" */
export type Fundraising_Contributions_Aggregate = {
  __typename?: 'fundraising_contributions_aggregate';
  aggregate?: Maybe<Fundraising_Contributions_Aggregate_Fields>;
  nodes: Array<Fundraising_Contributions>;
};

export type Fundraising_Contributions_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Fundraising_Contributions_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Fundraising_Contributions_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Fundraising_Contributions_Aggregate_Bool_Exp_Count>;
};

export type Fundraising_Contributions_Aggregate_Bool_Exp_Bool_And = {
  arguments: Fundraising_Contributions_Select_Column_Fundraising_Contributions_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Fundraising_Contributions_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Fundraising_Contributions_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Fundraising_Contributions_Select_Column_Fundraising_Contributions_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Fundraising_Contributions_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Fundraising_Contributions_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Fundraising_Contributions_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Fundraising_Contributions_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "fundraising.contributions" */
export type Fundraising_Contributions_Aggregate_Fields = {
  __typename?: 'fundraising_contributions_aggregate_fields';
  avg?: Maybe<Fundraising_Contributions_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Fundraising_Contributions_Max_Fields>;
  min?: Maybe<Fundraising_Contributions_Min_Fields>;
  stddev?: Maybe<Fundraising_Contributions_Stddev_Fields>;
  stddev_pop?: Maybe<Fundraising_Contributions_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Fundraising_Contributions_Stddev_Samp_Fields>;
  sum?: Maybe<Fundraising_Contributions_Sum_Fields>;
  var_pop?: Maybe<Fundraising_Contributions_Var_Pop_Fields>;
  var_samp?: Maybe<Fundraising_Contributions_Var_Samp_Fields>;
  variance?: Maybe<Fundraising_Contributions_Variance_Fields>;
};


/** aggregate fields of "fundraising.contributions" */
export type Fundraising_Contributions_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Fundraising_Contributions_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "fundraising.contributions" */
export type Fundraising_Contributions_Aggregate_Order_By = {
  avg?: InputMaybe<Fundraising_Contributions_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Fundraising_Contributions_Max_Order_By>;
  min?: InputMaybe<Fundraising_Contributions_Min_Order_By>;
  stddev?: InputMaybe<Fundraising_Contributions_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Fundraising_Contributions_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Fundraising_Contributions_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Fundraising_Contributions_Sum_Order_By>;
  var_pop?: InputMaybe<Fundraising_Contributions_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Fundraising_Contributions_Var_Samp_Order_By>;
  variance?: InputMaybe<Fundraising_Contributions_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "fundraising.contributions" */
export type Fundraising_Contributions_Arr_Rel_Insert_Input = {
  data: Array<Fundraising_Contributions_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Fundraising_Contributions_On_Conflict>;
};

/** aggregate avg on columns */
export type Fundraising_Contributions_Avg_Fields = {
  __typename?: 'fundraising_contributions_avg_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "fundraising.contributions" */
export type Fundraising_Contributions_Avg_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "fundraising.contributions". All fields are combined with a logical 'AND'. */
export type Fundraising_Contributions_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Fundraising_Contributions_Bool_Exp>>;
  _not?: InputMaybe<Fundraising_Contributions_Bool_Exp>;
  _or?: InputMaybe<Array<Fundraising_Contributions_Bool_Exp>>;
  amount?: InputMaybe<Int_Comparison_Exp>;
  campaign?: InputMaybe<Fundraising_Campaigns_Bool_Exp>;
  campaignID?: InputMaybe<Uuid_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  isAnonymous?: InputMaybe<Boolean_Comparison_Exp>;
  message?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  userEmail?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "fundraising.contributions" */
export enum Fundraising_Contributions_Constraint {
  /** unique or primary key constraint on columns "ID" */
  ContributionsPkey = 'contributions_pkey'
}

/** input type for incrementing numeric columns in table "fundraising.contributions" */
export type Fundraising_Contributions_Inc_Input = {
  amount?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "fundraising.contributions" */
export type Fundraising_Contributions_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['Int']['input']>;
  campaign?: InputMaybe<Fundraising_Campaigns_Obj_Rel_Insert_Input>;
  campaignID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isAnonymous?: InputMaybe<Scalars['Boolean']['input']>;
  message?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Fundraising_Contributions_Max_Fields = {
  __typename?: 'fundraising_contributions_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  amount?: Maybe<Scalars['Int']['output']>;
  campaignID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userEmail?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "fundraising.contributions" */
export type Fundraising_Contributions_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  amount?: InputMaybe<Order_By>;
  campaignID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  message?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Fundraising_Contributions_Min_Fields = {
  __typename?: 'fundraising_contributions_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  amount?: Maybe<Scalars['Int']['output']>;
  campaignID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userEmail?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "fundraising.contributions" */
export type Fundraising_Contributions_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  amount?: InputMaybe<Order_By>;
  campaignID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  message?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "fundraising.contributions" */
export type Fundraising_Contributions_Mutation_Response = {
  __typename?: 'fundraising_contributions_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Fundraising_Contributions>;
};

/** on_conflict condition type for table "fundraising.contributions" */
export type Fundraising_Contributions_On_Conflict = {
  constraint: Fundraising_Contributions_Constraint;
  update_columns?: Array<Fundraising_Contributions_Update_Column>;
  where?: InputMaybe<Fundraising_Contributions_Bool_Exp>;
};

/** Ordering options when selecting data from "fundraising.contributions". */
export type Fundraising_Contributions_Order_By = {
  ID?: InputMaybe<Order_By>;
  amount?: InputMaybe<Order_By>;
  campaign?: InputMaybe<Fundraising_Campaigns_Order_By>;
  campaignID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  isAnonymous?: InputMaybe<Order_By>;
  message?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
};

/** primary key columns input for table: fundraising.contributions */
export type Fundraising_Contributions_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "fundraising.contributions" */
export enum Fundraising_Contributions_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Amount = 'amount',
  /** column name */
  CampaignId = 'campaignID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  IsAnonymous = 'isAnonymous',
  /** column name */
  Message = 'message',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserEmail = 'userEmail'
}

/** select "fundraising_contributions_aggregate_bool_exp_bool_and_arguments_columns" columns of table "fundraising.contributions" */
export enum Fundraising_Contributions_Select_Column_Fundraising_Contributions_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  IsAnonymous = 'isAnonymous'
}

/** select "fundraising_contributions_aggregate_bool_exp_bool_or_arguments_columns" columns of table "fundraising.contributions" */
export enum Fundraising_Contributions_Select_Column_Fundraising_Contributions_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  IsAnonymous = 'isAnonymous'
}

/** input type for updating data in table "fundraising.contributions" */
export type Fundraising_Contributions_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['Int']['input']>;
  campaignID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isAnonymous?: InputMaybe<Scalars['Boolean']['input']>;
  message?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Fundraising_Contributions_Stddev_Fields = {
  __typename?: 'fundraising_contributions_stddev_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "fundraising.contributions" */
export type Fundraising_Contributions_Stddev_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Fundraising_Contributions_Stddev_Pop_Fields = {
  __typename?: 'fundraising_contributions_stddev_pop_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "fundraising.contributions" */
export type Fundraising_Contributions_Stddev_Pop_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Fundraising_Contributions_Stddev_Samp_Fields = {
  __typename?: 'fundraising_contributions_stddev_samp_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "fundraising.contributions" */
export type Fundraising_Contributions_Stddev_Samp_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "fundraising_contributions" */
export type Fundraising_Contributions_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Fundraising_Contributions_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Fundraising_Contributions_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['Int']['input']>;
  campaignID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isAnonymous?: InputMaybe<Scalars['Boolean']['input']>;
  message?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Fundraising_Contributions_Sum_Fields = {
  __typename?: 'fundraising_contributions_sum_fields';
  amount?: Maybe<Scalars['Int']['output']>;
};

/** order by sum() on columns of table "fundraising.contributions" */
export type Fundraising_Contributions_Sum_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** update columns of table "fundraising.contributions" */
export enum Fundraising_Contributions_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Amount = 'amount',
  /** column name */
  CampaignId = 'campaignID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  IsAnonymous = 'isAnonymous',
  /** column name */
  Message = 'message',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserEmail = 'userEmail'
}

export type Fundraising_Contributions_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Fundraising_Contributions_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Fundraising_Contributions_Set_Input>;
  /** filter the rows which have to be updated */
  where: Fundraising_Contributions_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Fundraising_Contributions_Var_Pop_Fields = {
  __typename?: 'fundraising_contributions_var_pop_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "fundraising.contributions" */
export type Fundraising_Contributions_Var_Pop_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Fundraising_Contributions_Var_Samp_Fields = {
  __typename?: 'fundraising_contributions_var_samp_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "fundraising.contributions" */
export type Fundraising_Contributions_Var_Samp_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Fundraising_Contributions_Variance_Fields = {
  __typename?: 'fundraising_contributions_variance_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "fundraising.contributions" */
export type Fundraising_Contributions_Variance_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** Boolean expression to compare columns of type "fundraising_status". All fields are combined with logical 'AND'. */
export type Fundraising_Status_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['fundraising_status']['input']>;
  _gt?: InputMaybe<Scalars['fundraising_status']['input']>;
  _gte?: InputMaybe<Scalars['fundraising_status']['input']>;
  _in?: InputMaybe<Array<Scalars['fundraising_status']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['fundraising_status']['input']>;
  _lte?: InputMaybe<Scalars['fundraising_status']['input']>;
  _neq?: InputMaybe<Scalars['fundraising_status']['input']>;
  _nin?: InputMaybe<Array<Scalars['fundraising_status']['input']>>;
};

export type Jsonb_Cast_Exp = {
  String?: InputMaybe<String_Comparison_Exp>;
};

/** Boolean expression to compare columns of type "jsonb". All fields are combined with logical 'AND'. */
export type Jsonb_Comparison_Exp = {
  _cast?: InputMaybe<Jsonb_Cast_Exp>;
  /** is the column contained in the given json value */
  _contained_in?: InputMaybe<Scalars['jsonb']['input']>;
  /** does the column contain the given json value at the top level */
  _contains?: InputMaybe<Scalars['jsonb']['input']>;
  _eq?: InputMaybe<Scalars['jsonb']['input']>;
  _gt?: InputMaybe<Scalars['jsonb']['input']>;
  _gte?: InputMaybe<Scalars['jsonb']['input']>;
  /** does the string exist as a top-level key in the column */
  _has_key?: InputMaybe<Scalars['String']['input']>;
  /** do all of these strings exist as top-level keys in the column */
  _has_keys_all?: InputMaybe<Array<Scalars['String']['input']>>;
  /** do any of these strings exist as top-level keys in the column */
  _has_keys_any?: InputMaybe<Array<Scalars['String']['input']>>;
  _in?: InputMaybe<Array<Scalars['jsonb']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['jsonb']['input']>;
  _lte?: InputMaybe<Scalars['jsonb']['input']>;
  _neq?: InputMaybe<Scalars['jsonb']['input']>;
  _nin?: InputMaybe<Array<Scalars['jsonb']['input']>>;
};

/** columns and relationships of "link.clicks" */
export type Link_Clicks = {
  __typename?: 'link_clicks';
  createdAt: Scalars['timestamptz']['output'];
  creatorID: Scalars['String']['output'];
  date: Scalars['date']['output'];
  /** An object relationship */
  detail: Link_Details;
  id: Scalars['uuid']['output'];
  ipAddress: Scalars['String']['output'];
  linkID: Scalars['uuid']['output'];
  /** An object relationship */
  user: Oauth_Users;
  userAgent: Scalars['String']['output'];
};

/** aggregated selection of "link.clicks" */
export type Link_Clicks_Aggregate = {
  __typename?: 'link_clicks_aggregate';
  aggregate?: Maybe<Link_Clicks_Aggregate_Fields>;
  nodes: Array<Link_Clicks>;
};

export type Link_Clicks_Aggregate_Bool_Exp = {
  count?: InputMaybe<Link_Clicks_Aggregate_Bool_Exp_Count>;
};

export type Link_Clicks_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Link_Clicks_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Link_Clicks_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "link.clicks" */
export type Link_Clicks_Aggregate_Fields = {
  __typename?: 'link_clicks_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Link_Clicks_Max_Fields>;
  min?: Maybe<Link_Clicks_Min_Fields>;
};


/** aggregate fields of "link.clicks" */
export type Link_Clicks_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Link_Clicks_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "link.clicks" */
export type Link_Clicks_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Link_Clicks_Max_Order_By>;
  min?: InputMaybe<Link_Clicks_Min_Order_By>;
};

/** input type for inserting array relation for remote table "link.clicks" */
export type Link_Clicks_Arr_Rel_Insert_Input = {
  data: Array<Link_Clicks_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Link_Clicks_On_Conflict>;
};

/** Boolean expression to filter rows from the table "link.clicks". All fields are combined with a logical 'AND'. */
export type Link_Clicks_Bool_Exp = {
  _and?: InputMaybe<Array<Link_Clicks_Bool_Exp>>;
  _not?: InputMaybe<Link_Clicks_Bool_Exp>;
  _or?: InputMaybe<Array<Link_Clicks_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  date?: InputMaybe<Date_Comparison_Exp>;
  detail?: InputMaybe<Link_Details_Bool_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  ipAddress?: InputMaybe<String_Comparison_Exp>;
  linkID?: InputMaybe<Uuid_Comparison_Exp>;
  user?: InputMaybe<Oauth_Users_Bool_Exp>;
  userAgent?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "link.clicks" */
export enum Link_Clicks_Constraint {
  /** unique or primary key constraint on columns "id" */
  ClicksPkey = 'clicks_pkey'
}

/** input type for inserting data into table "link.clicks" */
export type Link_Clicks_Insert_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  detail?: InputMaybe<Link_Details_Obj_Rel_Insert_Input>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  ipAddress?: InputMaybe<Scalars['String']['input']>;
  linkID?: InputMaybe<Scalars['uuid']['input']>;
  user?: InputMaybe<Oauth_Users_Obj_Rel_Insert_Input>;
  userAgent?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Link_Clicks_Max_Fields = {
  __typename?: 'link_clicks_max_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  date?: Maybe<Scalars['date']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  ipAddress?: Maybe<Scalars['String']['output']>;
  linkID?: Maybe<Scalars['uuid']['output']>;
  userAgent?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "link.clicks" */
export type Link_Clicks_Max_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  date?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  ipAddress?: InputMaybe<Order_By>;
  linkID?: InputMaybe<Order_By>;
  userAgent?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Link_Clicks_Min_Fields = {
  __typename?: 'link_clicks_min_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  date?: Maybe<Scalars['date']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  ipAddress?: Maybe<Scalars['String']['output']>;
  linkID?: Maybe<Scalars['uuid']['output']>;
  userAgent?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "link.clicks" */
export type Link_Clicks_Min_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  date?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  ipAddress?: InputMaybe<Order_By>;
  linkID?: InputMaybe<Order_By>;
  userAgent?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "link.clicks" */
export type Link_Clicks_Mutation_Response = {
  __typename?: 'link_clicks_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Link_Clicks>;
};

/** on_conflict condition type for table "link.clicks" */
export type Link_Clicks_On_Conflict = {
  constraint: Link_Clicks_Constraint;
  update_columns?: Array<Link_Clicks_Update_Column>;
  where?: InputMaybe<Link_Clicks_Bool_Exp>;
};

/** Ordering options when selecting data from "link.clicks". */
export type Link_Clicks_Order_By = {
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  date?: InputMaybe<Order_By>;
  detail?: InputMaybe<Link_Details_Order_By>;
  id?: InputMaybe<Order_By>;
  ipAddress?: InputMaybe<Order_By>;
  linkID?: InputMaybe<Order_By>;
  user?: InputMaybe<Oauth_Users_Order_By>;
  userAgent?: InputMaybe<Order_By>;
};

/** primary key columns input for table: link.clicks */
export type Link_Clicks_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "link.clicks" */
export enum Link_Clicks_Select_Column {
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Date = 'date',
  /** column name */
  Id = 'id',
  /** column name */
  IpAddress = 'ipAddress',
  /** column name */
  LinkId = 'linkID',
  /** column name */
  UserAgent = 'userAgent'
}

/** input type for updating data in table "link.clicks" */
export type Link_Clicks_Set_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  ipAddress?: InputMaybe<Scalars['String']['input']>;
  linkID?: InputMaybe<Scalars['uuid']['input']>;
  userAgent?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "link_clicks" */
export type Link_Clicks_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Link_Clicks_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Link_Clicks_Stream_Cursor_Value_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['date']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  ipAddress?: InputMaybe<Scalars['String']['input']>;
  linkID?: InputMaybe<Scalars['uuid']['input']>;
  userAgent?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "link.clicks" */
export enum Link_Clicks_Update_Column {
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Date = 'date',
  /** column name */
  Id = 'id',
  /** column name */
  IpAddress = 'ipAddress',
  /** column name */
  LinkId = 'linkID',
  /** column name */
  UserAgent = 'userAgent'
}

export type Link_Clicks_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Link_Clicks_Set_Input>;
  /** filter the rows which have to be updated */
  where: Link_Clicks_Bool_Exp;
};

/** columns and relationships of "link.details" */
export type Link_Details = {
  __typename?: 'link_details';
  /** An array relationship */
  clicks: Array<Link_Clicks>;
  /** An aggregate relationship */
  clicks_aggregate: Link_Clicks_Aggregate;
  createdAt: Scalars['timestamptz']['output'];
  id: Scalars['uuid']['output'];
  /** An object relationship */
  product: Store_Products;
  productID: Scalars['uuid']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  url: Scalars['String']['output'];
};


/** columns and relationships of "link.details" */
export type Link_DetailsClicksArgs = {
  distinct_on?: InputMaybe<Array<Link_Clicks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Link_Clicks_Order_By>>;
  where?: InputMaybe<Link_Clicks_Bool_Exp>;
};


/** columns and relationships of "link.details" */
export type Link_DetailsClicks_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Link_Clicks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Link_Clicks_Order_By>>;
  where?: InputMaybe<Link_Clicks_Bool_Exp>;
};

/** aggregated selection of "link.details" */
export type Link_Details_Aggregate = {
  __typename?: 'link_details_aggregate';
  aggregate?: Maybe<Link_Details_Aggregate_Fields>;
  nodes: Array<Link_Details>;
};

/** aggregate fields of "link.details" */
export type Link_Details_Aggregate_Fields = {
  __typename?: 'link_details_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Link_Details_Max_Fields>;
  min?: Maybe<Link_Details_Min_Fields>;
};


/** aggregate fields of "link.details" */
export type Link_Details_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Link_Details_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "link.details". All fields are combined with a logical 'AND'. */
export type Link_Details_Bool_Exp = {
  _and?: InputMaybe<Array<Link_Details_Bool_Exp>>;
  _not?: InputMaybe<Link_Details_Bool_Exp>;
  _or?: InputMaybe<Array<Link_Details_Bool_Exp>>;
  clicks?: InputMaybe<Link_Clicks_Bool_Exp>;
  clicks_aggregate?: InputMaybe<Link_Clicks_Aggregate_Bool_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  id?: InputMaybe<Uuid_Comparison_Exp>;
  product?: InputMaybe<Store_Products_Bool_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  url?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "link.details" */
export enum Link_Details_Constraint {
  /** unique or primary key constraint on columns "id" */
  DetailsPkey = 'details_pkey',
  /** unique or primary key constraint on columns "productID" */
  DetailsProductIdKey = 'details_productID_key'
}

/** input type for inserting data into table "link.details" */
export type Link_Details_Insert_Input = {
  clicks?: InputMaybe<Link_Clicks_Arr_Rel_Insert_Input>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  product?: InputMaybe<Store_Products_Obj_Rel_Insert_Input>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Link_Details_Max_Fields = {
  __typename?: 'link_details_max_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Link_Details_Min_Fields = {
  __typename?: 'link_details_min_fields';
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  id?: Maybe<Scalars['uuid']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "link.details" */
export type Link_Details_Mutation_Response = {
  __typename?: 'link_details_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Link_Details>;
};

/** input type for inserting object relation for remote table "link.details" */
export type Link_Details_Obj_Rel_Insert_Input = {
  data: Link_Details_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Link_Details_On_Conflict>;
};

/** on_conflict condition type for table "link.details" */
export type Link_Details_On_Conflict = {
  constraint: Link_Details_Constraint;
  update_columns?: Array<Link_Details_Update_Column>;
  where?: InputMaybe<Link_Details_Bool_Exp>;
};

/** Ordering options when selecting data from "link.details". */
export type Link_Details_Order_By = {
  clicks_aggregate?: InputMaybe<Link_Clicks_Aggregate_Order_By>;
  createdAt?: InputMaybe<Order_By>;
  id?: InputMaybe<Order_By>;
  product?: InputMaybe<Store_Products_Order_By>;
  productID?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
};

/** primary key columns input for table: link.details */
export type Link_Details_Pk_Columns_Input = {
  id: Scalars['uuid']['input'];
};

/** select columns of table "link.details" */
export enum Link_Details_Select_Column {
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Id = 'id',
  /** column name */
  ProductId = 'productID',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  Url = 'url'
}

/** input type for updating data in table "link.details" */
export type Link_Details_Set_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "link_details" */
export type Link_Details_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Link_Details_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Link_Details_Stream_Cursor_Value_Input = {
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  id?: InputMaybe<Scalars['uuid']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "link.details" */
export enum Link_Details_Update_Column {
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Id = 'id',
  /** column name */
  ProductId = 'productID',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  Url = 'url'
}

export type Link_Details_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Link_Details_Set_Input>;
  /** filter the rows which have to be updated */
  where: Link_Details_Bool_Exp;
};

/** mutation root */
export type Mutation_Root = {
  __typename?: 'mutation_root';
  buyContent: Scalars['Boolean']['output'];
  buyMeeting: Scalars['Boolean']['output'];
  buyQnA: Scalars['Boolean']['output'];
  createAnswer: Answer;
  createBankAccount: BankAccount;
  createCalendarProduct: Product;
  createCampaignUpdate: CampaignUpdate;
  createFundraisingContribution: FundraisingContribution;
  createFundraisingProduct: Product;
  createLinkProduct: Product;
  createProduct: Product;
  createStore: Scalars['Boolean']['output'];
  createTip: Scalars['Boolean']['output'];
  createWithdrawal: Withdrawal;
  deleteProduct: Scalars['Boolean']['output'];
  /** delete data from the table: "analytics.daily_store_metrics" */
  delete_analytics_daily_store_metrics?: Maybe<Analytics_Daily_Store_Metrics_Mutation_Response>;
  /** delete single row from the table: "analytics.daily_store_metrics" */
  delete_analytics_daily_store_metrics_by_pk?: Maybe<Analytics_Daily_Store_Metrics>;
  /** delete data from the table: "analytics.mixpanel_export_jobs" */
  delete_analytics_mixpanel_export_jobs?: Maybe<Analytics_Mixpanel_Export_Jobs_Mutation_Response>;
  /** delete single row from the table: "analytics.mixpanel_export_jobs" */
  delete_analytics_mixpanel_export_jobs_by_pk?: Maybe<Analytics_Mixpanel_Export_Jobs>;
  /** delete data from the table: "analytics.monthly_store_metrics" */
  delete_analytics_monthly_store_metrics?: Maybe<Analytics_Monthly_Store_Metrics_Mutation_Response>;
  /** delete single row from the table: "analytics.monthly_store_metrics" */
  delete_analytics_monthly_store_metrics_by_pk?: Maybe<Analytics_Monthly_Store_Metrics>;
  /** delete data from the table: "analytics.product_clicks" */
  delete_analytics_product_clicks?: Maybe<Analytics_Product_Clicks_Mutation_Response>;
  /** delete single row from the table: "analytics.product_clicks" */
  delete_analytics_product_clicks_by_pk?: Maybe<Analytics_Product_Clicks>;
  /** delete data from the table: "analytics.product_purchases" */
  delete_analytics_product_purchases?: Maybe<Analytics_Product_Purchases_Mutation_Response>;
  /** delete single row from the table: "analytics.product_purchases" */
  delete_analytics_product_purchases_by_pk?: Maybe<Analytics_Product_Purchases>;
  /** delete data from the table: "analytics.product_views" */
  delete_analytics_product_views?: Maybe<Analytics_Product_Views_Mutation_Response>;
  /** delete single row from the table: "analytics.product_views" */
  delete_analytics_product_views_by_pk?: Maybe<Analytics_Product_Views>;
  /** delete data from the table: "analytics.store_metrics" */
  delete_analytics_store_metrics?: Maybe<Analytics_Store_Metrics_Mutation_Response>;
  /** delete single row from the table: "analytics.store_metrics" */
  delete_analytics_store_metrics_by_pk?: Maybe<Analytics_Store_Metrics>;
  /** delete data from the table: "analytics.store_views" */
  delete_analytics_store_views?: Maybe<Analytics_Store_Views_Mutation_Response>;
  /** delete single row from the table: "analytics.store_views" */
  delete_analytics_store_views_by_pk?: Maybe<Analytics_Store_Views>;
  /** delete data from the table: "analytics.weekly_store_metrics" */
  delete_analytics_weekly_store_metrics?: Maybe<Analytics_Weekly_Store_Metrics_Mutation_Response>;
  /** delete single row from the table: "analytics.weekly_store_metrics" */
  delete_analytics_weekly_store_metrics_by_pk?: Maybe<Analytics_Weekly_Store_Metrics>;
  /** delete data from the table: "calendar.availability" */
  delete_calendar_availability?: Maybe<Calendar_Availability_Mutation_Response>;
  /** delete single row from the table: "calendar.availability" */
  delete_calendar_availability_by_pk?: Maybe<Calendar_Availability>;
  /** delete data from the table: "calendar.bookings" */
  delete_calendar_bookings?: Maybe<Calendar_Bookings_Mutation_Response>;
  /** delete single row from the table: "calendar.bookings" */
  delete_calendar_bookings_by_pk?: Maybe<Calendar_Bookings>;
  /** delete data from the table: "calendar.exceptions" */
  delete_calendar_exceptions?: Maybe<Calendar_Exceptions_Mutation_Response>;
  /** delete single row from the table: "calendar.exceptions" */
  delete_calendar_exceptions_by_pk?: Maybe<Calendar_Exceptions>;
  /** delete data from the table: "content.course_details" */
  delete_content_course_details?: Maybe<Content_Course_Details_Mutation_Response>;
  /** delete single row from the table: "content.course_details" */
  delete_content_course_details_by_pk?: Maybe<Content_Course_Details>;
  /** delete data from the table: "content.course_sections" */
  delete_content_course_sections?: Maybe<Content_Course_Sections_Mutation_Response>;
  /** delete single row from the table: "content.course_sections" */
  delete_content_course_sections_by_pk?: Maybe<Content_Course_Sections>;
  /** delete data from the table: "content.pay_per_view_content" */
  delete_content_pay_per_view_content?: Maybe<Content_Pay_Per_View_Content_Mutation_Response>;
  /** delete single row from the table: "content.pay_per_view_content" */
  delete_content_pay_per_view_content_by_pk?: Maybe<Content_Pay_Per_View_Content>;
  /** delete data from the table: "fundraising.campaign_categories" */
  delete_fundraising_campaign_categories?: Maybe<Fundraising_Campaign_Categories_Mutation_Response>;
  /** delete single row from the table: "fundraising.campaign_categories" */
  delete_fundraising_campaign_categories_by_pk?: Maybe<Fundraising_Campaign_Categories>;
  /** delete data from the table: "fundraising.campaign_category_relations" */
  delete_fundraising_campaign_category_relations?: Maybe<Fundraising_Campaign_Category_Relations_Mutation_Response>;
  /** delete single row from the table: "fundraising.campaign_category_relations" */
  delete_fundraising_campaign_category_relations_by_pk?: Maybe<Fundraising_Campaign_Category_Relations>;
  /** delete data from the table: "fundraising.campaign_updates" */
  delete_fundraising_campaign_updates?: Maybe<Fundraising_Campaign_Updates_Mutation_Response>;
  /** delete single row from the table: "fundraising.campaign_updates" */
  delete_fundraising_campaign_updates_by_pk?: Maybe<Fundraising_Campaign_Updates>;
  /** delete data from the table: "fundraising.campaigns" */
  delete_fundraising_campaigns?: Maybe<Fundraising_Campaigns_Mutation_Response>;
  /** delete single row from the table: "fundraising.campaigns" */
  delete_fundraising_campaigns_by_pk?: Maybe<Fundraising_Campaigns>;
  /** delete data from the table: "fundraising.contributions" */
  delete_fundraising_contributions?: Maybe<Fundraising_Contributions_Mutation_Response>;
  /** delete single row from the table: "fundraising.contributions" */
  delete_fundraising_contributions_by_pk?: Maybe<Fundraising_Contributions>;
  /** delete data from the table: "link.clicks" */
  delete_link_clicks?: Maybe<Link_Clicks_Mutation_Response>;
  /** delete single row from the table: "link.clicks" */
  delete_link_clicks_by_pk?: Maybe<Link_Clicks>;
  /** delete data from the table: "link.details" */
  delete_link_details?: Maybe<Link_Details_Mutation_Response>;
  /** delete single row from the table: "link.details" */
  delete_link_details_by_pk?: Maybe<Link_Details>;
  /** delete data from the table: "oauth.users" */
  delete_oauth_users?: Maybe<Oauth_Users_Mutation_Response>;
  /** delete single row from the table: "oauth.users" */
  delete_oauth_users_by_pk?: Maybe<Oauth_Users>;
  /** delete data from the table: "payments.bank_accounts" */
  delete_payments_bank_accounts?: Maybe<Payments_Bank_Accounts_Mutation_Response>;
  /** delete single row from the table: "payments.bank_accounts" */
  delete_payments_bank_accounts_by_pk?: Maybe<Payments_Bank_Accounts>;
  /** delete data from the table: "payments.orders" */
  delete_payments_orders?: Maybe<Payments_Orders_Mutation_Response>;
  /** delete single row from the table: "payments.orders" */
  delete_payments_orders_by_pk?: Maybe<Payments_Orders>;
  /** delete data from the table: "payments.subscriptions" */
  delete_payments_subscriptions?: Maybe<Payments_Subscriptions_Mutation_Response>;
  /** delete single row from the table: "payments.subscriptions" */
  delete_payments_subscriptions_by_pk?: Maybe<Payments_Subscriptions>;
  /** delete data from the table: "payments.withdrawals" */
  delete_payments_withdrawals?: Maybe<Payments_Withdrawals_Mutation_Response>;
  /** delete single row from the table: "payments.withdrawals" */
  delete_payments_withdrawals_by_pk?: Maybe<Payments_Withdrawals>;
  /** delete data from the table: "profile.discord" */
  delete_profile_discord?: Maybe<Profile_Discord_Mutation_Response>;
  /** delete single row from the table: "profile.discord" */
  delete_profile_discord_by_pk?: Maybe<Profile_Discord>;
  /** delete data from the table: "profile.email" */
  delete_profile_email?: Maybe<Profile_Email_Mutation_Response>;
  /** delete single row from the table: "profile.email" */
  delete_profile_email_by_pk?: Maybe<Profile_Email>;
  /** delete data from the table: "profile.service_fees" */
  delete_profile_service_fees?: Maybe<Profile_Service_Fees_Mutation_Response>;
  /** delete single row from the table: "profile.service_fees" */
  delete_profile_service_fees_by_pk?: Maybe<Profile_Service_Fees>;
  /** delete data from the table: "profile.social_links" */
  delete_profile_social_links?: Maybe<Profile_Social_Links_Mutation_Response>;
  /** delete single row from the table: "profile.social_links" */
  delete_profile_social_links_by_pk?: Maybe<Profile_Social_Links>;
  /** delete data from the table: "profile.user_metrics" */
  delete_profile_user_metrics?: Maybe<Profile_User_Metrics_Mutation_Response>;
  /** delete single row from the table: "profile.user_metrics" */
  delete_profile_user_metrics_by_pk?: Maybe<Profile_User_Metrics>;
  /** delete data from the table: "profile.user_profiles" */
  delete_profile_user_profiles?: Maybe<Profile_User_Profiles_Mutation_Response>;
  /** delete single row from the table: "profile.user_profiles" */
  delete_profile_user_profiles_by_pk?: Maybe<Profile_User_Profiles>;
  /** delete data from the table: "profile.whatsapp" */
  delete_profile_whatsapp?: Maybe<Profile_Whatsapp_Mutation_Response>;
  /** delete single row from the table: "profile.whatsapp" */
  delete_profile_whatsapp_by_pk?: Maybe<Profile_Whatsapp>;
  /** delete data from the table: "qna.answers" */
  delete_qna_answers?: Maybe<Qna_Answers_Mutation_Response>;
  /** delete single row from the table: "qna.answers" */
  delete_qna_answers_by_pk?: Maybe<Qna_Answers>;
  /** delete data from the table: "qna.questions" */
  delete_qna_questions?: Maybe<Qna_Questions_Mutation_Response>;
  /** delete single row from the table: "qna.questions" */
  delete_qna_questions_by_pk?: Maybe<Qna_Questions>;
  /** delete data from the table: "referrals.referrals" */
  delete_referrals_referrals?: Maybe<Referrals_Referrals_Mutation_Response>;
  /** delete single row from the table: "referrals.referrals" */
  delete_referrals_referrals_by_pk?: Maybe<Referrals_Referrals>;
  /** delete data from the table: "referrals.referrers" */
  delete_referrals_referrers?: Maybe<Referrals_Referrers_Mutation_Response>;
  /** delete single row from the table: "referrals.referrers" */
  delete_referrals_referrers_by_pk?: Maybe<Referrals_Referrers>;
  /** delete data from the table: "requests.requests" */
  delete_requests_requests?: Maybe<Requests_Requests_Mutation_Response>;
  /** delete single row from the table: "requests.requests" */
  delete_requests_requests_by_pk?: Maybe<Requests_Requests>;
  /** delete data from the table: "requests.responses" */
  delete_requests_responses?: Maybe<Requests_Responses_Mutation_Response>;
  /** delete single row from the table: "requests.responses" */
  delete_requests_responses_by_pk?: Maybe<Requests_Responses>;
  /** delete data from the table: "store.categories" */
  delete_store_categories?: Maybe<Store_Categories_Mutation_Response>;
  /** delete single row from the table: "store.categories" */
  delete_store_categories_by_pk?: Maybe<Store_Categories>;
  /** delete data from the table: "store.products" */
  delete_store_products?: Maybe<Store_Products_Mutation_Response>;
  /** delete single row from the table: "store.products" */
  delete_store_products_by_pk?: Maybe<Store_Products>;
  /** delete data from the table: "store.store_categories" */
  delete_store_store_categories?: Maybe<Store_Store_Categories_Mutation_Response>;
  /** delete single row from the table: "store.store_categories" */
  delete_store_store_categories_by_pk?: Maybe<Store_Store_Categories>;
  /** delete data from the table: "store.stores" */
  delete_store_stores?: Maybe<Store_Stores_Mutation_Response>;
  /** delete single row from the table: "store.stores" */
  delete_store_stores_by_pk?: Maybe<Store_Stores>;
  /** delete data from the table: "store.theme" */
  delete_store_theme?: Maybe<Store_Theme_Mutation_Response>;
  /** delete single row from the table: "store.theme" */
  delete_store_theme_by_pk?: Maybe<Store_Theme>;
  /** delete data from the table: "tips.tips" */
  delete_tips_tips?: Maybe<Tips_Tips_Mutation_Response>;
  /** delete single row from the table: "tips.tips" */
  delete_tips_tips_by_pk?: Maybe<Tips_Tips>;
  /** insert data into the table: "analytics.daily_store_metrics" */
  insert_analytics_daily_store_metrics?: Maybe<Analytics_Daily_Store_Metrics_Mutation_Response>;
  /** insert a single row into the table: "analytics.daily_store_metrics" */
  insert_analytics_daily_store_metrics_one?: Maybe<Analytics_Daily_Store_Metrics>;
  /** insert data into the table: "analytics.mixpanel_export_jobs" */
  insert_analytics_mixpanel_export_jobs?: Maybe<Analytics_Mixpanel_Export_Jobs_Mutation_Response>;
  /** insert a single row into the table: "analytics.mixpanel_export_jobs" */
  insert_analytics_mixpanel_export_jobs_one?: Maybe<Analytics_Mixpanel_Export_Jobs>;
  /** insert data into the table: "analytics.monthly_store_metrics" */
  insert_analytics_monthly_store_metrics?: Maybe<Analytics_Monthly_Store_Metrics_Mutation_Response>;
  /** insert a single row into the table: "analytics.monthly_store_metrics" */
  insert_analytics_monthly_store_metrics_one?: Maybe<Analytics_Monthly_Store_Metrics>;
  /** insert data into the table: "analytics.product_clicks" */
  insert_analytics_product_clicks?: Maybe<Analytics_Product_Clicks_Mutation_Response>;
  /** insert a single row into the table: "analytics.product_clicks" */
  insert_analytics_product_clicks_one?: Maybe<Analytics_Product_Clicks>;
  /** insert data into the table: "analytics.product_purchases" */
  insert_analytics_product_purchases?: Maybe<Analytics_Product_Purchases_Mutation_Response>;
  /** insert a single row into the table: "analytics.product_purchases" */
  insert_analytics_product_purchases_one?: Maybe<Analytics_Product_Purchases>;
  /** insert data into the table: "analytics.product_views" */
  insert_analytics_product_views?: Maybe<Analytics_Product_Views_Mutation_Response>;
  /** insert a single row into the table: "analytics.product_views" */
  insert_analytics_product_views_one?: Maybe<Analytics_Product_Views>;
  /** insert data into the table: "analytics.store_metrics" */
  insert_analytics_store_metrics?: Maybe<Analytics_Store_Metrics_Mutation_Response>;
  /** insert a single row into the table: "analytics.store_metrics" */
  insert_analytics_store_metrics_one?: Maybe<Analytics_Store_Metrics>;
  /** insert data into the table: "analytics.store_views" */
  insert_analytics_store_views?: Maybe<Analytics_Store_Views_Mutation_Response>;
  /** insert a single row into the table: "analytics.store_views" */
  insert_analytics_store_views_one?: Maybe<Analytics_Store_Views>;
  /** insert data into the table: "analytics.weekly_store_metrics" */
  insert_analytics_weekly_store_metrics?: Maybe<Analytics_Weekly_Store_Metrics_Mutation_Response>;
  /** insert a single row into the table: "analytics.weekly_store_metrics" */
  insert_analytics_weekly_store_metrics_one?: Maybe<Analytics_Weekly_Store_Metrics>;
  /** insert data into the table: "calendar.availability" */
  insert_calendar_availability?: Maybe<Calendar_Availability_Mutation_Response>;
  /** insert a single row into the table: "calendar.availability" */
  insert_calendar_availability_one?: Maybe<Calendar_Availability>;
  /** insert data into the table: "calendar.bookings" */
  insert_calendar_bookings?: Maybe<Calendar_Bookings_Mutation_Response>;
  /** insert a single row into the table: "calendar.bookings" */
  insert_calendar_bookings_one?: Maybe<Calendar_Bookings>;
  /** insert data into the table: "calendar.exceptions" */
  insert_calendar_exceptions?: Maybe<Calendar_Exceptions_Mutation_Response>;
  /** insert a single row into the table: "calendar.exceptions" */
  insert_calendar_exceptions_one?: Maybe<Calendar_Exceptions>;
  /** insert data into the table: "content.course_details" */
  insert_content_course_details?: Maybe<Content_Course_Details_Mutation_Response>;
  /** insert a single row into the table: "content.course_details" */
  insert_content_course_details_one?: Maybe<Content_Course_Details>;
  /** insert data into the table: "content.course_sections" */
  insert_content_course_sections?: Maybe<Content_Course_Sections_Mutation_Response>;
  /** insert a single row into the table: "content.course_sections" */
  insert_content_course_sections_one?: Maybe<Content_Course_Sections>;
  /** insert data into the table: "content.pay_per_view_content" */
  insert_content_pay_per_view_content?: Maybe<Content_Pay_Per_View_Content_Mutation_Response>;
  /** insert a single row into the table: "content.pay_per_view_content" */
  insert_content_pay_per_view_content_one?: Maybe<Content_Pay_Per_View_Content>;
  /** insert data into the table: "fundraising.campaign_categories" */
  insert_fundraising_campaign_categories?: Maybe<Fundraising_Campaign_Categories_Mutation_Response>;
  /** insert a single row into the table: "fundraising.campaign_categories" */
  insert_fundraising_campaign_categories_one?: Maybe<Fundraising_Campaign_Categories>;
  /** insert data into the table: "fundraising.campaign_category_relations" */
  insert_fundraising_campaign_category_relations?: Maybe<Fundraising_Campaign_Category_Relations_Mutation_Response>;
  /** insert a single row into the table: "fundraising.campaign_category_relations" */
  insert_fundraising_campaign_category_relations_one?: Maybe<Fundraising_Campaign_Category_Relations>;
  /** insert data into the table: "fundraising.campaign_updates" */
  insert_fundraising_campaign_updates?: Maybe<Fundraising_Campaign_Updates_Mutation_Response>;
  /** insert a single row into the table: "fundraising.campaign_updates" */
  insert_fundraising_campaign_updates_one?: Maybe<Fundraising_Campaign_Updates>;
  /** insert data into the table: "fundraising.campaigns" */
  insert_fundraising_campaigns?: Maybe<Fundraising_Campaigns_Mutation_Response>;
  /** insert a single row into the table: "fundraising.campaigns" */
  insert_fundraising_campaigns_one?: Maybe<Fundraising_Campaigns>;
  /** insert data into the table: "fundraising.contributions" */
  insert_fundraising_contributions?: Maybe<Fundraising_Contributions_Mutation_Response>;
  /** insert a single row into the table: "fundraising.contributions" */
  insert_fundraising_contributions_one?: Maybe<Fundraising_Contributions>;
  /** insert data into the table: "link.clicks" */
  insert_link_clicks?: Maybe<Link_Clicks_Mutation_Response>;
  /** insert a single row into the table: "link.clicks" */
  insert_link_clicks_one?: Maybe<Link_Clicks>;
  /** insert data into the table: "link.details" */
  insert_link_details?: Maybe<Link_Details_Mutation_Response>;
  /** insert a single row into the table: "link.details" */
  insert_link_details_one?: Maybe<Link_Details>;
  /** insert data into the table: "oauth.users" */
  insert_oauth_users?: Maybe<Oauth_Users_Mutation_Response>;
  /** insert a single row into the table: "oauth.users" */
  insert_oauth_users_one?: Maybe<Oauth_Users>;
  /** insert data into the table: "payments.bank_accounts" */
  insert_payments_bank_accounts?: Maybe<Payments_Bank_Accounts_Mutation_Response>;
  /** insert a single row into the table: "payments.bank_accounts" */
  insert_payments_bank_accounts_one?: Maybe<Payments_Bank_Accounts>;
  /** insert data into the table: "payments.orders" */
  insert_payments_orders?: Maybe<Payments_Orders_Mutation_Response>;
  /** insert a single row into the table: "payments.orders" */
  insert_payments_orders_one?: Maybe<Payments_Orders>;
  /** insert data into the table: "payments.subscriptions" */
  insert_payments_subscriptions?: Maybe<Payments_Subscriptions_Mutation_Response>;
  /** insert a single row into the table: "payments.subscriptions" */
  insert_payments_subscriptions_one?: Maybe<Payments_Subscriptions>;
  /** insert data into the table: "payments.withdrawals" */
  insert_payments_withdrawals?: Maybe<Payments_Withdrawals_Mutation_Response>;
  /** insert a single row into the table: "payments.withdrawals" */
  insert_payments_withdrawals_one?: Maybe<Payments_Withdrawals>;
  /** insert data into the table: "profile.discord" */
  insert_profile_discord?: Maybe<Profile_Discord_Mutation_Response>;
  /** insert a single row into the table: "profile.discord" */
  insert_profile_discord_one?: Maybe<Profile_Discord>;
  /** insert data into the table: "profile.email" */
  insert_profile_email?: Maybe<Profile_Email_Mutation_Response>;
  /** insert a single row into the table: "profile.email" */
  insert_profile_email_one?: Maybe<Profile_Email>;
  /** insert data into the table: "profile.service_fees" */
  insert_profile_service_fees?: Maybe<Profile_Service_Fees_Mutation_Response>;
  /** insert a single row into the table: "profile.service_fees" */
  insert_profile_service_fees_one?: Maybe<Profile_Service_Fees>;
  /** insert data into the table: "profile.social_links" */
  insert_profile_social_links?: Maybe<Profile_Social_Links_Mutation_Response>;
  /** insert a single row into the table: "profile.social_links" */
  insert_profile_social_links_one?: Maybe<Profile_Social_Links>;
  /** insert data into the table: "profile.user_metrics" */
  insert_profile_user_metrics?: Maybe<Profile_User_Metrics_Mutation_Response>;
  /** insert a single row into the table: "profile.user_metrics" */
  insert_profile_user_metrics_one?: Maybe<Profile_User_Metrics>;
  /** insert data into the table: "profile.user_profiles" */
  insert_profile_user_profiles?: Maybe<Profile_User_Profiles_Mutation_Response>;
  /** insert a single row into the table: "profile.user_profiles" */
  insert_profile_user_profiles_one?: Maybe<Profile_User_Profiles>;
  /** insert data into the table: "profile.whatsapp" */
  insert_profile_whatsapp?: Maybe<Profile_Whatsapp_Mutation_Response>;
  /** insert a single row into the table: "profile.whatsapp" */
  insert_profile_whatsapp_one?: Maybe<Profile_Whatsapp>;
  /** insert data into the table: "qna.answers" */
  insert_qna_answers?: Maybe<Qna_Answers_Mutation_Response>;
  /** insert a single row into the table: "qna.answers" */
  insert_qna_answers_one?: Maybe<Qna_Answers>;
  /** insert data into the table: "qna.questions" */
  insert_qna_questions?: Maybe<Qna_Questions_Mutation_Response>;
  /** insert a single row into the table: "qna.questions" */
  insert_qna_questions_one?: Maybe<Qna_Questions>;
  /** insert data into the table: "referrals.referrals" */
  insert_referrals_referrals?: Maybe<Referrals_Referrals_Mutation_Response>;
  /** insert a single row into the table: "referrals.referrals" */
  insert_referrals_referrals_one?: Maybe<Referrals_Referrals>;
  /** insert data into the table: "referrals.referrers" */
  insert_referrals_referrers?: Maybe<Referrals_Referrers_Mutation_Response>;
  /** insert a single row into the table: "referrals.referrers" */
  insert_referrals_referrers_one?: Maybe<Referrals_Referrers>;
  /** insert data into the table: "requests.requests" */
  insert_requests_requests?: Maybe<Requests_Requests_Mutation_Response>;
  /** insert a single row into the table: "requests.requests" */
  insert_requests_requests_one?: Maybe<Requests_Requests>;
  /** insert data into the table: "requests.responses" */
  insert_requests_responses?: Maybe<Requests_Responses_Mutation_Response>;
  /** insert a single row into the table: "requests.responses" */
  insert_requests_responses_one?: Maybe<Requests_Responses>;
  /** insert data into the table: "store.categories" */
  insert_store_categories?: Maybe<Store_Categories_Mutation_Response>;
  /** insert a single row into the table: "store.categories" */
  insert_store_categories_one?: Maybe<Store_Categories>;
  /** insert data into the table: "store.products" */
  insert_store_products?: Maybe<Store_Products_Mutation_Response>;
  /** insert a single row into the table: "store.products" */
  insert_store_products_one?: Maybe<Store_Products>;
  /** insert data into the table: "store.store_categories" */
  insert_store_store_categories?: Maybe<Store_Store_Categories_Mutation_Response>;
  /** insert a single row into the table: "store.store_categories" */
  insert_store_store_categories_one?: Maybe<Store_Store_Categories>;
  /** insert data into the table: "store.stores" */
  insert_store_stores?: Maybe<Store_Stores_Mutation_Response>;
  /** insert a single row into the table: "store.stores" */
  insert_store_stores_one?: Maybe<Store_Stores>;
  /** insert data into the table: "store.theme" */
  insert_store_theme?: Maybe<Store_Theme_Mutation_Response>;
  /** insert a single row into the table: "store.theme" */
  insert_store_theme_one?: Maybe<Store_Theme>;
  /** insert data into the table: "tips.tips" */
  insert_tips_tips?: Maybe<Tips_Tips_Mutation_Response>;
  /** insert a single row into the table: "tips.tips" */
  insert_tips_tips_one?: Maybe<Tips_Tips>;
  registerReferral: Scalars['Boolean']['output'];
  rejectQuestion: Question;
  updateBankAccount: BankAccount;
  updateCalendarBookingStatus: Scalars['Boolean']['output'];
  updateCalendarProduct: Product;
  updateFundraisingCampaignStatus: Scalars['Boolean']['output'];
  updateFundraisingProduct: Product;
  updateLinkProduct: Product;
  updateProduct: Product;
  updateProductStatus: Scalars['Boolean']['output'];
  updateQuestionPublicity: Scalars['Boolean']['output'];
  updateStore: Scalars['Boolean']['output'];
  updateStoreProfile: Scalars['Boolean']['output'];
  updateTheme: Scalars['Boolean']['output'];
  updateWithdrawalStatus: Withdrawal;
  /** update data of the table: "analytics.daily_store_metrics" */
  update_analytics_daily_store_metrics?: Maybe<Analytics_Daily_Store_Metrics_Mutation_Response>;
  /** update single row of the table: "analytics.daily_store_metrics" */
  update_analytics_daily_store_metrics_by_pk?: Maybe<Analytics_Daily_Store_Metrics>;
  /** update multiples rows of table: "analytics.daily_store_metrics" */
  update_analytics_daily_store_metrics_many?: Maybe<Array<Maybe<Analytics_Daily_Store_Metrics_Mutation_Response>>>;
  /** update data of the table: "analytics.mixpanel_export_jobs" */
  update_analytics_mixpanel_export_jobs?: Maybe<Analytics_Mixpanel_Export_Jobs_Mutation_Response>;
  /** update single row of the table: "analytics.mixpanel_export_jobs" */
  update_analytics_mixpanel_export_jobs_by_pk?: Maybe<Analytics_Mixpanel_Export_Jobs>;
  /** update multiples rows of table: "analytics.mixpanel_export_jobs" */
  update_analytics_mixpanel_export_jobs_many?: Maybe<Array<Maybe<Analytics_Mixpanel_Export_Jobs_Mutation_Response>>>;
  /** update data of the table: "analytics.monthly_store_metrics" */
  update_analytics_monthly_store_metrics?: Maybe<Analytics_Monthly_Store_Metrics_Mutation_Response>;
  /** update single row of the table: "analytics.monthly_store_metrics" */
  update_analytics_monthly_store_metrics_by_pk?: Maybe<Analytics_Monthly_Store_Metrics>;
  /** update multiples rows of table: "analytics.monthly_store_metrics" */
  update_analytics_monthly_store_metrics_many?: Maybe<Array<Maybe<Analytics_Monthly_Store_Metrics_Mutation_Response>>>;
  /** update data of the table: "analytics.product_clicks" */
  update_analytics_product_clicks?: Maybe<Analytics_Product_Clicks_Mutation_Response>;
  /** update single row of the table: "analytics.product_clicks" */
  update_analytics_product_clicks_by_pk?: Maybe<Analytics_Product_Clicks>;
  /** update multiples rows of table: "analytics.product_clicks" */
  update_analytics_product_clicks_many?: Maybe<Array<Maybe<Analytics_Product_Clicks_Mutation_Response>>>;
  /** update data of the table: "analytics.product_purchases" */
  update_analytics_product_purchases?: Maybe<Analytics_Product_Purchases_Mutation_Response>;
  /** update single row of the table: "analytics.product_purchases" */
  update_analytics_product_purchases_by_pk?: Maybe<Analytics_Product_Purchases>;
  /** update multiples rows of table: "analytics.product_purchases" */
  update_analytics_product_purchases_many?: Maybe<Array<Maybe<Analytics_Product_Purchases_Mutation_Response>>>;
  /** update data of the table: "analytics.product_views" */
  update_analytics_product_views?: Maybe<Analytics_Product_Views_Mutation_Response>;
  /** update single row of the table: "analytics.product_views" */
  update_analytics_product_views_by_pk?: Maybe<Analytics_Product_Views>;
  /** update multiples rows of table: "analytics.product_views" */
  update_analytics_product_views_many?: Maybe<Array<Maybe<Analytics_Product_Views_Mutation_Response>>>;
  /** update data of the table: "analytics.store_metrics" */
  update_analytics_store_metrics?: Maybe<Analytics_Store_Metrics_Mutation_Response>;
  /** update single row of the table: "analytics.store_metrics" */
  update_analytics_store_metrics_by_pk?: Maybe<Analytics_Store_Metrics>;
  /** update multiples rows of table: "analytics.store_metrics" */
  update_analytics_store_metrics_many?: Maybe<Array<Maybe<Analytics_Store_Metrics_Mutation_Response>>>;
  /** update data of the table: "analytics.store_views" */
  update_analytics_store_views?: Maybe<Analytics_Store_Views_Mutation_Response>;
  /** update single row of the table: "analytics.store_views" */
  update_analytics_store_views_by_pk?: Maybe<Analytics_Store_Views>;
  /** update multiples rows of table: "analytics.store_views" */
  update_analytics_store_views_many?: Maybe<Array<Maybe<Analytics_Store_Views_Mutation_Response>>>;
  /** update data of the table: "analytics.weekly_store_metrics" */
  update_analytics_weekly_store_metrics?: Maybe<Analytics_Weekly_Store_Metrics_Mutation_Response>;
  /** update single row of the table: "analytics.weekly_store_metrics" */
  update_analytics_weekly_store_metrics_by_pk?: Maybe<Analytics_Weekly_Store_Metrics>;
  /** update multiples rows of table: "analytics.weekly_store_metrics" */
  update_analytics_weekly_store_metrics_many?: Maybe<Array<Maybe<Analytics_Weekly_Store_Metrics_Mutation_Response>>>;
  /** update data of the table: "calendar.availability" */
  update_calendar_availability?: Maybe<Calendar_Availability_Mutation_Response>;
  /** update single row of the table: "calendar.availability" */
  update_calendar_availability_by_pk?: Maybe<Calendar_Availability>;
  /** update multiples rows of table: "calendar.availability" */
  update_calendar_availability_many?: Maybe<Array<Maybe<Calendar_Availability_Mutation_Response>>>;
  /** update data of the table: "calendar.bookings" */
  update_calendar_bookings?: Maybe<Calendar_Bookings_Mutation_Response>;
  /** update single row of the table: "calendar.bookings" */
  update_calendar_bookings_by_pk?: Maybe<Calendar_Bookings>;
  /** update multiples rows of table: "calendar.bookings" */
  update_calendar_bookings_many?: Maybe<Array<Maybe<Calendar_Bookings_Mutation_Response>>>;
  /** update data of the table: "calendar.exceptions" */
  update_calendar_exceptions?: Maybe<Calendar_Exceptions_Mutation_Response>;
  /** update single row of the table: "calendar.exceptions" */
  update_calendar_exceptions_by_pk?: Maybe<Calendar_Exceptions>;
  /** update multiples rows of table: "calendar.exceptions" */
  update_calendar_exceptions_many?: Maybe<Array<Maybe<Calendar_Exceptions_Mutation_Response>>>;
  /** update data of the table: "content.course_details" */
  update_content_course_details?: Maybe<Content_Course_Details_Mutation_Response>;
  /** update single row of the table: "content.course_details" */
  update_content_course_details_by_pk?: Maybe<Content_Course_Details>;
  /** update multiples rows of table: "content.course_details" */
  update_content_course_details_many?: Maybe<Array<Maybe<Content_Course_Details_Mutation_Response>>>;
  /** update data of the table: "content.course_sections" */
  update_content_course_sections?: Maybe<Content_Course_Sections_Mutation_Response>;
  /** update single row of the table: "content.course_sections" */
  update_content_course_sections_by_pk?: Maybe<Content_Course_Sections>;
  /** update multiples rows of table: "content.course_sections" */
  update_content_course_sections_many?: Maybe<Array<Maybe<Content_Course_Sections_Mutation_Response>>>;
  /** update data of the table: "content.pay_per_view_content" */
  update_content_pay_per_view_content?: Maybe<Content_Pay_Per_View_Content_Mutation_Response>;
  /** update single row of the table: "content.pay_per_view_content" */
  update_content_pay_per_view_content_by_pk?: Maybe<Content_Pay_Per_View_Content>;
  /** update multiples rows of table: "content.pay_per_view_content" */
  update_content_pay_per_view_content_many?: Maybe<Array<Maybe<Content_Pay_Per_View_Content_Mutation_Response>>>;
  /** update data of the table: "fundraising.campaign_categories" */
  update_fundraising_campaign_categories?: Maybe<Fundraising_Campaign_Categories_Mutation_Response>;
  /** update single row of the table: "fundraising.campaign_categories" */
  update_fundraising_campaign_categories_by_pk?: Maybe<Fundraising_Campaign_Categories>;
  /** update multiples rows of table: "fundraising.campaign_categories" */
  update_fundraising_campaign_categories_many?: Maybe<Array<Maybe<Fundraising_Campaign_Categories_Mutation_Response>>>;
  /** update data of the table: "fundraising.campaign_category_relations" */
  update_fundraising_campaign_category_relations?: Maybe<Fundraising_Campaign_Category_Relations_Mutation_Response>;
  /** update single row of the table: "fundraising.campaign_category_relations" */
  update_fundraising_campaign_category_relations_by_pk?: Maybe<Fundraising_Campaign_Category_Relations>;
  /** update multiples rows of table: "fundraising.campaign_category_relations" */
  update_fundraising_campaign_category_relations_many?: Maybe<Array<Maybe<Fundraising_Campaign_Category_Relations_Mutation_Response>>>;
  /** update data of the table: "fundraising.campaign_updates" */
  update_fundraising_campaign_updates?: Maybe<Fundraising_Campaign_Updates_Mutation_Response>;
  /** update single row of the table: "fundraising.campaign_updates" */
  update_fundraising_campaign_updates_by_pk?: Maybe<Fundraising_Campaign_Updates>;
  /** update multiples rows of table: "fundraising.campaign_updates" */
  update_fundraising_campaign_updates_many?: Maybe<Array<Maybe<Fundraising_Campaign_Updates_Mutation_Response>>>;
  /** update data of the table: "fundraising.campaigns" */
  update_fundraising_campaigns?: Maybe<Fundraising_Campaigns_Mutation_Response>;
  /** update single row of the table: "fundraising.campaigns" */
  update_fundraising_campaigns_by_pk?: Maybe<Fundraising_Campaigns>;
  /** update multiples rows of table: "fundraising.campaigns" */
  update_fundraising_campaigns_many?: Maybe<Array<Maybe<Fundraising_Campaigns_Mutation_Response>>>;
  /** update data of the table: "fundraising.contributions" */
  update_fundraising_contributions?: Maybe<Fundraising_Contributions_Mutation_Response>;
  /** update single row of the table: "fundraising.contributions" */
  update_fundraising_contributions_by_pk?: Maybe<Fundraising_Contributions>;
  /** update multiples rows of table: "fundraising.contributions" */
  update_fundraising_contributions_many?: Maybe<Array<Maybe<Fundraising_Contributions_Mutation_Response>>>;
  /** update data of the table: "link.clicks" */
  update_link_clicks?: Maybe<Link_Clicks_Mutation_Response>;
  /** update single row of the table: "link.clicks" */
  update_link_clicks_by_pk?: Maybe<Link_Clicks>;
  /** update multiples rows of table: "link.clicks" */
  update_link_clicks_many?: Maybe<Array<Maybe<Link_Clicks_Mutation_Response>>>;
  /** update data of the table: "link.details" */
  update_link_details?: Maybe<Link_Details_Mutation_Response>;
  /** update single row of the table: "link.details" */
  update_link_details_by_pk?: Maybe<Link_Details>;
  /** update multiples rows of table: "link.details" */
  update_link_details_many?: Maybe<Array<Maybe<Link_Details_Mutation_Response>>>;
  /** update data of the table: "oauth.users" */
  update_oauth_users?: Maybe<Oauth_Users_Mutation_Response>;
  /** update single row of the table: "oauth.users" */
  update_oauth_users_by_pk?: Maybe<Oauth_Users>;
  /** update multiples rows of table: "oauth.users" */
  update_oauth_users_many?: Maybe<Array<Maybe<Oauth_Users_Mutation_Response>>>;
  /** update data of the table: "payments.bank_accounts" */
  update_payments_bank_accounts?: Maybe<Payments_Bank_Accounts_Mutation_Response>;
  /** update single row of the table: "payments.bank_accounts" */
  update_payments_bank_accounts_by_pk?: Maybe<Payments_Bank_Accounts>;
  /** update multiples rows of table: "payments.bank_accounts" */
  update_payments_bank_accounts_many?: Maybe<Array<Maybe<Payments_Bank_Accounts_Mutation_Response>>>;
  /** update data of the table: "payments.orders" */
  update_payments_orders?: Maybe<Payments_Orders_Mutation_Response>;
  /** update single row of the table: "payments.orders" */
  update_payments_orders_by_pk?: Maybe<Payments_Orders>;
  /** update multiples rows of table: "payments.orders" */
  update_payments_orders_many?: Maybe<Array<Maybe<Payments_Orders_Mutation_Response>>>;
  /** update data of the table: "payments.subscriptions" */
  update_payments_subscriptions?: Maybe<Payments_Subscriptions_Mutation_Response>;
  /** update single row of the table: "payments.subscriptions" */
  update_payments_subscriptions_by_pk?: Maybe<Payments_Subscriptions>;
  /** update multiples rows of table: "payments.subscriptions" */
  update_payments_subscriptions_many?: Maybe<Array<Maybe<Payments_Subscriptions_Mutation_Response>>>;
  /** update data of the table: "payments.withdrawals" */
  update_payments_withdrawals?: Maybe<Payments_Withdrawals_Mutation_Response>;
  /** update single row of the table: "payments.withdrawals" */
  update_payments_withdrawals_by_pk?: Maybe<Payments_Withdrawals>;
  /** update multiples rows of table: "payments.withdrawals" */
  update_payments_withdrawals_many?: Maybe<Array<Maybe<Payments_Withdrawals_Mutation_Response>>>;
  /** update data of the table: "profile.discord" */
  update_profile_discord?: Maybe<Profile_Discord_Mutation_Response>;
  /** update single row of the table: "profile.discord" */
  update_profile_discord_by_pk?: Maybe<Profile_Discord>;
  /** update multiples rows of table: "profile.discord" */
  update_profile_discord_many?: Maybe<Array<Maybe<Profile_Discord_Mutation_Response>>>;
  /** update data of the table: "profile.email" */
  update_profile_email?: Maybe<Profile_Email_Mutation_Response>;
  /** update single row of the table: "profile.email" */
  update_profile_email_by_pk?: Maybe<Profile_Email>;
  /** update multiples rows of table: "profile.email" */
  update_profile_email_many?: Maybe<Array<Maybe<Profile_Email_Mutation_Response>>>;
  /** update data of the table: "profile.service_fees" */
  update_profile_service_fees?: Maybe<Profile_Service_Fees_Mutation_Response>;
  /** update single row of the table: "profile.service_fees" */
  update_profile_service_fees_by_pk?: Maybe<Profile_Service_Fees>;
  /** update multiples rows of table: "profile.service_fees" */
  update_profile_service_fees_many?: Maybe<Array<Maybe<Profile_Service_Fees_Mutation_Response>>>;
  /** update data of the table: "profile.social_links" */
  update_profile_social_links?: Maybe<Profile_Social_Links_Mutation_Response>;
  /** update single row of the table: "profile.social_links" */
  update_profile_social_links_by_pk?: Maybe<Profile_Social_Links>;
  /** update multiples rows of table: "profile.social_links" */
  update_profile_social_links_many?: Maybe<Array<Maybe<Profile_Social_Links_Mutation_Response>>>;
  /** update data of the table: "profile.user_metrics" */
  update_profile_user_metrics?: Maybe<Profile_User_Metrics_Mutation_Response>;
  /** update single row of the table: "profile.user_metrics" */
  update_profile_user_metrics_by_pk?: Maybe<Profile_User_Metrics>;
  /** update multiples rows of table: "profile.user_metrics" */
  update_profile_user_metrics_many?: Maybe<Array<Maybe<Profile_User_Metrics_Mutation_Response>>>;
  /** update data of the table: "profile.user_profiles" */
  update_profile_user_profiles?: Maybe<Profile_User_Profiles_Mutation_Response>;
  /** update single row of the table: "profile.user_profiles" */
  update_profile_user_profiles_by_pk?: Maybe<Profile_User_Profiles>;
  /** update multiples rows of table: "profile.user_profiles" */
  update_profile_user_profiles_many?: Maybe<Array<Maybe<Profile_User_Profiles_Mutation_Response>>>;
  /** update data of the table: "profile.whatsapp" */
  update_profile_whatsapp?: Maybe<Profile_Whatsapp_Mutation_Response>;
  /** update single row of the table: "profile.whatsapp" */
  update_profile_whatsapp_by_pk?: Maybe<Profile_Whatsapp>;
  /** update multiples rows of table: "profile.whatsapp" */
  update_profile_whatsapp_many?: Maybe<Array<Maybe<Profile_Whatsapp_Mutation_Response>>>;
  /** update data of the table: "qna.answers" */
  update_qna_answers?: Maybe<Qna_Answers_Mutation_Response>;
  /** update single row of the table: "qna.answers" */
  update_qna_answers_by_pk?: Maybe<Qna_Answers>;
  /** update multiples rows of table: "qna.answers" */
  update_qna_answers_many?: Maybe<Array<Maybe<Qna_Answers_Mutation_Response>>>;
  /** update data of the table: "qna.questions" */
  update_qna_questions?: Maybe<Qna_Questions_Mutation_Response>;
  /** update single row of the table: "qna.questions" */
  update_qna_questions_by_pk?: Maybe<Qna_Questions>;
  /** update multiples rows of table: "qna.questions" */
  update_qna_questions_many?: Maybe<Array<Maybe<Qna_Questions_Mutation_Response>>>;
  /** update data of the table: "referrals.referrals" */
  update_referrals_referrals?: Maybe<Referrals_Referrals_Mutation_Response>;
  /** update single row of the table: "referrals.referrals" */
  update_referrals_referrals_by_pk?: Maybe<Referrals_Referrals>;
  /** update multiples rows of table: "referrals.referrals" */
  update_referrals_referrals_many?: Maybe<Array<Maybe<Referrals_Referrals_Mutation_Response>>>;
  /** update data of the table: "referrals.referrers" */
  update_referrals_referrers?: Maybe<Referrals_Referrers_Mutation_Response>;
  /** update single row of the table: "referrals.referrers" */
  update_referrals_referrers_by_pk?: Maybe<Referrals_Referrers>;
  /** update multiples rows of table: "referrals.referrers" */
  update_referrals_referrers_many?: Maybe<Array<Maybe<Referrals_Referrers_Mutation_Response>>>;
  /** update data of the table: "requests.requests" */
  update_requests_requests?: Maybe<Requests_Requests_Mutation_Response>;
  /** update single row of the table: "requests.requests" */
  update_requests_requests_by_pk?: Maybe<Requests_Requests>;
  /** update multiples rows of table: "requests.requests" */
  update_requests_requests_many?: Maybe<Array<Maybe<Requests_Requests_Mutation_Response>>>;
  /** update data of the table: "requests.responses" */
  update_requests_responses?: Maybe<Requests_Responses_Mutation_Response>;
  /** update single row of the table: "requests.responses" */
  update_requests_responses_by_pk?: Maybe<Requests_Responses>;
  /** update multiples rows of table: "requests.responses" */
  update_requests_responses_many?: Maybe<Array<Maybe<Requests_Responses_Mutation_Response>>>;
  /** update data of the table: "store.categories" */
  update_store_categories?: Maybe<Store_Categories_Mutation_Response>;
  /** update single row of the table: "store.categories" */
  update_store_categories_by_pk?: Maybe<Store_Categories>;
  /** update multiples rows of table: "store.categories" */
  update_store_categories_many?: Maybe<Array<Maybe<Store_Categories_Mutation_Response>>>;
  /** update data of the table: "store.products" */
  update_store_products?: Maybe<Store_Products_Mutation_Response>;
  /** update single row of the table: "store.products" */
  update_store_products_by_pk?: Maybe<Store_Products>;
  /** update multiples rows of table: "store.products" */
  update_store_products_many?: Maybe<Array<Maybe<Store_Products_Mutation_Response>>>;
  /** update data of the table: "store.store_categories" */
  update_store_store_categories?: Maybe<Store_Store_Categories_Mutation_Response>;
  /** update single row of the table: "store.store_categories" */
  update_store_store_categories_by_pk?: Maybe<Store_Store_Categories>;
  /** update multiples rows of table: "store.store_categories" */
  update_store_store_categories_many?: Maybe<Array<Maybe<Store_Store_Categories_Mutation_Response>>>;
  /** update data of the table: "store.stores" */
  update_store_stores?: Maybe<Store_Stores_Mutation_Response>;
  /** update single row of the table: "store.stores" */
  update_store_stores_by_pk?: Maybe<Store_Stores>;
  /** update multiples rows of table: "store.stores" */
  update_store_stores_many?: Maybe<Array<Maybe<Store_Stores_Mutation_Response>>>;
  /** update data of the table: "store.theme" */
  update_store_theme?: Maybe<Store_Theme_Mutation_Response>;
  /** update single row of the table: "store.theme" */
  update_store_theme_by_pk?: Maybe<Store_Theme>;
  /** update multiples rows of table: "store.theme" */
  update_store_theme_many?: Maybe<Array<Maybe<Store_Theme_Mutation_Response>>>;
  /** update data of the table: "tips.tips" */
  update_tips_tips?: Maybe<Tips_Tips_Mutation_Response>;
  /** update single row of the table: "tips.tips" */
  update_tips_tips_by_pk?: Maybe<Tips_Tips>;
  /** update multiples rows of table: "tips.tips" */
  update_tips_tips_many?: Maybe<Array<Maybe<Tips_Tips_Mutation_Response>>>;
  uploadPayPerViewContent: PayPerViewContent;
};


/** mutation root */
export type Mutation_RootBuyContentArgs = {
  email: Scalars['String']['input'];
  productID: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootBuyMeetingArgs = {
  date: Scalars['DateTime']['input'];
  email: Scalars['String']['input'];
  productID: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootBuyQnAArgs = {
  input: BuyQnAInput;
};


/** mutation root */
export type Mutation_RootCreateAnswerArgs = {
  input: CreateAnswerInput;
};


/** mutation root */
export type Mutation_RootCreateBankAccountArgs = {
  input: CreateBankAccountInput;
};


/** mutation root */
export type Mutation_RootCreateCalendarProductArgs = {
  calendarInput: CreateCalendarInput;
  productInput: CreateProductInput;
};


/** mutation root */
export type Mutation_RootCreateCampaignUpdateArgs = {
  input: CreateCampaignUpdateInput;
};


/** mutation root */
export type Mutation_RootCreateFundraisingContributionArgs = {
  input: CreateFundraisingContributionInput;
};


/** mutation root */
export type Mutation_RootCreateFundraisingProductArgs = {
  fundraisingInput: CreateFundraisingCampaignInput;
  productInput: CreateProductInput;
};


/** mutation root */
export type Mutation_RootCreateLinkProductArgs = {
  linkInput: CreateLinkInput;
  productInput: CreateProductInput;
};


/** mutation root */
export type Mutation_RootCreateProductArgs = {
  input: CreateProductInput;
};


/** mutation root */
export type Mutation_RootCreateStoreArgs = {
  categories: Array<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  slug: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootCreateTipArgs = {
  input: CreateTipInput;
};


/** mutation root */
export type Mutation_RootCreateWithdrawalArgs = {
  input: CreateWithdrawalInput;
};


/** mutation root */
export type Mutation_RootDeleteProductArgs = {
  ID: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Daily_Store_MetricsArgs = {
  where: Analytics_Daily_Store_Metrics_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Daily_Store_Metrics_By_PkArgs = {
  ID: Scalars['uuid']['input'];
  creatorID: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Mixpanel_Export_JobsArgs = {
  where: Analytics_Mixpanel_Export_Jobs_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Mixpanel_Export_Jobs_By_PkArgs = {
  ID: Scalars['Int']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Monthly_Store_MetricsArgs = {
  where: Analytics_Monthly_Store_Metrics_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Monthly_Store_Metrics_By_PkArgs = {
  ID: Scalars['uuid']['input'];
  creatorID: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Product_ClicksArgs = {
  where: Analytics_Product_Clicks_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Product_Clicks_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Product_PurchasesArgs = {
  where: Analytics_Product_Purchases_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Product_Purchases_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Product_ViewsArgs = {
  where: Analytics_Product_Views_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Product_Views_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Store_MetricsArgs = {
  where: Analytics_Store_Metrics_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Store_Metrics_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Store_ViewsArgs = {
  where: Analytics_Store_Views_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Store_Views_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Weekly_Store_MetricsArgs = {
  where: Analytics_Weekly_Store_Metrics_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Analytics_Weekly_Store_Metrics_By_PkArgs = {
  ID: Scalars['uuid']['input'];
  creatorID: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Calendar_AvailabilityArgs = {
  where: Calendar_Availability_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Calendar_Availability_By_PkArgs = {
  productID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Calendar_BookingsArgs = {
  where: Calendar_Bookings_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Calendar_Bookings_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Calendar_ExceptionsArgs = {
  where: Calendar_Exceptions_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Calendar_Exceptions_By_PkArgs = {
  productID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Content_Course_DetailsArgs = {
  where: Content_Course_Details_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Content_Course_Details_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Content_Course_SectionsArgs = {
  where: Content_Course_Sections_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Content_Course_Sections_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Content_Pay_Per_View_ContentArgs = {
  where: Content_Pay_Per_View_Content_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Content_Pay_Per_View_Content_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Fundraising_Campaign_CategoriesArgs = {
  where: Fundraising_Campaign_Categories_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Fundraising_Campaign_Categories_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Fundraising_Campaign_Category_RelationsArgs = {
  where: Fundraising_Campaign_Category_Relations_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Fundraising_Campaign_Category_Relations_By_PkArgs = {
  campaignID: Scalars['uuid']['input'];
  categoryID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Fundraising_Campaign_UpdatesArgs = {
  where: Fundraising_Campaign_Updates_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Fundraising_Campaign_Updates_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Fundraising_CampaignsArgs = {
  where: Fundraising_Campaigns_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Fundraising_Campaigns_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Fundraising_ContributionsArgs = {
  where: Fundraising_Contributions_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Fundraising_Contributions_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Link_ClicksArgs = {
  where: Link_Clicks_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Link_Clicks_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Link_DetailsArgs = {
  where: Link_Details_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Link_Details_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Oauth_UsersArgs = {
  where: Oauth_Users_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Oauth_Users_By_PkArgs = {
  ID: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Payments_Bank_AccountsArgs = {
  where: Payments_Bank_Accounts_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Payments_Bank_Accounts_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Payments_OrdersArgs = {
  where: Payments_Orders_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Payments_Orders_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Payments_SubscriptionsArgs = {
  where: Payments_Subscriptions_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Payments_Subscriptions_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Payments_WithdrawalsArgs = {
  where: Payments_Withdrawals_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Payments_Withdrawals_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Profile_DiscordArgs = {
  where: Profile_Discord_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Profile_Discord_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Profile_EmailArgs = {
  where: Profile_Email_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Profile_Email_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Profile_Service_FeesArgs = {
  where: Profile_Service_Fees_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Profile_Service_Fees_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Profile_Social_LinksArgs = {
  where: Profile_Social_Links_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Profile_Social_Links_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Profile_User_MetricsArgs = {
  where: Profile_User_Metrics_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Profile_User_Metrics_By_PkArgs = {
  followersCount: Scalars['Int']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Profile_User_ProfilesArgs = {
  where: Profile_User_Profiles_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Profile_User_Profiles_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Profile_WhatsappArgs = {
  where: Profile_Whatsapp_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Profile_Whatsapp_By_PkArgs = {
  ID: Scalars['uuid']['input'];
  userID: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Qna_AnswersArgs = {
  where: Qna_Answers_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Qna_Answers_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Qna_QuestionsArgs = {
  where: Qna_Questions_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Qna_Questions_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Referrals_ReferralsArgs = {
  where: Referrals_Referrals_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Referrals_Referrals_By_PkArgs = {
  userID: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Referrals_ReferrersArgs = {
  where: Referrals_Referrers_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Referrals_Referrers_By_PkArgs = {
  ID: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Requests_RequestsArgs = {
  where: Requests_Requests_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Requests_Requests_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Requests_ResponsesArgs = {
  where: Requests_Responses_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Requests_Responses_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Store_CategoriesArgs = {
  where: Store_Categories_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Store_Categories_By_PkArgs = {
  value: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Store_ProductsArgs = {
  where: Store_Products_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Store_Products_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Store_Store_CategoriesArgs = {
  where: Store_Store_Categories_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Store_Store_Categories_By_PkArgs = {
  category: Scalars['String']['input'];
  storeID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Store_StoresArgs = {
  where: Store_Stores_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Store_Stores_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Store_ThemeArgs = {
  where: Store_Theme_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Store_Theme_By_PkArgs = {
  ID: Scalars['Int']['input'];
};


/** mutation root */
export type Mutation_RootDelete_Tips_TipsArgs = {
  where: Tips_Tips_Bool_Exp;
};


/** mutation root */
export type Mutation_RootDelete_Tips_Tips_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Daily_Store_MetricsArgs = {
  objects: Array<Analytics_Daily_Store_Metrics_Insert_Input>;
  on_conflict?: InputMaybe<Analytics_Daily_Store_Metrics_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Daily_Store_Metrics_OneArgs = {
  object: Analytics_Daily_Store_Metrics_Insert_Input;
  on_conflict?: InputMaybe<Analytics_Daily_Store_Metrics_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Mixpanel_Export_JobsArgs = {
  objects: Array<Analytics_Mixpanel_Export_Jobs_Insert_Input>;
  on_conflict?: InputMaybe<Analytics_Mixpanel_Export_Jobs_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Mixpanel_Export_Jobs_OneArgs = {
  object: Analytics_Mixpanel_Export_Jobs_Insert_Input;
  on_conflict?: InputMaybe<Analytics_Mixpanel_Export_Jobs_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Monthly_Store_MetricsArgs = {
  objects: Array<Analytics_Monthly_Store_Metrics_Insert_Input>;
  on_conflict?: InputMaybe<Analytics_Monthly_Store_Metrics_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Monthly_Store_Metrics_OneArgs = {
  object: Analytics_Monthly_Store_Metrics_Insert_Input;
  on_conflict?: InputMaybe<Analytics_Monthly_Store_Metrics_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Product_ClicksArgs = {
  objects: Array<Analytics_Product_Clicks_Insert_Input>;
  on_conflict?: InputMaybe<Analytics_Product_Clicks_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Product_Clicks_OneArgs = {
  object: Analytics_Product_Clicks_Insert_Input;
  on_conflict?: InputMaybe<Analytics_Product_Clicks_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Product_PurchasesArgs = {
  objects: Array<Analytics_Product_Purchases_Insert_Input>;
  on_conflict?: InputMaybe<Analytics_Product_Purchases_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Product_Purchases_OneArgs = {
  object: Analytics_Product_Purchases_Insert_Input;
  on_conflict?: InputMaybe<Analytics_Product_Purchases_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Product_ViewsArgs = {
  objects: Array<Analytics_Product_Views_Insert_Input>;
  on_conflict?: InputMaybe<Analytics_Product_Views_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Product_Views_OneArgs = {
  object: Analytics_Product_Views_Insert_Input;
  on_conflict?: InputMaybe<Analytics_Product_Views_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Store_MetricsArgs = {
  objects: Array<Analytics_Store_Metrics_Insert_Input>;
  on_conflict?: InputMaybe<Analytics_Store_Metrics_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Store_Metrics_OneArgs = {
  object: Analytics_Store_Metrics_Insert_Input;
  on_conflict?: InputMaybe<Analytics_Store_Metrics_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Store_ViewsArgs = {
  objects: Array<Analytics_Store_Views_Insert_Input>;
  on_conflict?: InputMaybe<Analytics_Store_Views_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Store_Views_OneArgs = {
  object: Analytics_Store_Views_Insert_Input;
  on_conflict?: InputMaybe<Analytics_Store_Views_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Weekly_Store_MetricsArgs = {
  objects: Array<Analytics_Weekly_Store_Metrics_Insert_Input>;
  on_conflict?: InputMaybe<Analytics_Weekly_Store_Metrics_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Analytics_Weekly_Store_Metrics_OneArgs = {
  object: Analytics_Weekly_Store_Metrics_Insert_Input;
  on_conflict?: InputMaybe<Analytics_Weekly_Store_Metrics_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Calendar_AvailabilityArgs = {
  objects: Array<Calendar_Availability_Insert_Input>;
  on_conflict?: InputMaybe<Calendar_Availability_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Calendar_Availability_OneArgs = {
  object: Calendar_Availability_Insert_Input;
  on_conflict?: InputMaybe<Calendar_Availability_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Calendar_BookingsArgs = {
  objects: Array<Calendar_Bookings_Insert_Input>;
  on_conflict?: InputMaybe<Calendar_Bookings_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Calendar_Bookings_OneArgs = {
  object: Calendar_Bookings_Insert_Input;
  on_conflict?: InputMaybe<Calendar_Bookings_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Calendar_ExceptionsArgs = {
  objects: Array<Calendar_Exceptions_Insert_Input>;
  on_conflict?: InputMaybe<Calendar_Exceptions_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Calendar_Exceptions_OneArgs = {
  object: Calendar_Exceptions_Insert_Input;
  on_conflict?: InputMaybe<Calendar_Exceptions_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Content_Course_DetailsArgs = {
  objects: Array<Content_Course_Details_Insert_Input>;
  on_conflict?: InputMaybe<Content_Course_Details_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Content_Course_Details_OneArgs = {
  object: Content_Course_Details_Insert_Input;
  on_conflict?: InputMaybe<Content_Course_Details_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Content_Course_SectionsArgs = {
  objects: Array<Content_Course_Sections_Insert_Input>;
  on_conflict?: InputMaybe<Content_Course_Sections_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Content_Course_Sections_OneArgs = {
  object: Content_Course_Sections_Insert_Input;
  on_conflict?: InputMaybe<Content_Course_Sections_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Content_Pay_Per_View_ContentArgs = {
  objects: Array<Content_Pay_Per_View_Content_Insert_Input>;
  on_conflict?: InputMaybe<Content_Pay_Per_View_Content_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Content_Pay_Per_View_Content_OneArgs = {
  object: Content_Pay_Per_View_Content_Insert_Input;
  on_conflict?: InputMaybe<Content_Pay_Per_View_Content_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Fundraising_Campaign_CategoriesArgs = {
  objects: Array<Fundraising_Campaign_Categories_Insert_Input>;
  on_conflict?: InputMaybe<Fundraising_Campaign_Categories_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Fundraising_Campaign_Categories_OneArgs = {
  object: Fundraising_Campaign_Categories_Insert_Input;
  on_conflict?: InputMaybe<Fundraising_Campaign_Categories_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Fundraising_Campaign_Category_RelationsArgs = {
  objects: Array<Fundraising_Campaign_Category_Relations_Insert_Input>;
  on_conflict?: InputMaybe<Fundraising_Campaign_Category_Relations_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Fundraising_Campaign_Category_Relations_OneArgs = {
  object: Fundraising_Campaign_Category_Relations_Insert_Input;
  on_conflict?: InputMaybe<Fundraising_Campaign_Category_Relations_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Fundraising_Campaign_UpdatesArgs = {
  objects: Array<Fundraising_Campaign_Updates_Insert_Input>;
  on_conflict?: InputMaybe<Fundraising_Campaign_Updates_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Fundraising_Campaign_Updates_OneArgs = {
  object: Fundraising_Campaign_Updates_Insert_Input;
  on_conflict?: InputMaybe<Fundraising_Campaign_Updates_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Fundraising_CampaignsArgs = {
  objects: Array<Fundraising_Campaigns_Insert_Input>;
  on_conflict?: InputMaybe<Fundraising_Campaigns_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Fundraising_Campaigns_OneArgs = {
  object: Fundraising_Campaigns_Insert_Input;
  on_conflict?: InputMaybe<Fundraising_Campaigns_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Fundraising_ContributionsArgs = {
  objects: Array<Fundraising_Contributions_Insert_Input>;
  on_conflict?: InputMaybe<Fundraising_Contributions_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Fundraising_Contributions_OneArgs = {
  object: Fundraising_Contributions_Insert_Input;
  on_conflict?: InputMaybe<Fundraising_Contributions_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Link_ClicksArgs = {
  objects: Array<Link_Clicks_Insert_Input>;
  on_conflict?: InputMaybe<Link_Clicks_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Link_Clicks_OneArgs = {
  object: Link_Clicks_Insert_Input;
  on_conflict?: InputMaybe<Link_Clicks_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Link_DetailsArgs = {
  objects: Array<Link_Details_Insert_Input>;
  on_conflict?: InputMaybe<Link_Details_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Link_Details_OneArgs = {
  object: Link_Details_Insert_Input;
  on_conflict?: InputMaybe<Link_Details_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Oauth_UsersArgs = {
  objects: Array<Oauth_Users_Insert_Input>;
  on_conflict?: InputMaybe<Oauth_Users_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Oauth_Users_OneArgs = {
  object: Oauth_Users_Insert_Input;
  on_conflict?: InputMaybe<Oauth_Users_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Payments_Bank_AccountsArgs = {
  objects: Array<Payments_Bank_Accounts_Insert_Input>;
  on_conflict?: InputMaybe<Payments_Bank_Accounts_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Payments_Bank_Accounts_OneArgs = {
  object: Payments_Bank_Accounts_Insert_Input;
  on_conflict?: InputMaybe<Payments_Bank_Accounts_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Payments_OrdersArgs = {
  objects: Array<Payments_Orders_Insert_Input>;
  on_conflict?: InputMaybe<Payments_Orders_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Payments_Orders_OneArgs = {
  object: Payments_Orders_Insert_Input;
  on_conflict?: InputMaybe<Payments_Orders_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Payments_SubscriptionsArgs = {
  objects: Array<Payments_Subscriptions_Insert_Input>;
  on_conflict?: InputMaybe<Payments_Subscriptions_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Payments_Subscriptions_OneArgs = {
  object: Payments_Subscriptions_Insert_Input;
  on_conflict?: InputMaybe<Payments_Subscriptions_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Payments_WithdrawalsArgs = {
  objects: Array<Payments_Withdrawals_Insert_Input>;
  on_conflict?: InputMaybe<Payments_Withdrawals_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Payments_Withdrawals_OneArgs = {
  object: Payments_Withdrawals_Insert_Input;
  on_conflict?: InputMaybe<Payments_Withdrawals_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_DiscordArgs = {
  objects: Array<Profile_Discord_Insert_Input>;
  on_conflict?: InputMaybe<Profile_Discord_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_Discord_OneArgs = {
  object: Profile_Discord_Insert_Input;
  on_conflict?: InputMaybe<Profile_Discord_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_EmailArgs = {
  objects: Array<Profile_Email_Insert_Input>;
  on_conflict?: InputMaybe<Profile_Email_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_Email_OneArgs = {
  object: Profile_Email_Insert_Input;
  on_conflict?: InputMaybe<Profile_Email_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_Service_FeesArgs = {
  objects: Array<Profile_Service_Fees_Insert_Input>;
  on_conflict?: InputMaybe<Profile_Service_Fees_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_Service_Fees_OneArgs = {
  object: Profile_Service_Fees_Insert_Input;
  on_conflict?: InputMaybe<Profile_Service_Fees_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_Social_LinksArgs = {
  objects: Array<Profile_Social_Links_Insert_Input>;
  on_conflict?: InputMaybe<Profile_Social_Links_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_Social_Links_OneArgs = {
  object: Profile_Social_Links_Insert_Input;
  on_conflict?: InputMaybe<Profile_Social_Links_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_User_MetricsArgs = {
  objects: Array<Profile_User_Metrics_Insert_Input>;
  on_conflict?: InputMaybe<Profile_User_Metrics_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_User_Metrics_OneArgs = {
  object: Profile_User_Metrics_Insert_Input;
  on_conflict?: InputMaybe<Profile_User_Metrics_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_User_ProfilesArgs = {
  objects: Array<Profile_User_Profiles_Insert_Input>;
  on_conflict?: InputMaybe<Profile_User_Profiles_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_User_Profiles_OneArgs = {
  object: Profile_User_Profiles_Insert_Input;
  on_conflict?: InputMaybe<Profile_User_Profiles_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_WhatsappArgs = {
  objects: Array<Profile_Whatsapp_Insert_Input>;
  on_conflict?: InputMaybe<Profile_Whatsapp_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Profile_Whatsapp_OneArgs = {
  object: Profile_Whatsapp_Insert_Input;
  on_conflict?: InputMaybe<Profile_Whatsapp_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Qna_AnswersArgs = {
  objects: Array<Qna_Answers_Insert_Input>;
  on_conflict?: InputMaybe<Qna_Answers_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Qna_Answers_OneArgs = {
  object: Qna_Answers_Insert_Input;
  on_conflict?: InputMaybe<Qna_Answers_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Qna_QuestionsArgs = {
  objects: Array<Qna_Questions_Insert_Input>;
  on_conflict?: InputMaybe<Qna_Questions_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Qna_Questions_OneArgs = {
  object: Qna_Questions_Insert_Input;
  on_conflict?: InputMaybe<Qna_Questions_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Referrals_ReferralsArgs = {
  objects: Array<Referrals_Referrals_Insert_Input>;
  on_conflict?: InputMaybe<Referrals_Referrals_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Referrals_Referrals_OneArgs = {
  object: Referrals_Referrals_Insert_Input;
  on_conflict?: InputMaybe<Referrals_Referrals_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Referrals_ReferrersArgs = {
  objects: Array<Referrals_Referrers_Insert_Input>;
  on_conflict?: InputMaybe<Referrals_Referrers_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Referrals_Referrers_OneArgs = {
  object: Referrals_Referrers_Insert_Input;
  on_conflict?: InputMaybe<Referrals_Referrers_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Requests_RequestsArgs = {
  objects: Array<Requests_Requests_Insert_Input>;
  on_conflict?: InputMaybe<Requests_Requests_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Requests_Requests_OneArgs = {
  object: Requests_Requests_Insert_Input;
  on_conflict?: InputMaybe<Requests_Requests_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Requests_ResponsesArgs = {
  objects: Array<Requests_Responses_Insert_Input>;
  on_conflict?: InputMaybe<Requests_Responses_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Requests_Responses_OneArgs = {
  object: Requests_Responses_Insert_Input;
  on_conflict?: InputMaybe<Requests_Responses_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Store_CategoriesArgs = {
  objects: Array<Store_Categories_Insert_Input>;
  on_conflict?: InputMaybe<Store_Categories_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Store_Categories_OneArgs = {
  object: Store_Categories_Insert_Input;
  on_conflict?: InputMaybe<Store_Categories_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Store_ProductsArgs = {
  objects: Array<Store_Products_Insert_Input>;
  on_conflict?: InputMaybe<Store_Products_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Store_Products_OneArgs = {
  object: Store_Products_Insert_Input;
  on_conflict?: InputMaybe<Store_Products_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Store_Store_CategoriesArgs = {
  objects: Array<Store_Store_Categories_Insert_Input>;
  on_conflict?: InputMaybe<Store_Store_Categories_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Store_Store_Categories_OneArgs = {
  object: Store_Store_Categories_Insert_Input;
  on_conflict?: InputMaybe<Store_Store_Categories_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Store_StoresArgs = {
  objects: Array<Store_Stores_Insert_Input>;
  on_conflict?: InputMaybe<Store_Stores_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Store_Stores_OneArgs = {
  object: Store_Stores_Insert_Input;
  on_conflict?: InputMaybe<Store_Stores_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Store_ThemeArgs = {
  objects: Array<Store_Theme_Insert_Input>;
  on_conflict?: InputMaybe<Store_Theme_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Store_Theme_OneArgs = {
  object: Store_Theme_Insert_Input;
  on_conflict?: InputMaybe<Store_Theme_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Tips_TipsArgs = {
  objects: Array<Tips_Tips_Insert_Input>;
  on_conflict?: InputMaybe<Tips_Tips_On_Conflict>;
};


/** mutation root */
export type Mutation_RootInsert_Tips_Tips_OneArgs = {
  object: Tips_Tips_Insert_Input;
  on_conflict?: InputMaybe<Tips_Tips_On_Conflict>;
};


/** mutation root */
export type Mutation_RootRegisterReferralArgs = {
  code: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootRejectQuestionArgs = {
  input: RejectQuestionInput;
};


/** mutation root */
export type Mutation_RootUpdateBankAccountArgs = {
  input: UpdateBankAccountInput;
};


/** mutation root */
export type Mutation_RootUpdateCalendarBookingStatusArgs = {
  bookingID: Scalars['String']['input'];
  reasonRejected?: InputMaybe<Scalars['String']['input']>;
  status: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootUpdateCalendarProductArgs = {
  calendarInput: UpdateCalendarInput;
  productInput: UpdateProductInput;
};


/** mutation root */
export type Mutation_RootUpdateFundraisingCampaignStatusArgs = {
  campaignID: Scalars['String']['input'];
  status: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootUpdateFundraisingProductArgs = {
  fundraisingInput: UpdateFundraisingCampaignInput;
  productInput: UpdateProductInput;
};


/** mutation root */
export type Mutation_RootUpdateLinkProductArgs = {
  linkInput: UpdateLinkInput;
  productInput: UpdateProductInput;
};


/** mutation root */
export type Mutation_RootUpdateProductArgs = {
  input: UpdateProductInput;
};


/** mutation root */
export type Mutation_RootUpdateProductStatusArgs = {
  ID: Scalars['String']['input'];
  status: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootUpdateQuestionPublicityArgs = {
  isPublic: Scalars['Boolean']['input'];
  questionID: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootUpdateStoreArgs = {
  description?: InputMaybe<Scalars['String']['input']>;
  discord?: InputMaybe<SocialLinkDiscordInput>;
  email?: InputMaybe<SocialLinkEmailInput>;
  imageURL?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  slug: Scalars['String']['input'];
  socials?: InputMaybe<SocialLinkInputs>;
  storeID: Scalars['String']['input'];
  whatsapp?: InputMaybe<SocialLinkWhatsappInput>;
};


/** mutation root */
export type Mutation_RootUpdateStoreProfileArgs = {
  input: UpdateStoreProfileInput;
};


/** mutation root */
export type Mutation_RootUpdateThemeArgs = {
  storeID: Scalars['String']['input'];
  themeID: Scalars['String']['input'];
};


/** mutation root */
export type Mutation_RootUpdateWithdrawalStatusArgs = {
  input: UpdateWithdrawalStatusInput;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Daily_Store_MetricsArgs = {
  _inc?: InputMaybe<Analytics_Daily_Store_Metrics_Inc_Input>;
  _set?: InputMaybe<Analytics_Daily_Store_Metrics_Set_Input>;
  where: Analytics_Daily_Store_Metrics_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Daily_Store_Metrics_By_PkArgs = {
  _inc?: InputMaybe<Analytics_Daily_Store_Metrics_Inc_Input>;
  _set?: InputMaybe<Analytics_Daily_Store_Metrics_Set_Input>;
  pk_columns: Analytics_Daily_Store_Metrics_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Daily_Store_Metrics_ManyArgs = {
  updates: Array<Analytics_Daily_Store_Metrics_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Mixpanel_Export_JobsArgs = {
  _inc?: InputMaybe<Analytics_Mixpanel_Export_Jobs_Inc_Input>;
  _set?: InputMaybe<Analytics_Mixpanel_Export_Jobs_Set_Input>;
  where: Analytics_Mixpanel_Export_Jobs_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Mixpanel_Export_Jobs_By_PkArgs = {
  _inc?: InputMaybe<Analytics_Mixpanel_Export_Jobs_Inc_Input>;
  _set?: InputMaybe<Analytics_Mixpanel_Export_Jobs_Set_Input>;
  pk_columns: Analytics_Mixpanel_Export_Jobs_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Mixpanel_Export_Jobs_ManyArgs = {
  updates: Array<Analytics_Mixpanel_Export_Jobs_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Monthly_Store_MetricsArgs = {
  _inc?: InputMaybe<Analytics_Monthly_Store_Metrics_Inc_Input>;
  _set?: InputMaybe<Analytics_Monthly_Store_Metrics_Set_Input>;
  where: Analytics_Monthly_Store_Metrics_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Monthly_Store_Metrics_By_PkArgs = {
  _inc?: InputMaybe<Analytics_Monthly_Store_Metrics_Inc_Input>;
  _set?: InputMaybe<Analytics_Monthly_Store_Metrics_Set_Input>;
  pk_columns: Analytics_Monthly_Store_Metrics_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Monthly_Store_Metrics_ManyArgs = {
  updates: Array<Analytics_Monthly_Store_Metrics_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Product_ClicksArgs = {
  _inc?: InputMaybe<Analytics_Product_Clicks_Inc_Input>;
  _set?: InputMaybe<Analytics_Product_Clicks_Set_Input>;
  where: Analytics_Product_Clicks_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Product_Clicks_By_PkArgs = {
  _inc?: InputMaybe<Analytics_Product_Clicks_Inc_Input>;
  _set?: InputMaybe<Analytics_Product_Clicks_Set_Input>;
  pk_columns: Analytics_Product_Clicks_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Product_Clicks_ManyArgs = {
  updates: Array<Analytics_Product_Clicks_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Product_PurchasesArgs = {
  _inc?: InputMaybe<Analytics_Product_Purchases_Inc_Input>;
  _set?: InputMaybe<Analytics_Product_Purchases_Set_Input>;
  where: Analytics_Product_Purchases_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Product_Purchases_By_PkArgs = {
  _inc?: InputMaybe<Analytics_Product_Purchases_Inc_Input>;
  _set?: InputMaybe<Analytics_Product_Purchases_Set_Input>;
  pk_columns: Analytics_Product_Purchases_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Product_Purchases_ManyArgs = {
  updates: Array<Analytics_Product_Purchases_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Product_ViewsArgs = {
  _inc?: InputMaybe<Analytics_Product_Views_Inc_Input>;
  _set?: InputMaybe<Analytics_Product_Views_Set_Input>;
  where: Analytics_Product_Views_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Product_Views_By_PkArgs = {
  _inc?: InputMaybe<Analytics_Product_Views_Inc_Input>;
  _set?: InputMaybe<Analytics_Product_Views_Set_Input>;
  pk_columns: Analytics_Product_Views_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Product_Views_ManyArgs = {
  updates: Array<Analytics_Product_Views_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Store_MetricsArgs = {
  _append?: InputMaybe<Analytics_Store_Metrics_Append_Input>;
  _delete_at_path?: InputMaybe<Analytics_Store_Metrics_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Analytics_Store_Metrics_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Analytics_Store_Metrics_Delete_Key_Input>;
  _inc?: InputMaybe<Analytics_Store_Metrics_Inc_Input>;
  _prepend?: InputMaybe<Analytics_Store_Metrics_Prepend_Input>;
  _set?: InputMaybe<Analytics_Store_Metrics_Set_Input>;
  where: Analytics_Store_Metrics_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Store_Metrics_By_PkArgs = {
  _append?: InputMaybe<Analytics_Store_Metrics_Append_Input>;
  _delete_at_path?: InputMaybe<Analytics_Store_Metrics_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Analytics_Store_Metrics_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Analytics_Store_Metrics_Delete_Key_Input>;
  _inc?: InputMaybe<Analytics_Store_Metrics_Inc_Input>;
  _prepend?: InputMaybe<Analytics_Store_Metrics_Prepend_Input>;
  _set?: InputMaybe<Analytics_Store_Metrics_Set_Input>;
  pk_columns: Analytics_Store_Metrics_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Store_Metrics_ManyArgs = {
  updates: Array<Analytics_Store_Metrics_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Store_ViewsArgs = {
  _inc?: InputMaybe<Analytics_Store_Views_Inc_Input>;
  _set?: InputMaybe<Analytics_Store_Views_Set_Input>;
  where: Analytics_Store_Views_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Store_Views_By_PkArgs = {
  _inc?: InputMaybe<Analytics_Store_Views_Inc_Input>;
  _set?: InputMaybe<Analytics_Store_Views_Set_Input>;
  pk_columns: Analytics_Store_Views_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Store_Views_ManyArgs = {
  updates: Array<Analytics_Store_Views_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Weekly_Store_MetricsArgs = {
  _inc?: InputMaybe<Analytics_Weekly_Store_Metrics_Inc_Input>;
  _set?: InputMaybe<Analytics_Weekly_Store_Metrics_Set_Input>;
  where: Analytics_Weekly_Store_Metrics_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Weekly_Store_Metrics_By_PkArgs = {
  _inc?: InputMaybe<Analytics_Weekly_Store_Metrics_Inc_Input>;
  _set?: InputMaybe<Analytics_Weekly_Store_Metrics_Set_Input>;
  pk_columns: Analytics_Weekly_Store_Metrics_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Analytics_Weekly_Store_Metrics_ManyArgs = {
  updates: Array<Analytics_Weekly_Store_Metrics_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Calendar_AvailabilityArgs = {
  _append?: InputMaybe<Calendar_Availability_Append_Input>;
  _delete_at_path?: InputMaybe<Calendar_Availability_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Calendar_Availability_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Calendar_Availability_Delete_Key_Input>;
  _inc?: InputMaybe<Calendar_Availability_Inc_Input>;
  _prepend?: InputMaybe<Calendar_Availability_Prepend_Input>;
  _set?: InputMaybe<Calendar_Availability_Set_Input>;
  where: Calendar_Availability_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Calendar_Availability_By_PkArgs = {
  _append?: InputMaybe<Calendar_Availability_Append_Input>;
  _delete_at_path?: InputMaybe<Calendar_Availability_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Calendar_Availability_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Calendar_Availability_Delete_Key_Input>;
  _inc?: InputMaybe<Calendar_Availability_Inc_Input>;
  _prepend?: InputMaybe<Calendar_Availability_Prepend_Input>;
  _set?: InputMaybe<Calendar_Availability_Set_Input>;
  pk_columns: Calendar_Availability_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Calendar_Availability_ManyArgs = {
  updates: Array<Calendar_Availability_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Calendar_BookingsArgs = {
  _inc?: InputMaybe<Calendar_Bookings_Inc_Input>;
  _set?: InputMaybe<Calendar_Bookings_Set_Input>;
  where: Calendar_Bookings_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Calendar_Bookings_By_PkArgs = {
  _inc?: InputMaybe<Calendar_Bookings_Inc_Input>;
  _set?: InputMaybe<Calendar_Bookings_Set_Input>;
  pk_columns: Calendar_Bookings_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Calendar_Bookings_ManyArgs = {
  updates: Array<Calendar_Bookings_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Calendar_ExceptionsArgs = {
  _set?: InputMaybe<Calendar_Exceptions_Set_Input>;
  where: Calendar_Exceptions_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Calendar_Exceptions_By_PkArgs = {
  _set?: InputMaybe<Calendar_Exceptions_Set_Input>;
  pk_columns: Calendar_Exceptions_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Calendar_Exceptions_ManyArgs = {
  updates: Array<Calendar_Exceptions_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Content_Course_DetailsArgs = {
  _inc?: InputMaybe<Content_Course_Details_Inc_Input>;
  _set?: InputMaybe<Content_Course_Details_Set_Input>;
  where: Content_Course_Details_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Content_Course_Details_By_PkArgs = {
  _inc?: InputMaybe<Content_Course_Details_Inc_Input>;
  _set?: InputMaybe<Content_Course_Details_Set_Input>;
  pk_columns: Content_Course_Details_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Content_Course_Details_ManyArgs = {
  updates: Array<Content_Course_Details_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Content_Course_SectionsArgs = {
  _inc?: InputMaybe<Content_Course_Sections_Inc_Input>;
  _set?: InputMaybe<Content_Course_Sections_Set_Input>;
  where: Content_Course_Sections_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Content_Course_Sections_By_PkArgs = {
  _inc?: InputMaybe<Content_Course_Sections_Inc_Input>;
  _set?: InputMaybe<Content_Course_Sections_Set_Input>;
  pk_columns: Content_Course_Sections_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Content_Course_Sections_ManyArgs = {
  updates: Array<Content_Course_Sections_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Content_Pay_Per_View_ContentArgs = {
  _inc?: InputMaybe<Content_Pay_Per_View_Content_Inc_Input>;
  _set?: InputMaybe<Content_Pay_Per_View_Content_Set_Input>;
  where: Content_Pay_Per_View_Content_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Content_Pay_Per_View_Content_By_PkArgs = {
  _inc?: InputMaybe<Content_Pay_Per_View_Content_Inc_Input>;
  _set?: InputMaybe<Content_Pay_Per_View_Content_Set_Input>;
  pk_columns: Content_Pay_Per_View_Content_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Content_Pay_Per_View_Content_ManyArgs = {
  updates: Array<Content_Pay_Per_View_Content_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_Campaign_CategoriesArgs = {
  _set?: InputMaybe<Fundraising_Campaign_Categories_Set_Input>;
  where: Fundraising_Campaign_Categories_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_Campaign_Categories_By_PkArgs = {
  _set?: InputMaybe<Fundraising_Campaign_Categories_Set_Input>;
  pk_columns: Fundraising_Campaign_Categories_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_Campaign_Categories_ManyArgs = {
  updates: Array<Fundraising_Campaign_Categories_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_Campaign_Category_RelationsArgs = {
  _set?: InputMaybe<Fundraising_Campaign_Category_Relations_Set_Input>;
  where: Fundraising_Campaign_Category_Relations_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_Campaign_Category_Relations_By_PkArgs = {
  _set?: InputMaybe<Fundraising_Campaign_Category_Relations_Set_Input>;
  pk_columns: Fundraising_Campaign_Category_Relations_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_Campaign_Category_Relations_ManyArgs = {
  updates: Array<Fundraising_Campaign_Category_Relations_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_Campaign_UpdatesArgs = {
  _set?: InputMaybe<Fundraising_Campaign_Updates_Set_Input>;
  where: Fundraising_Campaign_Updates_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_Campaign_Updates_By_PkArgs = {
  _set?: InputMaybe<Fundraising_Campaign_Updates_Set_Input>;
  pk_columns: Fundraising_Campaign_Updates_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_Campaign_Updates_ManyArgs = {
  updates: Array<Fundraising_Campaign_Updates_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_CampaignsArgs = {
  _inc?: InputMaybe<Fundraising_Campaigns_Inc_Input>;
  _set?: InputMaybe<Fundraising_Campaigns_Set_Input>;
  where: Fundraising_Campaigns_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_Campaigns_By_PkArgs = {
  _inc?: InputMaybe<Fundraising_Campaigns_Inc_Input>;
  _set?: InputMaybe<Fundraising_Campaigns_Set_Input>;
  pk_columns: Fundraising_Campaigns_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_Campaigns_ManyArgs = {
  updates: Array<Fundraising_Campaigns_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_ContributionsArgs = {
  _inc?: InputMaybe<Fundraising_Contributions_Inc_Input>;
  _set?: InputMaybe<Fundraising_Contributions_Set_Input>;
  where: Fundraising_Contributions_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_Contributions_By_PkArgs = {
  _inc?: InputMaybe<Fundraising_Contributions_Inc_Input>;
  _set?: InputMaybe<Fundraising_Contributions_Set_Input>;
  pk_columns: Fundraising_Contributions_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Fundraising_Contributions_ManyArgs = {
  updates: Array<Fundraising_Contributions_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Link_ClicksArgs = {
  _set?: InputMaybe<Link_Clicks_Set_Input>;
  where: Link_Clicks_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Link_Clicks_By_PkArgs = {
  _set?: InputMaybe<Link_Clicks_Set_Input>;
  pk_columns: Link_Clicks_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Link_Clicks_ManyArgs = {
  updates: Array<Link_Clicks_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Link_DetailsArgs = {
  _set?: InputMaybe<Link_Details_Set_Input>;
  where: Link_Details_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Link_Details_By_PkArgs = {
  _set?: InputMaybe<Link_Details_Set_Input>;
  pk_columns: Link_Details_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Link_Details_ManyArgs = {
  updates: Array<Link_Details_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Oauth_UsersArgs = {
  _set?: InputMaybe<Oauth_Users_Set_Input>;
  where: Oauth_Users_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Oauth_Users_By_PkArgs = {
  _set?: InputMaybe<Oauth_Users_Set_Input>;
  pk_columns: Oauth_Users_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Oauth_Users_ManyArgs = {
  updates: Array<Oauth_Users_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Payments_Bank_AccountsArgs = {
  _set?: InputMaybe<Payments_Bank_Accounts_Set_Input>;
  where: Payments_Bank_Accounts_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Payments_Bank_Accounts_By_PkArgs = {
  _set?: InputMaybe<Payments_Bank_Accounts_Set_Input>;
  pk_columns: Payments_Bank_Accounts_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Payments_Bank_Accounts_ManyArgs = {
  updates: Array<Payments_Bank_Accounts_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Payments_OrdersArgs = {
  _append?: InputMaybe<Payments_Orders_Append_Input>;
  _delete_at_path?: InputMaybe<Payments_Orders_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Payments_Orders_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Payments_Orders_Delete_Key_Input>;
  _inc?: InputMaybe<Payments_Orders_Inc_Input>;
  _prepend?: InputMaybe<Payments_Orders_Prepend_Input>;
  _set?: InputMaybe<Payments_Orders_Set_Input>;
  where: Payments_Orders_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Payments_Orders_By_PkArgs = {
  _append?: InputMaybe<Payments_Orders_Append_Input>;
  _delete_at_path?: InputMaybe<Payments_Orders_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Payments_Orders_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Payments_Orders_Delete_Key_Input>;
  _inc?: InputMaybe<Payments_Orders_Inc_Input>;
  _prepend?: InputMaybe<Payments_Orders_Prepend_Input>;
  _set?: InputMaybe<Payments_Orders_Set_Input>;
  pk_columns: Payments_Orders_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Payments_Orders_ManyArgs = {
  updates: Array<Payments_Orders_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Payments_SubscriptionsArgs = {
  _set?: InputMaybe<Payments_Subscriptions_Set_Input>;
  where: Payments_Subscriptions_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Payments_Subscriptions_By_PkArgs = {
  _set?: InputMaybe<Payments_Subscriptions_Set_Input>;
  pk_columns: Payments_Subscriptions_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Payments_Subscriptions_ManyArgs = {
  updates: Array<Payments_Subscriptions_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Payments_WithdrawalsArgs = {
  _inc?: InputMaybe<Payments_Withdrawals_Inc_Input>;
  _set?: InputMaybe<Payments_Withdrawals_Set_Input>;
  where: Payments_Withdrawals_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Payments_Withdrawals_By_PkArgs = {
  _inc?: InputMaybe<Payments_Withdrawals_Inc_Input>;
  _set?: InputMaybe<Payments_Withdrawals_Set_Input>;
  pk_columns: Payments_Withdrawals_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Payments_Withdrawals_ManyArgs = {
  updates: Array<Payments_Withdrawals_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_DiscordArgs = {
  _set?: InputMaybe<Profile_Discord_Set_Input>;
  where: Profile_Discord_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_Discord_By_PkArgs = {
  _set?: InputMaybe<Profile_Discord_Set_Input>;
  pk_columns: Profile_Discord_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_Discord_ManyArgs = {
  updates: Array<Profile_Discord_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_EmailArgs = {
  _set?: InputMaybe<Profile_Email_Set_Input>;
  where: Profile_Email_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_Email_By_PkArgs = {
  _set?: InputMaybe<Profile_Email_Set_Input>;
  pk_columns: Profile_Email_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_Email_ManyArgs = {
  updates: Array<Profile_Email_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_Service_FeesArgs = {
  _set?: InputMaybe<Profile_Service_Fees_Set_Input>;
  where: Profile_Service_Fees_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_Service_Fees_By_PkArgs = {
  _set?: InputMaybe<Profile_Service_Fees_Set_Input>;
  pk_columns: Profile_Service_Fees_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_Service_Fees_ManyArgs = {
  updates: Array<Profile_Service_Fees_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_Social_LinksArgs = {
  _set?: InputMaybe<Profile_Social_Links_Set_Input>;
  where: Profile_Social_Links_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_Social_Links_By_PkArgs = {
  _set?: InputMaybe<Profile_Social_Links_Set_Input>;
  pk_columns: Profile_Social_Links_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_Social_Links_ManyArgs = {
  updates: Array<Profile_Social_Links_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_User_MetricsArgs = {
  _inc?: InputMaybe<Profile_User_Metrics_Inc_Input>;
  _set?: InputMaybe<Profile_User_Metrics_Set_Input>;
  where: Profile_User_Metrics_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_User_Metrics_By_PkArgs = {
  _inc?: InputMaybe<Profile_User_Metrics_Inc_Input>;
  _set?: InputMaybe<Profile_User_Metrics_Set_Input>;
  pk_columns: Profile_User_Metrics_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_User_Metrics_ManyArgs = {
  updates: Array<Profile_User_Metrics_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_User_ProfilesArgs = {
  _set?: InputMaybe<Profile_User_Profiles_Set_Input>;
  where: Profile_User_Profiles_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_User_Profiles_By_PkArgs = {
  _set?: InputMaybe<Profile_User_Profiles_Set_Input>;
  pk_columns: Profile_User_Profiles_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_User_Profiles_ManyArgs = {
  updates: Array<Profile_User_Profiles_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_WhatsappArgs = {
  _set?: InputMaybe<Profile_Whatsapp_Set_Input>;
  where: Profile_Whatsapp_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_Whatsapp_By_PkArgs = {
  _set?: InputMaybe<Profile_Whatsapp_Set_Input>;
  pk_columns: Profile_Whatsapp_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Profile_Whatsapp_ManyArgs = {
  updates: Array<Profile_Whatsapp_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Qna_AnswersArgs = {
  _set?: InputMaybe<Qna_Answers_Set_Input>;
  where: Qna_Answers_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Qna_Answers_By_PkArgs = {
  _set?: InputMaybe<Qna_Answers_Set_Input>;
  pk_columns: Qna_Answers_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Qna_Answers_ManyArgs = {
  updates: Array<Qna_Answers_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Qna_QuestionsArgs = {
  _set?: InputMaybe<Qna_Questions_Set_Input>;
  where: Qna_Questions_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Qna_Questions_By_PkArgs = {
  _set?: InputMaybe<Qna_Questions_Set_Input>;
  pk_columns: Qna_Questions_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Qna_Questions_ManyArgs = {
  updates: Array<Qna_Questions_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Referrals_ReferralsArgs = {
  _inc?: InputMaybe<Referrals_Referrals_Inc_Input>;
  _set?: InputMaybe<Referrals_Referrals_Set_Input>;
  where: Referrals_Referrals_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Referrals_Referrals_By_PkArgs = {
  _inc?: InputMaybe<Referrals_Referrals_Inc_Input>;
  _set?: InputMaybe<Referrals_Referrals_Set_Input>;
  pk_columns: Referrals_Referrals_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Referrals_Referrals_ManyArgs = {
  updates: Array<Referrals_Referrals_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Referrals_ReferrersArgs = {
  _set?: InputMaybe<Referrals_Referrers_Set_Input>;
  where: Referrals_Referrers_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Referrals_Referrers_By_PkArgs = {
  _set?: InputMaybe<Referrals_Referrers_Set_Input>;
  pk_columns: Referrals_Referrers_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Referrals_Referrers_ManyArgs = {
  updates: Array<Referrals_Referrers_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Requests_RequestsArgs = {
  _set?: InputMaybe<Requests_Requests_Set_Input>;
  where: Requests_Requests_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Requests_Requests_By_PkArgs = {
  _set?: InputMaybe<Requests_Requests_Set_Input>;
  pk_columns: Requests_Requests_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Requests_Requests_ManyArgs = {
  updates: Array<Requests_Requests_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Requests_ResponsesArgs = {
  _set?: InputMaybe<Requests_Responses_Set_Input>;
  where: Requests_Responses_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Requests_Responses_By_PkArgs = {
  _set?: InputMaybe<Requests_Responses_Set_Input>;
  pk_columns: Requests_Responses_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Requests_Responses_ManyArgs = {
  updates: Array<Requests_Responses_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Store_CategoriesArgs = {
  _set?: InputMaybe<Store_Categories_Set_Input>;
  where: Store_Categories_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Store_Categories_By_PkArgs = {
  _set?: InputMaybe<Store_Categories_Set_Input>;
  pk_columns: Store_Categories_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Store_Categories_ManyArgs = {
  updates: Array<Store_Categories_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Store_ProductsArgs = {
  _append?: InputMaybe<Store_Products_Append_Input>;
  _delete_at_path?: InputMaybe<Store_Products_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Store_Products_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Store_Products_Delete_Key_Input>;
  _inc?: InputMaybe<Store_Products_Inc_Input>;
  _prepend?: InputMaybe<Store_Products_Prepend_Input>;
  _set?: InputMaybe<Store_Products_Set_Input>;
  where: Store_Products_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Store_Products_By_PkArgs = {
  _append?: InputMaybe<Store_Products_Append_Input>;
  _delete_at_path?: InputMaybe<Store_Products_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Store_Products_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Store_Products_Delete_Key_Input>;
  _inc?: InputMaybe<Store_Products_Inc_Input>;
  _prepend?: InputMaybe<Store_Products_Prepend_Input>;
  _set?: InputMaybe<Store_Products_Set_Input>;
  pk_columns: Store_Products_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Store_Products_ManyArgs = {
  updates: Array<Store_Products_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Store_Store_CategoriesArgs = {
  _set?: InputMaybe<Store_Store_Categories_Set_Input>;
  where: Store_Store_Categories_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Store_Store_Categories_By_PkArgs = {
  _set?: InputMaybe<Store_Store_Categories_Set_Input>;
  pk_columns: Store_Store_Categories_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Store_Store_Categories_ManyArgs = {
  updates: Array<Store_Store_Categories_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Store_StoresArgs = {
  _append?: InputMaybe<Store_Stores_Append_Input>;
  _delete_at_path?: InputMaybe<Store_Stores_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Store_Stores_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Store_Stores_Delete_Key_Input>;
  _inc?: InputMaybe<Store_Stores_Inc_Input>;
  _prepend?: InputMaybe<Store_Stores_Prepend_Input>;
  _set?: InputMaybe<Store_Stores_Set_Input>;
  where: Store_Stores_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Store_Stores_By_PkArgs = {
  _append?: InputMaybe<Store_Stores_Append_Input>;
  _delete_at_path?: InputMaybe<Store_Stores_Delete_At_Path_Input>;
  _delete_elem?: InputMaybe<Store_Stores_Delete_Elem_Input>;
  _delete_key?: InputMaybe<Store_Stores_Delete_Key_Input>;
  _inc?: InputMaybe<Store_Stores_Inc_Input>;
  _prepend?: InputMaybe<Store_Stores_Prepend_Input>;
  _set?: InputMaybe<Store_Stores_Set_Input>;
  pk_columns: Store_Stores_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Store_Stores_ManyArgs = {
  updates: Array<Store_Stores_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Store_ThemeArgs = {
  _inc?: InputMaybe<Store_Theme_Inc_Input>;
  _set?: InputMaybe<Store_Theme_Set_Input>;
  where: Store_Theme_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Store_Theme_By_PkArgs = {
  _inc?: InputMaybe<Store_Theme_Inc_Input>;
  _set?: InputMaybe<Store_Theme_Set_Input>;
  pk_columns: Store_Theme_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Store_Theme_ManyArgs = {
  updates: Array<Store_Theme_Updates>;
};


/** mutation root */
export type Mutation_RootUpdate_Tips_TipsArgs = {
  _inc?: InputMaybe<Tips_Tips_Inc_Input>;
  _set?: InputMaybe<Tips_Tips_Set_Input>;
  where: Tips_Tips_Bool_Exp;
};


/** mutation root */
export type Mutation_RootUpdate_Tips_Tips_By_PkArgs = {
  _inc?: InputMaybe<Tips_Tips_Inc_Input>;
  _set?: InputMaybe<Tips_Tips_Set_Input>;
  pk_columns: Tips_Tips_Pk_Columns_Input;
};


/** mutation root */
export type Mutation_RootUpdate_Tips_Tips_ManyArgs = {
  updates: Array<Tips_Tips_Updates>;
};


/** mutation root */
export type Mutation_RootUploadPayPerViewContentArgs = {
  contentInput: PayPerViewContentInput;
};

/** Boolean expression to compare columns of type "numeric". All fields are combined with logical 'AND'. */
export type Numeric_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['numeric']['input']>;
  _gt?: InputMaybe<Scalars['numeric']['input']>;
  _gte?: InputMaybe<Scalars['numeric']['input']>;
  _in?: InputMaybe<Array<Scalars['numeric']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['numeric']['input']>;
  _lte?: InputMaybe<Scalars['numeric']['input']>;
  _neq?: InputMaybe<Scalars['numeric']['input']>;
  _nin?: InputMaybe<Array<Scalars['numeric']['input']>>;
};

/** columns and relationships of "oauth.users" */
export type Oauth_Users = {
  __typename?: 'oauth_users';
  ID: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  /** An array relationship */
  discords: Array<Profile_Discord>;
  /** An aggregate relationship */
  discords_aggregate: Profile_Discord_Aggregate;
  email: Scalars['String']['output'];
  /** An array relationship */
  emails: Array<Profile_Email>;
  /** An aggregate relationship */
  emails_aggregate: Profile_Email_Aggregate;
  fullName: Scalars['String']['output'];
  phoneNumber?: Maybe<Scalars['String']['output']>;
  role?: Maybe<Scalars['user_role']['output']>;
  /** An array relationship */
  service_fees: Array<Profile_Service_Fees>;
  /** An aggregate relationship */
  service_fees_aggregate: Profile_Service_Fees_Aggregate;
  /** An array relationship */
  social_links: Array<Profile_Social_Links>;
  /** An aggregate relationship */
  social_links_aggregate: Profile_Social_Links_Aggregate;
  /** An array relationship */
  stores: Array<Store_Stores>;
  /** An aggregate relationship */
  stores_aggregate: Store_Stores_Aggregate;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  /** An object relationship */
  user_profile?: Maybe<Profile_User_Profiles>;
  /** An array relationship */
  user_profiles: Array<Profile_User_Profiles>;
  /** An aggregate relationship */
  user_profiles_aggregate: Profile_User_Profiles_Aggregate;
  /** An array relationship */
  whatsapps: Array<Profile_Whatsapp>;
  /** An aggregate relationship */
  whatsapps_aggregate: Profile_Whatsapp_Aggregate;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersDiscordsArgs = {
  distinct_on?: InputMaybe<Array<Profile_Discord_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Discord_Order_By>>;
  where?: InputMaybe<Profile_Discord_Bool_Exp>;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersDiscords_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Discord_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Discord_Order_By>>;
  where?: InputMaybe<Profile_Discord_Bool_Exp>;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersEmailsArgs = {
  distinct_on?: InputMaybe<Array<Profile_Email_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Email_Order_By>>;
  where?: InputMaybe<Profile_Email_Bool_Exp>;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersEmails_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Email_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Email_Order_By>>;
  where?: InputMaybe<Profile_Email_Bool_Exp>;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersService_FeesArgs = {
  distinct_on?: InputMaybe<Array<Profile_Service_Fees_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Service_Fees_Order_By>>;
  where?: InputMaybe<Profile_Service_Fees_Bool_Exp>;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersService_Fees_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Service_Fees_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Service_Fees_Order_By>>;
  where?: InputMaybe<Profile_Service_Fees_Bool_Exp>;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersSocial_LinksArgs = {
  distinct_on?: InputMaybe<Array<Profile_Social_Links_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Social_Links_Order_By>>;
  where?: InputMaybe<Profile_Social_Links_Bool_Exp>;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersSocial_Links_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Social_Links_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Social_Links_Order_By>>;
  where?: InputMaybe<Profile_Social_Links_Bool_Exp>;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersStoresArgs = {
  distinct_on?: InputMaybe<Array<Store_Stores_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Stores_Order_By>>;
  where?: InputMaybe<Store_Stores_Bool_Exp>;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersStores_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Stores_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Stores_Order_By>>;
  where?: InputMaybe<Store_Stores_Bool_Exp>;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersUser_ProfilesArgs = {
  distinct_on?: InputMaybe<Array<Profile_User_Profiles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_User_Profiles_Order_By>>;
  where?: InputMaybe<Profile_User_Profiles_Bool_Exp>;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersUser_Profiles_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_User_Profiles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_User_Profiles_Order_By>>;
  where?: InputMaybe<Profile_User_Profiles_Bool_Exp>;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersWhatsappsArgs = {
  distinct_on?: InputMaybe<Array<Profile_Whatsapp_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Whatsapp_Order_By>>;
  where?: InputMaybe<Profile_Whatsapp_Bool_Exp>;
};


/** columns and relationships of "oauth.users" */
export type Oauth_UsersWhatsapps_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Whatsapp_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Whatsapp_Order_By>>;
  where?: InputMaybe<Profile_Whatsapp_Bool_Exp>;
};

/** aggregated selection of "oauth.users" */
export type Oauth_Users_Aggregate = {
  __typename?: 'oauth_users_aggregate';
  aggregate?: Maybe<Oauth_Users_Aggregate_Fields>;
  nodes: Array<Oauth_Users>;
};

/** aggregate fields of "oauth.users" */
export type Oauth_Users_Aggregate_Fields = {
  __typename?: 'oauth_users_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Oauth_Users_Max_Fields>;
  min?: Maybe<Oauth_Users_Min_Fields>;
};


/** aggregate fields of "oauth.users" */
export type Oauth_Users_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Oauth_Users_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "oauth.users". All fields are combined with a logical 'AND'. */
export type Oauth_Users_Bool_Exp = {
  ID?: InputMaybe<String_Comparison_Exp>;
  _and?: InputMaybe<Array<Oauth_Users_Bool_Exp>>;
  _not?: InputMaybe<Oauth_Users_Bool_Exp>;
  _or?: InputMaybe<Array<Oauth_Users_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  discords?: InputMaybe<Profile_Discord_Bool_Exp>;
  discords_aggregate?: InputMaybe<Profile_Discord_Aggregate_Bool_Exp>;
  email?: InputMaybe<String_Comparison_Exp>;
  emails?: InputMaybe<Profile_Email_Bool_Exp>;
  emails_aggregate?: InputMaybe<Profile_Email_Aggregate_Bool_Exp>;
  fullName?: InputMaybe<String_Comparison_Exp>;
  phoneNumber?: InputMaybe<String_Comparison_Exp>;
  role?: InputMaybe<User_Role_Comparison_Exp>;
  service_fees?: InputMaybe<Profile_Service_Fees_Bool_Exp>;
  service_fees_aggregate?: InputMaybe<Profile_Service_Fees_Aggregate_Bool_Exp>;
  social_links?: InputMaybe<Profile_Social_Links_Bool_Exp>;
  social_links_aggregate?: InputMaybe<Profile_Social_Links_Aggregate_Bool_Exp>;
  stores?: InputMaybe<Store_Stores_Bool_Exp>;
  stores_aggregate?: InputMaybe<Store_Stores_Aggregate_Bool_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  user_profile?: InputMaybe<Profile_User_Profiles_Bool_Exp>;
  user_profiles?: InputMaybe<Profile_User_Profiles_Bool_Exp>;
  user_profiles_aggregate?: InputMaybe<Profile_User_Profiles_Aggregate_Bool_Exp>;
  whatsapps?: InputMaybe<Profile_Whatsapp_Bool_Exp>;
  whatsapps_aggregate?: InputMaybe<Profile_Whatsapp_Aggregate_Bool_Exp>;
};

/** unique or primary key constraints on table "oauth.users" */
export enum Oauth_Users_Constraint {
  /** unique or primary key constraint on columns "email" */
  UsersEmailKey = 'users_email_key',
  /** unique or primary key constraint on columns "ID" */
  UsersPkey = 'users_pkey'
}

/** input type for inserting data into table "oauth.users" */
export type Oauth_Users_Insert_Input = {
  ID?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  discords?: InputMaybe<Profile_Discord_Arr_Rel_Insert_Input>;
  email?: InputMaybe<Scalars['String']['input']>;
  emails?: InputMaybe<Profile_Email_Arr_Rel_Insert_Input>;
  fullName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<Scalars['user_role']['input']>;
  service_fees?: InputMaybe<Profile_Service_Fees_Arr_Rel_Insert_Input>;
  social_links?: InputMaybe<Profile_Social_Links_Arr_Rel_Insert_Input>;
  stores?: InputMaybe<Store_Stores_Arr_Rel_Insert_Input>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  user_profile?: InputMaybe<Profile_User_Profiles_Obj_Rel_Insert_Input>;
  user_profiles?: InputMaybe<Profile_User_Profiles_Arr_Rel_Insert_Input>;
  whatsapps?: InputMaybe<Profile_Whatsapp_Arr_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Oauth_Users_Max_Fields = {
  __typename?: 'oauth_users_max_fields';
  ID?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  fullName?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  role?: Maybe<Scalars['user_role']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Oauth_Users_Min_Fields = {
  __typename?: 'oauth_users_min_fields';
  ID?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  fullName?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  role?: Maybe<Scalars['user_role']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "oauth.users" */
export type Oauth_Users_Mutation_Response = {
  __typename?: 'oauth_users_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Oauth_Users>;
};

/** input type for inserting object relation for remote table "oauth.users" */
export type Oauth_Users_Obj_Rel_Insert_Input = {
  data: Oauth_Users_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Oauth_Users_On_Conflict>;
};

/** on_conflict condition type for table "oauth.users" */
export type Oauth_Users_On_Conflict = {
  constraint: Oauth_Users_Constraint;
  update_columns?: Array<Oauth_Users_Update_Column>;
  where?: InputMaybe<Oauth_Users_Bool_Exp>;
};

/** Ordering options when selecting data from "oauth.users". */
export type Oauth_Users_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  discords_aggregate?: InputMaybe<Profile_Discord_Aggregate_Order_By>;
  email?: InputMaybe<Order_By>;
  emails_aggregate?: InputMaybe<Profile_Email_Aggregate_Order_By>;
  fullName?: InputMaybe<Order_By>;
  phoneNumber?: InputMaybe<Order_By>;
  role?: InputMaybe<Order_By>;
  service_fees_aggregate?: InputMaybe<Profile_Service_Fees_Aggregate_Order_By>;
  social_links_aggregate?: InputMaybe<Profile_Social_Links_Aggregate_Order_By>;
  stores_aggregate?: InputMaybe<Store_Stores_Aggregate_Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  user_profile?: InputMaybe<Profile_User_Profiles_Order_By>;
  user_profiles_aggregate?: InputMaybe<Profile_User_Profiles_Aggregate_Order_By>;
  whatsapps_aggregate?: InputMaybe<Profile_Whatsapp_Aggregate_Order_By>;
};

/** primary key columns input for table: oauth.users */
export type Oauth_Users_Pk_Columns_Input = {
  ID: Scalars['String']['input'];
};

/** select columns of table "oauth.users" */
export enum Oauth_Users_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Email = 'email',
  /** column name */
  FullName = 'fullName',
  /** column name */
  PhoneNumber = 'phoneNumber',
  /** column name */
  Role = 'role',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** input type for updating data in table "oauth.users" */
export type Oauth_Users_Set_Input = {
  ID?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  fullName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<Scalars['user_role']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "oauth_users" */
export type Oauth_Users_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Oauth_Users_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Oauth_Users_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  fullName?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<Scalars['user_role']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "oauth.users" */
export enum Oauth_Users_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Email = 'email',
  /** column name */
  FullName = 'fullName',
  /** column name */
  PhoneNumber = 'phoneNumber',
  /** column name */
  Role = 'role',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type Oauth_Users_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Oauth_Users_Set_Input>;
  /** filter the rows which have to be updated */
  where: Oauth_Users_Bool_Exp;
};

/** column ordering options */
export enum Order_By {
  /** in ascending order, nulls last */
  Asc = 'asc',
  /** in ascending order, nulls first */
  AscNullsFirst = 'asc_nulls_first',
  /** in ascending order, nulls last */
  AscNullsLast = 'asc_nulls_last',
  /** in descending order, nulls first */
  Desc = 'desc',
  /** in descending order, nulls first */
  DescNullsFirst = 'desc_nulls_first',
  /** in descending order, nulls last */
  DescNullsLast = 'desc_nulls_last'
}

/** Boolean expression to compare columns of type "payment_status". All fields are combined with logical 'AND'. */
export type Payment_Status_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['payment_status']['input']>;
  _gt?: InputMaybe<Scalars['payment_status']['input']>;
  _gte?: InputMaybe<Scalars['payment_status']['input']>;
  _in?: InputMaybe<Array<Scalars['payment_status']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['payment_status']['input']>;
  _lte?: InputMaybe<Scalars['payment_status']['input']>;
  _neq?: InputMaybe<Scalars['payment_status']['input']>;
  _nin?: InputMaybe<Array<Scalars['payment_status']['input']>>;
};

/** columns and relationships of "payments.bank_accounts" */
export type Payments_Bank_Accounts = {
  __typename?: 'payments_bank_accounts';
  ID: Scalars['uuid']['output'];
  accountNumber: Scalars['String']['output'];
  bankCode: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  userID: Scalars['String']['output'];
};

/** aggregated selection of "payments.bank_accounts" */
export type Payments_Bank_Accounts_Aggregate = {
  __typename?: 'payments_bank_accounts_aggregate';
  aggregate?: Maybe<Payments_Bank_Accounts_Aggregate_Fields>;
  nodes: Array<Payments_Bank_Accounts>;
};

/** aggregate fields of "payments.bank_accounts" */
export type Payments_Bank_Accounts_Aggregate_Fields = {
  __typename?: 'payments_bank_accounts_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Payments_Bank_Accounts_Max_Fields>;
  min?: Maybe<Payments_Bank_Accounts_Min_Fields>;
};


/** aggregate fields of "payments.bank_accounts" */
export type Payments_Bank_Accounts_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Payments_Bank_Accounts_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "payments.bank_accounts". All fields are combined with a logical 'AND'. */
export type Payments_Bank_Accounts_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Payments_Bank_Accounts_Bool_Exp>>;
  _not?: InputMaybe<Payments_Bank_Accounts_Bool_Exp>;
  _or?: InputMaybe<Array<Payments_Bank_Accounts_Bool_Exp>>;
  accountNumber?: InputMaybe<String_Comparison_Exp>;
  bankCode?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  userID?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "payments.bank_accounts" */
export enum Payments_Bank_Accounts_Constraint {
  /** unique or primary key constraint on columns "ID" */
  BankAccountsPkey = 'bank_accounts_pkey'
}

/** input type for inserting data into table "payments.bank_accounts" */
export type Payments_Bank_Accounts_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  accountNumber?: InputMaybe<Scalars['String']['input']>;
  bankCode?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Payments_Bank_Accounts_Max_Fields = {
  __typename?: 'payments_bank_accounts_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  accountNumber?: Maybe<Scalars['String']['output']>;
  bankCode?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Payments_Bank_Accounts_Min_Fields = {
  __typename?: 'payments_bank_accounts_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  accountNumber?: Maybe<Scalars['String']['output']>;
  bankCode?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "payments.bank_accounts" */
export type Payments_Bank_Accounts_Mutation_Response = {
  __typename?: 'payments_bank_accounts_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Payments_Bank_Accounts>;
};

/** on_conflict condition type for table "payments.bank_accounts" */
export type Payments_Bank_Accounts_On_Conflict = {
  constraint: Payments_Bank_Accounts_Constraint;
  update_columns?: Array<Payments_Bank_Accounts_Update_Column>;
  where?: InputMaybe<Payments_Bank_Accounts_Bool_Exp>;
};

/** Ordering options when selecting data from "payments.bank_accounts". */
export type Payments_Bank_Accounts_Order_By = {
  ID?: InputMaybe<Order_By>;
  accountNumber?: InputMaybe<Order_By>;
  bankCode?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** primary key columns input for table: payments.bank_accounts */
export type Payments_Bank_Accounts_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "payments.bank_accounts" */
export enum Payments_Bank_Accounts_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  AccountNumber = 'accountNumber',
  /** column name */
  BankCode = 'bankCode',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userID'
}

/** input type for updating data in table "payments.bank_accounts" */
export type Payments_Bank_Accounts_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  accountNumber?: InputMaybe<Scalars['String']['input']>;
  bankCode?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "payments_bank_accounts" */
export type Payments_Bank_Accounts_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Payments_Bank_Accounts_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Payments_Bank_Accounts_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  accountNumber?: InputMaybe<Scalars['String']['input']>;
  bankCode?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "payments.bank_accounts" */
export enum Payments_Bank_Accounts_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  AccountNumber = 'accountNumber',
  /** column name */
  BankCode = 'bankCode',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userID'
}

export type Payments_Bank_Accounts_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Payments_Bank_Accounts_Set_Input>;
  /** filter the rows which have to be updated */
  where: Payments_Bank_Accounts_Bool_Exp;
};

/** columns and relationships of "payments.orders" */
export type Payments_Orders = {
  __typename?: 'payments_orders';
  ID: Scalars['uuid']['output'];
  amount: Scalars['numeric']['output'];
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID: Scalars['String']['output'];
  paymentDetails?: Maybe<Scalars['jsonb']['output']>;
  paymentProvider: Scalars['String']['output'];
  paymentStatus: Scalars['payment_status']['output'];
  /** An object relationship */
  product: Store_Products;
  productID: Scalars['uuid']['output'];
  productType: Scalars['String']['output'];
  userEmail: Scalars['String']['output'];
};


/** columns and relationships of "payments.orders" */
export type Payments_OrdersPaymentDetailsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};

/** aggregated selection of "payments.orders" */
export type Payments_Orders_Aggregate = {
  __typename?: 'payments_orders_aggregate';
  aggregate?: Maybe<Payments_Orders_Aggregate_Fields>;
  nodes: Array<Payments_Orders>;
};

export type Payments_Orders_Aggregate_Bool_Exp = {
  count?: InputMaybe<Payments_Orders_Aggregate_Bool_Exp_Count>;
};

export type Payments_Orders_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Payments_Orders_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Payments_Orders_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "payments.orders" */
export type Payments_Orders_Aggregate_Fields = {
  __typename?: 'payments_orders_aggregate_fields';
  avg?: Maybe<Payments_Orders_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Payments_Orders_Max_Fields>;
  min?: Maybe<Payments_Orders_Min_Fields>;
  stddev?: Maybe<Payments_Orders_Stddev_Fields>;
  stddev_pop?: Maybe<Payments_Orders_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Payments_Orders_Stddev_Samp_Fields>;
  sum?: Maybe<Payments_Orders_Sum_Fields>;
  var_pop?: Maybe<Payments_Orders_Var_Pop_Fields>;
  var_samp?: Maybe<Payments_Orders_Var_Samp_Fields>;
  variance?: Maybe<Payments_Orders_Variance_Fields>;
};


/** aggregate fields of "payments.orders" */
export type Payments_Orders_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Payments_Orders_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "payments.orders" */
export type Payments_Orders_Aggregate_Order_By = {
  avg?: InputMaybe<Payments_Orders_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Payments_Orders_Max_Order_By>;
  min?: InputMaybe<Payments_Orders_Min_Order_By>;
  stddev?: InputMaybe<Payments_Orders_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Payments_Orders_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Payments_Orders_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Payments_Orders_Sum_Order_By>;
  var_pop?: InputMaybe<Payments_Orders_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Payments_Orders_Var_Samp_Order_By>;
  variance?: InputMaybe<Payments_Orders_Variance_Order_By>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Payments_Orders_Append_Input = {
  paymentDetails?: InputMaybe<Scalars['jsonb']['input']>;
};

/** input type for inserting array relation for remote table "payments.orders" */
export type Payments_Orders_Arr_Rel_Insert_Input = {
  data: Array<Payments_Orders_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Payments_Orders_On_Conflict>;
};

/** aggregate avg on columns */
export type Payments_Orders_Avg_Fields = {
  __typename?: 'payments_orders_avg_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "payments.orders" */
export type Payments_Orders_Avg_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "payments.orders". All fields are combined with a logical 'AND'. */
export type Payments_Orders_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Payments_Orders_Bool_Exp>>;
  _not?: InputMaybe<Payments_Orders_Bool_Exp>;
  _or?: InputMaybe<Array<Payments_Orders_Bool_Exp>>;
  amount?: InputMaybe<Numeric_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  paymentDetails?: InputMaybe<Jsonb_Comparison_Exp>;
  paymentProvider?: InputMaybe<String_Comparison_Exp>;
  paymentStatus?: InputMaybe<Payment_Status_Comparison_Exp>;
  product?: InputMaybe<Store_Products_Bool_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  productType?: InputMaybe<String_Comparison_Exp>;
  userEmail?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "payments.orders" */
export enum Payments_Orders_Constraint {
  /** unique or primary key constraint on columns "ID" */
  OrdersPkey = 'orders_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Payments_Orders_Delete_At_Path_Input = {
  paymentDetails?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Payments_Orders_Delete_Elem_Input = {
  paymentDetails?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Payments_Orders_Delete_Key_Input = {
  paymentDetails?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "payments.orders" */
export type Payments_Orders_Inc_Input = {
  amount?: InputMaybe<Scalars['numeric']['input']>;
};

/** input type for inserting data into table "payments.orders" */
export type Payments_Orders_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['numeric']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  paymentDetails?: InputMaybe<Scalars['jsonb']['input']>;
  paymentProvider?: InputMaybe<Scalars['String']['input']>;
  paymentStatus?: InputMaybe<Scalars['payment_status']['input']>;
  product?: InputMaybe<Store_Products_Obj_Rel_Insert_Input>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  productType?: InputMaybe<Scalars['String']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Payments_Orders_Max_Fields = {
  __typename?: 'payments_orders_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  amount?: Maybe<Scalars['numeric']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  paymentProvider?: Maybe<Scalars['String']['output']>;
  paymentStatus?: Maybe<Scalars['payment_status']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  productType?: Maybe<Scalars['String']['output']>;
  userEmail?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "payments.orders" */
export type Payments_Orders_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  amount?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  paymentProvider?: InputMaybe<Order_By>;
  paymentStatus?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  productType?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Payments_Orders_Min_Fields = {
  __typename?: 'payments_orders_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  amount?: Maybe<Scalars['numeric']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  paymentProvider?: Maybe<Scalars['String']['output']>;
  paymentStatus?: Maybe<Scalars['payment_status']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  productType?: Maybe<Scalars['String']['output']>;
  userEmail?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "payments.orders" */
export type Payments_Orders_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  amount?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  paymentProvider?: InputMaybe<Order_By>;
  paymentStatus?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  productType?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "payments.orders" */
export type Payments_Orders_Mutation_Response = {
  __typename?: 'payments_orders_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Payments_Orders>;
};

/** on_conflict condition type for table "payments.orders" */
export type Payments_Orders_On_Conflict = {
  constraint: Payments_Orders_Constraint;
  update_columns?: Array<Payments_Orders_Update_Column>;
  where?: InputMaybe<Payments_Orders_Bool_Exp>;
};

/** Ordering options when selecting data from "payments.orders". */
export type Payments_Orders_Order_By = {
  ID?: InputMaybe<Order_By>;
  amount?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  paymentDetails?: InputMaybe<Order_By>;
  paymentProvider?: InputMaybe<Order_By>;
  paymentStatus?: InputMaybe<Order_By>;
  product?: InputMaybe<Store_Products_Order_By>;
  productID?: InputMaybe<Order_By>;
  productType?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
};

/** primary key columns input for table: payments.orders */
export type Payments_Orders_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Payments_Orders_Prepend_Input = {
  paymentDetails?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "payments.orders" */
export enum Payments_Orders_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Amount = 'amount',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  PaymentDetails = 'paymentDetails',
  /** column name */
  PaymentProvider = 'paymentProvider',
  /** column name */
  PaymentStatus = 'paymentStatus',
  /** column name */
  ProductId = 'productID',
  /** column name */
  ProductType = 'productType',
  /** column name */
  UserEmail = 'userEmail'
}

/** input type for updating data in table "payments.orders" */
export type Payments_Orders_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['numeric']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  paymentDetails?: InputMaybe<Scalars['jsonb']['input']>;
  paymentProvider?: InputMaybe<Scalars['String']['input']>;
  paymentStatus?: InputMaybe<Scalars['payment_status']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  productType?: InputMaybe<Scalars['String']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Payments_Orders_Stddev_Fields = {
  __typename?: 'payments_orders_stddev_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "payments.orders" */
export type Payments_Orders_Stddev_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Payments_Orders_Stddev_Pop_Fields = {
  __typename?: 'payments_orders_stddev_pop_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "payments.orders" */
export type Payments_Orders_Stddev_Pop_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Payments_Orders_Stddev_Samp_Fields = {
  __typename?: 'payments_orders_stddev_samp_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "payments.orders" */
export type Payments_Orders_Stddev_Samp_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "payments_orders" */
export type Payments_Orders_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Payments_Orders_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Payments_Orders_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['numeric']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  paymentDetails?: InputMaybe<Scalars['jsonb']['input']>;
  paymentProvider?: InputMaybe<Scalars['String']['input']>;
  paymentStatus?: InputMaybe<Scalars['payment_status']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  productType?: InputMaybe<Scalars['String']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Payments_Orders_Sum_Fields = {
  __typename?: 'payments_orders_sum_fields';
  amount?: Maybe<Scalars['numeric']['output']>;
};

/** order by sum() on columns of table "payments.orders" */
export type Payments_Orders_Sum_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** update columns of table "payments.orders" */
export enum Payments_Orders_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Amount = 'amount',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  PaymentDetails = 'paymentDetails',
  /** column name */
  PaymentProvider = 'paymentProvider',
  /** column name */
  PaymentStatus = 'paymentStatus',
  /** column name */
  ProductId = 'productID',
  /** column name */
  ProductType = 'productType',
  /** column name */
  UserEmail = 'userEmail'
}

export type Payments_Orders_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Payments_Orders_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Payments_Orders_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Payments_Orders_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Payments_Orders_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Payments_Orders_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Payments_Orders_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Payments_Orders_Set_Input>;
  /** filter the rows which have to be updated */
  where: Payments_Orders_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Payments_Orders_Var_Pop_Fields = {
  __typename?: 'payments_orders_var_pop_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "payments.orders" */
export type Payments_Orders_Var_Pop_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Payments_Orders_Var_Samp_Fields = {
  __typename?: 'payments_orders_var_samp_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "payments.orders" */
export type Payments_Orders_Var_Samp_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Payments_Orders_Variance_Fields = {
  __typename?: 'payments_orders_variance_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "payments.orders" */
export type Payments_Orders_Variance_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** columns and relationships of "payments.subscriptions" */
export type Payments_Subscriptions = {
  __typename?: 'payments_subscriptions';
  ID: Scalars['uuid']['output'];
  endDate?: Maybe<Scalars['timestamptz']['output']>;
  startDate: Scalars['timestamptz']['output'];
  status: Scalars['String']['output'];
  /** An object relationship */
  store: Store_Stores;
  storeID: Scalars['uuid']['output'];
  userID?: Maybe<Scalars['String']['output']>;
};

/** aggregated selection of "payments.subscriptions" */
export type Payments_Subscriptions_Aggregate = {
  __typename?: 'payments_subscriptions_aggregate';
  aggregate?: Maybe<Payments_Subscriptions_Aggregate_Fields>;
  nodes: Array<Payments_Subscriptions>;
};

export type Payments_Subscriptions_Aggregate_Bool_Exp = {
  count?: InputMaybe<Payments_Subscriptions_Aggregate_Bool_Exp_Count>;
};

export type Payments_Subscriptions_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Payments_Subscriptions_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Payments_Subscriptions_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "payments.subscriptions" */
export type Payments_Subscriptions_Aggregate_Fields = {
  __typename?: 'payments_subscriptions_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Payments_Subscriptions_Max_Fields>;
  min?: Maybe<Payments_Subscriptions_Min_Fields>;
};


/** aggregate fields of "payments.subscriptions" */
export type Payments_Subscriptions_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Payments_Subscriptions_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "payments.subscriptions" */
export type Payments_Subscriptions_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Payments_Subscriptions_Max_Order_By>;
  min?: InputMaybe<Payments_Subscriptions_Min_Order_By>;
};

/** input type for inserting array relation for remote table "payments.subscriptions" */
export type Payments_Subscriptions_Arr_Rel_Insert_Input = {
  data: Array<Payments_Subscriptions_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Payments_Subscriptions_On_Conflict>;
};

/** Boolean expression to filter rows from the table "payments.subscriptions". All fields are combined with a logical 'AND'. */
export type Payments_Subscriptions_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Payments_Subscriptions_Bool_Exp>>;
  _not?: InputMaybe<Payments_Subscriptions_Bool_Exp>;
  _or?: InputMaybe<Array<Payments_Subscriptions_Bool_Exp>>;
  endDate?: InputMaybe<Timestamptz_Comparison_Exp>;
  startDate?: InputMaybe<Timestamptz_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  store?: InputMaybe<Store_Stores_Bool_Exp>;
  storeID?: InputMaybe<Uuid_Comparison_Exp>;
  userID?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "payments.subscriptions" */
export enum Payments_Subscriptions_Constraint {
  /** unique or primary key constraint on columns "ID" */
  SubscriptionPlansPkey = 'subscription_plans_pkey'
}

/** input type for inserting data into table "payments.subscriptions" */
export type Payments_Subscriptions_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  endDate?: InputMaybe<Scalars['timestamptz']['input']>;
  startDate?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  store?: InputMaybe<Store_Stores_Obj_Rel_Insert_Input>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Payments_Subscriptions_Max_Fields = {
  __typename?: 'payments_subscriptions_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  endDate?: Maybe<Scalars['timestamptz']['output']>;
  startDate?: Maybe<Scalars['timestamptz']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  storeID?: Maybe<Scalars['uuid']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "payments.subscriptions" */
export type Payments_Subscriptions_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  endDate?: InputMaybe<Order_By>;
  startDate?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  storeID?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Payments_Subscriptions_Min_Fields = {
  __typename?: 'payments_subscriptions_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  endDate?: Maybe<Scalars['timestamptz']['output']>;
  startDate?: Maybe<Scalars['timestamptz']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  storeID?: Maybe<Scalars['uuid']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "payments.subscriptions" */
export type Payments_Subscriptions_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  endDate?: InputMaybe<Order_By>;
  startDate?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  storeID?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "payments.subscriptions" */
export type Payments_Subscriptions_Mutation_Response = {
  __typename?: 'payments_subscriptions_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Payments_Subscriptions>;
};

/** on_conflict condition type for table "payments.subscriptions" */
export type Payments_Subscriptions_On_Conflict = {
  constraint: Payments_Subscriptions_Constraint;
  update_columns?: Array<Payments_Subscriptions_Update_Column>;
  where?: InputMaybe<Payments_Subscriptions_Bool_Exp>;
};

/** Ordering options when selecting data from "payments.subscriptions". */
export type Payments_Subscriptions_Order_By = {
  ID?: InputMaybe<Order_By>;
  endDate?: InputMaybe<Order_By>;
  startDate?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  store?: InputMaybe<Store_Stores_Order_By>;
  storeID?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** primary key columns input for table: payments.subscriptions */
export type Payments_Subscriptions_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "payments.subscriptions" */
export enum Payments_Subscriptions_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  EndDate = 'endDate',
  /** column name */
  StartDate = 'startDate',
  /** column name */
  Status = 'status',
  /** column name */
  StoreId = 'storeID',
  /** column name */
  UserId = 'userID'
}

/** input type for updating data in table "payments.subscriptions" */
export type Payments_Subscriptions_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  endDate?: InputMaybe<Scalars['timestamptz']['input']>;
  startDate?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "payments_subscriptions" */
export type Payments_Subscriptions_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Payments_Subscriptions_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Payments_Subscriptions_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  endDate?: InputMaybe<Scalars['timestamptz']['input']>;
  startDate?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "payments.subscriptions" */
export enum Payments_Subscriptions_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  EndDate = 'endDate',
  /** column name */
  StartDate = 'startDate',
  /** column name */
  Status = 'status',
  /** column name */
  StoreId = 'storeID',
  /** column name */
  UserId = 'userID'
}

export type Payments_Subscriptions_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Payments_Subscriptions_Set_Input>;
  /** filter the rows which have to be updated */
  where: Payments_Subscriptions_Bool_Exp;
};

/** columns and relationships of "payments.withdrawals" */
export type Payments_Withdrawals = {
  __typename?: 'payments_withdrawals';
  ID: Scalars['uuid']['output'];
  amount: Scalars['numeric']['output'];
  bankAccountID: Scalars['uuid']['output'];
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  status: Scalars['String']['output'];
  userID?: Maybe<Scalars['String']['output']>;
};

/** aggregated selection of "payments.withdrawals" */
export type Payments_Withdrawals_Aggregate = {
  __typename?: 'payments_withdrawals_aggregate';
  aggregate?: Maybe<Payments_Withdrawals_Aggregate_Fields>;
  nodes: Array<Payments_Withdrawals>;
};

/** aggregate fields of "payments.withdrawals" */
export type Payments_Withdrawals_Aggregate_Fields = {
  __typename?: 'payments_withdrawals_aggregate_fields';
  avg?: Maybe<Payments_Withdrawals_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Payments_Withdrawals_Max_Fields>;
  min?: Maybe<Payments_Withdrawals_Min_Fields>;
  stddev?: Maybe<Payments_Withdrawals_Stddev_Fields>;
  stddev_pop?: Maybe<Payments_Withdrawals_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Payments_Withdrawals_Stddev_Samp_Fields>;
  sum?: Maybe<Payments_Withdrawals_Sum_Fields>;
  var_pop?: Maybe<Payments_Withdrawals_Var_Pop_Fields>;
  var_samp?: Maybe<Payments_Withdrawals_Var_Samp_Fields>;
  variance?: Maybe<Payments_Withdrawals_Variance_Fields>;
};


/** aggregate fields of "payments.withdrawals" */
export type Payments_Withdrawals_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Payments_Withdrawals_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Payments_Withdrawals_Avg_Fields = {
  __typename?: 'payments_withdrawals_avg_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "payments.withdrawals". All fields are combined with a logical 'AND'. */
export type Payments_Withdrawals_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Payments_Withdrawals_Bool_Exp>>;
  _not?: InputMaybe<Payments_Withdrawals_Bool_Exp>;
  _or?: InputMaybe<Array<Payments_Withdrawals_Bool_Exp>>;
  amount?: InputMaybe<Numeric_Comparison_Exp>;
  bankAccountID?: InputMaybe<Uuid_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  userID?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "payments.withdrawals" */
export enum Payments_Withdrawals_Constraint {
  /** unique or primary key constraint on columns "ID" */
  WithdrawalRequestsPkey = 'withdrawal_requests_pkey'
}

/** input type for incrementing numeric columns in table "payments.withdrawals" */
export type Payments_Withdrawals_Inc_Input = {
  amount?: InputMaybe<Scalars['numeric']['input']>;
};

/** input type for inserting data into table "payments.withdrawals" */
export type Payments_Withdrawals_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['numeric']['input']>;
  bankAccountID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Payments_Withdrawals_Max_Fields = {
  __typename?: 'payments_withdrawals_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  amount?: Maybe<Scalars['numeric']['output']>;
  bankAccountID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Payments_Withdrawals_Min_Fields = {
  __typename?: 'payments_withdrawals_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  amount?: Maybe<Scalars['numeric']['output']>;
  bankAccountID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "payments.withdrawals" */
export type Payments_Withdrawals_Mutation_Response = {
  __typename?: 'payments_withdrawals_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Payments_Withdrawals>;
};

/** on_conflict condition type for table "payments.withdrawals" */
export type Payments_Withdrawals_On_Conflict = {
  constraint: Payments_Withdrawals_Constraint;
  update_columns?: Array<Payments_Withdrawals_Update_Column>;
  where?: InputMaybe<Payments_Withdrawals_Bool_Exp>;
};

/** Ordering options when selecting data from "payments.withdrawals". */
export type Payments_Withdrawals_Order_By = {
  ID?: InputMaybe<Order_By>;
  amount?: InputMaybe<Order_By>;
  bankAccountID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** primary key columns input for table: payments.withdrawals */
export type Payments_Withdrawals_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "payments.withdrawals" */
export enum Payments_Withdrawals_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Amount = 'amount',
  /** column name */
  BankAccountId = 'bankAccountID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Status = 'status',
  /** column name */
  UserId = 'userID'
}

/** input type for updating data in table "payments.withdrawals" */
export type Payments_Withdrawals_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['numeric']['input']>;
  bankAccountID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Payments_Withdrawals_Stddev_Fields = {
  __typename?: 'payments_withdrawals_stddev_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Payments_Withdrawals_Stddev_Pop_Fields = {
  __typename?: 'payments_withdrawals_stddev_pop_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Payments_Withdrawals_Stddev_Samp_Fields = {
  __typename?: 'payments_withdrawals_stddev_samp_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "payments_withdrawals" */
export type Payments_Withdrawals_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Payments_Withdrawals_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Payments_Withdrawals_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['numeric']['input']>;
  bankAccountID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Payments_Withdrawals_Sum_Fields = {
  __typename?: 'payments_withdrawals_sum_fields';
  amount?: Maybe<Scalars['numeric']['output']>;
};

/** update columns of table "payments.withdrawals" */
export enum Payments_Withdrawals_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Amount = 'amount',
  /** column name */
  BankAccountId = 'bankAccountID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Status = 'status',
  /** column name */
  UserId = 'userID'
}

export type Payments_Withdrawals_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Payments_Withdrawals_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Payments_Withdrawals_Set_Input>;
  /** filter the rows which have to be updated */
  where: Payments_Withdrawals_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Payments_Withdrawals_Var_Pop_Fields = {
  __typename?: 'payments_withdrawals_var_pop_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Payments_Withdrawals_Var_Samp_Fields = {
  __typename?: 'payments_withdrawals_var_samp_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Payments_Withdrawals_Variance_Fields = {
  __typename?: 'payments_withdrawals_variance_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to compare columns of type "product_status". All fields are combined with logical 'AND'. */
export type Product_Status_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['product_status']['input']>;
  _gt?: InputMaybe<Scalars['product_status']['input']>;
  _gte?: InputMaybe<Scalars['product_status']['input']>;
  _in?: InputMaybe<Array<Scalars['product_status']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['product_status']['input']>;
  _lte?: InputMaybe<Scalars['product_status']['input']>;
  _neq?: InputMaybe<Scalars['product_status']['input']>;
  _nin?: InputMaybe<Array<Scalars['product_status']['input']>>;
};

/** Boolean expression to compare columns of type "product_type". All fields are combined with logical 'AND'. */
export type Product_Type_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['product_type']['input']>;
  _gt?: InputMaybe<Scalars['product_type']['input']>;
  _gte?: InputMaybe<Scalars['product_type']['input']>;
  _in?: InputMaybe<Array<Scalars['product_type']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['product_type']['input']>;
  _lte?: InputMaybe<Scalars['product_type']['input']>;
  _neq?: InputMaybe<Scalars['product_type']['input']>;
  _nin?: InputMaybe<Array<Scalars['product_type']['input']>>;
};

/** columns and relationships of "profile.discord" */
export type Profile_Discord = {
  __typename?: 'profile_discord';
  ID: Scalars['uuid']['output'];
  createdAt: Scalars['timestamptz']['output'];
  isActive: Scalars['Boolean']['output'];
  isVerified: Scalars['Boolean']['output'];
  label?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['timestamptz']['output'];
  url: Scalars['String']['output'];
  /** An object relationship */
  user: Oauth_Users;
  userID: Scalars['String']['output'];
};

/** aggregated selection of "profile.discord" */
export type Profile_Discord_Aggregate = {
  __typename?: 'profile_discord_aggregate';
  aggregate?: Maybe<Profile_Discord_Aggregate_Fields>;
  nodes: Array<Profile_Discord>;
};

export type Profile_Discord_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Profile_Discord_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Profile_Discord_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Profile_Discord_Aggregate_Bool_Exp_Count>;
};

export type Profile_Discord_Aggregate_Bool_Exp_Bool_And = {
  arguments: Profile_Discord_Select_Column_Profile_Discord_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_Discord_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Profile_Discord_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Profile_Discord_Select_Column_Profile_Discord_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_Discord_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Profile_Discord_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Profile_Discord_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_Discord_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "profile.discord" */
export type Profile_Discord_Aggregate_Fields = {
  __typename?: 'profile_discord_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Profile_Discord_Max_Fields>;
  min?: Maybe<Profile_Discord_Min_Fields>;
};


/** aggregate fields of "profile.discord" */
export type Profile_Discord_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Profile_Discord_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "profile.discord" */
export type Profile_Discord_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Profile_Discord_Max_Order_By>;
  min?: InputMaybe<Profile_Discord_Min_Order_By>;
};

/** input type for inserting array relation for remote table "profile.discord" */
export type Profile_Discord_Arr_Rel_Insert_Input = {
  data: Array<Profile_Discord_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Profile_Discord_On_Conflict>;
};

/** Boolean expression to filter rows from the table "profile.discord". All fields are combined with a logical 'AND'. */
export type Profile_Discord_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Profile_Discord_Bool_Exp>>;
  _not?: InputMaybe<Profile_Discord_Bool_Exp>;
  _or?: InputMaybe<Array<Profile_Discord_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  isActive?: InputMaybe<Boolean_Comparison_Exp>;
  isVerified?: InputMaybe<Boolean_Comparison_Exp>;
  label?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  url?: InputMaybe<String_Comparison_Exp>;
  user?: InputMaybe<Oauth_Users_Bool_Exp>;
  userID?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "profile.discord" */
export enum Profile_Discord_Constraint {
  /** unique or primary key constraint on columns "ID" */
  DiscordPkey = 'discord_pkey'
}

/** input type for inserting data into table "profile.discord" */
export type Profile_Discord_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  user?: InputMaybe<Oauth_Users_Obj_Rel_Insert_Input>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Profile_Discord_Max_Fields = {
  __typename?: 'profile_discord_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "profile.discord" */
export type Profile_Discord_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Profile_Discord_Min_Fields = {
  __typename?: 'profile_discord_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "profile.discord" */
export type Profile_Discord_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "profile.discord" */
export type Profile_Discord_Mutation_Response = {
  __typename?: 'profile_discord_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Profile_Discord>;
};

/** on_conflict condition type for table "profile.discord" */
export type Profile_Discord_On_Conflict = {
  constraint: Profile_Discord_Constraint;
  update_columns?: Array<Profile_Discord_Update_Column>;
  where?: InputMaybe<Profile_Discord_Bool_Exp>;
};

/** Ordering options when selecting data from "profile.discord". */
export type Profile_Discord_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  isActive?: InputMaybe<Order_By>;
  isVerified?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  user?: InputMaybe<Oauth_Users_Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** primary key columns input for table: profile.discord */
export type Profile_Discord_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "profile.discord" */
export enum Profile_Discord_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified',
  /** column name */
  Label = 'label',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  Url = 'url',
  /** column name */
  UserId = 'userID'
}

/** select "profile_discord_aggregate_bool_exp_bool_and_arguments_columns" columns of table "profile.discord" */
export enum Profile_Discord_Select_Column_Profile_Discord_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified'
}

/** select "profile_discord_aggregate_bool_exp_bool_or_arguments_columns" columns of table "profile.discord" */
export enum Profile_Discord_Select_Column_Profile_Discord_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified'
}

/** input type for updating data in table "profile.discord" */
export type Profile_Discord_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "profile_discord" */
export type Profile_Discord_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Profile_Discord_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Profile_Discord_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "profile.discord" */
export enum Profile_Discord_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified',
  /** column name */
  Label = 'label',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  Url = 'url',
  /** column name */
  UserId = 'userID'
}

export type Profile_Discord_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Profile_Discord_Set_Input>;
  /** filter the rows which have to be updated */
  where: Profile_Discord_Bool_Exp;
};

/** columns and relationships of "profile.email" */
export type Profile_Email = {
  __typename?: 'profile_email';
  ID: Scalars['uuid']['output'];
  createdAt: Scalars['timestamptz']['output'];
  email: Scalars['String']['output'];
  isActive: Scalars['Boolean']['output'];
  isVerified: Scalars['Boolean']['output'];
  label?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['timestamptz']['output'];
  userID: Scalars['String']['output'];
};

/** aggregated selection of "profile.email" */
export type Profile_Email_Aggregate = {
  __typename?: 'profile_email_aggregate';
  aggregate?: Maybe<Profile_Email_Aggregate_Fields>;
  nodes: Array<Profile_Email>;
};

export type Profile_Email_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Profile_Email_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Profile_Email_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Profile_Email_Aggregate_Bool_Exp_Count>;
};

export type Profile_Email_Aggregate_Bool_Exp_Bool_And = {
  arguments: Profile_Email_Select_Column_Profile_Email_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_Email_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Profile_Email_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Profile_Email_Select_Column_Profile_Email_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_Email_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Profile_Email_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Profile_Email_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_Email_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "profile.email" */
export type Profile_Email_Aggregate_Fields = {
  __typename?: 'profile_email_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Profile_Email_Max_Fields>;
  min?: Maybe<Profile_Email_Min_Fields>;
};


/** aggregate fields of "profile.email" */
export type Profile_Email_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Profile_Email_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "profile.email" */
export type Profile_Email_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Profile_Email_Max_Order_By>;
  min?: InputMaybe<Profile_Email_Min_Order_By>;
};

/** input type for inserting array relation for remote table "profile.email" */
export type Profile_Email_Arr_Rel_Insert_Input = {
  data: Array<Profile_Email_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Profile_Email_On_Conflict>;
};

/** Boolean expression to filter rows from the table "profile.email". All fields are combined with a logical 'AND'. */
export type Profile_Email_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Profile_Email_Bool_Exp>>;
  _not?: InputMaybe<Profile_Email_Bool_Exp>;
  _or?: InputMaybe<Array<Profile_Email_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  email?: InputMaybe<String_Comparison_Exp>;
  isActive?: InputMaybe<Boolean_Comparison_Exp>;
  isVerified?: InputMaybe<Boolean_Comparison_Exp>;
  label?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  userID?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "profile.email" */
export enum Profile_Email_Constraint {
  /** unique or primary key constraint on columns "ID" */
  EmailPkey = 'email_pkey'
}

/** input type for inserting data into table "profile.email" */
export type Profile_Email_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Profile_Email_Max_Fields = {
  __typename?: 'profile_email_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "profile.email" */
export type Profile_Email_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  email?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Profile_Email_Min_Fields = {
  __typename?: 'profile_email_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "profile.email" */
export type Profile_Email_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  email?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "profile.email" */
export type Profile_Email_Mutation_Response = {
  __typename?: 'profile_email_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Profile_Email>;
};

/** on_conflict condition type for table "profile.email" */
export type Profile_Email_On_Conflict = {
  constraint: Profile_Email_Constraint;
  update_columns?: Array<Profile_Email_Update_Column>;
  where?: InputMaybe<Profile_Email_Bool_Exp>;
};

/** Ordering options when selecting data from "profile.email". */
export type Profile_Email_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  email?: InputMaybe<Order_By>;
  isActive?: InputMaybe<Order_By>;
  isVerified?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** primary key columns input for table: profile.email */
export type Profile_Email_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "profile.email" */
export enum Profile_Email_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Email = 'email',
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified',
  /** column name */
  Label = 'label',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userID'
}

/** select "profile_email_aggregate_bool_exp_bool_and_arguments_columns" columns of table "profile.email" */
export enum Profile_Email_Select_Column_Profile_Email_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified'
}

/** select "profile_email_aggregate_bool_exp_bool_or_arguments_columns" columns of table "profile.email" */
export enum Profile_Email_Select_Column_Profile_Email_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified'
}

/** input type for updating data in table "profile.email" */
export type Profile_Email_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "profile_email" */
export type Profile_Email_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Profile_Email_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Profile_Email_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "profile.email" */
export enum Profile_Email_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Email = 'email',
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified',
  /** column name */
  Label = 'label',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userID'
}

export type Profile_Email_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Profile_Email_Set_Input>;
  /** filter the rows which have to be updated */
  where: Profile_Email_Bool_Exp;
};

/** columns and relationships of "profile.service_fees" */
export type Profile_Service_Fees = {
  __typename?: 'profile_service_fees';
  ID: Scalars['uuid']['output'];
  feeTaker: Scalars['fee_taker']['output'];
  productType: Scalars['product_type']['output'];
  userID: Scalars['String']['output'];
};

/** aggregated selection of "profile.service_fees" */
export type Profile_Service_Fees_Aggregate = {
  __typename?: 'profile_service_fees_aggregate';
  aggregate?: Maybe<Profile_Service_Fees_Aggregate_Fields>;
  nodes: Array<Profile_Service_Fees>;
};

export type Profile_Service_Fees_Aggregate_Bool_Exp = {
  count?: InputMaybe<Profile_Service_Fees_Aggregate_Bool_Exp_Count>;
};

export type Profile_Service_Fees_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Profile_Service_Fees_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_Service_Fees_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "profile.service_fees" */
export type Profile_Service_Fees_Aggregate_Fields = {
  __typename?: 'profile_service_fees_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Profile_Service_Fees_Max_Fields>;
  min?: Maybe<Profile_Service_Fees_Min_Fields>;
};


/** aggregate fields of "profile.service_fees" */
export type Profile_Service_Fees_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Profile_Service_Fees_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "profile.service_fees" */
export type Profile_Service_Fees_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Profile_Service_Fees_Max_Order_By>;
  min?: InputMaybe<Profile_Service_Fees_Min_Order_By>;
};

/** input type for inserting array relation for remote table "profile.service_fees" */
export type Profile_Service_Fees_Arr_Rel_Insert_Input = {
  data: Array<Profile_Service_Fees_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Profile_Service_Fees_On_Conflict>;
};

/** Boolean expression to filter rows from the table "profile.service_fees". All fields are combined with a logical 'AND'. */
export type Profile_Service_Fees_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Profile_Service_Fees_Bool_Exp>>;
  _not?: InputMaybe<Profile_Service_Fees_Bool_Exp>;
  _or?: InputMaybe<Array<Profile_Service_Fees_Bool_Exp>>;
  feeTaker?: InputMaybe<Fee_Taker_Comparison_Exp>;
  productType?: InputMaybe<Product_Type_Comparison_Exp>;
  userID?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "profile.service_fees" */
export enum Profile_Service_Fees_Constraint {
  /** unique or primary key constraint on columns "ID" */
  ServiceFeesPkey = 'service_fees_pkey'
}

/** input type for inserting data into table "profile.service_fees" */
export type Profile_Service_Fees_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  feeTaker?: InputMaybe<Scalars['fee_taker']['input']>;
  productType?: InputMaybe<Scalars['product_type']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Profile_Service_Fees_Max_Fields = {
  __typename?: 'profile_service_fees_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  feeTaker?: Maybe<Scalars['fee_taker']['output']>;
  productType?: Maybe<Scalars['product_type']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "profile.service_fees" */
export type Profile_Service_Fees_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  feeTaker?: InputMaybe<Order_By>;
  productType?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Profile_Service_Fees_Min_Fields = {
  __typename?: 'profile_service_fees_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  feeTaker?: Maybe<Scalars['fee_taker']['output']>;
  productType?: Maybe<Scalars['product_type']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "profile.service_fees" */
export type Profile_Service_Fees_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  feeTaker?: InputMaybe<Order_By>;
  productType?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "profile.service_fees" */
export type Profile_Service_Fees_Mutation_Response = {
  __typename?: 'profile_service_fees_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Profile_Service_Fees>;
};

/** on_conflict condition type for table "profile.service_fees" */
export type Profile_Service_Fees_On_Conflict = {
  constraint: Profile_Service_Fees_Constraint;
  update_columns?: Array<Profile_Service_Fees_Update_Column>;
  where?: InputMaybe<Profile_Service_Fees_Bool_Exp>;
};

/** Ordering options when selecting data from "profile.service_fees". */
export type Profile_Service_Fees_Order_By = {
  ID?: InputMaybe<Order_By>;
  feeTaker?: InputMaybe<Order_By>;
  productType?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** primary key columns input for table: profile.service_fees */
export type Profile_Service_Fees_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "profile.service_fees" */
export enum Profile_Service_Fees_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  FeeTaker = 'feeTaker',
  /** column name */
  ProductType = 'productType',
  /** column name */
  UserId = 'userID'
}

/** input type for updating data in table "profile.service_fees" */
export type Profile_Service_Fees_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  feeTaker?: InputMaybe<Scalars['fee_taker']['input']>;
  productType?: InputMaybe<Scalars['product_type']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "profile_service_fees" */
export type Profile_Service_Fees_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Profile_Service_Fees_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Profile_Service_Fees_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  feeTaker?: InputMaybe<Scalars['fee_taker']['input']>;
  productType?: InputMaybe<Scalars['product_type']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "profile.service_fees" */
export enum Profile_Service_Fees_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  FeeTaker = 'feeTaker',
  /** column name */
  ProductType = 'productType',
  /** column name */
  UserId = 'userID'
}

export type Profile_Service_Fees_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Profile_Service_Fees_Set_Input>;
  /** filter the rows which have to be updated */
  where: Profile_Service_Fees_Bool_Exp;
};

/** columns and relationships of "profile.social_links" */
export type Profile_Social_Links = {
  __typename?: 'profile_social_links';
  ID: Scalars['uuid']['output'];
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  isActive: Scalars['Boolean']['output'];
  isVerified: Scalars['Boolean']['output'];
  platform: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  url: Scalars['String']['output'];
  /** An object relationship */
  user: Oauth_Users;
  userID: Scalars['String']['output'];
  username: Scalars['String']['output'];
};

/** aggregated selection of "profile.social_links" */
export type Profile_Social_Links_Aggregate = {
  __typename?: 'profile_social_links_aggregate';
  aggregate?: Maybe<Profile_Social_Links_Aggregate_Fields>;
  nodes: Array<Profile_Social_Links>;
};

export type Profile_Social_Links_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Profile_Social_Links_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Profile_Social_Links_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Profile_Social_Links_Aggregate_Bool_Exp_Count>;
};

export type Profile_Social_Links_Aggregate_Bool_Exp_Bool_And = {
  arguments: Profile_Social_Links_Select_Column_Profile_Social_Links_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_Social_Links_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Profile_Social_Links_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Profile_Social_Links_Select_Column_Profile_Social_Links_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_Social_Links_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Profile_Social_Links_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Profile_Social_Links_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_Social_Links_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "profile.social_links" */
export type Profile_Social_Links_Aggregate_Fields = {
  __typename?: 'profile_social_links_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Profile_Social_Links_Max_Fields>;
  min?: Maybe<Profile_Social_Links_Min_Fields>;
};


/** aggregate fields of "profile.social_links" */
export type Profile_Social_Links_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Profile_Social_Links_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "profile.social_links" */
export type Profile_Social_Links_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Profile_Social_Links_Max_Order_By>;
  min?: InputMaybe<Profile_Social_Links_Min_Order_By>;
};

/** input type for inserting array relation for remote table "profile.social_links" */
export type Profile_Social_Links_Arr_Rel_Insert_Input = {
  data: Array<Profile_Social_Links_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Profile_Social_Links_On_Conflict>;
};

/** Boolean expression to filter rows from the table "profile.social_links". All fields are combined with a logical 'AND'. */
export type Profile_Social_Links_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Profile_Social_Links_Bool_Exp>>;
  _not?: InputMaybe<Profile_Social_Links_Bool_Exp>;
  _or?: InputMaybe<Array<Profile_Social_Links_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  isActive?: InputMaybe<Boolean_Comparison_Exp>;
  isVerified?: InputMaybe<Boolean_Comparison_Exp>;
  platform?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  url?: InputMaybe<String_Comparison_Exp>;
  user?: InputMaybe<Oauth_Users_Bool_Exp>;
  userID?: InputMaybe<String_Comparison_Exp>;
  username?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "profile.social_links" */
export enum Profile_Social_Links_Constraint {
  /** unique or primary key constraint on columns "ID" */
  SocialLinksPkey = 'social_links_pkey'
}

/** input type for inserting data into table "profile.social_links" */
export type Profile_Social_Links_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  platform?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  user?: InputMaybe<Oauth_Users_Obj_Rel_Insert_Input>;
  userID?: InputMaybe<Scalars['String']['input']>;
  username?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Profile_Social_Links_Max_Fields = {
  __typename?: 'profile_social_links_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  platform?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "profile.social_links" */
export type Profile_Social_Links_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  platform?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
  username?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Profile_Social_Links_Min_Fields = {
  __typename?: 'profile_social_links_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  platform?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "profile.social_links" */
export type Profile_Social_Links_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  platform?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
  username?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "profile.social_links" */
export type Profile_Social_Links_Mutation_Response = {
  __typename?: 'profile_social_links_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Profile_Social_Links>;
};

/** on_conflict condition type for table "profile.social_links" */
export type Profile_Social_Links_On_Conflict = {
  constraint: Profile_Social_Links_Constraint;
  update_columns?: Array<Profile_Social_Links_Update_Column>;
  where?: InputMaybe<Profile_Social_Links_Bool_Exp>;
};

/** Ordering options when selecting data from "profile.social_links". */
export type Profile_Social_Links_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  isActive?: InputMaybe<Order_By>;
  isVerified?: InputMaybe<Order_By>;
  platform?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  url?: InputMaybe<Order_By>;
  user?: InputMaybe<Oauth_Users_Order_By>;
  userID?: InputMaybe<Order_By>;
  username?: InputMaybe<Order_By>;
};

/** primary key columns input for table: profile.social_links */
export type Profile_Social_Links_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "profile.social_links" */
export enum Profile_Social_Links_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified',
  /** column name */
  Platform = 'platform',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  Url = 'url',
  /** column name */
  UserId = 'userID',
  /** column name */
  Username = 'username'
}

/** select "profile_social_links_aggregate_bool_exp_bool_and_arguments_columns" columns of table "profile.social_links" */
export enum Profile_Social_Links_Select_Column_Profile_Social_Links_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified'
}

/** select "profile_social_links_aggregate_bool_exp_bool_or_arguments_columns" columns of table "profile.social_links" */
export enum Profile_Social_Links_Select_Column_Profile_Social_Links_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified'
}

/** input type for updating data in table "profile.social_links" */
export type Profile_Social_Links_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  platform?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
  username?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "profile_social_links" */
export type Profile_Social_Links_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Profile_Social_Links_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Profile_Social_Links_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  platform?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
  username?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "profile.social_links" */
export enum Profile_Social_Links_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified',
  /** column name */
  Platform = 'platform',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  Url = 'url',
  /** column name */
  UserId = 'userID',
  /** column name */
  Username = 'username'
}

export type Profile_Social_Links_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Profile_Social_Links_Set_Input>;
  /** filter the rows which have to be updated */
  where: Profile_Social_Links_Bool_Exp;
};

/** columns and relationships of "profile.user_metrics" */
export type Profile_User_Metrics = {
  __typename?: 'profile_user_metrics';
  followersCount: Scalars['Int']['output'];
  followingCount?: Maybe<Scalars['Int']['output']>;
  lastActivityAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** aggregated selection of "profile.user_metrics" */
export type Profile_User_Metrics_Aggregate = {
  __typename?: 'profile_user_metrics_aggregate';
  aggregate?: Maybe<Profile_User_Metrics_Aggregate_Fields>;
  nodes: Array<Profile_User_Metrics>;
};

/** aggregate fields of "profile.user_metrics" */
export type Profile_User_Metrics_Aggregate_Fields = {
  __typename?: 'profile_user_metrics_aggregate_fields';
  avg?: Maybe<Profile_User_Metrics_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Profile_User_Metrics_Max_Fields>;
  min?: Maybe<Profile_User_Metrics_Min_Fields>;
  stddev?: Maybe<Profile_User_Metrics_Stddev_Fields>;
  stddev_pop?: Maybe<Profile_User_Metrics_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Profile_User_Metrics_Stddev_Samp_Fields>;
  sum?: Maybe<Profile_User_Metrics_Sum_Fields>;
  var_pop?: Maybe<Profile_User_Metrics_Var_Pop_Fields>;
  var_samp?: Maybe<Profile_User_Metrics_Var_Samp_Fields>;
  variance?: Maybe<Profile_User_Metrics_Variance_Fields>;
};


/** aggregate fields of "profile.user_metrics" */
export type Profile_User_Metrics_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Profile_User_Metrics_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Profile_User_Metrics_Avg_Fields = {
  __typename?: 'profile_user_metrics_avg_fields';
  followersCount?: Maybe<Scalars['Float']['output']>;
  followingCount?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "profile.user_metrics". All fields are combined with a logical 'AND'. */
export type Profile_User_Metrics_Bool_Exp = {
  _and?: InputMaybe<Array<Profile_User_Metrics_Bool_Exp>>;
  _not?: InputMaybe<Profile_User_Metrics_Bool_Exp>;
  _or?: InputMaybe<Array<Profile_User_Metrics_Bool_Exp>>;
  followersCount?: InputMaybe<Int_Comparison_Exp>;
  followingCount?: InputMaybe<Int_Comparison_Exp>;
  lastActivityAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  userID?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "profile.user_metrics" */
export enum Profile_User_Metrics_Constraint {
  /** unique or primary key constraint on columns "followersCount" */
  UserMetricsPkey = 'user_metrics_pkey'
}

/** input type for incrementing numeric columns in table "profile.user_metrics" */
export type Profile_User_Metrics_Inc_Input = {
  followersCount?: InputMaybe<Scalars['Int']['input']>;
  followingCount?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "profile.user_metrics" */
export type Profile_User_Metrics_Insert_Input = {
  followersCount?: InputMaybe<Scalars['Int']['input']>;
  followingCount?: InputMaybe<Scalars['Int']['input']>;
  lastActivityAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Profile_User_Metrics_Max_Fields = {
  __typename?: 'profile_user_metrics_max_fields';
  followersCount?: Maybe<Scalars['Int']['output']>;
  followingCount?: Maybe<Scalars['Int']['output']>;
  lastActivityAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Profile_User_Metrics_Min_Fields = {
  __typename?: 'profile_user_metrics_min_fields';
  followersCount?: Maybe<Scalars['Int']['output']>;
  followingCount?: Maybe<Scalars['Int']['output']>;
  lastActivityAt?: Maybe<Scalars['timestamptz']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "profile.user_metrics" */
export type Profile_User_Metrics_Mutation_Response = {
  __typename?: 'profile_user_metrics_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Profile_User_Metrics>;
};

/** on_conflict condition type for table "profile.user_metrics" */
export type Profile_User_Metrics_On_Conflict = {
  constraint: Profile_User_Metrics_Constraint;
  update_columns?: Array<Profile_User_Metrics_Update_Column>;
  where?: InputMaybe<Profile_User_Metrics_Bool_Exp>;
};

/** Ordering options when selecting data from "profile.user_metrics". */
export type Profile_User_Metrics_Order_By = {
  followersCount?: InputMaybe<Order_By>;
  followingCount?: InputMaybe<Order_By>;
  lastActivityAt?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** primary key columns input for table: profile.user_metrics */
export type Profile_User_Metrics_Pk_Columns_Input = {
  followersCount: Scalars['Int']['input'];
};

/** select columns of table "profile.user_metrics" */
export enum Profile_User_Metrics_Select_Column {
  /** column name */
  FollowersCount = 'followersCount',
  /** column name */
  FollowingCount = 'followingCount',
  /** column name */
  LastActivityAt = 'lastActivityAt',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userID'
}

/** input type for updating data in table "profile.user_metrics" */
export type Profile_User_Metrics_Set_Input = {
  followersCount?: InputMaybe<Scalars['Int']['input']>;
  followingCount?: InputMaybe<Scalars['Int']['input']>;
  lastActivityAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Profile_User_Metrics_Stddev_Fields = {
  __typename?: 'profile_user_metrics_stddev_fields';
  followersCount?: Maybe<Scalars['Float']['output']>;
  followingCount?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Profile_User_Metrics_Stddev_Pop_Fields = {
  __typename?: 'profile_user_metrics_stddev_pop_fields';
  followersCount?: Maybe<Scalars['Float']['output']>;
  followingCount?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Profile_User_Metrics_Stddev_Samp_Fields = {
  __typename?: 'profile_user_metrics_stddev_samp_fields';
  followersCount?: Maybe<Scalars['Float']['output']>;
  followingCount?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "profile_user_metrics" */
export type Profile_User_Metrics_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Profile_User_Metrics_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Profile_User_Metrics_Stream_Cursor_Value_Input = {
  followersCount?: InputMaybe<Scalars['Int']['input']>;
  followingCount?: InputMaybe<Scalars['Int']['input']>;
  lastActivityAt?: InputMaybe<Scalars['timestamptz']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Profile_User_Metrics_Sum_Fields = {
  __typename?: 'profile_user_metrics_sum_fields';
  followersCount?: Maybe<Scalars['Int']['output']>;
  followingCount?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "profile.user_metrics" */
export enum Profile_User_Metrics_Update_Column {
  /** column name */
  FollowersCount = 'followersCount',
  /** column name */
  FollowingCount = 'followingCount',
  /** column name */
  LastActivityAt = 'lastActivityAt',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userID'
}

export type Profile_User_Metrics_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Profile_User_Metrics_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Profile_User_Metrics_Set_Input>;
  /** filter the rows which have to be updated */
  where: Profile_User_Metrics_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Profile_User_Metrics_Var_Pop_Fields = {
  __typename?: 'profile_user_metrics_var_pop_fields';
  followersCount?: Maybe<Scalars['Float']['output']>;
  followingCount?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Profile_User_Metrics_Var_Samp_Fields = {
  __typename?: 'profile_user_metrics_var_samp_fields';
  followersCount?: Maybe<Scalars['Float']['output']>;
  followingCount?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Profile_User_Metrics_Variance_Fields = {
  __typename?: 'profile_user_metrics_variance_fields';
  followersCount?: Maybe<Scalars['Float']['output']>;
  followingCount?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "profile.user_profiles" */
export type Profile_User_Profiles = {
  __typename?: 'profile_user_profiles';
  ID: Scalars['uuid']['output'];
  avatarURL?: Maybe<Scalars['String']['output']>;
  bannerURL?: Maybe<Scalars['String']['output']>;
  bio?: Maybe<Scalars['String']['output']>;
  birthdate?: Maybe<Scalars['date']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  gender?: Maybe<Scalars['String']['output']>;
  location?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  /** An object relationship */
  user: Oauth_Users;
  userID: Scalars['String']['output'];
  username?: Maybe<Scalars['String']['output']>;
  website?: Maybe<Scalars['String']['output']>;
};

/** aggregated selection of "profile.user_profiles" */
export type Profile_User_Profiles_Aggregate = {
  __typename?: 'profile_user_profiles_aggregate';
  aggregate?: Maybe<Profile_User_Profiles_Aggregate_Fields>;
  nodes: Array<Profile_User_Profiles>;
};

export type Profile_User_Profiles_Aggregate_Bool_Exp = {
  count?: InputMaybe<Profile_User_Profiles_Aggregate_Bool_Exp_Count>;
};

export type Profile_User_Profiles_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Profile_User_Profiles_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_User_Profiles_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "profile.user_profiles" */
export type Profile_User_Profiles_Aggregate_Fields = {
  __typename?: 'profile_user_profiles_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Profile_User_Profiles_Max_Fields>;
  min?: Maybe<Profile_User_Profiles_Min_Fields>;
};


/** aggregate fields of "profile.user_profiles" */
export type Profile_User_Profiles_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Profile_User_Profiles_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "profile.user_profiles" */
export type Profile_User_Profiles_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Profile_User_Profiles_Max_Order_By>;
  min?: InputMaybe<Profile_User_Profiles_Min_Order_By>;
};

/** input type for inserting array relation for remote table "profile.user_profiles" */
export type Profile_User_Profiles_Arr_Rel_Insert_Input = {
  data: Array<Profile_User_Profiles_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Profile_User_Profiles_On_Conflict>;
};

/** Boolean expression to filter rows from the table "profile.user_profiles". All fields are combined with a logical 'AND'. */
export type Profile_User_Profiles_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Profile_User_Profiles_Bool_Exp>>;
  _not?: InputMaybe<Profile_User_Profiles_Bool_Exp>;
  _or?: InputMaybe<Array<Profile_User_Profiles_Bool_Exp>>;
  avatarURL?: InputMaybe<String_Comparison_Exp>;
  bannerURL?: InputMaybe<String_Comparison_Exp>;
  bio?: InputMaybe<String_Comparison_Exp>;
  birthdate?: InputMaybe<Date_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  gender?: InputMaybe<String_Comparison_Exp>;
  location?: InputMaybe<String_Comparison_Exp>;
  phoneNumber?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  user?: InputMaybe<Oauth_Users_Bool_Exp>;
  userID?: InputMaybe<String_Comparison_Exp>;
  username?: InputMaybe<String_Comparison_Exp>;
  website?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "profile.user_profiles" */
export enum Profile_User_Profiles_Constraint {
  /** unique or primary key constraint on columns "ID" */
  UserProfilesPkey = 'user_profiles_pkey',
  /** unique or primary key constraint on columns "userID" */
  UserProfilesUserIdKey = 'user_profiles_userID_key'
}

/** input type for inserting data into table "profile.user_profiles" */
export type Profile_User_Profiles_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  avatarURL?: InputMaybe<Scalars['String']['input']>;
  bannerURL?: InputMaybe<Scalars['String']['input']>;
  bio?: InputMaybe<Scalars['String']['input']>;
  birthdate?: InputMaybe<Scalars['date']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  user?: InputMaybe<Oauth_Users_Obj_Rel_Insert_Input>;
  userID?: InputMaybe<Scalars['String']['input']>;
  username?: InputMaybe<Scalars['String']['input']>;
  website?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Profile_User_Profiles_Max_Fields = {
  __typename?: 'profile_user_profiles_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  avatarURL?: Maybe<Scalars['String']['output']>;
  bannerURL?: Maybe<Scalars['String']['output']>;
  bio?: Maybe<Scalars['String']['output']>;
  birthdate?: Maybe<Scalars['date']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  gender?: Maybe<Scalars['String']['output']>;
  location?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
  username?: Maybe<Scalars['String']['output']>;
  website?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "profile.user_profiles" */
export type Profile_User_Profiles_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  avatarURL?: InputMaybe<Order_By>;
  bannerURL?: InputMaybe<Order_By>;
  bio?: InputMaybe<Order_By>;
  birthdate?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  gender?: InputMaybe<Order_By>;
  location?: InputMaybe<Order_By>;
  phoneNumber?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
  username?: InputMaybe<Order_By>;
  website?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Profile_User_Profiles_Min_Fields = {
  __typename?: 'profile_user_profiles_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  avatarURL?: Maybe<Scalars['String']['output']>;
  bannerURL?: Maybe<Scalars['String']['output']>;
  bio?: Maybe<Scalars['String']['output']>;
  birthdate?: Maybe<Scalars['date']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  gender?: Maybe<Scalars['String']['output']>;
  location?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
  username?: Maybe<Scalars['String']['output']>;
  website?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "profile.user_profiles" */
export type Profile_User_Profiles_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  avatarURL?: InputMaybe<Order_By>;
  bannerURL?: InputMaybe<Order_By>;
  bio?: InputMaybe<Order_By>;
  birthdate?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  gender?: InputMaybe<Order_By>;
  location?: InputMaybe<Order_By>;
  phoneNumber?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
  username?: InputMaybe<Order_By>;
  website?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "profile.user_profiles" */
export type Profile_User_Profiles_Mutation_Response = {
  __typename?: 'profile_user_profiles_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Profile_User_Profiles>;
};

/** input type for inserting object relation for remote table "profile.user_profiles" */
export type Profile_User_Profiles_Obj_Rel_Insert_Input = {
  data: Profile_User_Profiles_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Profile_User_Profiles_On_Conflict>;
};

/** on_conflict condition type for table "profile.user_profiles" */
export type Profile_User_Profiles_On_Conflict = {
  constraint: Profile_User_Profiles_Constraint;
  update_columns?: Array<Profile_User_Profiles_Update_Column>;
  where?: InputMaybe<Profile_User_Profiles_Bool_Exp>;
};

/** Ordering options when selecting data from "profile.user_profiles". */
export type Profile_User_Profiles_Order_By = {
  ID?: InputMaybe<Order_By>;
  avatarURL?: InputMaybe<Order_By>;
  bannerURL?: InputMaybe<Order_By>;
  bio?: InputMaybe<Order_By>;
  birthdate?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  gender?: InputMaybe<Order_By>;
  location?: InputMaybe<Order_By>;
  phoneNumber?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  user?: InputMaybe<Oauth_Users_Order_By>;
  userID?: InputMaybe<Order_By>;
  username?: InputMaybe<Order_By>;
  website?: InputMaybe<Order_By>;
};

/** primary key columns input for table: profile.user_profiles */
export type Profile_User_Profiles_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "profile.user_profiles" */
export enum Profile_User_Profiles_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  AvatarUrl = 'avatarURL',
  /** column name */
  BannerUrl = 'bannerURL',
  /** column name */
  Bio = 'bio',
  /** column name */
  Birthdate = 'birthdate',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Gender = 'gender',
  /** column name */
  Location = 'location',
  /** column name */
  PhoneNumber = 'phoneNumber',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userID',
  /** column name */
  Username = 'username',
  /** column name */
  Website = 'website'
}

/** input type for updating data in table "profile.user_profiles" */
export type Profile_User_Profiles_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  avatarURL?: InputMaybe<Scalars['String']['input']>;
  bannerURL?: InputMaybe<Scalars['String']['input']>;
  bio?: InputMaybe<Scalars['String']['input']>;
  birthdate?: InputMaybe<Scalars['date']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
  username?: InputMaybe<Scalars['String']['input']>;
  website?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "profile_user_profiles" */
export type Profile_User_Profiles_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Profile_User_Profiles_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Profile_User_Profiles_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  avatarURL?: InputMaybe<Scalars['String']['input']>;
  bannerURL?: InputMaybe<Scalars['String']['input']>;
  bio?: InputMaybe<Scalars['String']['input']>;
  birthdate?: InputMaybe<Scalars['date']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
  username?: InputMaybe<Scalars['String']['input']>;
  website?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "profile.user_profiles" */
export enum Profile_User_Profiles_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  AvatarUrl = 'avatarURL',
  /** column name */
  BannerUrl = 'bannerURL',
  /** column name */
  Bio = 'bio',
  /** column name */
  Birthdate = 'birthdate',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Gender = 'gender',
  /** column name */
  Location = 'location',
  /** column name */
  PhoneNumber = 'phoneNumber',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userID',
  /** column name */
  Username = 'username',
  /** column name */
  Website = 'website'
}

export type Profile_User_Profiles_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Profile_User_Profiles_Set_Input>;
  /** filter the rows which have to be updated */
  where: Profile_User_Profiles_Bool_Exp;
};

/** columns and relationships of "profile.whatsapp" */
export type Profile_Whatsapp = {
  __typename?: 'profile_whatsapp';
  ID: Scalars['uuid']['output'];
  countryCode: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  isActive: Scalars['Boolean']['output'];
  isVerified: Scalars['Boolean']['output'];
  label?: Maybe<Scalars['String']['output']>;
  number: Scalars['String']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  /** An object relationship */
  user: Oauth_Users;
  userID: Scalars['String']['output'];
};

/** aggregated selection of "profile.whatsapp" */
export type Profile_Whatsapp_Aggregate = {
  __typename?: 'profile_whatsapp_aggregate';
  aggregate?: Maybe<Profile_Whatsapp_Aggregate_Fields>;
  nodes: Array<Profile_Whatsapp>;
};

export type Profile_Whatsapp_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Profile_Whatsapp_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Profile_Whatsapp_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Profile_Whatsapp_Aggregate_Bool_Exp_Count>;
};

export type Profile_Whatsapp_Aggregate_Bool_Exp_Bool_And = {
  arguments: Profile_Whatsapp_Select_Column_Profile_Whatsapp_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_Whatsapp_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Profile_Whatsapp_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Profile_Whatsapp_Select_Column_Profile_Whatsapp_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_Whatsapp_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Profile_Whatsapp_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Profile_Whatsapp_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Profile_Whatsapp_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "profile.whatsapp" */
export type Profile_Whatsapp_Aggregate_Fields = {
  __typename?: 'profile_whatsapp_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Profile_Whatsapp_Max_Fields>;
  min?: Maybe<Profile_Whatsapp_Min_Fields>;
};


/** aggregate fields of "profile.whatsapp" */
export type Profile_Whatsapp_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Profile_Whatsapp_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "profile.whatsapp" */
export type Profile_Whatsapp_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Profile_Whatsapp_Max_Order_By>;
  min?: InputMaybe<Profile_Whatsapp_Min_Order_By>;
};

/** input type for inserting array relation for remote table "profile.whatsapp" */
export type Profile_Whatsapp_Arr_Rel_Insert_Input = {
  data: Array<Profile_Whatsapp_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Profile_Whatsapp_On_Conflict>;
};

/** Boolean expression to filter rows from the table "profile.whatsapp". All fields are combined with a logical 'AND'. */
export type Profile_Whatsapp_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Profile_Whatsapp_Bool_Exp>>;
  _not?: InputMaybe<Profile_Whatsapp_Bool_Exp>;
  _or?: InputMaybe<Array<Profile_Whatsapp_Bool_Exp>>;
  countryCode?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  isActive?: InputMaybe<Boolean_Comparison_Exp>;
  isVerified?: InputMaybe<Boolean_Comparison_Exp>;
  label?: InputMaybe<String_Comparison_Exp>;
  number?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  user?: InputMaybe<Oauth_Users_Bool_Exp>;
  userID?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "profile.whatsapp" */
export enum Profile_Whatsapp_Constraint {
  /** unique or primary key constraint on columns "ID" */
  WhatsappIdKey = 'whatsapp_ID_key',
  /** unique or primary key constraint on columns "ID", "userID" */
  WhatsappPkey = 'whatsapp_pkey'
}

/** input type for inserting data into table "profile.whatsapp" */
export type Profile_Whatsapp_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  countryCode?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  number?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  user?: InputMaybe<Oauth_Users_Obj_Rel_Insert_Input>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Profile_Whatsapp_Max_Fields = {
  __typename?: 'profile_whatsapp_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  countryCode?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  number?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "profile.whatsapp" */
export type Profile_Whatsapp_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  countryCode?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Profile_Whatsapp_Min_Fields = {
  __typename?: 'profile_whatsapp_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  countryCode?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  number?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "profile.whatsapp" */
export type Profile_Whatsapp_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  countryCode?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "profile.whatsapp" */
export type Profile_Whatsapp_Mutation_Response = {
  __typename?: 'profile_whatsapp_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Profile_Whatsapp>;
};

/** on_conflict condition type for table "profile.whatsapp" */
export type Profile_Whatsapp_On_Conflict = {
  constraint: Profile_Whatsapp_Constraint;
  update_columns?: Array<Profile_Whatsapp_Update_Column>;
  where?: InputMaybe<Profile_Whatsapp_Bool_Exp>;
};

/** Ordering options when selecting data from "profile.whatsapp". */
export type Profile_Whatsapp_Order_By = {
  ID?: InputMaybe<Order_By>;
  countryCode?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  isActive?: InputMaybe<Order_By>;
  isVerified?: InputMaybe<Order_By>;
  label?: InputMaybe<Order_By>;
  number?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  user?: InputMaybe<Oauth_Users_Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** primary key columns input for table: profile.whatsapp */
export type Profile_Whatsapp_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
  userID: Scalars['String']['input'];
};

/** select columns of table "profile.whatsapp" */
export enum Profile_Whatsapp_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CountryCode = 'countryCode',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified',
  /** column name */
  Label = 'label',
  /** column name */
  Number = 'number',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userID'
}

/** select "profile_whatsapp_aggregate_bool_exp_bool_and_arguments_columns" columns of table "profile.whatsapp" */
export enum Profile_Whatsapp_Select_Column_Profile_Whatsapp_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified'
}

/** select "profile_whatsapp_aggregate_bool_exp_bool_or_arguments_columns" columns of table "profile.whatsapp" */
export enum Profile_Whatsapp_Select_Column_Profile_Whatsapp_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified'
}

/** input type for updating data in table "profile.whatsapp" */
export type Profile_Whatsapp_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  countryCode?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  number?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "profile_whatsapp" */
export type Profile_Whatsapp_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Profile_Whatsapp_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Profile_Whatsapp_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  countryCode?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  number?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "profile.whatsapp" */
export enum Profile_Whatsapp_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CountryCode = 'countryCode',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  IsActive = 'isActive',
  /** column name */
  IsVerified = 'isVerified',
  /** column name */
  Label = 'label',
  /** column name */
  Number = 'number',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userID'
}

export type Profile_Whatsapp_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Profile_Whatsapp_Set_Input>;
  /** filter the rows which have to be updated */
  where: Profile_Whatsapp_Bool_Exp;
};

/** columns and relationships of "qna.answers" */
export type Qna_Answers = {
  __typename?: 'qna_answers';
  ID: Scalars['uuid']['output'];
  answerText: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  creatorID: Scalars['String']['output'];
  questionID: Scalars['uuid']['output'];
  updatedAt: Scalars['timestamptz']['output'];
};

/** aggregated selection of "qna.answers" */
export type Qna_Answers_Aggregate = {
  __typename?: 'qna_answers_aggregate';
  aggregate?: Maybe<Qna_Answers_Aggregate_Fields>;
  nodes: Array<Qna_Answers>;
};

/** aggregate fields of "qna.answers" */
export type Qna_Answers_Aggregate_Fields = {
  __typename?: 'qna_answers_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Qna_Answers_Max_Fields>;
  min?: Maybe<Qna_Answers_Min_Fields>;
};


/** aggregate fields of "qna.answers" */
export type Qna_Answers_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Qna_Answers_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "qna.answers". All fields are combined with a logical 'AND'. */
export type Qna_Answers_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Qna_Answers_Bool_Exp>>;
  _not?: InputMaybe<Qna_Answers_Bool_Exp>;
  _or?: InputMaybe<Array<Qna_Answers_Bool_Exp>>;
  answerText?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  questionID?: InputMaybe<Uuid_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "qna.answers" */
export enum Qna_Answers_Constraint {
  /** unique or primary key constraint on columns "ID" */
  AnswersPkey = 'answers_pkey'
}

/** input type for inserting data into table "qna.answers" */
export type Qna_Answers_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  answerText?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  questionID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Qna_Answers_Max_Fields = {
  __typename?: 'qna_answers_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  answerText?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  questionID?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Qna_Answers_Min_Fields = {
  __typename?: 'qna_answers_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  answerText?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  questionID?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "qna.answers" */
export type Qna_Answers_Mutation_Response = {
  __typename?: 'qna_answers_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Qna_Answers>;
};

/** on_conflict condition type for table "qna.answers" */
export type Qna_Answers_On_Conflict = {
  constraint: Qna_Answers_Constraint;
  update_columns?: Array<Qna_Answers_Update_Column>;
  where?: InputMaybe<Qna_Answers_Bool_Exp>;
};

/** Ordering options when selecting data from "qna.answers". */
export type Qna_Answers_Order_By = {
  ID?: InputMaybe<Order_By>;
  answerText?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  questionID?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: qna.answers */
export type Qna_Answers_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "qna.answers" */
export enum Qna_Answers_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  AnswerText = 'answerText',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  QuestionId = 'questionID',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** input type for updating data in table "qna.answers" */
export type Qna_Answers_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  answerText?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  questionID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "qna_answers" */
export type Qna_Answers_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Qna_Answers_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Qna_Answers_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  answerText?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  questionID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "qna.answers" */
export enum Qna_Answers_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  AnswerText = 'answerText',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  QuestionId = 'questionID',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type Qna_Answers_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Qna_Answers_Set_Input>;
  /** filter the rows which have to be updated */
  where: Qna_Answers_Bool_Exp;
};

/** columns and relationships of "qna.questions" */
export type Qna_Questions = {
  __typename?: 'qna_questions';
  ID: Scalars['uuid']['output'];
  createdAt: Scalars['timestamptz']['output'];
  creatorID: Scalars['String']['output'];
  expiresAt?: Maybe<Scalars['timestamptz']['output']>;
  isPublic: Scalars['Boolean']['output'];
  productID: Scalars['uuid']['output'];
  questionText: Scalars['String']['output'];
  reasonRejected?: Maybe<Scalars['String']['output']>;
  status: Scalars['String']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  userEmail: Scalars['String']['output'];
};

/** aggregated selection of "qna.questions" */
export type Qna_Questions_Aggregate = {
  __typename?: 'qna_questions_aggregate';
  aggregate?: Maybe<Qna_Questions_Aggregate_Fields>;
  nodes: Array<Qna_Questions>;
};

export type Qna_Questions_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Qna_Questions_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Qna_Questions_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Qna_Questions_Aggregate_Bool_Exp_Count>;
};

export type Qna_Questions_Aggregate_Bool_Exp_Bool_And = {
  arguments: Qna_Questions_Select_Column_Qna_Questions_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Qna_Questions_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Qna_Questions_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Qna_Questions_Select_Column_Qna_Questions_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Qna_Questions_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Qna_Questions_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Qna_Questions_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Qna_Questions_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "qna.questions" */
export type Qna_Questions_Aggregate_Fields = {
  __typename?: 'qna_questions_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Qna_Questions_Max_Fields>;
  min?: Maybe<Qna_Questions_Min_Fields>;
};


/** aggregate fields of "qna.questions" */
export type Qna_Questions_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Qna_Questions_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "qna.questions" */
export type Qna_Questions_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Qna_Questions_Max_Order_By>;
  min?: InputMaybe<Qna_Questions_Min_Order_By>;
};

/** input type for inserting array relation for remote table "qna.questions" */
export type Qna_Questions_Arr_Rel_Insert_Input = {
  data: Array<Qna_Questions_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Qna_Questions_On_Conflict>;
};

/** Boolean expression to filter rows from the table "qna.questions". All fields are combined with a logical 'AND'. */
export type Qna_Questions_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Qna_Questions_Bool_Exp>>;
  _not?: InputMaybe<Qna_Questions_Bool_Exp>;
  _or?: InputMaybe<Array<Qna_Questions_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  expiresAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  isPublic?: InputMaybe<Boolean_Comparison_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  questionText?: InputMaybe<String_Comparison_Exp>;
  reasonRejected?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  userEmail?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "qna.questions" */
export enum Qna_Questions_Constraint {
  /** unique or primary key constraint on columns "ID" */
  QuestionsPkey = 'questions_pkey'
}

/** input type for inserting data into table "qna.questions" */
export type Qna_Questions_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isPublic?: InputMaybe<Scalars['Boolean']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  questionText?: InputMaybe<Scalars['String']['input']>;
  reasonRejected?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Qna_Questions_Max_Fields = {
  __typename?: 'qna_questions_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  expiresAt?: Maybe<Scalars['timestamptz']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  questionText?: Maybe<Scalars['String']['output']>;
  reasonRejected?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userEmail?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "qna.questions" */
export type Qna_Questions_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  questionText?: InputMaybe<Order_By>;
  reasonRejected?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Qna_Questions_Min_Fields = {
  __typename?: 'qna_questions_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  expiresAt?: Maybe<Scalars['timestamptz']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  questionText?: Maybe<Scalars['String']['output']>;
  reasonRejected?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userEmail?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "qna.questions" */
export type Qna_Questions_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  questionText?: InputMaybe<Order_By>;
  reasonRejected?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "qna.questions" */
export type Qna_Questions_Mutation_Response = {
  __typename?: 'qna_questions_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Qna_Questions>;
};

/** on_conflict condition type for table "qna.questions" */
export type Qna_Questions_On_Conflict = {
  constraint: Qna_Questions_Constraint;
  update_columns?: Array<Qna_Questions_Update_Column>;
  where?: InputMaybe<Qna_Questions_Bool_Exp>;
};

/** Ordering options when selecting data from "qna.questions". */
export type Qna_Questions_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  isPublic?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  questionText?: InputMaybe<Order_By>;
  reasonRejected?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
};

/** primary key columns input for table: qna.questions */
export type Qna_Questions_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "qna.questions" */
export enum Qna_Questions_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  ExpiresAt = 'expiresAt',
  /** column name */
  IsPublic = 'isPublic',
  /** column name */
  ProductId = 'productID',
  /** column name */
  QuestionText = 'questionText',
  /** column name */
  ReasonRejected = 'reasonRejected',
  /** column name */
  Status = 'status',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserEmail = 'userEmail'
}

/** select "qna_questions_aggregate_bool_exp_bool_and_arguments_columns" columns of table "qna.questions" */
export enum Qna_Questions_Select_Column_Qna_Questions_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  IsPublic = 'isPublic'
}

/** select "qna_questions_aggregate_bool_exp_bool_or_arguments_columns" columns of table "qna.questions" */
export enum Qna_Questions_Select_Column_Qna_Questions_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  IsPublic = 'isPublic'
}

/** input type for updating data in table "qna.questions" */
export type Qna_Questions_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isPublic?: InputMaybe<Scalars['Boolean']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  questionText?: InputMaybe<Scalars['String']['input']>;
  reasonRejected?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "qna_questions" */
export type Qna_Questions_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Qna_Questions_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Qna_Questions_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  isPublic?: InputMaybe<Scalars['Boolean']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  questionText?: InputMaybe<Scalars['String']['input']>;
  reasonRejected?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "qna.questions" */
export enum Qna_Questions_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  ExpiresAt = 'expiresAt',
  /** column name */
  IsPublic = 'isPublic',
  /** column name */
  ProductId = 'productID',
  /** column name */
  QuestionText = 'questionText',
  /** column name */
  ReasonRejected = 'reasonRejected',
  /** column name */
  Status = 'status',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserEmail = 'userEmail'
}

export type Qna_Questions_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Qna_Questions_Set_Input>;
  /** filter the rows which have to be updated */
  where: Qna_Questions_Bool_Exp;
};

export type Query_Root = {
  __typename?: 'query_root';
  /** fetch data from the table: "analytics.daily_store_metrics" */
  analytics_daily_store_metrics: Array<Analytics_Daily_Store_Metrics>;
  /** fetch aggregated fields from the table: "analytics.daily_store_metrics" */
  analytics_daily_store_metrics_aggregate: Analytics_Daily_Store_Metrics_Aggregate;
  /** fetch data from the table: "analytics.daily_store_metrics" using primary key columns */
  analytics_daily_store_metrics_by_pk?: Maybe<Analytics_Daily_Store_Metrics>;
  /** fetch data from the table: "analytics.mixpanel_export_jobs" */
  analytics_mixpanel_export_jobs: Array<Analytics_Mixpanel_Export_Jobs>;
  /** fetch aggregated fields from the table: "analytics.mixpanel_export_jobs" */
  analytics_mixpanel_export_jobs_aggregate: Analytics_Mixpanel_Export_Jobs_Aggregate;
  /** fetch data from the table: "analytics.mixpanel_export_jobs" using primary key columns */
  analytics_mixpanel_export_jobs_by_pk?: Maybe<Analytics_Mixpanel_Export_Jobs>;
  /** fetch data from the table: "analytics.monthly_store_metrics" */
  analytics_monthly_store_metrics: Array<Analytics_Monthly_Store_Metrics>;
  /** fetch aggregated fields from the table: "analytics.monthly_store_metrics" */
  analytics_monthly_store_metrics_aggregate: Analytics_Monthly_Store_Metrics_Aggregate;
  /** fetch data from the table: "analytics.monthly_store_metrics" using primary key columns */
  analytics_monthly_store_metrics_by_pk?: Maybe<Analytics_Monthly_Store_Metrics>;
  /** fetch data from the table: "analytics.product_clicks" */
  analytics_product_clicks: Array<Analytics_Product_Clicks>;
  /** fetch aggregated fields from the table: "analytics.product_clicks" */
  analytics_product_clicks_aggregate: Analytics_Product_Clicks_Aggregate;
  /** fetch data from the table: "analytics.product_clicks" using primary key columns */
  analytics_product_clicks_by_pk?: Maybe<Analytics_Product_Clicks>;
  /** fetch data from the table: "analytics.product_purchases" */
  analytics_product_purchases: Array<Analytics_Product_Purchases>;
  /** fetch aggregated fields from the table: "analytics.product_purchases" */
  analytics_product_purchases_aggregate: Analytics_Product_Purchases_Aggregate;
  /** fetch data from the table: "analytics.product_purchases" using primary key columns */
  analytics_product_purchases_by_pk?: Maybe<Analytics_Product_Purchases>;
  /** fetch data from the table: "analytics.product_views" */
  analytics_product_views: Array<Analytics_Product_Views>;
  /** fetch aggregated fields from the table: "analytics.product_views" */
  analytics_product_views_aggregate: Analytics_Product_Views_Aggregate;
  /** fetch data from the table: "analytics.product_views" using primary key columns */
  analytics_product_views_by_pk?: Maybe<Analytics_Product_Views>;
  /** fetch data from the table: "analytics.store_metrics" */
  analytics_store_metrics: Array<Analytics_Store_Metrics>;
  /** fetch aggregated fields from the table: "analytics.store_metrics" */
  analytics_store_metrics_aggregate: Analytics_Store_Metrics_Aggregate;
  /** fetch data from the table: "analytics.store_metrics" using primary key columns */
  analytics_store_metrics_by_pk?: Maybe<Analytics_Store_Metrics>;
  /** fetch data from the table: "analytics.store_views" */
  analytics_store_views: Array<Analytics_Store_Views>;
  /** fetch aggregated fields from the table: "analytics.store_views" */
  analytics_store_views_aggregate: Analytics_Store_Views_Aggregate;
  /** fetch data from the table: "analytics.store_views" using primary key columns */
  analytics_store_views_by_pk?: Maybe<Analytics_Store_Views>;
  /** fetch data from the table: "analytics.weekly_store_metrics" */
  analytics_weekly_store_metrics: Array<Analytics_Weekly_Store_Metrics>;
  /** fetch aggregated fields from the table: "analytics.weekly_store_metrics" */
  analytics_weekly_store_metrics_aggregate: Analytics_Weekly_Store_Metrics_Aggregate;
  /** fetch data from the table: "analytics.weekly_store_metrics" using primary key columns */
  analytics_weekly_store_metrics_by_pk?: Maybe<Analytics_Weekly_Store_Metrics>;
  availableTimeSlots: Array<Scalars['DateTime']['output']>;
  balance: Scalars['Int']['output'];
  bankAccounts: Array<BankAccount>;
  /** fetch data from the table: "calendar.availability" */
  calendar_availability: Array<Calendar_Availability>;
  /** fetch aggregated fields from the table: "calendar.availability" */
  calendar_availability_aggregate: Calendar_Availability_Aggregate;
  /** fetch data from the table: "calendar.availability" using primary key columns */
  calendar_availability_by_pk?: Maybe<Calendar_Availability>;
  /** fetch data from the table: "calendar.bookings" */
  calendar_bookings: Array<Calendar_Bookings>;
  /** fetch aggregated fields from the table: "calendar.bookings" */
  calendar_bookings_aggregate: Calendar_Bookings_Aggregate;
  /** fetch data from the table: "calendar.bookings" using primary key columns */
  calendar_bookings_by_pk?: Maybe<Calendar_Bookings>;
  /** fetch data from the table: "calendar.exceptions" */
  calendar_exceptions: Array<Calendar_Exceptions>;
  /** fetch aggregated fields from the table: "calendar.exceptions" */
  calendar_exceptions_aggregate: Calendar_Exceptions_Aggregate;
  /** fetch data from the table: "calendar.exceptions" using primary key columns */
  calendar_exceptions_by_pk?: Maybe<Calendar_Exceptions>;
  campaignCategories: Array<CampaignCategory>;
  categories: Array<Category>;
  contentURL: Scalars['String']['output'];
  /** fetch data from the table: "content.course_details" */
  content_course_details: Array<Content_Course_Details>;
  /** fetch aggregated fields from the table: "content.course_details" */
  content_course_details_aggregate: Content_Course_Details_Aggregate;
  /** fetch data from the table: "content.course_details" using primary key columns */
  content_course_details_by_pk?: Maybe<Content_Course_Details>;
  /** fetch data from the table: "content.course_sections" */
  content_course_sections: Array<Content_Course_Sections>;
  /** fetch aggregated fields from the table: "content.course_sections" */
  content_course_sections_aggregate: Content_Course_Sections_Aggregate;
  /** fetch data from the table: "content.course_sections" using primary key columns */
  content_course_sections_by_pk?: Maybe<Content_Course_Sections>;
  /** fetch data from the table: "content.pay_per_view_content" */
  content_pay_per_view_content: Array<Content_Pay_Per_View_Content>;
  /** fetch aggregated fields from the table: "content.pay_per_view_content" */
  content_pay_per_view_content_aggregate: Content_Pay_Per_View_Content_Aggregate;
  /** fetch data from the table: "content.pay_per_view_content" using primary key columns */
  content_pay_per_view_content_by_pk?: Maybe<Content_Pay_Per_View_Content>;
  creatorAnalytics: CreatorAnalytics;
  creatorFundraisingCampaigns: Array<FundraisingCampaign>;
  creatorQuestions: Array<Question>;
  creatorTips: Array<ProductWithTips>;
  /** fetch data from the table: "fundraising.campaign_categories" */
  fundraising_campaign_categories: Array<Fundraising_Campaign_Categories>;
  /** fetch aggregated fields from the table: "fundraising.campaign_categories" */
  fundraising_campaign_categories_aggregate: Fundraising_Campaign_Categories_Aggregate;
  /** fetch data from the table: "fundraising.campaign_categories" using primary key columns */
  fundraising_campaign_categories_by_pk?: Maybe<Fundraising_Campaign_Categories>;
  /** fetch data from the table: "fundraising.campaign_category_relations" */
  fundraising_campaign_category_relations: Array<Fundraising_Campaign_Category_Relations>;
  /** fetch aggregated fields from the table: "fundraising.campaign_category_relations" */
  fundraising_campaign_category_relations_aggregate: Fundraising_Campaign_Category_Relations_Aggregate;
  /** fetch data from the table: "fundraising.campaign_category_relations" using primary key columns */
  fundraising_campaign_category_relations_by_pk?: Maybe<Fundraising_Campaign_Category_Relations>;
  /** fetch data from the table: "fundraising.campaign_updates" */
  fundraising_campaign_updates: Array<Fundraising_Campaign_Updates>;
  /** fetch aggregated fields from the table: "fundraising.campaign_updates" */
  fundraising_campaign_updates_aggregate: Fundraising_Campaign_Updates_Aggregate;
  /** fetch data from the table: "fundraising.campaign_updates" using primary key columns */
  fundraising_campaign_updates_by_pk?: Maybe<Fundraising_Campaign_Updates>;
  /** fetch data from the table: "fundraising.campaigns" */
  fundraising_campaigns: Array<Fundraising_Campaigns>;
  /** fetch aggregated fields from the table: "fundraising.campaigns" */
  fundraising_campaigns_aggregate: Fundraising_Campaigns_Aggregate;
  /** fetch data from the table: "fundraising.campaigns" using primary key columns */
  fundraising_campaigns_by_pk?: Maybe<Fundraising_Campaigns>;
  /** fetch data from the table: "fundraising.contributions" */
  fundraising_contributions: Array<Fundraising_Contributions>;
  /** fetch aggregated fields from the table: "fundraising.contributions" */
  fundraising_contributions_aggregate: Fundraising_Contributions_Aggregate;
  /** fetch data from the table: "fundraising.contributions" using primary key columns */
  fundraising_contributions_by_pk?: Maybe<Fundraising_Contributions>;
  isStoreSlugAvailable: Scalars['Boolean']['output'];
  /** fetch data from the table: "link.clicks" */
  link_clicks: Array<Link_Clicks>;
  /** fetch aggregated fields from the table: "link.clicks" */
  link_clicks_aggregate: Link_Clicks_Aggregate;
  /** fetch data from the table: "link.clicks" using primary key columns */
  link_clicks_by_pk?: Maybe<Link_Clicks>;
  /** fetch data from the table: "link.details" */
  link_details: Array<Link_Details>;
  /** fetch aggregated fields from the table: "link.details" */
  link_details_aggregate: Link_Details_Aggregate;
  /** fetch data from the table: "link.details" using primary key columns */
  link_details_by_pk?: Maybe<Link_Details>;
  /** fetch data from the table: "oauth.users" */
  oauth_users: Array<Oauth_Users>;
  /** fetch aggregated fields from the table: "oauth.users" */
  oauth_users_aggregate: Oauth_Users_Aggregate;
  /** fetch data from the table: "oauth.users" using primary key columns */
  oauth_users_by_pk?: Maybe<Oauth_Users>;
  orders: Array<Order>;
  payPerViewContent: PayPerViewContent;
  /** fetch data from the table: "payments.bank_accounts" */
  payments_bank_accounts: Array<Payments_Bank_Accounts>;
  /** fetch aggregated fields from the table: "payments.bank_accounts" */
  payments_bank_accounts_aggregate: Payments_Bank_Accounts_Aggregate;
  /** fetch data from the table: "payments.bank_accounts" using primary key columns */
  payments_bank_accounts_by_pk?: Maybe<Payments_Bank_Accounts>;
  /** fetch data from the table: "payments.orders" */
  payments_orders: Array<Payments_Orders>;
  /** fetch aggregated fields from the table: "payments.orders" */
  payments_orders_aggregate: Payments_Orders_Aggregate;
  /** fetch data from the table: "payments.orders" using primary key columns */
  payments_orders_by_pk?: Maybe<Payments_Orders>;
  /** fetch data from the table: "payments.subscriptions" */
  payments_subscriptions: Array<Payments_Subscriptions>;
  /** fetch aggregated fields from the table: "payments.subscriptions" */
  payments_subscriptions_aggregate: Payments_Subscriptions_Aggregate;
  /** fetch data from the table: "payments.subscriptions" using primary key columns */
  payments_subscriptions_by_pk?: Maybe<Payments_Subscriptions>;
  /** fetch data from the table: "payments.withdrawals" */
  payments_withdrawals: Array<Payments_Withdrawals>;
  /** fetch aggregated fields from the table: "payments.withdrawals" */
  payments_withdrawals_aggregate: Payments_Withdrawals_Aggregate;
  /** fetch data from the table: "payments.withdrawals" using primary key columns */
  payments_withdrawals_by_pk?: Maybe<Payments_Withdrawals>;
  ping: Scalars['String']['output'];
  product: Product;
  productViews: Array<ProductView>;
  products: Array<Product>;
  /** fetch data from the table: "profile.discord" */
  profile_discord: Array<Profile_Discord>;
  /** fetch aggregated fields from the table: "profile.discord" */
  profile_discord_aggregate: Profile_Discord_Aggregate;
  /** fetch data from the table: "profile.discord" using primary key columns */
  profile_discord_by_pk?: Maybe<Profile_Discord>;
  /** fetch data from the table: "profile.email" */
  profile_email: Array<Profile_Email>;
  /** fetch aggregated fields from the table: "profile.email" */
  profile_email_aggregate: Profile_Email_Aggregate;
  /** fetch data from the table: "profile.email" using primary key columns */
  profile_email_by_pk?: Maybe<Profile_Email>;
  /** fetch data from the table: "profile.service_fees" */
  profile_service_fees: Array<Profile_Service_Fees>;
  /** fetch aggregated fields from the table: "profile.service_fees" */
  profile_service_fees_aggregate: Profile_Service_Fees_Aggregate;
  /** fetch data from the table: "profile.service_fees" using primary key columns */
  profile_service_fees_by_pk?: Maybe<Profile_Service_Fees>;
  /** fetch data from the table: "profile.social_links" */
  profile_social_links: Array<Profile_Social_Links>;
  /** fetch aggregated fields from the table: "profile.social_links" */
  profile_social_links_aggregate: Profile_Social_Links_Aggregate;
  /** fetch data from the table: "profile.social_links" using primary key columns */
  profile_social_links_by_pk?: Maybe<Profile_Social_Links>;
  /** fetch data from the table: "profile.user_metrics" */
  profile_user_metrics: Array<Profile_User_Metrics>;
  /** fetch aggregated fields from the table: "profile.user_metrics" */
  profile_user_metrics_aggregate: Profile_User_Metrics_Aggregate;
  /** fetch data from the table: "profile.user_metrics" using primary key columns */
  profile_user_metrics_by_pk?: Maybe<Profile_User_Metrics>;
  /** fetch data from the table: "profile.user_profiles" */
  profile_user_profiles: Array<Profile_User_Profiles>;
  /** fetch aggregated fields from the table: "profile.user_profiles" */
  profile_user_profiles_aggregate: Profile_User_Profiles_Aggregate;
  /** fetch data from the table: "profile.user_profiles" using primary key columns */
  profile_user_profiles_by_pk?: Maybe<Profile_User_Profiles>;
  /** fetch data from the table: "profile.whatsapp" */
  profile_whatsapp: Array<Profile_Whatsapp>;
  /** fetch aggregated fields from the table: "profile.whatsapp" */
  profile_whatsapp_aggregate: Profile_Whatsapp_Aggregate;
  /** fetch data from the table: "profile.whatsapp" using primary key columns */
  profile_whatsapp_by_pk?: Maybe<Profile_Whatsapp>;
  /** fetch data from the table: "qna.answers" */
  qna_answers: Array<Qna_Answers>;
  /** fetch aggregated fields from the table: "qna.answers" */
  qna_answers_aggregate: Qna_Answers_Aggregate;
  /** fetch data from the table: "qna.answers" using primary key columns */
  qna_answers_by_pk?: Maybe<Qna_Answers>;
  /** fetch data from the table: "qna.questions" */
  qna_questions: Array<Qna_Questions>;
  /** fetch aggregated fields from the table: "qna.questions" */
  qna_questions_aggregate: Qna_Questions_Aggregate;
  /** fetch data from the table: "qna.questions" using primary key columns */
  qna_questions_by_pk?: Maybe<Qna_Questions>;
  referralCode: Scalars['String']['output'];
  referralCodeByStoreSlug: Scalars['String']['output'];
  /** fetch data from the table: "referrals.referrals" */
  referrals_referrals: Array<Referrals_Referrals>;
  /** fetch aggregated fields from the table: "referrals.referrals" */
  referrals_referrals_aggregate: Referrals_Referrals_Aggregate;
  /** fetch data from the table: "referrals.referrals" using primary key columns */
  referrals_referrals_by_pk?: Maybe<Referrals_Referrals>;
  /** fetch data from the table: "referrals.referrers" */
  referrals_referrers: Array<Referrals_Referrers>;
  /** fetch aggregated fields from the table: "referrals.referrers" */
  referrals_referrers_aggregate: Referrals_Referrers_Aggregate;
  /** fetch data from the table: "referrals.referrers" using primary key columns */
  referrals_referrers_by_pk?: Maybe<Referrals_Referrers>;
  /** fetch data from the table: "requests.requests" */
  requests_requests: Array<Requests_Requests>;
  /** fetch aggregated fields from the table: "requests.requests" */
  requests_requests_aggregate: Requests_Requests_Aggregate;
  /** fetch data from the table: "requests.requests" using primary key columns */
  requests_requests_by_pk?: Maybe<Requests_Requests>;
  /** fetch data from the table: "requests.responses" */
  requests_responses: Array<Requests_Responses>;
  /** fetch aggregated fields from the table: "requests.responses" */
  requests_responses_aggregate: Requests_Responses_Aggregate;
  /** fetch data from the table: "requests.responses" using primary key columns */
  requests_responses_by_pk?: Maybe<Requests_Responses>;
  store: Store;
  storeCategories: Array<StoreCategory>;
  storeViews: Array<StoreView>;
  /** fetch data from the table: "store.categories" */
  store_categories: Array<Store_Categories>;
  /** fetch aggregated fields from the table: "store.categories" */
  store_categories_aggregate: Store_Categories_Aggregate;
  /** fetch data from the table: "store.categories" using primary key columns */
  store_categories_by_pk?: Maybe<Store_Categories>;
  /** fetch data from the table: "store.products" */
  store_products: Array<Store_Products>;
  /** fetch aggregated fields from the table: "store.products" */
  store_products_aggregate: Store_Products_Aggregate;
  /** fetch data from the table: "store.products" using primary key columns */
  store_products_by_pk?: Maybe<Store_Products>;
  /** fetch data from the table: "store.store_categories" */
  store_store_categories: Array<Store_Store_Categories>;
  /** fetch aggregated fields from the table: "store.store_categories" */
  store_store_categories_aggregate: Store_Store_Categories_Aggregate;
  /** fetch data from the table: "store.store_categories" using primary key columns */
  store_store_categories_by_pk?: Maybe<Store_Store_Categories>;
  /** fetch data from the table: "store.stores" */
  store_stores: Array<Store_Stores>;
  /** fetch aggregated fields from the table: "store.stores" */
  store_stores_aggregate: Store_Stores_Aggregate;
  /** fetch data from the table: "store.stores" using primary key columns */
  store_stores_by_pk?: Maybe<Store_Stores>;
  /** fetch data from the table: "store.theme" */
  store_theme: Array<Store_Theme>;
  /** fetch aggregated fields from the table: "store.theme" */
  store_theme_aggregate: Store_Theme_Aggregate;
  /** fetch data from the table: "store.theme" using primary key columns */
  store_theme_by_pk?: Maybe<Store_Theme>;
  /** fetch data from the table: "tips.tips" */
  tips_tips: Array<Tips_Tips>;
  /** fetch aggregated fields from the table: "tips.tips" */
  tips_tips_aggregate: Tips_Tips_Aggregate;
  /** fetch data from the table: "tips.tips" using primary key columns */
  tips_tips_by_pk?: Maybe<Tips_Tips>;
  updateProfile: Scalars['Boolean']['output'];
  whoami: User;
  withdrawals: Array<Withdrawal>;
};


export type Query_RootAnalytics_Daily_Store_MetricsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Daily_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Daily_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Daily_Store_Metrics_Bool_Exp>;
};


export type Query_RootAnalytics_Daily_Store_Metrics_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Daily_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Daily_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Daily_Store_Metrics_Bool_Exp>;
};


export type Query_RootAnalytics_Daily_Store_Metrics_By_PkArgs = {
  ID: Scalars['uuid']['input'];
  creatorID: Scalars['String']['input'];
};


export type Query_RootAnalytics_Mixpanel_Export_JobsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Mixpanel_Export_Jobs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Mixpanel_Export_Jobs_Order_By>>;
  where?: InputMaybe<Analytics_Mixpanel_Export_Jobs_Bool_Exp>;
};


export type Query_RootAnalytics_Mixpanel_Export_Jobs_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Mixpanel_Export_Jobs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Mixpanel_Export_Jobs_Order_By>>;
  where?: InputMaybe<Analytics_Mixpanel_Export_Jobs_Bool_Exp>;
};


export type Query_RootAnalytics_Mixpanel_Export_Jobs_By_PkArgs = {
  ID: Scalars['Int']['input'];
};


export type Query_RootAnalytics_Monthly_Store_MetricsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Monthly_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Monthly_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Monthly_Store_Metrics_Bool_Exp>;
};


export type Query_RootAnalytics_Monthly_Store_Metrics_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Monthly_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Monthly_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Monthly_Store_Metrics_Bool_Exp>;
};


export type Query_RootAnalytics_Monthly_Store_Metrics_By_PkArgs = {
  ID: Scalars['uuid']['input'];
  creatorID: Scalars['String']['input'];
};


export type Query_RootAnalytics_Product_ClicksArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Clicks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Clicks_Order_By>>;
  where?: InputMaybe<Analytics_Product_Clicks_Bool_Exp>;
};


export type Query_RootAnalytics_Product_Clicks_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Clicks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Clicks_Order_By>>;
  where?: InputMaybe<Analytics_Product_Clicks_Bool_Exp>;
};


export type Query_RootAnalytics_Product_Clicks_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootAnalytics_Product_PurchasesArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Purchases_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Purchases_Order_By>>;
  where?: InputMaybe<Analytics_Product_Purchases_Bool_Exp>;
};


export type Query_RootAnalytics_Product_Purchases_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Purchases_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Purchases_Order_By>>;
  where?: InputMaybe<Analytics_Product_Purchases_Bool_Exp>;
};


export type Query_RootAnalytics_Product_Purchases_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootAnalytics_Product_ViewsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Views_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Views_Order_By>>;
  where?: InputMaybe<Analytics_Product_Views_Bool_Exp>;
};


export type Query_RootAnalytics_Product_Views_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Views_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Views_Order_By>>;
  where?: InputMaybe<Analytics_Product_Views_Bool_Exp>;
};


export type Query_RootAnalytics_Product_Views_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootAnalytics_Store_MetricsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Store_Metrics_Bool_Exp>;
};


export type Query_RootAnalytics_Store_Metrics_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Store_Metrics_Bool_Exp>;
};


export type Query_RootAnalytics_Store_Metrics_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootAnalytics_Store_ViewsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Store_Views_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Store_Views_Order_By>>;
  where?: InputMaybe<Analytics_Store_Views_Bool_Exp>;
};


export type Query_RootAnalytics_Store_Views_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Store_Views_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Store_Views_Order_By>>;
  where?: InputMaybe<Analytics_Store_Views_Bool_Exp>;
};


export type Query_RootAnalytics_Store_Views_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootAnalytics_Weekly_Store_MetricsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Weekly_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Weekly_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Weekly_Store_Metrics_Bool_Exp>;
};


export type Query_RootAnalytics_Weekly_Store_Metrics_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Weekly_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Weekly_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Weekly_Store_Metrics_Bool_Exp>;
};


export type Query_RootAnalytics_Weekly_Store_Metrics_By_PkArgs = {
  ID: Scalars['uuid']['input'];
  creatorID: Scalars['String']['input'];
};


export type Query_RootAvailableTimeSlotsArgs = {
  date: Scalars['DateTime']['input'];
  productID: Scalars['String']['input'];
};


export type Query_RootCalendar_AvailabilityArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Availability_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Availability_Order_By>>;
  where?: InputMaybe<Calendar_Availability_Bool_Exp>;
};


export type Query_RootCalendar_Availability_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Availability_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Availability_Order_By>>;
  where?: InputMaybe<Calendar_Availability_Bool_Exp>;
};


export type Query_RootCalendar_Availability_By_PkArgs = {
  productID: Scalars['uuid']['input'];
};


export type Query_RootCalendar_BookingsArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Bookings_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Bookings_Order_By>>;
  where?: InputMaybe<Calendar_Bookings_Bool_Exp>;
};


export type Query_RootCalendar_Bookings_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Bookings_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Bookings_Order_By>>;
  where?: InputMaybe<Calendar_Bookings_Bool_Exp>;
};


export type Query_RootCalendar_Bookings_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootCalendar_ExceptionsArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Exceptions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Exceptions_Order_By>>;
  where?: InputMaybe<Calendar_Exceptions_Bool_Exp>;
};


export type Query_RootCalendar_Exceptions_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Exceptions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Exceptions_Order_By>>;
  where?: InputMaybe<Calendar_Exceptions_Bool_Exp>;
};


export type Query_RootCalendar_Exceptions_By_PkArgs = {
  productID: Scalars['uuid']['input'];
};


export type Query_RootContentUrlArgs = {
  email: Scalars['String']['input'];
  orderID: Scalars['String']['input'];
};


export type Query_RootContent_Course_DetailsArgs = {
  distinct_on?: InputMaybe<Array<Content_Course_Details_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Course_Details_Order_By>>;
  where?: InputMaybe<Content_Course_Details_Bool_Exp>;
};


export type Query_RootContent_Course_Details_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Content_Course_Details_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Course_Details_Order_By>>;
  where?: InputMaybe<Content_Course_Details_Bool_Exp>;
};


export type Query_RootContent_Course_Details_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootContent_Course_SectionsArgs = {
  distinct_on?: InputMaybe<Array<Content_Course_Sections_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Course_Sections_Order_By>>;
  where?: InputMaybe<Content_Course_Sections_Bool_Exp>;
};


export type Query_RootContent_Course_Sections_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Content_Course_Sections_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Course_Sections_Order_By>>;
  where?: InputMaybe<Content_Course_Sections_Bool_Exp>;
};


export type Query_RootContent_Course_Sections_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootContent_Pay_Per_View_ContentArgs = {
  distinct_on?: InputMaybe<Array<Content_Pay_Per_View_Content_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Pay_Per_View_Content_Order_By>>;
  where?: InputMaybe<Content_Pay_Per_View_Content_Bool_Exp>;
};


export type Query_RootContent_Pay_Per_View_Content_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Content_Pay_Per_View_Content_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Pay_Per_View_Content_Order_By>>;
  where?: InputMaybe<Content_Pay_Per_View_Content_Bool_Exp>;
};


export type Query_RootContent_Pay_Per_View_Content_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootFundraising_Campaign_CategoriesArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Categories_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Categories_Bool_Exp>;
};


export type Query_RootFundraising_Campaign_Categories_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Categories_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Categories_Bool_Exp>;
};


export type Query_RootFundraising_Campaign_Categories_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootFundraising_Campaign_Category_RelationsArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
};


export type Query_RootFundraising_Campaign_Category_Relations_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
};


export type Query_RootFundraising_Campaign_Category_Relations_By_PkArgs = {
  campaignID: Scalars['uuid']['input'];
  categoryID: Scalars['uuid']['input'];
};


export type Query_RootFundraising_Campaign_UpdatesArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Updates_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Updates_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Updates_Bool_Exp>;
};


export type Query_RootFundraising_Campaign_Updates_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Updates_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Updates_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Updates_Bool_Exp>;
};


export type Query_RootFundraising_Campaign_Updates_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootFundraising_CampaignsArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaigns_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaigns_Order_By>>;
  where?: InputMaybe<Fundraising_Campaigns_Bool_Exp>;
};


export type Query_RootFundraising_Campaigns_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaigns_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaigns_Order_By>>;
  where?: InputMaybe<Fundraising_Campaigns_Bool_Exp>;
};


export type Query_RootFundraising_Campaigns_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootFundraising_ContributionsArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Contributions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Contributions_Order_By>>;
  where?: InputMaybe<Fundraising_Contributions_Bool_Exp>;
};


export type Query_RootFundraising_Contributions_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Contributions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Contributions_Order_By>>;
  where?: InputMaybe<Fundraising_Contributions_Bool_Exp>;
};


export type Query_RootFundraising_Contributions_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootIsStoreSlugAvailableArgs = {
  slug: Scalars['String']['input'];
  storeID?: InputMaybe<Scalars['String']['input']>;
};


export type Query_RootLink_ClicksArgs = {
  distinct_on?: InputMaybe<Array<Link_Clicks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Link_Clicks_Order_By>>;
  where?: InputMaybe<Link_Clicks_Bool_Exp>;
};


export type Query_RootLink_Clicks_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Link_Clicks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Link_Clicks_Order_By>>;
  where?: InputMaybe<Link_Clicks_Bool_Exp>;
};


export type Query_RootLink_Clicks_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootLink_DetailsArgs = {
  distinct_on?: InputMaybe<Array<Link_Details_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Link_Details_Order_By>>;
  where?: InputMaybe<Link_Details_Bool_Exp>;
};


export type Query_RootLink_Details_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Link_Details_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Link_Details_Order_By>>;
  where?: InputMaybe<Link_Details_Bool_Exp>;
};


export type Query_RootLink_Details_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Query_RootOauth_UsersArgs = {
  distinct_on?: InputMaybe<Array<Oauth_Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Oauth_Users_Order_By>>;
  where?: InputMaybe<Oauth_Users_Bool_Exp>;
};


export type Query_RootOauth_Users_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Oauth_Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Oauth_Users_Order_By>>;
  where?: InputMaybe<Oauth_Users_Bool_Exp>;
};


export type Query_RootOauth_Users_By_PkArgs = {
  ID: Scalars['String']['input'];
};


export type Query_RootOrdersArgs = {
  endDate: Scalars['DateTime']['input'];
  startDate: Scalars['DateTime']['input'];
};


export type Query_RootPayPerViewContentArgs = {
  productID: Scalars['String']['input'];
};


export type Query_RootPayments_Bank_AccountsArgs = {
  distinct_on?: InputMaybe<Array<Payments_Bank_Accounts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Bank_Accounts_Order_By>>;
  where?: InputMaybe<Payments_Bank_Accounts_Bool_Exp>;
};


export type Query_RootPayments_Bank_Accounts_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Payments_Bank_Accounts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Bank_Accounts_Order_By>>;
  where?: InputMaybe<Payments_Bank_Accounts_Bool_Exp>;
};


export type Query_RootPayments_Bank_Accounts_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootPayments_OrdersArgs = {
  distinct_on?: InputMaybe<Array<Payments_Orders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Orders_Order_By>>;
  where?: InputMaybe<Payments_Orders_Bool_Exp>;
};


export type Query_RootPayments_Orders_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Payments_Orders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Orders_Order_By>>;
  where?: InputMaybe<Payments_Orders_Bool_Exp>;
};


export type Query_RootPayments_Orders_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootPayments_SubscriptionsArgs = {
  distinct_on?: InputMaybe<Array<Payments_Subscriptions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Subscriptions_Order_By>>;
  where?: InputMaybe<Payments_Subscriptions_Bool_Exp>;
};


export type Query_RootPayments_Subscriptions_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Payments_Subscriptions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Subscriptions_Order_By>>;
  where?: InputMaybe<Payments_Subscriptions_Bool_Exp>;
};


export type Query_RootPayments_Subscriptions_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootPayments_WithdrawalsArgs = {
  distinct_on?: InputMaybe<Array<Payments_Withdrawals_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Withdrawals_Order_By>>;
  where?: InputMaybe<Payments_Withdrawals_Bool_Exp>;
};


export type Query_RootPayments_Withdrawals_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Payments_Withdrawals_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Withdrawals_Order_By>>;
  where?: InputMaybe<Payments_Withdrawals_Bool_Exp>;
};


export type Query_RootPayments_Withdrawals_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootProductArgs = {
  ID: Scalars['String']['input'];
};


export type Query_RootProductViewsArgs = {
  period: Scalars['Int']['input'];
};


export type Query_RootProductsArgs = {
  slug: Scalars['String']['input'];
};


export type Query_RootProfile_DiscordArgs = {
  distinct_on?: InputMaybe<Array<Profile_Discord_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Discord_Order_By>>;
  where?: InputMaybe<Profile_Discord_Bool_Exp>;
};


export type Query_RootProfile_Discord_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Discord_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Discord_Order_By>>;
  where?: InputMaybe<Profile_Discord_Bool_Exp>;
};


export type Query_RootProfile_Discord_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootProfile_EmailArgs = {
  distinct_on?: InputMaybe<Array<Profile_Email_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Email_Order_By>>;
  where?: InputMaybe<Profile_Email_Bool_Exp>;
};


export type Query_RootProfile_Email_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Email_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Email_Order_By>>;
  where?: InputMaybe<Profile_Email_Bool_Exp>;
};


export type Query_RootProfile_Email_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootProfile_Service_FeesArgs = {
  distinct_on?: InputMaybe<Array<Profile_Service_Fees_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Service_Fees_Order_By>>;
  where?: InputMaybe<Profile_Service_Fees_Bool_Exp>;
};


export type Query_RootProfile_Service_Fees_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Service_Fees_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Service_Fees_Order_By>>;
  where?: InputMaybe<Profile_Service_Fees_Bool_Exp>;
};


export type Query_RootProfile_Service_Fees_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootProfile_Social_LinksArgs = {
  distinct_on?: InputMaybe<Array<Profile_Social_Links_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Social_Links_Order_By>>;
  where?: InputMaybe<Profile_Social_Links_Bool_Exp>;
};


export type Query_RootProfile_Social_Links_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Social_Links_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Social_Links_Order_By>>;
  where?: InputMaybe<Profile_Social_Links_Bool_Exp>;
};


export type Query_RootProfile_Social_Links_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootProfile_User_MetricsArgs = {
  distinct_on?: InputMaybe<Array<Profile_User_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_User_Metrics_Order_By>>;
  where?: InputMaybe<Profile_User_Metrics_Bool_Exp>;
};


export type Query_RootProfile_User_Metrics_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_User_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_User_Metrics_Order_By>>;
  where?: InputMaybe<Profile_User_Metrics_Bool_Exp>;
};


export type Query_RootProfile_User_Metrics_By_PkArgs = {
  followersCount: Scalars['Int']['input'];
};


export type Query_RootProfile_User_ProfilesArgs = {
  distinct_on?: InputMaybe<Array<Profile_User_Profiles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_User_Profiles_Order_By>>;
  where?: InputMaybe<Profile_User_Profiles_Bool_Exp>;
};


export type Query_RootProfile_User_Profiles_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_User_Profiles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_User_Profiles_Order_By>>;
  where?: InputMaybe<Profile_User_Profiles_Bool_Exp>;
};


export type Query_RootProfile_User_Profiles_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootProfile_WhatsappArgs = {
  distinct_on?: InputMaybe<Array<Profile_Whatsapp_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Whatsapp_Order_By>>;
  where?: InputMaybe<Profile_Whatsapp_Bool_Exp>;
};


export type Query_RootProfile_Whatsapp_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Whatsapp_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Whatsapp_Order_By>>;
  where?: InputMaybe<Profile_Whatsapp_Bool_Exp>;
};


export type Query_RootProfile_Whatsapp_By_PkArgs = {
  ID: Scalars['uuid']['input'];
  userID: Scalars['String']['input'];
};


export type Query_RootQna_AnswersArgs = {
  distinct_on?: InputMaybe<Array<Qna_Answers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Qna_Answers_Order_By>>;
  where?: InputMaybe<Qna_Answers_Bool_Exp>;
};


export type Query_RootQna_Answers_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Qna_Answers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Qna_Answers_Order_By>>;
  where?: InputMaybe<Qna_Answers_Bool_Exp>;
};


export type Query_RootQna_Answers_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootQna_QuestionsArgs = {
  distinct_on?: InputMaybe<Array<Qna_Questions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Qna_Questions_Order_By>>;
  where?: InputMaybe<Qna_Questions_Bool_Exp>;
};


export type Query_RootQna_Questions_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Qna_Questions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Qna_Questions_Order_By>>;
  where?: InputMaybe<Qna_Questions_Bool_Exp>;
};


export type Query_RootQna_Questions_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootReferralCodeByStoreSlugArgs = {
  slug: Scalars['String']['input'];
};


export type Query_RootReferrals_ReferralsArgs = {
  distinct_on?: InputMaybe<Array<Referrals_Referrals_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Referrals_Referrals_Order_By>>;
  where?: InputMaybe<Referrals_Referrals_Bool_Exp>;
};


export type Query_RootReferrals_Referrals_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Referrals_Referrals_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Referrals_Referrals_Order_By>>;
  where?: InputMaybe<Referrals_Referrals_Bool_Exp>;
};


export type Query_RootReferrals_Referrals_By_PkArgs = {
  userID: Scalars['String']['input'];
};


export type Query_RootReferrals_ReferrersArgs = {
  distinct_on?: InputMaybe<Array<Referrals_Referrers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Referrals_Referrers_Order_By>>;
  where?: InputMaybe<Referrals_Referrers_Bool_Exp>;
};


export type Query_RootReferrals_Referrers_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Referrals_Referrers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Referrals_Referrers_Order_By>>;
  where?: InputMaybe<Referrals_Referrers_Bool_Exp>;
};


export type Query_RootReferrals_Referrers_By_PkArgs = {
  ID: Scalars['String']['input'];
};


export type Query_RootRequests_RequestsArgs = {
  distinct_on?: InputMaybe<Array<Requests_Requests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Requests_Requests_Order_By>>;
  where?: InputMaybe<Requests_Requests_Bool_Exp>;
};


export type Query_RootRequests_Requests_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Requests_Requests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Requests_Requests_Order_By>>;
  where?: InputMaybe<Requests_Requests_Bool_Exp>;
};


export type Query_RootRequests_Requests_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootRequests_ResponsesArgs = {
  distinct_on?: InputMaybe<Array<Requests_Responses_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Requests_Responses_Order_By>>;
  where?: InputMaybe<Requests_Responses_Bool_Exp>;
};


export type Query_RootRequests_Responses_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Requests_Responses_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Requests_Responses_Order_By>>;
  where?: InputMaybe<Requests_Responses_Bool_Exp>;
};


export type Query_RootRequests_Responses_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootStoreArgs = {
  slug: Scalars['String']['input'];
};


export type Query_RootStoreCategoriesArgs = {
  storeID: Scalars['String']['input'];
};


export type Query_RootStoreViewsArgs = {
  period: Scalars['Int']['input'];
};


export type Query_RootStore_CategoriesArgs = {
  distinct_on?: InputMaybe<Array<Store_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Categories_Order_By>>;
  where?: InputMaybe<Store_Categories_Bool_Exp>;
};


export type Query_RootStore_Categories_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Categories_Order_By>>;
  where?: InputMaybe<Store_Categories_Bool_Exp>;
};


export type Query_RootStore_Categories_By_PkArgs = {
  value: Scalars['String']['input'];
};


export type Query_RootStore_ProductsArgs = {
  distinct_on?: InputMaybe<Array<Store_Products_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Products_Order_By>>;
  where?: InputMaybe<Store_Products_Bool_Exp>;
};


export type Query_RootStore_Products_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Products_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Products_Order_By>>;
  where?: InputMaybe<Store_Products_Bool_Exp>;
};


export type Query_RootStore_Products_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootStore_Store_CategoriesArgs = {
  distinct_on?: InputMaybe<Array<Store_Store_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Store_Categories_Order_By>>;
  where?: InputMaybe<Store_Store_Categories_Bool_Exp>;
};


export type Query_RootStore_Store_Categories_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Store_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Store_Categories_Order_By>>;
  where?: InputMaybe<Store_Store_Categories_Bool_Exp>;
};


export type Query_RootStore_Store_Categories_By_PkArgs = {
  category: Scalars['String']['input'];
  storeID: Scalars['uuid']['input'];
};


export type Query_RootStore_StoresArgs = {
  distinct_on?: InputMaybe<Array<Store_Stores_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Stores_Order_By>>;
  where?: InputMaybe<Store_Stores_Bool_Exp>;
};


export type Query_RootStore_Stores_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Stores_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Stores_Order_By>>;
  where?: InputMaybe<Store_Stores_Bool_Exp>;
};


export type Query_RootStore_Stores_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootStore_ThemeArgs = {
  distinct_on?: InputMaybe<Array<Store_Theme_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Theme_Order_By>>;
  where?: InputMaybe<Store_Theme_Bool_Exp>;
};


export type Query_RootStore_Theme_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Theme_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Theme_Order_By>>;
  where?: InputMaybe<Store_Theme_Bool_Exp>;
};


export type Query_RootStore_Theme_By_PkArgs = {
  ID: Scalars['Int']['input'];
};


export type Query_RootTips_TipsArgs = {
  distinct_on?: InputMaybe<Array<Tips_Tips_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Tips_Tips_Order_By>>;
  where?: InputMaybe<Tips_Tips_Bool_Exp>;
};


export type Query_RootTips_Tips_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Tips_Tips_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Tips_Tips_Order_By>>;
  where?: InputMaybe<Tips_Tips_Bool_Exp>;
};


export type Query_RootTips_Tips_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Query_RootUpdateProfileArgs = {
  fullName: Scalars['String']['input'];
  phoneNumber: Scalars['String']['input'];
};


export type Query_RootWithdrawalsArgs = {
  period?: InputMaybe<Scalars['Int']['input']>;
};

/** columns and relationships of "referrals.referrals" */
export type Referrals_Referrals = {
  __typename?: 'referrals_referrals';
  code: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  expiresAt: Scalars['timestamptz']['output'];
  percentageBips: Scalars['numeric']['output'];
  referrerID: Scalars['String']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  userID: Scalars['String']['output'];
};

/** aggregated selection of "referrals.referrals" */
export type Referrals_Referrals_Aggregate = {
  __typename?: 'referrals_referrals_aggregate';
  aggregate?: Maybe<Referrals_Referrals_Aggregate_Fields>;
  nodes: Array<Referrals_Referrals>;
};

/** aggregate fields of "referrals.referrals" */
export type Referrals_Referrals_Aggregate_Fields = {
  __typename?: 'referrals_referrals_aggregate_fields';
  avg?: Maybe<Referrals_Referrals_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Referrals_Referrals_Max_Fields>;
  min?: Maybe<Referrals_Referrals_Min_Fields>;
  stddev?: Maybe<Referrals_Referrals_Stddev_Fields>;
  stddev_pop?: Maybe<Referrals_Referrals_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Referrals_Referrals_Stddev_Samp_Fields>;
  sum?: Maybe<Referrals_Referrals_Sum_Fields>;
  var_pop?: Maybe<Referrals_Referrals_Var_Pop_Fields>;
  var_samp?: Maybe<Referrals_Referrals_Var_Samp_Fields>;
  variance?: Maybe<Referrals_Referrals_Variance_Fields>;
};


/** aggregate fields of "referrals.referrals" */
export type Referrals_Referrals_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Referrals_Referrals_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Referrals_Referrals_Avg_Fields = {
  __typename?: 'referrals_referrals_avg_fields';
  percentageBips?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "referrals.referrals". All fields are combined with a logical 'AND'. */
export type Referrals_Referrals_Bool_Exp = {
  _and?: InputMaybe<Array<Referrals_Referrals_Bool_Exp>>;
  _not?: InputMaybe<Referrals_Referrals_Bool_Exp>;
  _or?: InputMaybe<Array<Referrals_Referrals_Bool_Exp>>;
  code?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  expiresAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  percentageBips?: InputMaybe<Numeric_Comparison_Exp>;
  referrerID?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  userID?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "referrals.referrals" */
export enum Referrals_Referrals_Constraint {
  /** unique or primary key constraint on columns "userID" */
  ReferralsPkey = 'referrals_pkey'
}

/** input type for incrementing numeric columns in table "referrals.referrals" */
export type Referrals_Referrals_Inc_Input = {
  percentageBips?: InputMaybe<Scalars['numeric']['input']>;
};

/** input type for inserting data into table "referrals.referrals" */
export type Referrals_Referrals_Insert_Input = {
  code?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  percentageBips?: InputMaybe<Scalars['numeric']['input']>;
  referrerID?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Referrals_Referrals_Max_Fields = {
  __typename?: 'referrals_referrals_max_fields';
  code?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  expiresAt?: Maybe<Scalars['timestamptz']['output']>;
  percentageBips?: Maybe<Scalars['numeric']['output']>;
  referrerID?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Referrals_Referrals_Min_Fields = {
  __typename?: 'referrals_referrals_min_fields';
  code?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  expiresAt?: Maybe<Scalars['timestamptz']['output']>;
  percentageBips?: Maybe<Scalars['numeric']['output']>;
  referrerID?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userID?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "referrals.referrals" */
export type Referrals_Referrals_Mutation_Response = {
  __typename?: 'referrals_referrals_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Referrals_Referrals>;
};

/** on_conflict condition type for table "referrals.referrals" */
export type Referrals_Referrals_On_Conflict = {
  constraint: Referrals_Referrals_Constraint;
  update_columns?: Array<Referrals_Referrals_Update_Column>;
  where?: InputMaybe<Referrals_Referrals_Bool_Exp>;
};

/** Ordering options when selecting data from "referrals.referrals". */
export type Referrals_Referrals_Order_By = {
  code?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  expiresAt?: InputMaybe<Order_By>;
  percentageBips?: InputMaybe<Order_By>;
  referrerID?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userID?: InputMaybe<Order_By>;
};

/** primary key columns input for table: referrals.referrals */
export type Referrals_Referrals_Pk_Columns_Input = {
  userID: Scalars['String']['input'];
};

/** select columns of table "referrals.referrals" */
export enum Referrals_Referrals_Select_Column {
  /** column name */
  Code = 'code',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  ExpiresAt = 'expiresAt',
  /** column name */
  PercentageBips = 'percentageBips',
  /** column name */
  ReferrerId = 'referrerID',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userID'
}

/** input type for updating data in table "referrals.referrals" */
export type Referrals_Referrals_Set_Input = {
  code?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  percentageBips?: InputMaybe<Scalars['numeric']['input']>;
  referrerID?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Referrals_Referrals_Stddev_Fields = {
  __typename?: 'referrals_referrals_stddev_fields';
  percentageBips?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Referrals_Referrals_Stddev_Pop_Fields = {
  __typename?: 'referrals_referrals_stddev_pop_fields';
  percentageBips?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Referrals_Referrals_Stddev_Samp_Fields = {
  __typename?: 'referrals_referrals_stddev_samp_fields';
  percentageBips?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "referrals_referrals" */
export type Referrals_Referrals_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Referrals_Referrals_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Referrals_Referrals_Stream_Cursor_Value_Input = {
  code?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  expiresAt?: InputMaybe<Scalars['timestamptz']['input']>;
  percentageBips?: InputMaybe<Scalars['numeric']['input']>;
  referrerID?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userID?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Referrals_Referrals_Sum_Fields = {
  __typename?: 'referrals_referrals_sum_fields';
  percentageBips?: Maybe<Scalars['numeric']['output']>;
};

/** update columns of table "referrals.referrals" */
export enum Referrals_Referrals_Update_Column {
  /** column name */
  Code = 'code',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  ExpiresAt = 'expiresAt',
  /** column name */
  PercentageBips = 'percentageBips',
  /** column name */
  ReferrerId = 'referrerID',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserId = 'userID'
}

export type Referrals_Referrals_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Referrals_Referrals_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Referrals_Referrals_Set_Input>;
  /** filter the rows which have to be updated */
  where: Referrals_Referrals_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Referrals_Referrals_Var_Pop_Fields = {
  __typename?: 'referrals_referrals_var_pop_fields';
  percentageBips?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Referrals_Referrals_Var_Samp_Fields = {
  __typename?: 'referrals_referrals_var_samp_fields';
  percentageBips?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Referrals_Referrals_Variance_Fields = {
  __typename?: 'referrals_referrals_variance_fields';
  percentageBips?: Maybe<Scalars['Float']['output']>;
};

/** columns and relationships of "referrals.referrers" */
export type Referrals_Referrers = {
  __typename?: 'referrals_referrers';
  ID: Scalars['String']['output'];
  code: Scalars['String']['output'];
  createdAt: Scalars['timestamptz']['output'];
  lowercaseCode: Scalars['String']['output'];
  updatedAt: Scalars['timestamptz']['output'];
};

/** aggregated selection of "referrals.referrers" */
export type Referrals_Referrers_Aggregate = {
  __typename?: 'referrals_referrers_aggregate';
  aggregate?: Maybe<Referrals_Referrers_Aggregate_Fields>;
  nodes: Array<Referrals_Referrers>;
};

/** aggregate fields of "referrals.referrers" */
export type Referrals_Referrers_Aggregate_Fields = {
  __typename?: 'referrals_referrers_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Referrals_Referrers_Max_Fields>;
  min?: Maybe<Referrals_Referrers_Min_Fields>;
};


/** aggregate fields of "referrals.referrers" */
export type Referrals_Referrers_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Referrals_Referrers_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "referrals.referrers". All fields are combined with a logical 'AND'. */
export type Referrals_Referrers_Bool_Exp = {
  ID?: InputMaybe<String_Comparison_Exp>;
  _and?: InputMaybe<Array<Referrals_Referrers_Bool_Exp>>;
  _not?: InputMaybe<Referrals_Referrers_Bool_Exp>;
  _or?: InputMaybe<Array<Referrals_Referrers_Bool_Exp>>;
  code?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  lowercaseCode?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "referrals.referrers" */
export enum Referrals_Referrers_Constraint {
  /** unique or primary key constraint on columns "lowercaseCode" */
  ReferrersLowercaseCodeKey = 'referrers_lowercaseCode_key',
  /** unique or primary key constraint on columns "ID" */
  ReferrersPkey = 'referrers_pkey'
}

/** input type for inserting data into table "referrals.referrers" */
export type Referrals_Referrers_Insert_Input = {
  ID?: InputMaybe<Scalars['String']['input']>;
  code?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  lowercaseCode?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Referrals_Referrers_Max_Fields = {
  __typename?: 'referrals_referrers_max_fields';
  ID?: Maybe<Scalars['String']['output']>;
  code?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  lowercaseCode?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Referrals_Referrers_Min_Fields = {
  __typename?: 'referrals_referrers_min_fields';
  ID?: Maybe<Scalars['String']['output']>;
  code?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  lowercaseCode?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "referrals.referrers" */
export type Referrals_Referrers_Mutation_Response = {
  __typename?: 'referrals_referrers_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Referrals_Referrers>;
};

/** on_conflict condition type for table "referrals.referrers" */
export type Referrals_Referrers_On_Conflict = {
  constraint: Referrals_Referrers_Constraint;
  update_columns?: Array<Referrals_Referrers_Update_Column>;
  where?: InputMaybe<Referrals_Referrers_Bool_Exp>;
};

/** Ordering options when selecting data from "referrals.referrers". */
export type Referrals_Referrers_Order_By = {
  ID?: InputMaybe<Order_By>;
  code?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  lowercaseCode?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: referrals.referrers */
export type Referrals_Referrers_Pk_Columns_Input = {
  ID: Scalars['String']['input'];
};

/** select columns of table "referrals.referrers" */
export enum Referrals_Referrers_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Code = 'code',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  LowercaseCode = 'lowercaseCode',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** input type for updating data in table "referrals.referrers" */
export type Referrals_Referrers_Set_Input = {
  ID?: InputMaybe<Scalars['String']['input']>;
  code?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  lowercaseCode?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "referrals_referrers" */
export type Referrals_Referrers_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Referrals_Referrers_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Referrals_Referrers_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['String']['input']>;
  code?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  lowercaseCode?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "referrals.referrers" */
export enum Referrals_Referrers_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Code = 'code',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  LowercaseCode = 'lowercaseCode',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type Referrals_Referrers_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Referrals_Referrers_Set_Input>;
  /** filter the rows which have to be updated */
  where: Referrals_Referrers_Bool_Exp;
};

/** columns and relationships of "requests.requests" */
export type Requests_Requests = {
  __typename?: 'requests_requests';
  ID: Scalars['uuid']['output'];
  createdAt: Scalars['timestamptz']['output'];
  creatorID: Scalars['String']['output'];
  description: Scalars['String']['output'];
  fileURL?: Maybe<Scalars['String']['output']>;
  productID: Scalars['uuid']['output'];
  status: Scalars['String']['output'];
  subject: Scalars['String']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  userEmail: Scalars['String']['output'];
};

/** aggregated selection of "requests.requests" */
export type Requests_Requests_Aggregate = {
  __typename?: 'requests_requests_aggregate';
  aggregate?: Maybe<Requests_Requests_Aggregate_Fields>;
  nodes: Array<Requests_Requests>;
};

export type Requests_Requests_Aggregate_Bool_Exp = {
  count?: InputMaybe<Requests_Requests_Aggregate_Bool_Exp_Count>;
};

export type Requests_Requests_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Requests_Requests_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Requests_Requests_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "requests.requests" */
export type Requests_Requests_Aggregate_Fields = {
  __typename?: 'requests_requests_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Requests_Requests_Max_Fields>;
  min?: Maybe<Requests_Requests_Min_Fields>;
};


/** aggregate fields of "requests.requests" */
export type Requests_Requests_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Requests_Requests_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "requests.requests" */
export type Requests_Requests_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Requests_Requests_Max_Order_By>;
  min?: InputMaybe<Requests_Requests_Min_Order_By>;
};

/** input type for inserting array relation for remote table "requests.requests" */
export type Requests_Requests_Arr_Rel_Insert_Input = {
  data: Array<Requests_Requests_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Requests_Requests_On_Conflict>;
};

/** Boolean expression to filter rows from the table "requests.requests". All fields are combined with a logical 'AND'. */
export type Requests_Requests_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Requests_Requests_Bool_Exp>>;
  _not?: InputMaybe<Requests_Requests_Bool_Exp>;
  _or?: InputMaybe<Array<Requests_Requests_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  description?: InputMaybe<String_Comparison_Exp>;
  fileURL?: InputMaybe<String_Comparison_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  status?: InputMaybe<String_Comparison_Exp>;
  subject?: InputMaybe<String_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  userEmail?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "requests.requests" */
export enum Requests_Requests_Constraint {
  /** unique or primary key constraint on columns "ID" */
  RequestsPkey = 'requests_pkey'
}

/** input type for inserting data into table "requests.requests" */
export type Requests_Requests_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  fileURL?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  subject?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Requests_Requests_Max_Fields = {
  __typename?: 'requests_requests_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  fileURL?: Maybe<Scalars['String']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  subject?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userEmail?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "requests.requests" */
export type Requests_Requests_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  fileURL?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  subject?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Requests_Requests_Min_Fields = {
  __typename?: 'requests_requests_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  fileURL?: Maybe<Scalars['String']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  subject?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userEmail?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "requests.requests" */
export type Requests_Requests_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  fileURL?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  subject?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "requests.requests" */
export type Requests_Requests_Mutation_Response = {
  __typename?: 'requests_requests_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Requests_Requests>;
};

/** on_conflict condition type for table "requests.requests" */
export type Requests_Requests_On_Conflict = {
  constraint: Requests_Requests_Constraint;
  update_columns?: Array<Requests_Requests_Update_Column>;
  where?: InputMaybe<Requests_Requests_Bool_Exp>;
};

/** Ordering options when selecting data from "requests.requests". */
export type Requests_Requests_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  fileURL?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  subject?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
};

/** primary key columns input for table: requests.requests */
export type Requests_Requests_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "requests.requests" */
export enum Requests_Requests_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Description = 'description',
  /** column name */
  FileUrl = 'fileURL',
  /** column name */
  ProductId = 'productID',
  /** column name */
  Status = 'status',
  /** column name */
  Subject = 'subject',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserEmail = 'userEmail'
}

/** input type for updating data in table "requests.requests" */
export type Requests_Requests_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  fileURL?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  subject?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "requests_requests" */
export type Requests_Requests_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Requests_Requests_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Requests_Requests_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  fileURL?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
  subject?: InputMaybe<Scalars['String']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "requests.requests" */
export enum Requests_Requests_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Description = 'description',
  /** column name */
  FileUrl = 'fileURL',
  /** column name */
  ProductId = 'productID',
  /** column name */
  Status = 'status',
  /** column name */
  Subject = 'subject',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserEmail = 'userEmail'
}

export type Requests_Requests_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Requests_Requests_Set_Input>;
  /** filter the rows which have to be updated */
  where: Requests_Requests_Bool_Exp;
};

/** columns and relationships of "requests.responses" */
export type Requests_Responses = {
  __typename?: 'requests_responses';
  ID: Scalars['uuid']['output'];
  createdAt: Scalars['timestamptz']['output'];
  description: Scalars['String']['output'];
  fileURL?: Maybe<Scalars['String']['output']>;
  requestID: Scalars['uuid']['output'];
  updatedAt: Scalars['timestamptz']['output'];
};

/** aggregated selection of "requests.responses" */
export type Requests_Responses_Aggregate = {
  __typename?: 'requests_responses_aggregate';
  aggregate?: Maybe<Requests_Responses_Aggregate_Fields>;
  nodes: Array<Requests_Responses>;
};

/** aggregate fields of "requests.responses" */
export type Requests_Responses_Aggregate_Fields = {
  __typename?: 'requests_responses_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Requests_Responses_Max_Fields>;
  min?: Maybe<Requests_Responses_Min_Fields>;
};


/** aggregate fields of "requests.responses" */
export type Requests_Responses_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Requests_Responses_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "requests.responses". All fields are combined with a logical 'AND'. */
export type Requests_Responses_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Requests_Responses_Bool_Exp>>;
  _not?: InputMaybe<Requests_Responses_Bool_Exp>;
  _or?: InputMaybe<Array<Requests_Responses_Bool_Exp>>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  description?: InputMaybe<String_Comparison_Exp>;
  fileURL?: InputMaybe<String_Comparison_Exp>;
  requestID?: InputMaybe<Uuid_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "requests.responses" */
export enum Requests_Responses_Constraint {
  /** unique or primary key constraint on columns "ID" */
  ResponsesPkey = 'responses_pkey'
}

/** input type for inserting data into table "requests.responses" */
export type Requests_Responses_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  fileURL?: InputMaybe<Scalars['String']['input']>;
  requestID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Requests_Responses_Max_Fields = {
  __typename?: 'requests_responses_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  fileURL?: Maybe<Scalars['String']['output']>;
  requestID?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Requests_Responses_Min_Fields = {
  __typename?: 'requests_responses_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  fileURL?: Maybe<Scalars['String']['output']>;
  requestID?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "requests.responses" */
export type Requests_Responses_Mutation_Response = {
  __typename?: 'requests_responses_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Requests_Responses>;
};

/** on_conflict condition type for table "requests.responses" */
export type Requests_Responses_On_Conflict = {
  constraint: Requests_Responses_Constraint;
  update_columns?: Array<Requests_Responses_Update_Column>;
  where?: InputMaybe<Requests_Responses_Bool_Exp>;
};

/** Ordering options when selecting data from "requests.responses". */
export type Requests_Responses_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  fileURL?: InputMaybe<Order_By>;
  requestID?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: requests.responses */
export type Requests_Responses_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "requests.responses" */
export enum Requests_Responses_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Description = 'description',
  /** column name */
  FileUrl = 'fileURL',
  /** column name */
  RequestId = 'requestID',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** input type for updating data in table "requests.responses" */
export type Requests_Responses_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  fileURL?: InputMaybe<Scalars['String']['input']>;
  requestID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** Streaming cursor of the table "requests_responses" */
export type Requests_Responses_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Requests_Responses_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Requests_Responses_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  fileURL?: InputMaybe<Scalars['String']['input']>;
  requestID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** update columns of table "requests.responses" */
export enum Requests_Responses_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Description = 'description',
  /** column name */
  FileUrl = 'fileURL',
  /** column name */
  RequestId = 'requestID',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type Requests_Responses_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Requests_Responses_Set_Input>;
  /** filter the rows which have to be updated */
  where: Requests_Responses_Bool_Exp;
};

/** columns and relationships of "store.categories" */
export type Store_Categories = {
  __typename?: 'store_categories';
  display_value: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

/** aggregated selection of "store.categories" */
export type Store_Categories_Aggregate = {
  __typename?: 'store_categories_aggregate';
  aggregate?: Maybe<Store_Categories_Aggregate_Fields>;
  nodes: Array<Store_Categories>;
};

/** aggregate fields of "store.categories" */
export type Store_Categories_Aggregate_Fields = {
  __typename?: 'store_categories_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Store_Categories_Max_Fields>;
  min?: Maybe<Store_Categories_Min_Fields>;
};


/** aggregate fields of "store.categories" */
export type Store_Categories_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Store_Categories_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean expression to filter rows from the table "store.categories". All fields are combined with a logical 'AND'. */
export type Store_Categories_Bool_Exp = {
  _and?: InputMaybe<Array<Store_Categories_Bool_Exp>>;
  _not?: InputMaybe<Store_Categories_Bool_Exp>;
  _or?: InputMaybe<Array<Store_Categories_Bool_Exp>>;
  display_value?: InputMaybe<String_Comparison_Exp>;
  value?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "store.categories" */
export enum Store_Categories_Constraint {
  /** unique or primary key constraint on columns "value" */
  CategoriesPkey = 'categories_pkey',
  /** unique or primary key constraint on columns "value" */
  CategoriesValueKey = 'categories_value_key'
}

/** input type for inserting data into table "store.categories" */
export type Store_Categories_Insert_Input = {
  display_value?: InputMaybe<Scalars['String']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Store_Categories_Max_Fields = {
  __typename?: 'store_categories_max_fields';
  display_value?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

/** aggregate min on columns */
export type Store_Categories_Min_Fields = {
  __typename?: 'store_categories_min_fields';
  display_value?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

/** response of any mutation on the table "store.categories" */
export type Store_Categories_Mutation_Response = {
  __typename?: 'store_categories_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Store_Categories>;
};

/** on_conflict condition type for table "store.categories" */
export type Store_Categories_On_Conflict = {
  constraint: Store_Categories_Constraint;
  update_columns?: Array<Store_Categories_Update_Column>;
  where?: InputMaybe<Store_Categories_Bool_Exp>;
};

/** Ordering options when selecting data from "store.categories". */
export type Store_Categories_Order_By = {
  display_value?: InputMaybe<Order_By>;
  value?: InputMaybe<Order_By>;
};

/** primary key columns input for table: store.categories */
export type Store_Categories_Pk_Columns_Input = {
  value: Scalars['String']['input'];
};

/** select columns of table "store.categories" */
export enum Store_Categories_Select_Column {
  /** column name */
  DisplayValue = 'display_value',
  /** column name */
  Value = 'value'
}

/** input type for updating data in table "store.categories" */
export type Store_Categories_Set_Input = {
  display_value?: InputMaybe<Scalars['String']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** Streaming cursor of the table "store_categories" */
export type Store_Categories_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Store_Categories_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Store_Categories_Stream_Cursor_Value_Input = {
  display_value?: InputMaybe<Scalars['String']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/** update columns of table "store.categories" */
export enum Store_Categories_Update_Column {
  /** column name */
  DisplayValue = 'display_value',
  /** column name */
  Value = 'value'
}

export type Store_Categories_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Store_Categories_Set_Input>;
  /** filter the rows which have to be updated */
  where: Store_Categories_Bool_Exp;
};

/** columns and relationships of "store.products" */
export type Store_Products = {
  __typename?: 'store_products';
  ID: Scalars['uuid']['output'];
  /** An object relationship */
  availability?: Maybe<Calendar_Availability>;
  /** An array relationship */
  bookings: Array<Calendar_Bookings>;
  /** An aggregate relationship */
  bookings_aggregate: Calendar_Bookings_Aggregate;
  /** An object relationship */
  campaign?: Maybe<Fundraising_Campaigns>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  ctaEnabled: Scalars['Boolean']['output'];
  ctaText?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['jsonb']['output']>;
  /** An object relationship */
  detail?: Maybe<Link_Details>;
  discount?: Maybe<Scalars['numeric']['output']>;
  /** An object relationship */
  exception?: Maybe<Calendar_Exceptions>;
  imageURLs: Scalars['_text']['output'];
  index: Scalars['Int']['output'];
  metadata?: Maybe<Scalars['jsonb']['output']>;
  name: Scalars['String']['output'];
  /** An array relationship */
  orders: Array<Payments_Orders>;
  /** An aggregate relationship */
  orders_aggregate: Payments_Orders_Aggregate;
  /** An array relationship */
  pay_per_view_contents: Array<Content_Pay_Per_View_Content>;
  /** An aggregate relationship */
  pay_per_view_contents_aggregate: Content_Pay_Per_View_Content_Aggregate;
  price?: Maybe<Scalars['numeric']['output']>;
  /** An array relationship */
  product_views: Array<Analytics_Product_Views>;
  /** An aggregate relationship */
  product_views_aggregate: Analytics_Product_Views_Aggregate;
  publishedAt?: Maybe<Scalars['timestamptz']['output']>;
  /** An array relationship */
  questions: Array<Qna_Questions>;
  /** An aggregate relationship */
  questions_aggregate: Qna_Questions_Aggregate;
  /** An array relationship */
  requests: Array<Requests_Requests>;
  /** An aggregate relationship */
  requests_aggregate: Requests_Requests_Aggregate;
  shortDescription?: Maybe<Scalars['String']['output']>;
  status: Scalars['product_status']['output'];
  /** An object relationship */
  store: Store_Stores;
  storeID: Scalars['uuid']['output'];
  /** An object relationship */
  tip?: Maybe<Tips_Tips>;
  /** An array relationship */
  tips: Array<Tips_Tips>;
  /** An aggregate relationship */
  tips_aggregate: Tips_Tips_Aggregate;
  type?: Maybe<Scalars['product_type']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsBookingsArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Bookings_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Bookings_Order_By>>;
  where?: InputMaybe<Calendar_Bookings_Bool_Exp>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsBookings_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Bookings_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Bookings_Order_By>>;
  where?: InputMaybe<Calendar_Bookings_Bool_Exp>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsDescriptionArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsMetadataArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsOrdersArgs = {
  distinct_on?: InputMaybe<Array<Payments_Orders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Orders_Order_By>>;
  where?: InputMaybe<Payments_Orders_Bool_Exp>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsOrders_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Payments_Orders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Orders_Order_By>>;
  where?: InputMaybe<Payments_Orders_Bool_Exp>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsPay_Per_View_ContentsArgs = {
  distinct_on?: InputMaybe<Array<Content_Pay_Per_View_Content_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Pay_Per_View_Content_Order_By>>;
  where?: InputMaybe<Content_Pay_Per_View_Content_Bool_Exp>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsPay_Per_View_Contents_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Content_Pay_Per_View_Content_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Pay_Per_View_Content_Order_By>>;
  where?: InputMaybe<Content_Pay_Per_View_Content_Bool_Exp>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsProduct_ViewsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Views_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Views_Order_By>>;
  where?: InputMaybe<Analytics_Product_Views_Bool_Exp>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsProduct_Views_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Views_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Views_Order_By>>;
  where?: InputMaybe<Analytics_Product_Views_Bool_Exp>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsQuestionsArgs = {
  distinct_on?: InputMaybe<Array<Qna_Questions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Qna_Questions_Order_By>>;
  where?: InputMaybe<Qna_Questions_Bool_Exp>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsQuestions_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Qna_Questions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Qna_Questions_Order_By>>;
  where?: InputMaybe<Qna_Questions_Bool_Exp>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsRequestsArgs = {
  distinct_on?: InputMaybe<Array<Requests_Requests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Requests_Requests_Order_By>>;
  where?: InputMaybe<Requests_Requests_Bool_Exp>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsRequests_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Requests_Requests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Requests_Requests_Order_By>>;
  where?: InputMaybe<Requests_Requests_Bool_Exp>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsTipsArgs = {
  distinct_on?: InputMaybe<Array<Tips_Tips_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Tips_Tips_Order_By>>;
  where?: InputMaybe<Tips_Tips_Bool_Exp>;
};


/** columns and relationships of "store.products" */
export type Store_ProductsTips_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Tips_Tips_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Tips_Tips_Order_By>>;
  where?: InputMaybe<Tips_Tips_Bool_Exp>;
};

/** aggregated selection of "store.products" */
export type Store_Products_Aggregate = {
  __typename?: 'store_products_aggregate';
  aggregate?: Maybe<Store_Products_Aggregate_Fields>;
  nodes: Array<Store_Products>;
};

export type Store_Products_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Store_Products_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Store_Products_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Store_Products_Aggregate_Bool_Exp_Count>;
};

export type Store_Products_Aggregate_Bool_Exp_Bool_And = {
  arguments: Store_Products_Select_Column_Store_Products_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Store_Products_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Store_Products_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Store_Products_Select_Column_Store_Products_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Store_Products_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Store_Products_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Store_Products_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Store_Products_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "store.products" */
export type Store_Products_Aggregate_Fields = {
  __typename?: 'store_products_aggregate_fields';
  avg?: Maybe<Store_Products_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Store_Products_Max_Fields>;
  min?: Maybe<Store_Products_Min_Fields>;
  stddev?: Maybe<Store_Products_Stddev_Fields>;
  stddev_pop?: Maybe<Store_Products_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Store_Products_Stddev_Samp_Fields>;
  sum?: Maybe<Store_Products_Sum_Fields>;
  var_pop?: Maybe<Store_Products_Var_Pop_Fields>;
  var_samp?: Maybe<Store_Products_Var_Samp_Fields>;
  variance?: Maybe<Store_Products_Variance_Fields>;
};


/** aggregate fields of "store.products" */
export type Store_Products_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Store_Products_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "store.products" */
export type Store_Products_Aggregate_Order_By = {
  avg?: InputMaybe<Store_Products_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Store_Products_Max_Order_By>;
  min?: InputMaybe<Store_Products_Min_Order_By>;
  stddev?: InputMaybe<Store_Products_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Store_Products_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Store_Products_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Store_Products_Sum_Order_By>;
  var_pop?: InputMaybe<Store_Products_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Store_Products_Var_Samp_Order_By>;
  variance?: InputMaybe<Store_Products_Variance_Order_By>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Store_Products_Append_Input = {
  description?: InputMaybe<Scalars['jsonb']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
};

/** input type for inserting array relation for remote table "store.products" */
export type Store_Products_Arr_Rel_Insert_Input = {
  data: Array<Store_Products_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Store_Products_On_Conflict>;
};

/** aggregate avg on columns */
export type Store_Products_Avg_Fields = {
  __typename?: 'store_products_avg_fields';
  discount?: Maybe<Scalars['Float']['output']>;
  index?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "store.products" */
export type Store_Products_Avg_Order_By = {
  discount?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  price?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "store.products". All fields are combined with a logical 'AND'. */
export type Store_Products_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Store_Products_Bool_Exp>>;
  _not?: InputMaybe<Store_Products_Bool_Exp>;
  _or?: InputMaybe<Array<Store_Products_Bool_Exp>>;
  availability?: InputMaybe<Calendar_Availability_Bool_Exp>;
  bookings?: InputMaybe<Calendar_Bookings_Bool_Exp>;
  bookings_aggregate?: InputMaybe<Calendar_Bookings_Aggregate_Bool_Exp>;
  campaign?: InputMaybe<Fundraising_Campaigns_Bool_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  ctaEnabled?: InputMaybe<Boolean_Comparison_Exp>;
  ctaText?: InputMaybe<String_Comparison_Exp>;
  description?: InputMaybe<Jsonb_Comparison_Exp>;
  detail?: InputMaybe<Link_Details_Bool_Exp>;
  discount?: InputMaybe<Numeric_Comparison_Exp>;
  exception?: InputMaybe<Calendar_Exceptions_Bool_Exp>;
  imageURLs?: InputMaybe<_Text_Comparison_Exp>;
  index?: InputMaybe<Int_Comparison_Exp>;
  metadata?: InputMaybe<Jsonb_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  orders?: InputMaybe<Payments_Orders_Bool_Exp>;
  orders_aggregate?: InputMaybe<Payments_Orders_Aggregate_Bool_Exp>;
  pay_per_view_contents?: InputMaybe<Content_Pay_Per_View_Content_Bool_Exp>;
  pay_per_view_contents_aggregate?: InputMaybe<Content_Pay_Per_View_Content_Aggregate_Bool_Exp>;
  price?: InputMaybe<Numeric_Comparison_Exp>;
  product_views?: InputMaybe<Analytics_Product_Views_Bool_Exp>;
  product_views_aggregate?: InputMaybe<Analytics_Product_Views_Aggregate_Bool_Exp>;
  publishedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  questions?: InputMaybe<Qna_Questions_Bool_Exp>;
  questions_aggregate?: InputMaybe<Qna_Questions_Aggregate_Bool_Exp>;
  requests?: InputMaybe<Requests_Requests_Bool_Exp>;
  requests_aggregate?: InputMaybe<Requests_Requests_Aggregate_Bool_Exp>;
  shortDescription?: InputMaybe<String_Comparison_Exp>;
  status?: InputMaybe<Product_Status_Comparison_Exp>;
  store?: InputMaybe<Store_Stores_Bool_Exp>;
  storeID?: InputMaybe<Uuid_Comparison_Exp>;
  tip?: InputMaybe<Tips_Tips_Bool_Exp>;
  tips?: InputMaybe<Tips_Tips_Bool_Exp>;
  tips_aggregate?: InputMaybe<Tips_Tips_Aggregate_Bool_Exp>;
  type?: InputMaybe<Product_Type_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "store.products" */
export enum Store_Products_Constraint {
  /** unique or primary key constraint on columns "ID" */
  ProductsPkey = 'products_pkey'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Store_Products_Delete_At_Path_Input = {
  description?: InputMaybe<Array<Scalars['String']['input']>>;
  metadata?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Store_Products_Delete_Elem_Input = {
  description?: InputMaybe<Scalars['Int']['input']>;
  metadata?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Store_Products_Delete_Key_Input = {
  description?: InputMaybe<Scalars['String']['input']>;
  metadata?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "store.products" */
export type Store_Products_Inc_Input = {
  discount?: InputMaybe<Scalars['numeric']['input']>;
  index?: InputMaybe<Scalars['Int']['input']>;
  price?: InputMaybe<Scalars['numeric']['input']>;
};

/** input type for inserting data into table "store.products" */
export type Store_Products_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  availability?: InputMaybe<Calendar_Availability_Obj_Rel_Insert_Input>;
  bookings?: InputMaybe<Calendar_Bookings_Arr_Rel_Insert_Input>;
  campaign?: InputMaybe<Fundraising_Campaigns_Obj_Rel_Insert_Input>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  ctaEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  ctaText?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['jsonb']['input']>;
  detail?: InputMaybe<Link_Details_Obj_Rel_Insert_Input>;
  discount?: InputMaybe<Scalars['numeric']['input']>;
  exception?: InputMaybe<Calendar_Exceptions_Obj_Rel_Insert_Input>;
  imageURLs?: InputMaybe<Scalars['_text']['input']>;
  index?: InputMaybe<Scalars['Int']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  orders?: InputMaybe<Payments_Orders_Arr_Rel_Insert_Input>;
  pay_per_view_contents?: InputMaybe<Content_Pay_Per_View_Content_Arr_Rel_Insert_Input>;
  price?: InputMaybe<Scalars['numeric']['input']>;
  product_views?: InputMaybe<Analytics_Product_Views_Arr_Rel_Insert_Input>;
  publishedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  questions?: InputMaybe<Qna_Questions_Arr_Rel_Insert_Input>;
  requests?: InputMaybe<Requests_Requests_Arr_Rel_Insert_Input>;
  shortDescription?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['product_status']['input']>;
  store?: InputMaybe<Store_Stores_Obj_Rel_Insert_Input>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
  tip?: InputMaybe<Tips_Tips_Obj_Rel_Insert_Input>;
  tips?: InputMaybe<Tips_Tips_Arr_Rel_Insert_Input>;
  type?: InputMaybe<Scalars['product_type']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Store_Products_Max_Fields = {
  __typename?: 'store_products_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  ctaText?: Maybe<Scalars['String']['output']>;
  discount?: Maybe<Scalars['numeric']['output']>;
  index?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['numeric']['output']>;
  publishedAt?: Maybe<Scalars['timestamptz']['output']>;
  shortDescription?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['product_status']['output']>;
  storeID?: Maybe<Scalars['uuid']['output']>;
  type?: Maybe<Scalars['product_type']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by max() on columns of table "store.products" */
export type Store_Products_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  ctaText?: InputMaybe<Order_By>;
  discount?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  price?: InputMaybe<Order_By>;
  publishedAt?: InputMaybe<Order_By>;
  shortDescription?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  storeID?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Store_Products_Min_Fields = {
  __typename?: 'store_products_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  ctaText?: Maybe<Scalars['String']['output']>;
  discount?: Maybe<Scalars['numeric']['output']>;
  index?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['numeric']['output']>;
  publishedAt?: Maybe<Scalars['timestamptz']['output']>;
  shortDescription?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['product_status']['output']>;
  storeID?: Maybe<Scalars['uuid']['output']>;
  type?: Maybe<Scalars['product_type']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by min() on columns of table "store.products" */
export type Store_Products_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  ctaText?: InputMaybe<Order_By>;
  discount?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  price?: InputMaybe<Order_By>;
  publishedAt?: InputMaybe<Order_By>;
  shortDescription?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  storeID?: InputMaybe<Order_By>;
  type?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "store.products" */
export type Store_Products_Mutation_Response = {
  __typename?: 'store_products_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Store_Products>;
};

/** input type for inserting object relation for remote table "store.products" */
export type Store_Products_Obj_Rel_Insert_Input = {
  data: Store_Products_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Store_Products_On_Conflict>;
};

/** on_conflict condition type for table "store.products" */
export type Store_Products_On_Conflict = {
  constraint: Store_Products_Constraint;
  update_columns?: Array<Store_Products_Update_Column>;
  where?: InputMaybe<Store_Products_Bool_Exp>;
};

/** Ordering options when selecting data from "store.products". */
export type Store_Products_Order_By = {
  ID?: InputMaybe<Order_By>;
  availability?: InputMaybe<Calendar_Availability_Order_By>;
  bookings_aggregate?: InputMaybe<Calendar_Bookings_Aggregate_Order_By>;
  campaign?: InputMaybe<Fundraising_Campaigns_Order_By>;
  createdAt?: InputMaybe<Order_By>;
  ctaEnabled?: InputMaybe<Order_By>;
  ctaText?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  detail?: InputMaybe<Link_Details_Order_By>;
  discount?: InputMaybe<Order_By>;
  exception?: InputMaybe<Calendar_Exceptions_Order_By>;
  imageURLs?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  metadata?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  orders_aggregate?: InputMaybe<Payments_Orders_Aggregate_Order_By>;
  pay_per_view_contents_aggregate?: InputMaybe<Content_Pay_Per_View_Content_Aggregate_Order_By>;
  price?: InputMaybe<Order_By>;
  product_views_aggregate?: InputMaybe<Analytics_Product_Views_Aggregate_Order_By>;
  publishedAt?: InputMaybe<Order_By>;
  questions_aggregate?: InputMaybe<Qna_Questions_Aggregate_Order_By>;
  requests_aggregate?: InputMaybe<Requests_Requests_Aggregate_Order_By>;
  shortDescription?: InputMaybe<Order_By>;
  status?: InputMaybe<Order_By>;
  store?: InputMaybe<Store_Stores_Order_By>;
  storeID?: InputMaybe<Order_By>;
  tip?: InputMaybe<Tips_Tips_Order_By>;
  tips_aggregate?: InputMaybe<Tips_Tips_Aggregate_Order_By>;
  type?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: store.products */
export type Store_Products_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Store_Products_Prepend_Input = {
  description?: InputMaybe<Scalars['jsonb']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "store.products" */
export enum Store_Products_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CtaEnabled = 'ctaEnabled',
  /** column name */
  CtaText = 'ctaText',
  /** column name */
  Description = 'description',
  /** column name */
  Discount = 'discount',
  /** column name */
  ImageUrLs = 'imageURLs',
  /** column name */
  Index = 'index',
  /** column name */
  Metadata = 'metadata',
  /** column name */
  Name = 'name',
  /** column name */
  Price = 'price',
  /** column name */
  PublishedAt = 'publishedAt',
  /** column name */
  ShortDescription = 'shortDescription',
  /** column name */
  Status = 'status',
  /** column name */
  StoreId = 'storeID',
  /** column name */
  Type = 'type',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** select "store_products_aggregate_bool_exp_bool_and_arguments_columns" columns of table "store.products" */
export enum Store_Products_Select_Column_Store_Products_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  CtaEnabled = 'ctaEnabled'
}

/** select "store_products_aggregate_bool_exp_bool_or_arguments_columns" columns of table "store.products" */
export enum Store_Products_Select_Column_Store_Products_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  CtaEnabled = 'ctaEnabled'
}

/** input type for updating data in table "store.products" */
export type Store_Products_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  ctaEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  ctaText?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['jsonb']['input']>;
  discount?: InputMaybe<Scalars['numeric']['input']>;
  imageURLs?: InputMaybe<Scalars['_text']['input']>;
  index?: InputMaybe<Scalars['Int']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['numeric']['input']>;
  publishedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  shortDescription?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['product_status']['input']>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
  type?: InputMaybe<Scalars['product_type']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Store_Products_Stddev_Fields = {
  __typename?: 'store_products_stddev_fields';
  discount?: Maybe<Scalars['Float']['output']>;
  index?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "store.products" */
export type Store_Products_Stddev_Order_By = {
  discount?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  price?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Store_Products_Stddev_Pop_Fields = {
  __typename?: 'store_products_stddev_pop_fields';
  discount?: Maybe<Scalars['Float']['output']>;
  index?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "store.products" */
export type Store_Products_Stddev_Pop_Order_By = {
  discount?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  price?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Store_Products_Stddev_Samp_Fields = {
  __typename?: 'store_products_stddev_samp_fields';
  discount?: Maybe<Scalars['Float']['output']>;
  index?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "store.products" */
export type Store_Products_Stddev_Samp_Order_By = {
  discount?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  price?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "store_products" */
export type Store_Products_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Store_Products_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Store_Products_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  ctaEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  ctaText?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['jsonb']['input']>;
  discount?: InputMaybe<Scalars['numeric']['input']>;
  imageURLs?: InputMaybe<Scalars['_text']['input']>;
  index?: InputMaybe<Scalars['Int']['input']>;
  metadata?: InputMaybe<Scalars['jsonb']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['numeric']['input']>;
  publishedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  shortDescription?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['product_status']['input']>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
  type?: InputMaybe<Scalars['product_type']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Store_Products_Sum_Fields = {
  __typename?: 'store_products_sum_fields';
  discount?: Maybe<Scalars['numeric']['output']>;
  index?: Maybe<Scalars['Int']['output']>;
  price?: Maybe<Scalars['numeric']['output']>;
};

/** order by sum() on columns of table "store.products" */
export type Store_Products_Sum_Order_By = {
  discount?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  price?: InputMaybe<Order_By>;
};

/** update columns of table "store.products" */
export enum Store_Products_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CtaEnabled = 'ctaEnabled',
  /** column name */
  CtaText = 'ctaText',
  /** column name */
  Description = 'description',
  /** column name */
  Discount = 'discount',
  /** column name */
  ImageUrLs = 'imageURLs',
  /** column name */
  Index = 'index',
  /** column name */
  Metadata = 'metadata',
  /** column name */
  Name = 'name',
  /** column name */
  Price = 'price',
  /** column name */
  PublishedAt = 'publishedAt',
  /** column name */
  ShortDescription = 'shortDescription',
  /** column name */
  Status = 'status',
  /** column name */
  StoreId = 'storeID',
  /** column name */
  Type = 'type',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type Store_Products_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Store_Products_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Store_Products_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Store_Products_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Store_Products_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Store_Products_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Store_Products_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Store_Products_Set_Input>;
  /** filter the rows which have to be updated */
  where: Store_Products_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Store_Products_Var_Pop_Fields = {
  __typename?: 'store_products_var_pop_fields';
  discount?: Maybe<Scalars['Float']['output']>;
  index?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "store.products" */
export type Store_Products_Var_Pop_Order_By = {
  discount?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  price?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Store_Products_Var_Samp_Fields = {
  __typename?: 'store_products_var_samp_fields';
  discount?: Maybe<Scalars['Float']['output']>;
  index?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "store.products" */
export type Store_Products_Var_Samp_Order_By = {
  discount?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  price?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Store_Products_Variance_Fields = {
  __typename?: 'store_products_variance_fields';
  discount?: Maybe<Scalars['Float']['output']>;
  index?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "store.products" */
export type Store_Products_Variance_Order_By = {
  discount?: InputMaybe<Order_By>;
  index?: InputMaybe<Order_By>;
  price?: InputMaybe<Order_By>;
};

/** columns and relationships of "store.store_categories" */
export type Store_Store_Categories = {
  __typename?: 'store_store_categories';
  category: Scalars['String']['output'];
  storeID: Scalars['uuid']['output'];
};

/** aggregated selection of "store.store_categories" */
export type Store_Store_Categories_Aggregate = {
  __typename?: 'store_store_categories_aggregate';
  aggregate?: Maybe<Store_Store_Categories_Aggregate_Fields>;
  nodes: Array<Store_Store_Categories>;
};

export type Store_Store_Categories_Aggregate_Bool_Exp = {
  count?: InputMaybe<Store_Store_Categories_Aggregate_Bool_Exp_Count>;
};

export type Store_Store_Categories_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Store_Store_Categories_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Store_Store_Categories_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "store.store_categories" */
export type Store_Store_Categories_Aggregate_Fields = {
  __typename?: 'store_store_categories_aggregate_fields';
  count: Scalars['Int']['output'];
  max?: Maybe<Store_Store_Categories_Max_Fields>;
  min?: Maybe<Store_Store_Categories_Min_Fields>;
};


/** aggregate fields of "store.store_categories" */
export type Store_Store_Categories_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Store_Store_Categories_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "store.store_categories" */
export type Store_Store_Categories_Aggregate_Order_By = {
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Store_Store_Categories_Max_Order_By>;
  min?: InputMaybe<Store_Store_Categories_Min_Order_By>;
};

/** input type for inserting array relation for remote table "store.store_categories" */
export type Store_Store_Categories_Arr_Rel_Insert_Input = {
  data: Array<Store_Store_Categories_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Store_Store_Categories_On_Conflict>;
};

/** Boolean expression to filter rows from the table "store.store_categories". All fields are combined with a logical 'AND'. */
export type Store_Store_Categories_Bool_Exp = {
  _and?: InputMaybe<Array<Store_Store_Categories_Bool_Exp>>;
  _not?: InputMaybe<Store_Store_Categories_Bool_Exp>;
  _or?: InputMaybe<Array<Store_Store_Categories_Bool_Exp>>;
  category?: InputMaybe<String_Comparison_Exp>;
  storeID?: InputMaybe<Uuid_Comparison_Exp>;
};

/** unique or primary key constraints on table "store.store_categories" */
export enum Store_Store_Categories_Constraint {
  /** unique or primary key constraint on columns "storeID", "category" */
  StoreCategoriesPkey = 'store_categories_pkey'
}

/** input type for inserting data into table "store.store_categories" */
export type Store_Store_Categories_Insert_Input = {
  category?: InputMaybe<Scalars['String']['input']>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
};

/** aggregate max on columns */
export type Store_Store_Categories_Max_Fields = {
  __typename?: 'store_store_categories_max_fields';
  category?: Maybe<Scalars['String']['output']>;
  storeID?: Maybe<Scalars['uuid']['output']>;
};

/** order by max() on columns of table "store.store_categories" */
export type Store_Store_Categories_Max_Order_By = {
  category?: InputMaybe<Order_By>;
  storeID?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Store_Store_Categories_Min_Fields = {
  __typename?: 'store_store_categories_min_fields';
  category?: Maybe<Scalars['String']['output']>;
  storeID?: Maybe<Scalars['uuid']['output']>;
};

/** order by min() on columns of table "store.store_categories" */
export type Store_Store_Categories_Min_Order_By = {
  category?: InputMaybe<Order_By>;
  storeID?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "store.store_categories" */
export type Store_Store_Categories_Mutation_Response = {
  __typename?: 'store_store_categories_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Store_Store_Categories>;
};

/** on_conflict condition type for table "store.store_categories" */
export type Store_Store_Categories_On_Conflict = {
  constraint: Store_Store_Categories_Constraint;
  update_columns?: Array<Store_Store_Categories_Update_Column>;
  where?: InputMaybe<Store_Store_Categories_Bool_Exp>;
};

/** Ordering options when selecting data from "store.store_categories". */
export type Store_Store_Categories_Order_By = {
  category?: InputMaybe<Order_By>;
  storeID?: InputMaybe<Order_By>;
};

/** primary key columns input for table: store.store_categories */
export type Store_Store_Categories_Pk_Columns_Input = {
  category: Scalars['String']['input'];
  storeID: Scalars['uuid']['input'];
};

/** select columns of table "store.store_categories" */
export enum Store_Store_Categories_Select_Column {
  /** column name */
  Category = 'category',
  /** column name */
  StoreId = 'storeID'
}

/** input type for updating data in table "store.store_categories" */
export type Store_Store_Categories_Set_Input = {
  category?: InputMaybe<Scalars['String']['input']>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
};

/** Streaming cursor of the table "store_store_categories" */
export type Store_Store_Categories_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Store_Store_Categories_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Store_Store_Categories_Stream_Cursor_Value_Input = {
  category?: InputMaybe<Scalars['String']['input']>;
  storeID?: InputMaybe<Scalars['uuid']['input']>;
};

/** update columns of table "store.store_categories" */
export enum Store_Store_Categories_Update_Column {
  /** column name */
  Category = 'category',
  /** column name */
  StoreId = 'storeID'
}

export type Store_Store_Categories_Updates = {
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Store_Store_Categories_Set_Input>;
  /** filter the rows which have to be updated */
  where: Store_Store_Categories_Bool_Exp;
};

/** columns and relationships of "store.stores" */
export type Store_Stores = {
  __typename?: 'store_stores';
  ID: Scalars['uuid']['output'];
  categories?: Maybe<Scalars['String']['output']>;
  /** An array relationship */
  course_details: Array<Content_Course_Details>;
  /** An aggregate relationship */
  course_details_aggregate: Content_Course_Details_Aggregate;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  /** An array relationship */
  products: Array<Store_Products>;
  /** An aggregate relationship */
  products_aggregate: Store_Products_Aggregate;
  settings?: Maybe<Scalars['jsonb']['output']>;
  slug: Scalars['String']['output'];
  /** An array relationship */
  store_categories: Array<Store_Store_Categories>;
  /** An aggregate relationship */
  store_categories_aggregate: Store_Store_Categories_Aggregate;
  /** An array relationship */
  store_metrics: Array<Analytics_Store_Metrics>;
  /** An aggregate relationship */
  store_metrics_aggregate: Analytics_Store_Metrics_Aggregate;
  /** An array relationship */
  store_views: Array<Analytics_Store_Views>;
  /** An aggregate relationship */
  store_views_aggregate: Analytics_Store_Views_Aggregate;
  /** An array relationship */
  subscriptions: Array<Payments_Subscriptions>;
  /** An aggregate relationship */
  subscriptions_aggregate: Payments_Subscriptions_Aggregate;
  tagline?: Maybe<Scalars['String']['output']>;
  thankyouMessage?: Maybe<Scalars['String']['output']>;
  /** An object relationship */
  theme: Store_Theme;
  themeID: Scalars['Int']['output'];
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  /** An object relationship */
  user: Oauth_Users;
};


/** columns and relationships of "store.stores" */
export type Store_StoresCourse_DetailsArgs = {
  distinct_on?: InputMaybe<Array<Content_Course_Details_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Course_Details_Order_By>>;
  where?: InputMaybe<Content_Course_Details_Bool_Exp>;
};


/** columns and relationships of "store.stores" */
export type Store_StoresCourse_Details_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Content_Course_Details_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Course_Details_Order_By>>;
  where?: InputMaybe<Content_Course_Details_Bool_Exp>;
};


/** columns and relationships of "store.stores" */
export type Store_StoresProductsArgs = {
  distinct_on?: InputMaybe<Array<Store_Products_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Products_Order_By>>;
  where?: InputMaybe<Store_Products_Bool_Exp>;
};


/** columns and relationships of "store.stores" */
export type Store_StoresProducts_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Products_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Products_Order_By>>;
  where?: InputMaybe<Store_Products_Bool_Exp>;
};


/** columns and relationships of "store.stores" */
export type Store_StoresSettingsArgs = {
  path?: InputMaybe<Scalars['String']['input']>;
};


/** columns and relationships of "store.stores" */
export type Store_StoresStore_CategoriesArgs = {
  distinct_on?: InputMaybe<Array<Store_Store_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Store_Categories_Order_By>>;
  where?: InputMaybe<Store_Store_Categories_Bool_Exp>;
};


/** columns and relationships of "store.stores" */
export type Store_StoresStore_Categories_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Store_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Store_Categories_Order_By>>;
  where?: InputMaybe<Store_Store_Categories_Bool_Exp>;
};


/** columns and relationships of "store.stores" */
export type Store_StoresStore_MetricsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Store_Metrics_Bool_Exp>;
};


/** columns and relationships of "store.stores" */
export type Store_StoresStore_Metrics_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Store_Metrics_Bool_Exp>;
};


/** columns and relationships of "store.stores" */
export type Store_StoresStore_ViewsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Store_Views_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Store_Views_Order_By>>;
  where?: InputMaybe<Analytics_Store_Views_Bool_Exp>;
};


/** columns and relationships of "store.stores" */
export type Store_StoresStore_Views_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Store_Views_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Store_Views_Order_By>>;
  where?: InputMaybe<Analytics_Store_Views_Bool_Exp>;
};


/** columns and relationships of "store.stores" */
export type Store_StoresSubscriptionsArgs = {
  distinct_on?: InputMaybe<Array<Payments_Subscriptions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Subscriptions_Order_By>>;
  where?: InputMaybe<Payments_Subscriptions_Bool_Exp>;
};


/** columns and relationships of "store.stores" */
export type Store_StoresSubscriptions_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Payments_Subscriptions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Subscriptions_Order_By>>;
  where?: InputMaybe<Payments_Subscriptions_Bool_Exp>;
};

/** aggregated selection of "store.stores" */
export type Store_Stores_Aggregate = {
  __typename?: 'store_stores_aggregate';
  aggregate?: Maybe<Store_Stores_Aggregate_Fields>;
  nodes: Array<Store_Stores>;
};

export type Store_Stores_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Store_Stores_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Store_Stores_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Store_Stores_Aggregate_Bool_Exp_Count>;
};

export type Store_Stores_Aggregate_Bool_Exp_Bool_And = {
  arguments: Store_Stores_Select_Column_Store_Stores_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Store_Stores_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Store_Stores_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Store_Stores_Select_Column_Store_Stores_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Store_Stores_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Store_Stores_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Store_Stores_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Store_Stores_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "store.stores" */
export type Store_Stores_Aggregate_Fields = {
  __typename?: 'store_stores_aggregate_fields';
  avg?: Maybe<Store_Stores_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Store_Stores_Max_Fields>;
  min?: Maybe<Store_Stores_Min_Fields>;
  stddev?: Maybe<Store_Stores_Stddev_Fields>;
  stddev_pop?: Maybe<Store_Stores_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Store_Stores_Stddev_Samp_Fields>;
  sum?: Maybe<Store_Stores_Sum_Fields>;
  var_pop?: Maybe<Store_Stores_Var_Pop_Fields>;
  var_samp?: Maybe<Store_Stores_Var_Samp_Fields>;
  variance?: Maybe<Store_Stores_Variance_Fields>;
};


/** aggregate fields of "store.stores" */
export type Store_Stores_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Store_Stores_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "store.stores" */
export type Store_Stores_Aggregate_Order_By = {
  avg?: InputMaybe<Store_Stores_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Store_Stores_Max_Order_By>;
  min?: InputMaybe<Store_Stores_Min_Order_By>;
  stddev?: InputMaybe<Store_Stores_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Store_Stores_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Store_Stores_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Store_Stores_Sum_Order_By>;
  var_pop?: InputMaybe<Store_Stores_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Store_Stores_Var_Samp_Order_By>;
  variance?: InputMaybe<Store_Stores_Variance_Order_By>;
};

/** append existing jsonb value of filtered columns with new jsonb value */
export type Store_Stores_Append_Input = {
  settings?: InputMaybe<Scalars['jsonb']['input']>;
};

/** input type for inserting array relation for remote table "store.stores" */
export type Store_Stores_Arr_Rel_Insert_Input = {
  data: Array<Store_Stores_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Store_Stores_On_Conflict>;
};

/** aggregate avg on columns */
export type Store_Stores_Avg_Fields = {
  __typename?: 'store_stores_avg_fields';
  themeID?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "store.stores" */
export type Store_Stores_Avg_Order_By = {
  themeID?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "store.stores". All fields are combined with a logical 'AND'. */
export type Store_Stores_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Store_Stores_Bool_Exp>>;
  _not?: InputMaybe<Store_Stores_Bool_Exp>;
  _or?: InputMaybe<Array<Store_Stores_Bool_Exp>>;
  categories?: InputMaybe<String_Comparison_Exp>;
  course_details?: InputMaybe<Content_Course_Details_Bool_Exp>;
  course_details_aggregate?: InputMaybe<Content_Course_Details_Aggregate_Bool_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  description?: InputMaybe<String_Comparison_Exp>;
  isActive?: InputMaybe<Boolean_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  products?: InputMaybe<Store_Products_Bool_Exp>;
  products_aggregate?: InputMaybe<Store_Products_Aggregate_Bool_Exp>;
  settings?: InputMaybe<Jsonb_Comparison_Exp>;
  slug?: InputMaybe<String_Comparison_Exp>;
  store_categories?: InputMaybe<Store_Store_Categories_Bool_Exp>;
  store_categories_aggregate?: InputMaybe<Store_Store_Categories_Aggregate_Bool_Exp>;
  store_metrics?: InputMaybe<Analytics_Store_Metrics_Bool_Exp>;
  store_metrics_aggregate?: InputMaybe<Analytics_Store_Metrics_Aggregate_Bool_Exp>;
  store_views?: InputMaybe<Analytics_Store_Views_Bool_Exp>;
  store_views_aggregate?: InputMaybe<Analytics_Store_Views_Aggregate_Bool_Exp>;
  subscriptions?: InputMaybe<Payments_Subscriptions_Bool_Exp>;
  subscriptions_aggregate?: InputMaybe<Payments_Subscriptions_Aggregate_Bool_Exp>;
  tagline?: InputMaybe<String_Comparison_Exp>;
  thankyouMessage?: InputMaybe<String_Comparison_Exp>;
  theme?: InputMaybe<Store_Theme_Bool_Exp>;
  themeID?: InputMaybe<Int_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  user?: InputMaybe<Oauth_Users_Bool_Exp>;
};

/** unique or primary key constraints on table "store.stores" */
export enum Store_Stores_Constraint {
  /** unique or primary key constraint on columns "ID" */
  StoresPkey = 'stores_pkey',
  /** unique or primary key constraint on columns "slug" */
  StoresSlugKey = 'stores_slug_key'
}

/** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
export type Store_Stores_Delete_At_Path_Input = {
  settings?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
export type Store_Stores_Delete_Elem_Input = {
  settings?: InputMaybe<Scalars['Int']['input']>;
};

/** delete key/value pair or string element. key/value pairs are matched based on their key value */
export type Store_Stores_Delete_Key_Input = {
  settings?: InputMaybe<Scalars['String']['input']>;
};

/** input type for incrementing numeric columns in table "store.stores" */
export type Store_Stores_Inc_Input = {
  themeID?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "store.stores" */
export type Store_Stores_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  categories?: InputMaybe<Scalars['String']['input']>;
  course_details?: InputMaybe<Content_Course_Details_Arr_Rel_Insert_Input>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  products?: InputMaybe<Store_Products_Arr_Rel_Insert_Input>;
  settings?: InputMaybe<Scalars['jsonb']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  store_categories?: InputMaybe<Store_Store_Categories_Arr_Rel_Insert_Input>;
  store_metrics?: InputMaybe<Analytics_Store_Metrics_Arr_Rel_Insert_Input>;
  store_views?: InputMaybe<Analytics_Store_Views_Arr_Rel_Insert_Input>;
  subscriptions?: InputMaybe<Payments_Subscriptions_Arr_Rel_Insert_Input>;
  tagline?: InputMaybe<Scalars['String']['input']>;
  thankyouMessage?: InputMaybe<Scalars['String']['input']>;
  theme?: InputMaybe<Store_Theme_Obj_Rel_Insert_Input>;
  themeID?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  user?: InputMaybe<Oauth_Users_Obj_Rel_Insert_Input>;
};

/** aggregate max on columns */
export type Store_Stores_Max_Fields = {
  __typename?: 'store_stores_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  categories?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  tagline?: Maybe<Scalars['String']['output']>;
  thankyouMessage?: Maybe<Scalars['String']['output']>;
  themeID?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by max() on columns of table "store.stores" */
export type Store_Stores_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  categories?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  tagline?: InputMaybe<Order_By>;
  thankyouMessage?: InputMaybe<Order_By>;
  themeID?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Store_Stores_Min_Fields = {
  __typename?: 'store_stores_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  categories?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  tagline?: Maybe<Scalars['String']['output']>;
  thankyouMessage?: Maybe<Scalars['String']['output']>;
  themeID?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** order by min() on columns of table "store.stores" */
export type Store_Stores_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  categories?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  tagline?: InputMaybe<Order_By>;
  thankyouMessage?: InputMaybe<Order_By>;
  themeID?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "store.stores" */
export type Store_Stores_Mutation_Response = {
  __typename?: 'store_stores_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Store_Stores>;
};

/** input type for inserting object relation for remote table "store.stores" */
export type Store_Stores_Obj_Rel_Insert_Input = {
  data: Store_Stores_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Store_Stores_On_Conflict>;
};

/** on_conflict condition type for table "store.stores" */
export type Store_Stores_On_Conflict = {
  constraint: Store_Stores_Constraint;
  update_columns?: Array<Store_Stores_Update_Column>;
  where?: InputMaybe<Store_Stores_Bool_Exp>;
};

/** Ordering options when selecting data from "store.stores". */
export type Store_Stores_Order_By = {
  ID?: InputMaybe<Order_By>;
  categories?: InputMaybe<Order_By>;
  course_details_aggregate?: InputMaybe<Content_Course_Details_Aggregate_Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  isActive?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  products_aggregate?: InputMaybe<Store_Products_Aggregate_Order_By>;
  settings?: InputMaybe<Order_By>;
  slug?: InputMaybe<Order_By>;
  store_categories_aggregate?: InputMaybe<Store_Store_Categories_Aggregate_Order_By>;
  store_metrics_aggregate?: InputMaybe<Analytics_Store_Metrics_Aggregate_Order_By>;
  store_views_aggregate?: InputMaybe<Analytics_Store_Views_Aggregate_Order_By>;
  subscriptions_aggregate?: InputMaybe<Payments_Subscriptions_Aggregate_Order_By>;
  tagline?: InputMaybe<Order_By>;
  thankyouMessage?: InputMaybe<Order_By>;
  theme?: InputMaybe<Store_Theme_Order_By>;
  themeID?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  user?: InputMaybe<Oauth_Users_Order_By>;
};

/** primary key columns input for table: store.stores */
export type Store_Stores_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** prepend existing jsonb value of filtered columns with new jsonb value */
export type Store_Stores_Prepend_Input = {
  settings?: InputMaybe<Scalars['jsonb']['input']>;
};

/** select columns of table "store.stores" */
export enum Store_Stores_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Categories = 'categories',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Description = 'description',
  /** column name */
  IsActive = 'isActive',
  /** column name */
  Name = 'name',
  /** column name */
  Settings = 'settings',
  /** column name */
  Slug = 'slug',
  /** column name */
  Tagline = 'tagline',
  /** column name */
  ThankyouMessage = 'thankyouMessage',
  /** column name */
  ThemeId = 'themeID',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** select "store_stores_aggregate_bool_exp_bool_and_arguments_columns" columns of table "store.stores" */
export enum Store_Stores_Select_Column_Store_Stores_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  IsActive = 'isActive'
}

/** select "store_stores_aggregate_bool_exp_bool_or_arguments_columns" columns of table "store.stores" */
export enum Store_Stores_Select_Column_Store_Stores_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  IsActive = 'isActive'
}

/** input type for updating data in table "store.stores" */
export type Store_Stores_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  categories?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  settings?: InputMaybe<Scalars['jsonb']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  tagline?: InputMaybe<Scalars['String']['input']>;
  thankyouMessage?: InputMaybe<Scalars['String']['input']>;
  themeID?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Store_Stores_Stddev_Fields = {
  __typename?: 'store_stores_stddev_fields';
  themeID?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "store.stores" */
export type Store_Stores_Stddev_Order_By = {
  themeID?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Store_Stores_Stddev_Pop_Fields = {
  __typename?: 'store_stores_stddev_pop_fields';
  themeID?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "store.stores" */
export type Store_Stores_Stddev_Pop_Order_By = {
  themeID?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Store_Stores_Stddev_Samp_Fields = {
  __typename?: 'store_stores_stddev_samp_fields';
  themeID?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "store.stores" */
export type Store_Stores_Stddev_Samp_Order_By = {
  themeID?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "store_stores" */
export type Store_Stores_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Store_Stores_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Store_Stores_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  categories?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  settings?: InputMaybe<Scalars['jsonb']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  tagline?: InputMaybe<Scalars['String']['input']>;
  thankyouMessage?: InputMaybe<Scalars['String']['input']>;
  themeID?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Store_Stores_Sum_Fields = {
  __typename?: 'store_stores_sum_fields';
  themeID?: Maybe<Scalars['Int']['output']>;
};

/** order by sum() on columns of table "store.stores" */
export type Store_Stores_Sum_Order_By = {
  themeID?: InputMaybe<Order_By>;
};

/** update columns of table "store.stores" */
export enum Store_Stores_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Categories = 'categories',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  Description = 'description',
  /** column name */
  IsActive = 'isActive',
  /** column name */
  Name = 'name',
  /** column name */
  Settings = 'settings',
  /** column name */
  Slug = 'slug',
  /** column name */
  Tagline = 'tagline',
  /** column name */
  ThankyouMessage = 'thankyouMessage',
  /** column name */
  ThemeId = 'themeID',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type Store_Stores_Updates = {
  /** append existing jsonb value of filtered columns with new jsonb value */
  _append?: InputMaybe<Store_Stores_Append_Input>;
  /** delete the field or element with specified path (for JSON arrays, negative integers count from the end) */
  _delete_at_path?: InputMaybe<Store_Stores_Delete_At_Path_Input>;
  /** delete the array element with specified index (negative integers count from the end). throws an error if top level container is not an array */
  _delete_elem?: InputMaybe<Store_Stores_Delete_Elem_Input>;
  /** delete key/value pair or string element. key/value pairs are matched based on their key value */
  _delete_key?: InputMaybe<Store_Stores_Delete_Key_Input>;
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Store_Stores_Inc_Input>;
  /** prepend existing jsonb value of filtered columns with new jsonb value */
  _prepend?: InputMaybe<Store_Stores_Prepend_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Store_Stores_Set_Input>;
  /** filter the rows which have to be updated */
  where: Store_Stores_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Store_Stores_Var_Pop_Fields = {
  __typename?: 'store_stores_var_pop_fields';
  themeID?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "store.stores" */
export type Store_Stores_Var_Pop_Order_By = {
  themeID?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Store_Stores_Var_Samp_Fields = {
  __typename?: 'store_stores_var_samp_fields';
  themeID?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "store.stores" */
export type Store_Stores_Var_Samp_Order_By = {
  themeID?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Store_Stores_Variance_Fields = {
  __typename?: 'store_stores_variance_fields';
  themeID?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "store.stores" */
export type Store_Stores_Variance_Order_By = {
  themeID?: InputMaybe<Order_By>;
};

/** columns and relationships of "store.theme" */
export type Store_Theme = {
  __typename?: 'store_theme';
  ID: Scalars['Int']['output'];
  category?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['timestamptz']['output'];
  description?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  price: Scalars['Int']['output'];
  /** An array relationship */
  stores: Array<Store_Stores>;
  /** An aggregate relationship */
  stores_aggregate: Store_Stores_Aggregate;
  updatedAt: Scalars['timestamptz']['output'];
};


/** columns and relationships of "store.theme" */
export type Store_ThemeStoresArgs = {
  distinct_on?: InputMaybe<Array<Store_Stores_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Stores_Order_By>>;
  where?: InputMaybe<Store_Stores_Bool_Exp>;
};


/** columns and relationships of "store.theme" */
export type Store_ThemeStores_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Stores_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Stores_Order_By>>;
  where?: InputMaybe<Store_Stores_Bool_Exp>;
};

/** aggregated selection of "store.theme" */
export type Store_Theme_Aggregate = {
  __typename?: 'store_theme_aggregate';
  aggregate?: Maybe<Store_Theme_Aggregate_Fields>;
  nodes: Array<Store_Theme>;
};

/** aggregate fields of "store.theme" */
export type Store_Theme_Aggregate_Fields = {
  __typename?: 'store_theme_aggregate_fields';
  avg?: Maybe<Store_Theme_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Store_Theme_Max_Fields>;
  min?: Maybe<Store_Theme_Min_Fields>;
  stddev?: Maybe<Store_Theme_Stddev_Fields>;
  stddev_pop?: Maybe<Store_Theme_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Store_Theme_Stddev_Samp_Fields>;
  sum?: Maybe<Store_Theme_Sum_Fields>;
  var_pop?: Maybe<Store_Theme_Var_Pop_Fields>;
  var_samp?: Maybe<Store_Theme_Var_Samp_Fields>;
  variance?: Maybe<Store_Theme_Variance_Fields>;
};


/** aggregate fields of "store.theme" */
export type Store_Theme_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Store_Theme_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** aggregate avg on columns */
export type Store_Theme_Avg_Fields = {
  __typename?: 'store_theme_avg_fields';
  ID?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

/** Boolean expression to filter rows from the table "store.theme". All fields are combined with a logical 'AND'. */
export type Store_Theme_Bool_Exp = {
  ID?: InputMaybe<Int_Comparison_Exp>;
  _and?: InputMaybe<Array<Store_Theme_Bool_Exp>>;
  _not?: InputMaybe<Store_Theme_Bool_Exp>;
  _or?: InputMaybe<Array<Store_Theme_Bool_Exp>>;
  category?: InputMaybe<String_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  description?: InputMaybe<String_Comparison_Exp>;
  name?: InputMaybe<String_Comparison_Exp>;
  price?: InputMaybe<Int_Comparison_Exp>;
  stores?: InputMaybe<Store_Stores_Bool_Exp>;
  stores_aggregate?: InputMaybe<Store_Stores_Aggregate_Bool_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
};

/** unique or primary key constraints on table "store.theme" */
export enum Store_Theme_Constraint {
  /** unique or primary key constraint on columns "ID" */
  ThemePkey = 'theme_pkey'
}

/** input type for incrementing numeric columns in table "store.theme" */
export type Store_Theme_Inc_Input = {
  ID?: InputMaybe<Scalars['Int']['input']>;
  price?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "store.theme" */
export type Store_Theme_Insert_Input = {
  ID?: InputMaybe<Scalars['Int']['input']>;
  category?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Int']['input']>;
  stores?: InputMaybe<Store_Stores_Arr_Rel_Insert_Input>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate max on columns */
export type Store_Theme_Max_Fields = {
  __typename?: 'store_theme_max_fields';
  ID?: Maybe<Scalars['Int']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** aggregate min on columns */
export type Store_Theme_Min_Fields = {
  __typename?: 'store_theme_min_fields';
  ID?: Maybe<Scalars['Int']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
};

/** response of any mutation on the table "store.theme" */
export type Store_Theme_Mutation_Response = {
  __typename?: 'store_theme_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Store_Theme>;
};

/** input type for inserting object relation for remote table "store.theme" */
export type Store_Theme_Obj_Rel_Insert_Input = {
  data: Store_Theme_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Store_Theme_On_Conflict>;
};

/** on_conflict condition type for table "store.theme" */
export type Store_Theme_On_Conflict = {
  constraint: Store_Theme_Constraint;
  update_columns?: Array<Store_Theme_Update_Column>;
  where?: InputMaybe<Store_Theme_Bool_Exp>;
};

/** Ordering options when selecting data from "store.theme". */
export type Store_Theme_Order_By = {
  ID?: InputMaybe<Order_By>;
  category?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  description?: InputMaybe<Order_By>;
  name?: InputMaybe<Order_By>;
  price?: InputMaybe<Order_By>;
  stores_aggregate?: InputMaybe<Store_Stores_Aggregate_Order_By>;
  updatedAt?: InputMaybe<Order_By>;
};

/** primary key columns input for table: store.theme */
export type Store_Theme_Pk_Columns_Input = {
  ID: Scalars['Int']['input'];
};

/** select columns of table "store.theme" */
export enum Store_Theme_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Category = 'category',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Description = 'description',
  /** column name */
  Name = 'name',
  /** column name */
  Price = 'price',
  /** column name */
  UpdatedAt = 'updatedAt'
}

/** input type for updating data in table "store.theme" */
export type Store_Theme_Set_Input = {
  ID?: InputMaybe<Scalars['Int']['input']>;
  category?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate stddev on columns */
export type Store_Theme_Stddev_Fields = {
  __typename?: 'store_theme_stddev_fields';
  ID?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_pop on columns */
export type Store_Theme_Stddev_Pop_Fields = {
  __typename?: 'store_theme_stddev_pop_fields';
  ID?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

/** aggregate stddev_samp on columns */
export type Store_Theme_Stddev_Samp_Fields = {
  __typename?: 'store_theme_stddev_samp_fields';
  ID?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

/** Streaming cursor of the table "store_theme" */
export type Store_Theme_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Store_Theme_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Store_Theme_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['Int']['input']>;
  category?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Int']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
};

/** aggregate sum on columns */
export type Store_Theme_Sum_Fields = {
  __typename?: 'store_theme_sum_fields';
  ID?: Maybe<Scalars['Int']['output']>;
  price?: Maybe<Scalars['Int']['output']>;
};

/** update columns of table "store.theme" */
export enum Store_Theme_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Category = 'category',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  Description = 'description',
  /** column name */
  Name = 'name',
  /** column name */
  Price = 'price',
  /** column name */
  UpdatedAt = 'updatedAt'
}

export type Store_Theme_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Store_Theme_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Store_Theme_Set_Input>;
  /** filter the rows which have to be updated */
  where: Store_Theme_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Store_Theme_Var_Pop_Fields = {
  __typename?: 'store_theme_var_pop_fields';
  ID?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

/** aggregate var_samp on columns */
export type Store_Theme_Var_Samp_Fields = {
  __typename?: 'store_theme_var_samp_fields';
  ID?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

/** aggregate variance on columns */
export type Store_Theme_Variance_Fields = {
  __typename?: 'store_theme_variance_fields';
  ID?: Maybe<Scalars['Float']['output']>;
  price?: Maybe<Scalars['Float']['output']>;
};

export type Subscription_Root = {
  __typename?: 'subscription_root';
  /** fetch data from the table: "analytics.daily_store_metrics" */
  analytics_daily_store_metrics: Array<Analytics_Daily_Store_Metrics>;
  /** fetch aggregated fields from the table: "analytics.daily_store_metrics" */
  analytics_daily_store_metrics_aggregate: Analytics_Daily_Store_Metrics_Aggregate;
  /** fetch data from the table: "analytics.daily_store_metrics" using primary key columns */
  analytics_daily_store_metrics_by_pk?: Maybe<Analytics_Daily_Store_Metrics>;
  /** fetch data from the table in a streaming manner: "analytics.daily_store_metrics" */
  analytics_daily_store_metrics_stream: Array<Analytics_Daily_Store_Metrics>;
  /** fetch data from the table: "analytics.mixpanel_export_jobs" */
  analytics_mixpanel_export_jobs: Array<Analytics_Mixpanel_Export_Jobs>;
  /** fetch aggregated fields from the table: "analytics.mixpanel_export_jobs" */
  analytics_mixpanel_export_jobs_aggregate: Analytics_Mixpanel_Export_Jobs_Aggregate;
  /** fetch data from the table: "analytics.mixpanel_export_jobs" using primary key columns */
  analytics_mixpanel_export_jobs_by_pk?: Maybe<Analytics_Mixpanel_Export_Jobs>;
  /** fetch data from the table in a streaming manner: "analytics.mixpanel_export_jobs" */
  analytics_mixpanel_export_jobs_stream: Array<Analytics_Mixpanel_Export_Jobs>;
  /** fetch data from the table: "analytics.monthly_store_metrics" */
  analytics_monthly_store_metrics: Array<Analytics_Monthly_Store_Metrics>;
  /** fetch aggregated fields from the table: "analytics.monthly_store_metrics" */
  analytics_monthly_store_metrics_aggregate: Analytics_Monthly_Store_Metrics_Aggregate;
  /** fetch data from the table: "analytics.monthly_store_metrics" using primary key columns */
  analytics_monthly_store_metrics_by_pk?: Maybe<Analytics_Monthly_Store_Metrics>;
  /** fetch data from the table in a streaming manner: "analytics.monthly_store_metrics" */
  analytics_monthly_store_metrics_stream: Array<Analytics_Monthly_Store_Metrics>;
  /** fetch data from the table: "analytics.product_clicks" */
  analytics_product_clicks: Array<Analytics_Product_Clicks>;
  /** fetch aggregated fields from the table: "analytics.product_clicks" */
  analytics_product_clicks_aggregate: Analytics_Product_Clicks_Aggregate;
  /** fetch data from the table: "analytics.product_clicks" using primary key columns */
  analytics_product_clicks_by_pk?: Maybe<Analytics_Product_Clicks>;
  /** fetch data from the table in a streaming manner: "analytics.product_clicks" */
  analytics_product_clicks_stream: Array<Analytics_Product_Clicks>;
  /** fetch data from the table: "analytics.product_purchases" */
  analytics_product_purchases: Array<Analytics_Product_Purchases>;
  /** fetch aggregated fields from the table: "analytics.product_purchases" */
  analytics_product_purchases_aggregate: Analytics_Product_Purchases_Aggregate;
  /** fetch data from the table: "analytics.product_purchases" using primary key columns */
  analytics_product_purchases_by_pk?: Maybe<Analytics_Product_Purchases>;
  /** fetch data from the table in a streaming manner: "analytics.product_purchases" */
  analytics_product_purchases_stream: Array<Analytics_Product_Purchases>;
  /** fetch data from the table: "analytics.product_views" */
  analytics_product_views: Array<Analytics_Product_Views>;
  /** fetch aggregated fields from the table: "analytics.product_views" */
  analytics_product_views_aggregate: Analytics_Product_Views_Aggregate;
  /** fetch data from the table: "analytics.product_views" using primary key columns */
  analytics_product_views_by_pk?: Maybe<Analytics_Product_Views>;
  /** fetch data from the table in a streaming manner: "analytics.product_views" */
  analytics_product_views_stream: Array<Analytics_Product_Views>;
  /** fetch data from the table: "analytics.store_metrics" */
  analytics_store_metrics: Array<Analytics_Store_Metrics>;
  /** fetch aggregated fields from the table: "analytics.store_metrics" */
  analytics_store_metrics_aggregate: Analytics_Store_Metrics_Aggregate;
  /** fetch data from the table: "analytics.store_metrics" using primary key columns */
  analytics_store_metrics_by_pk?: Maybe<Analytics_Store_Metrics>;
  /** fetch data from the table in a streaming manner: "analytics.store_metrics" */
  analytics_store_metrics_stream: Array<Analytics_Store_Metrics>;
  /** fetch data from the table: "analytics.store_views" */
  analytics_store_views: Array<Analytics_Store_Views>;
  /** fetch aggregated fields from the table: "analytics.store_views" */
  analytics_store_views_aggregate: Analytics_Store_Views_Aggregate;
  /** fetch data from the table: "analytics.store_views" using primary key columns */
  analytics_store_views_by_pk?: Maybe<Analytics_Store_Views>;
  /** fetch data from the table in a streaming manner: "analytics.store_views" */
  analytics_store_views_stream: Array<Analytics_Store_Views>;
  /** fetch data from the table: "analytics.weekly_store_metrics" */
  analytics_weekly_store_metrics: Array<Analytics_Weekly_Store_Metrics>;
  /** fetch aggregated fields from the table: "analytics.weekly_store_metrics" */
  analytics_weekly_store_metrics_aggregate: Analytics_Weekly_Store_Metrics_Aggregate;
  /** fetch data from the table: "analytics.weekly_store_metrics" using primary key columns */
  analytics_weekly_store_metrics_by_pk?: Maybe<Analytics_Weekly_Store_Metrics>;
  /** fetch data from the table in a streaming manner: "analytics.weekly_store_metrics" */
  analytics_weekly_store_metrics_stream: Array<Analytics_Weekly_Store_Metrics>;
  /** fetch data from the table: "calendar.availability" */
  calendar_availability: Array<Calendar_Availability>;
  /** fetch aggregated fields from the table: "calendar.availability" */
  calendar_availability_aggregate: Calendar_Availability_Aggregate;
  /** fetch data from the table: "calendar.availability" using primary key columns */
  calendar_availability_by_pk?: Maybe<Calendar_Availability>;
  /** fetch data from the table in a streaming manner: "calendar.availability" */
  calendar_availability_stream: Array<Calendar_Availability>;
  /** fetch data from the table: "calendar.bookings" */
  calendar_bookings: Array<Calendar_Bookings>;
  /** fetch aggregated fields from the table: "calendar.bookings" */
  calendar_bookings_aggregate: Calendar_Bookings_Aggregate;
  /** fetch data from the table: "calendar.bookings" using primary key columns */
  calendar_bookings_by_pk?: Maybe<Calendar_Bookings>;
  /** fetch data from the table in a streaming manner: "calendar.bookings" */
  calendar_bookings_stream: Array<Calendar_Bookings>;
  /** fetch data from the table: "calendar.exceptions" */
  calendar_exceptions: Array<Calendar_Exceptions>;
  /** fetch aggregated fields from the table: "calendar.exceptions" */
  calendar_exceptions_aggregate: Calendar_Exceptions_Aggregate;
  /** fetch data from the table: "calendar.exceptions" using primary key columns */
  calendar_exceptions_by_pk?: Maybe<Calendar_Exceptions>;
  /** fetch data from the table in a streaming manner: "calendar.exceptions" */
  calendar_exceptions_stream: Array<Calendar_Exceptions>;
  /** fetch data from the table: "content.course_details" */
  content_course_details: Array<Content_Course_Details>;
  /** fetch aggregated fields from the table: "content.course_details" */
  content_course_details_aggregate: Content_Course_Details_Aggregate;
  /** fetch data from the table: "content.course_details" using primary key columns */
  content_course_details_by_pk?: Maybe<Content_Course_Details>;
  /** fetch data from the table in a streaming manner: "content.course_details" */
  content_course_details_stream: Array<Content_Course_Details>;
  /** fetch data from the table: "content.course_sections" */
  content_course_sections: Array<Content_Course_Sections>;
  /** fetch aggregated fields from the table: "content.course_sections" */
  content_course_sections_aggregate: Content_Course_Sections_Aggregate;
  /** fetch data from the table: "content.course_sections" using primary key columns */
  content_course_sections_by_pk?: Maybe<Content_Course_Sections>;
  /** fetch data from the table in a streaming manner: "content.course_sections" */
  content_course_sections_stream: Array<Content_Course_Sections>;
  /** fetch data from the table: "content.pay_per_view_content" */
  content_pay_per_view_content: Array<Content_Pay_Per_View_Content>;
  /** fetch aggregated fields from the table: "content.pay_per_view_content" */
  content_pay_per_view_content_aggregate: Content_Pay_Per_View_Content_Aggregate;
  /** fetch data from the table: "content.pay_per_view_content" using primary key columns */
  content_pay_per_view_content_by_pk?: Maybe<Content_Pay_Per_View_Content>;
  /** fetch data from the table in a streaming manner: "content.pay_per_view_content" */
  content_pay_per_view_content_stream: Array<Content_Pay_Per_View_Content>;
  /** fetch data from the table: "fundraising.campaign_categories" */
  fundraising_campaign_categories: Array<Fundraising_Campaign_Categories>;
  /** fetch aggregated fields from the table: "fundraising.campaign_categories" */
  fundraising_campaign_categories_aggregate: Fundraising_Campaign_Categories_Aggregate;
  /** fetch data from the table: "fundraising.campaign_categories" using primary key columns */
  fundraising_campaign_categories_by_pk?: Maybe<Fundraising_Campaign_Categories>;
  /** fetch data from the table in a streaming manner: "fundraising.campaign_categories" */
  fundraising_campaign_categories_stream: Array<Fundraising_Campaign_Categories>;
  /** fetch data from the table: "fundraising.campaign_category_relations" */
  fundraising_campaign_category_relations: Array<Fundraising_Campaign_Category_Relations>;
  /** fetch aggregated fields from the table: "fundraising.campaign_category_relations" */
  fundraising_campaign_category_relations_aggregate: Fundraising_Campaign_Category_Relations_Aggregate;
  /** fetch data from the table: "fundraising.campaign_category_relations" using primary key columns */
  fundraising_campaign_category_relations_by_pk?: Maybe<Fundraising_Campaign_Category_Relations>;
  /** fetch data from the table in a streaming manner: "fundraising.campaign_category_relations" */
  fundraising_campaign_category_relations_stream: Array<Fundraising_Campaign_Category_Relations>;
  /** fetch data from the table: "fundraising.campaign_updates" */
  fundraising_campaign_updates: Array<Fundraising_Campaign_Updates>;
  /** fetch aggregated fields from the table: "fundraising.campaign_updates" */
  fundraising_campaign_updates_aggregate: Fundraising_Campaign_Updates_Aggregate;
  /** fetch data from the table: "fundraising.campaign_updates" using primary key columns */
  fundraising_campaign_updates_by_pk?: Maybe<Fundraising_Campaign_Updates>;
  /** fetch data from the table in a streaming manner: "fundraising.campaign_updates" */
  fundraising_campaign_updates_stream: Array<Fundraising_Campaign_Updates>;
  /** fetch data from the table: "fundraising.campaigns" */
  fundraising_campaigns: Array<Fundraising_Campaigns>;
  /** fetch aggregated fields from the table: "fundraising.campaigns" */
  fundraising_campaigns_aggregate: Fundraising_Campaigns_Aggregate;
  /** fetch data from the table: "fundraising.campaigns" using primary key columns */
  fundraising_campaigns_by_pk?: Maybe<Fundraising_Campaigns>;
  /** fetch data from the table in a streaming manner: "fundraising.campaigns" */
  fundraising_campaigns_stream: Array<Fundraising_Campaigns>;
  /** fetch data from the table: "fundraising.contributions" */
  fundraising_contributions: Array<Fundraising_Contributions>;
  /** fetch aggregated fields from the table: "fundraising.contributions" */
  fundraising_contributions_aggregate: Fundraising_Contributions_Aggregate;
  /** fetch data from the table: "fundraising.contributions" using primary key columns */
  fundraising_contributions_by_pk?: Maybe<Fundraising_Contributions>;
  /** fetch data from the table in a streaming manner: "fundraising.contributions" */
  fundraising_contributions_stream: Array<Fundraising_Contributions>;
  /** fetch data from the table: "link.clicks" */
  link_clicks: Array<Link_Clicks>;
  /** fetch aggregated fields from the table: "link.clicks" */
  link_clicks_aggregate: Link_Clicks_Aggregate;
  /** fetch data from the table: "link.clicks" using primary key columns */
  link_clicks_by_pk?: Maybe<Link_Clicks>;
  /** fetch data from the table in a streaming manner: "link.clicks" */
  link_clicks_stream: Array<Link_Clicks>;
  /** fetch data from the table: "link.details" */
  link_details: Array<Link_Details>;
  /** fetch aggregated fields from the table: "link.details" */
  link_details_aggregate: Link_Details_Aggregate;
  /** fetch data from the table: "link.details" using primary key columns */
  link_details_by_pk?: Maybe<Link_Details>;
  /** fetch data from the table in a streaming manner: "link.details" */
  link_details_stream: Array<Link_Details>;
  /** fetch data from the table: "oauth.users" */
  oauth_users: Array<Oauth_Users>;
  /** fetch aggregated fields from the table: "oauth.users" */
  oauth_users_aggregate: Oauth_Users_Aggregate;
  /** fetch data from the table: "oauth.users" using primary key columns */
  oauth_users_by_pk?: Maybe<Oauth_Users>;
  /** fetch data from the table in a streaming manner: "oauth.users" */
  oauth_users_stream: Array<Oauth_Users>;
  /** fetch data from the table: "payments.bank_accounts" */
  payments_bank_accounts: Array<Payments_Bank_Accounts>;
  /** fetch aggregated fields from the table: "payments.bank_accounts" */
  payments_bank_accounts_aggregate: Payments_Bank_Accounts_Aggregate;
  /** fetch data from the table: "payments.bank_accounts" using primary key columns */
  payments_bank_accounts_by_pk?: Maybe<Payments_Bank_Accounts>;
  /** fetch data from the table in a streaming manner: "payments.bank_accounts" */
  payments_bank_accounts_stream: Array<Payments_Bank_Accounts>;
  /** fetch data from the table: "payments.orders" */
  payments_orders: Array<Payments_Orders>;
  /** fetch aggregated fields from the table: "payments.orders" */
  payments_orders_aggregate: Payments_Orders_Aggregate;
  /** fetch data from the table: "payments.orders" using primary key columns */
  payments_orders_by_pk?: Maybe<Payments_Orders>;
  /** fetch data from the table in a streaming manner: "payments.orders" */
  payments_orders_stream: Array<Payments_Orders>;
  /** fetch data from the table: "payments.subscriptions" */
  payments_subscriptions: Array<Payments_Subscriptions>;
  /** fetch aggregated fields from the table: "payments.subscriptions" */
  payments_subscriptions_aggregate: Payments_Subscriptions_Aggregate;
  /** fetch data from the table: "payments.subscriptions" using primary key columns */
  payments_subscriptions_by_pk?: Maybe<Payments_Subscriptions>;
  /** fetch data from the table in a streaming manner: "payments.subscriptions" */
  payments_subscriptions_stream: Array<Payments_Subscriptions>;
  /** fetch data from the table: "payments.withdrawals" */
  payments_withdrawals: Array<Payments_Withdrawals>;
  /** fetch aggregated fields from the table: "payments.withdrawals" */
  payments_withdrawals_aggregate: Payments_Withdrawals_Aggregate;
  /** fetch data from the table: "payments.withdrawals" using primary key columns */
  payments_withdrawals_by_pk?: Maybe<Payments_Withdrawals>;
  /** fetch data from the table in a streaming manner: "payments.withdrawals" */
  payments_withdrawals_stream: Array<Payments_Withdrawals>;
  /** fetch data from the table: "profile.discord" */
  profile_discord: Array<Profile_Discord>;
  /** fetch aggregated fields from the table: "profile.discord" */
  profile_discord_aggregate: Profile_Discord_Aggregate;
  /** fetch data from the table: "profile.discord" using primary key columns */
  profile_discord_by_pk?: Maybe<Profile_Discord>;
  /** fetch data from the table in a streaming manner: "profile.discord" */
  profile_discord_stream: Array<Profile_Discord>;
  /** fetch data from the table: "profile.email" */
  profile_email: Array<Profile_Email>;
  /** fetch aggregated fields from the table: "profile.email" */
  profile_email_aggregate: Profile_Email_Aggregate;
  /** fetch data from the table: "profile.email" using primary key columns */
  profile_email_by_pk?: Maybe<Profile_Email>;
  /** fetch data from the table in a streaming manner: "profile.email" */
  profile_email_stream: Array<Profile_Email>;
  /** fetch data from the table: "profile.service_fees" */
  profile_service_fees: Array<Profile_Service_Fees>;
  /** fetch aggregated fields from the table: "profile.service_fees" */
  profile_service_fees_aggregate: Profile_Service_Fees_Aggregate;
  /** fetch data from the table: "profile.service_fees" using primary key columns */
  profile_service_fees_by_pk?: Maybe<Profile_Service_Fees>;
  /** fetch data from the table in a streaming manner: "profile.service_fees" */
  profile_service_fees_stream: Array<Profile_Service_Fees>;
  /** fetch data from the table: "profile.social_links" */
  profile_social_links: Array<Profile_Social_Links>;
  /** fetch aggregated fields from the table: "profile.social_links" */
  profile_social_links_aggregate: Profile_Social_Links_Aggregate;
  /** fetch data from the table: "profile.social_links" using primary key columns */
  profile_social_links_by_pk?: Maybe<Profile_Social_Links>;
  /** fetch data from the table in a streaming manner: "profile.social_links" */
  profile_social_links_stream: Array<Profile_Social_Links>;
  /** fetch data from the table: "profile.user_metrics" */
  profile_user_metrics: Array<Profile_User_Metrics>;
  /** fetch aggregated fields from the table: "profile.user_metrics" */
  profile_user_metrics_aggregate: Profile_User_Metrics_Aggregate;
  /** fetch data from the table: "profile.user_metrics" using primary key columns */
  profile_user_metrics_by_pk?: Maybe<Profile_User_Metrics>;
  /** fetch data from the table in a streaming manner: "profile.user_metrics" */
  profile_user_metrics_stream: Array<Profile_User_Metrics>;
  /** fetch data from the table: "profile.user_profiles" */
  profile_user_profiles: Array<Profile_User_Profiles>;
  /** fetch aggregated fields from the table: "profile.user_profiles" */
  profile_user_profiles_aggregate: Profile_User_Profiles_Aggregate;
  /** fetch data from the table: "profile.user_profiles" using primary key columns */
  profile_user_profiles_by_pk?: Maybe<Profile_User_Profiles>;
  /** fetch data from the table in a streaming manner: "profile.user_profiles" */
  profile_user_profiles_stream: Array<Profile_User_Profiles>;
  /** fetch data from the table: "profile.whatsapp" */
  profile_whatsapp: Array<Profile_Whatsapp>;
  /** fetch aggregated fields from the table: "profile.whatsapp" */
  profile_whatsapp_aggregate: Profile_Whatsapp_Aggregate;
  /** fetch data from the table: "profile.whatsapp" using primary key columns */
  profile_whatsapp_by_pk?: Maybe<Profile_Whatsapp>;
  /** fetch data from the table in a streaming manner: "profile.whatsapp" */
  profile_whatsapp_stream: Array<Profile_Whatsapp>;
  /** fetch data from the table: "qna.answers" */
  qna_answers: Array<Qna_Answers>;
  /** fetch aggregated fields from the table: "qna.answers" */
  qna_answers_aggregate: Qna_Answers_Aggregate;
  /** fetch data from the table: "qna.answers" using primary key columns */
  qna_answers_by_pk?: Maybe<Qna_Answers>;
  /** fetch data from the table in a streaming manner: "qna.answers" */
  qna_answers_stream: Array<Qna_Answers>;
  /** fetch data from the table: "qna.questions" */
  qna_questions: Array<Qna_Questions>;
  /** fetch aggregated fields from the table: "qna.questions" */
  qna_questions_aggregate: Qna_Questions_Aggregate;
  /** fetch data from the table: "qna.questions" using primary key columns */
  qna_questions_by_pk?: Maybe<Qna_Questions>;
  /** fetch data from the table in a streaming manner: "qna.questions" */
  qna_questions_stream: Array<Qna_Questions>;
  /** fetch data from the table: "referrals.referrals" */
  referrals_referrals: Array<Referrals_Referrals>;
  /** fetch aggregated fields from the table: "referrals.referrals" */
  referrals_referrals_aggregate: Referrals_Referrals_Aggregate;
  /** fetch data from the table: "referrals.referrals" using primary key columns */
  referrals_referrals_by_pk?: Maybe<Referrals_Referrals>;
  /** fetch data from the table in a streaming manner: "referrals.referrals" */
  referrals_referrals_stream: Array<Referrals_Referrals>;
  /** fetch data from the table: "referrals.referrers" */
  referrals_referrers: Array<Referrals_Referrers>;
  /** fetch aggregated fields from the table: "referrals.referrers" */
  referrals_referrers_aggregate: Referrals_Referrers_Aggregate;
  /** fetch data from the table: "referrals.referrers" using primary key columns */
  referrals_referrers_by_pk?: Maybe<Referrals_Referrers>;
  /** fetch data from the table in a streaming manner: "referrals.referrers" */
  referrals_referrers_stream: Array<Referrals_Referrers>;
  /** fetch data from the table: "requests.requests" */
  requests_requests: Array<Requests_Requests>;
  /** fetch aggregated fields from the table: "requests.requests" */
  requests_requests_aggregate: Requests_Requests_Aggregate;
  /** fetch data from the table: "requests.requests" using primary key columns */
  requests_requests_by_pk?: Maybe<Requests_Requests>;
  /** fetch data from the table in a streaming manner: "requests.requests" */
  requests_requests_stream: Array<Requests_Requests>;
  /** fetch data from the table: "requests.responses" */
  requests_responses: Array<Requests_Responses>;
  /** fetch aggregated fields from the table: "requests.responses" */
  requests_responses_aggregate: Requests_Responses_Aggregate;
  /** fetch data from the table: "requests.responses" using primary key columns */
  requests_responses_by_pk?: Maybe<Requests_Responses>;
  /** fetch data from the table in a streaming manner: "requests.responses" */
  requests_responses_stream: Array<Requests_Responses>;
  /** fetch data from the table: "store.categories" */
  store_categories: Array<Store_Categories>;
  /** fetch aggregated fields from the table: "store.categories" */
  store_categories_aggregate: Store_Categories_Aggregate;
  /** fetch data from the table: "store.categories" using primary key columns */
  store_categories_by_pk?: Maybe<Store_Categories>;
  /** fetch data from the table in a streaming manner: "store.categories" */
  store_categories_stream: Array<Store_Categories>;
  /** fetch data from the table: "store.products" */
  store_products: Array<Store_Products>;
  /** fetch aggregated fields from the table: "store.products" */
  store_products_aggregate: Store_Products_Aggregate;
  /** fetch data from the table: "store.products" using primary key columns */
  store_products_by_pk?: Maybe<Store_Products>;
  /** fetch data from the table in a streaming manner: "store.products" */
  store_products_stream: Array<Store_Products>;
  /** fetch data from the table: "store.store_categories" */
  store_store_categories: Array<Store_Store_Categories>;
  /** fetch aggregated fields from the table: "store.store_categories" */
  store_store_categories_aggregate: Store_Store_Categories_Aggregate;
  /** fetch data from the table: "store.store_categories" using primary key columns */
  store_store_categories_by_pk?: Maybe<Store_Store_Categories>;
  /** fetch data from the table in a streaming manner: "store.store_categories" */
  store_store_categories_stream: Array<Store_Store_Categories>;
  /** fetch data from the table: "store.stores" */
  store_stores: Array<Store_Stores>;
  /** fetch aggregated fields from the table: "store.stores" */
  store_stores_aggregate: Store_Stores_Aggregate;
  /** fetch data from the table: "store.stores" using primary key columns */
  store_stores_by_pk?: Maybe<Store_Stores>;
  /** fetch data from the table in a streaming manner: "store.stores" */
  store_stores_stream: Array<Store_Stores>;
  /** fetch data from the table: "store.theme" */
  store_theme: Array<Store_Theme>;
  /** fetch aggregated fields from the table: "store.theme" */
  store_theme_aggregate: Store_Theme_Aggregate;
  /** fetch data from the table: "store.theme" using primary key columns */
  store_theme_by_pk?: Maybe<Store_Theme>;
  /** fetch data from the table in a streaming manner: "store.theme" */
  store_theme_stream: Array<Store_Theme>;
  /** fetch data from the table: "tips.tips" */
  tips_tips: Array<Tips_Tips>;
  /** fetch aggregated fields from the table: "tips.tips" */
  tips_tips_aggregate: Tips_Tips_Aggregate;
  /** fetch data from the table: "tips.tips" using primary key columns */
  tips_tips_by_pk?: Maybe<Tips_Tips>;
  /** fetch data from the table in a streaming manner: "tips.tips" */
  tips_tips_stream: Array<Tips_Tips>;
};


export type Subscription_RootAnalytics_Daily_Store_MetricsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Daily_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Daily_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Daily_Store_Metrics_Bool_Exp>;
};


export type Subscription_RootAnalytics_Daily_Store_Metrics_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Daily_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Daily_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Daily_Store_Metrics_Bool_Exp>;
};


export type Subscription_RootAnalytics_Daily_Store_Metrics_By_PkArgs = {
  ID: Scalars['uuid']['input'];
  creatorID: Scalars['String']['input'];
};


export type Subscription_RootAnalytics_Daily_Store_Metrics_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Analytics_Daily_Store_Metrics_Stream_Cursor_Input>>;
  where?: InputMaybe<Analytics_Daily_Store_Metrics_Bool_Exp>;
};


export type Subscription_RootAnalytics_Mixpanel_Export_JobsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Mixpanel_Export_Jobs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Mixpanel_Export_Jobs_Order_By>>;
  where?: InputMaybe<Analytics_Mixpanel_Export_Jobs_Bool_Exp>;
};


export type Subscription_RootAnalytics_Mixpanel_Export_Jobs_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Mixpanel_Export_Jobs_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Mixpanel_Export_Jobs_Order_By>>;
  where?: InputMaybe<Analytics_Mixpanel_Export_Jobs_Bool_Exp>;
};


export type Subscription_RootAnalytics_Mixpanel_Export_Jobs_By_PkArgs = {
  ID: Scalars['Int']['input'];
};


export type Subscription_RootAnalytics_Mixpanel_Export_Jobs_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Analytics_Mixpanel_Export_Jobs_Stream_Cursor_Input>>;
  where?: InputMaybe<Analytics_Mixpanel_Export_Jobs_Bool_Exp>;
};


export type Subscription_RootAnalytics_Monthly_Store_MetricsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Monthly_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Monthly_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Monthly_Store_Metrics_Bool_Exp>;
};


export type Subscription_RootAnalytics_Monthly_Store_Metrics_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Monthly_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Monthly_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Monthly_Store_Metrics_Bool_Exp>;
};


export type Subscription_RootAnalytics_Monthly_Store_Metrics_By_PkArgs = {
  ID: Scalars['uuid']['input'];
  creatorID: Scalars['String']['input'];
};


export type Subscription_RootAnalytics_Monthly_Store_Metrics_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Analytics_Monthly_Store_Metrics_Stream_Cursor_Input>>;
  where?: InputMaybe<Analytics_Monthly_Store_Metrics_Bool_Exp>;
};


export type Subscription_RootAnalytics_Product_ClicksArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Clicks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Clicks_Order_By>>;
  where?: InputMaybe<Analytics_Product_Clicks_Bool_Exp>;
};


export type Subscription_RootAnalytics_Product_Clicks_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Clicks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Clicks_Order_By>>;
  where?: InputMaybe<Analytics_Product_Clicks_Bool_Exp>;
};


export type Subscription_RootAnalytics_Product_Clicks_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootAnalytics_Product_Clicks_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Analytics_Product_Clicks_Stream_Cursor_Input>>;
  where?: InputMaybe<Analytics_Product_Clicks_Bool_Exp>;
};


export type Subscription_RootAnalytics_Product_PurchasesArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Purchases_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Purchases_Order_By>>;
  where?: InputMaybe<Analytics_Product_Purchases_Bool_Exp>;
};


export type Subscription_RootAnalytics_Product_Purchases_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Purchases_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Purchases_Order_By>>;
  where?: InputMaybe<Analytics_Product_Purchases_Bool_Exp>;
};


export type Subscription_RootAnalytics_Product_Purchases_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootAnalytics_Product_Purchases_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Analytics_Product_Purchases_Stream_Cursor_Input>>;
  where?: InputMaybe<Analytics_Product_Purchases_Bool_Exp>;
};


export type Subscription_RootAnalytics_Product_ViewsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Views_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Views_Order_By>>;
  where?: InputMaybe<Analytics_Product_Views_Bool_Exp>;
};


export type Subscription_RootAnalytics_Product_Views_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Product_Views_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Product_Views_Order_By>>;
  where?: InputMaybe<Analytics_Product_Views_Bool_Exp>;
};


export type Subscription_RootAnalytics_Product_Views_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootAnalytics_Product_Views_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Analytics_Product_Views_Stream_Cursor_Input>>;
  where?: InputMaybe<Analytics_Product_Views_Bool_Exp>;
};


export type Subscription_RootAnalytics_Store_MetricsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Store_Metrics_Bool_Exp>;
};


export type Subscription_RootAnalytics_Store_Metrics_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Store_Metrics_Bool_Exp>;
};


export type Subscription_RootAnalytics_Store_Metrics_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootAnalytics_Store_Metrics_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Analytics_Store_Metrics_Stream_Cursor_Input>>;
  where?: InputMaybe<Analytics_Store_Metrics_Bool_Exp>;
};


export type Subscription_RootAnalytics_Store_ViewsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Store_Views_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Store_Views_Order_By>>;
  where?: InputMaybe<Analytics_Store_Views_Bool_Exp>;
};


export type Subscription_RootAnalytics_Store_Views_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Store_Views_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Store_Views_Order_By>>;
  where?: InputMaybe<Analytics_Store_Views_Bool_Exp>;
};


export type Subscription_RootAnalytics_Store_Views_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootAnalytics_Store_Views_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Analytics_Store_Views_Stream_Cursor_Input>>;
  where?: InputMaybe<Analytics_Store_Views_Bool_Exp>;
};


export type Subscription_RootAnalytics_Weekly_Store_MetricsArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Weekly_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Weekly_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Weekly_Store_Metrics_Bool_Exp>;
};


export type Subscription_RootAnalytics_Weekly_Store_Metrics_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Analytics_Weekly_Store_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Analytics_Weekly_Store_Metrics_Order_By>>;
  where?: InputMaybe<Analytics_Weekly_Store_Metrics_Bool_Exp>;
};


export type Subscription_RootAnalytics_Weekly_Store_Metrics_By_PkArgs = {
  ID: Scalars['uuid']['input'];
  creatorID: Scalars['String']['input'];
};


export type Subscription_RootAnalytics_Weekly_Store_Metrics_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Analytics_Weekly_Store_Metrics_Stream_Cursor_Input>>;
  where?: InputMaybe<Analytics_Weekly_Store_Metrics_Bool_Exp>;
};


export type Subscription_RootCalendar_AvailabilityArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Availability_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Availability_Order_By>>;
  where?: InputMaybe<Calendar_Availability_Bool_Exp>;
};


export type Subscription_RootCalendar_Availability_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Availability_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Availability_Order_By>>;
  where?: InputMaybe<Calendar_Availability_Bool_Exp>;
};


export type Subscription_RootCalendar_Availability_By_PkArgs = {
  productID: Scalars['uuid']['input'];
};


export type Subscription_RootCalendar_Availability_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Calendar_Availability_Stream_Cursor_Input>>;
  where?: InputMaybe<Calendar_Availability_Bool_Exp>;
};


export type Subscription_RootCalendar_BookingsArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Bookings_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Bookings_Order_By>>;
  where?: InputMaybe<Calendar_Bookings_Bool_Exp>;
};


export type Subscription_RootCalendar_Bookings_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Bookings_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Bookings_Order_By>>;
  where?: InputMaybe<Calendar_Bookings_Bool_Exp>;
};


export type Subscription_RootCalendar_Bookings_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootCalendar_Bookings_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Calendar_Bookings_Stream_Cursor_Input>>;
  where?: InputMaybe<Calendar_Bookings_Bool_Exp>;
};


export type Subscription_RootCalendar_ExceptionsArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Exceptions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Exceptions_Order_By>>;
  where?: InputMaybe<Calendar_Exceptions_Bool_Exp>;
};


export type Subscription_RootCalendar_Exceptions_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Calendar_Exceptions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Calendar_Exceptions_Order_By>>;
  where?: InputMaybe<Calendar_Exceptions_Bool_Exp>;
};


export type Subscription_RootCalendar_Exceptions_By_PkArgs = {
  productID: Scalars['uuid']['input'];
};


export type Subscription_RootCalendar_Exceptions_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Calendar_Exceptions_Stream_Cursor_Input>>;
  where?: InputMaybe<Calendar_Exceptions_Bool_Exp>;
};


export type Subscription_RootContent_Course_DetailsArgs = {
  distinct_on?: InputMaybe<Array<Content_Course_Details_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Course_Details_Order_By>>;
  where?: InputMaybe<Content_Course_Details_Bool_Exp>;
};


export type Subscription_RootContent_Course_Details_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Content_Course_Details_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Course_Details_Order_By>>;
  where?: InputMaybe<Content_Course_Details_Bool_Exp>;
};


export type Subscription_RootContent_Course_Details_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootContent_Course_Details_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Content_Course_Details_Stream_Cursor_Input>>;
  where?: InputMaybe<Content_Course_Details_Bool_Exp>;
};


export type Subscription_RootContent_Course_SectionsArgs = {
  distinct_on?: InputMaybe<Array<Content_Course_Sections_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Course_Sections_Order_By>>;
  where?: InputMaybe<Content_Course_Sections_Bool_Exp>;
};


export type Subscription_RootContent_Course_Sections_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Content_Course_Sections_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Course_Sections_Order_By>>;
  where?: InputMaybe<Content_Course_Sections_Bool_Exp>;
};


export type Subscription_RootContent_Course_Sections_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootContent_Course_Sections_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Content_Course_Sections_Stream_Cursor_Input>>;
  where?: InputMaybe<Content_Course_Sections_Bool_Exp>;
};


export type Subscription_RootContent_Pay_Per_View_ContentArgs = {
  distinct_on?: InputMaybe<Array<Content_Pay_Per_View_Content_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Pay_Per_View_Content_Order_By>>;
  where?: InputMaybe<Content_Pay_Per_View_Content_Bool_Exp>;
};


export type Subscription_RootContent_Pay_Per_View_Content_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Content_Pay_Per_View_Content_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Content_Pay_Per_View_Content_Order_By>>;
  where?: InputMaybe<Content_Pay_Per_View_Content_Bool_Exp>;
};


export type Subscription_RootContent_Pay_Per_View_Content_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootContent_Pay_Per_View_Content_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Content_Pay_Per_View_Content_Stream_Cursor_Input>>;
  where?: InputMaybe<Content_Pay_Per_View_Content_Bool_Exp>;
};


export type Subscription_RootFundraising_Campaign_CategoriesArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Categories_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Categories_Bool_Exp>;
};


export type Subscription_RootFundraising_Campaign_Categories_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Categories_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Categories_Bool_Exp>;
};


export type Subscription_RootFundraising_Campaign_Categories_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootFundraising_Campaign_Categories_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Fundraising_Campaign_Categories_Stream_Cursor_Input>>;
  where?: InputMaybe<Fundraising_Campaign_Categories_Bool_Exp>;
};


export type Subscription_RootFundraising_Campaign_Category_RelationsArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
};


export type Subscription_RootFundraising_Campaign_Category_Relations_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Category_Relations_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
};


export type Subscription_RootFundraising_Campaign_Category_Relations_By_PkArgs = {
  campaignID: Scalars['uuid']['input'];
  categoryID: Scalars['uuid']['input'];
};


export type Subscription_RootFundraising_Campaign_Category_Relations_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Fundraising_Campaign_Category_Relations_Stream_Cursor_Input>>;
  where?: InputMaybe<Fundraising_Campaign_Category_Relations_Bool_Exp>;
};


export type Subscription_RootFundraising_Campaign_UpdatesArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Updates_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Updates_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Updates_Bool_Exp>;
};


export type Subscription_RootFundraising_Campaign_Updates_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaign_Updates_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaign_Updates_Order_By>>;
  where?: InputMaybe<Fundraising_Campaign_Updates_Bool_Exp>;
};


export type Subscription_RootFundraising_Campaign_Updates_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootFundraising_Campaign_Updates_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Fundraising_Campaign_Updates_Stream_Cursor_Input>>;
  where?: InputMaybe<Fundraising_Campaign_Updates_Bool_Exp>;
};


export type Subscription_RootFundraising_CampaignsArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaigns_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaigns_Order_By>>;
  where?: InputMaybe<Fundraising_Campaigns_Bool_Exp>;
};


export type Subscription_RootFundraising_Campaigns_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Campaigns_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Campaigns_Order_By>>;
  where?: InputMaybe<Fundraising_Campaigns_Bool_Exp>;
};


export type Subscription_RootFundraising_Campaigns_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootFundraising_Campaigns_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Fundraising_Campaigns_Stream_Cursor_Input>>;
  where?: InputMaybe<Fundraising_Campaigns_Bool_Exp>;
};


export type Subscription_RootFundraising_ContributionsArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Contributions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Contributions_Order_By>>;
  where?: InputMaybe<Fundraising_Contributions_Bool_Exp>;
};


export type Subscription_RootFundraising_Contributions_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Fundraising_Contributions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Fundraising_Contributions_Order_By>>;
  where?: InputMaybe<Fundraising_Contributions_Bool_Exp>;
};


export type Subscription_RootFundraising_Contributions_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootFundraising_Contributions_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Fundraising_Contributions_Stream_Cursor_Input>>;
  where?: InputMaybe<Fundraising_Contributions_Bool_Exp>;
};


export type Subscription_RootLink_ClicksArgs = {
  distinct_on?: InputMaybe<Array<Link_Clicks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Link_Clicks_Order_By>>;
  where?: InputMaybe<Link_Clicks_Bool_Exp>;
};


export type Subscription_RootLink_Clicks_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Link_Clicks_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Link_Clicks_Order_By>>;
  where?: InputMaybe<Link_Clicks_Bool_Exp>;
};


export type Subscription_RootLink_Clicks_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootLink_Clicks_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Link_Clicks_Stream_Cursor_Input>>;
  where?: InputMaybe<Link_Clicks_Bool_Exp>;
};


export type Subscription_RootLink_DetailsArgs = {
  distinct_on?: InputMaybe<Array<Link_Details_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Link_Details_Order_By>>;
  where?: InputMaybe<Link_Details_Bool_Exp>;
};


export type Subscription_RootLink_Details_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Link_Details_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Link_Details_Order_By>>;
  where?: InputMaybe<Link_Details_Bool_Exp>;
};


export type Subscription_RootLink_Details_By_PkArgs = {
  id: Scalars['uuid']['input'];
};


export type Subscription_RootLink_Details_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Link_Details_Stream_Cursor_Input>>;
  where?: InputMaybe<Link_Details_Bool_Exp>;
};


export type Subscription_RootOauth_UsersArgs = {
  distinct_on?: InputMaybe<Array<Oauth_Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Oauth_Users_Order_By>>;
  where?: InputMaybe<Oauth_Users_Bool_Exp>;
};


export type Subscription_RootOauth_Users_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Oauth_Users_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Oauth_Users_Order_By>>;
  where?: InputMaybe<Oauth_Users_Bool_Exp>;
};


export type Subscription_RootOauth_Users_By_PkArgs = {
  ID: Scalars['String']['input'];
};


export type Subscription_RootOauth_Users_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Oauth_Users_Stream_Cursor_Input>>;
  where?: InputMaybe<Oauth_Users_Bool_Exp>;
};


export type Subscription_RootPayments_Bank_AccountsArgs = {
  distinct_on?: InputMaybe<Array<Payments_Bank_Accounts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Bank_Accounts_Order_By>>;
  where?: InputMaybe<Payments_Bank_Accounts_Bool_Exp>;
};


export type Subscription_RootPayments_Bank_Accounts_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Payments_Bank_Accounts_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Bank_Accounts_Order_By>>;
  where?: InputMaybe<Payments_Bank_Accounts_Bool_Exp>;
};


export type Subscription_RootPayments_Bank_Accounts_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootPayments_Bank_Accounts_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Payments_Bank_Accounts_Stream_Cursor_Input>>;
  where?: InputMaybe<Payments_Bank_Accounts_Bool_Exp>;
};


export type Subscription_RootPayments_OrdersArgs = {
  distinct_on?: InputMaybe<Array<Payments_Orders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Orders_Order_By>>;
  where?: InputMaybe<Payments_Orders_Bool_Exp>;
};


export type Subscription_RootPayments_Orders_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Payments_Orders_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Orders_Order_By>>;
  where?: InputMaybe<Payments_Orders_Bool_Exp>;
};


export type Subscription_RootPayments_Orders_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootPayments_Orders_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Payments_Orders_Stream_Cursor_Input>>;
  where?: InputMaybe<Payments_Orders_Bool_Exp>;
};


export type Subscription_RootPayments_SubscriptionsArgs = {
  distinct_on?: InputMaybe<Array<Payments_Subscriptions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Subscriptions_Order_By>>;
  where?: InputMaybe<Payments_Subscriptions_Bool_Exp>;
};


export type Subscription_RootPayments_Subscriptions_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Payments_Subscriptions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Subscriptions_Order_By>>;
  where?: InputMaybe<Payments_Subscriptions_Bool_Exp>;
};


export type Subscription_RootPayments_Subscriptions_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootPayments_Subscriptions_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Payments_Subscriptions_Stream_Cursor_Input>>;
  where?: InputMaybe<Payments_Subscriptions_Bool_Exp>;
};


export type Subscription_RootPayments_WithdrawalsArgs = {
  distinct_on?: InputMaybe<Array<Payments_Withdrawals_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Withdrawals_Order_By>>;
  where?: InputMaybe<Payments_Withdrawals_Bool_Exp>;
};


export type Subscription_RootPayments_Withdrawals_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Payments_Withdrawals_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Payments_Withdrawals_Order_By>>;
  where?: InputMaybe<Payments_Withdrawals_Bool_Exp>;
};


export type Subscription_RootPayments_Withdrawals_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootPayments_Withdrawals_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Payments_Withdrawals_Stream_Cursor_Input>>;
  where?: InputMaybe<Payments_Withdrawals_Bool_Exp>;
};


export type Subscription_RootProfile_DiscordArgs = {
  distinct_on?: InputMaybe<Array<Profile_Discord_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Discord_Order_By>>;
  where?: InputMaybe<Profile_Discord_Bool_Exp>;
};


export type Subscription_RootProfile_Discord_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Discord_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Discord_Order_By>>;
  where?: InputMaybe<Profile_Discord_Bool_Exp>;
};


export type Subscription_RootProfile_Discord_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootProfile_Discord_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Profile_Discord_Stream_Cursor_Input>>;
  where?: InputMaybe<Profile_Discord_Bool_Exp>;
};


export type Subscription_RootProfile_EmailArgs = {
  distinct_on?: InputMaybe<Array<Profile_Email_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Email_Order_By>>;
  where?: InputMaybe<Profile_Email_Bool_Exp>;
};


export type Subscription_RootProfile_Email_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Email_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Email_Order_By>>;
  where?: InputMaybe<Profile_Email_Bool_Exp>;
};


export type Subscription_RootProfile_Email_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootProfile_Email_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Profile_Email_Stream_Cursor_Input>>;
  where?: InputMaybe<Profile_Email_Bool_Exp>;
};


export type Subscription_RootProfile_Service_FeesArgs = {
  distinct_on?: InputMaybe<Array<Profile_Service_Fees_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Service_Fees_Order_By>>;
  where?: InputMaybe<Profile_Service_Fees_Bool_Exp>;
};


export type Subscription_RootProfile_Service_Fees_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Service_Fees_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Service_Fees_Order_By>>;
  where?: InputMaybe<Profile_Service_Fees_Bool_Exp>;
};


export type Subscription_RootProfile_Service_Fees_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootProfile_Service_Fees_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Profile_Service_Fees_Stream_Cursor_Input>>;
  where?: InputMaybe<Profile_Service_Fees_Bool_Exp>;
};


export type Subscription_RootProfile_Social_LinksArgs = {
  distinct_on?: InputMaybe<Array<Profile_Social_Links_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Social_Links_Order_By>>;
  where?: InputMaybe<Profile_Social_Links_Bool_Exp>;
};


export type Subscription_RootProfile_Social_Links_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Social_Links_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Social_Links_Order_By>>;
  where?: InputMaybe<Profile_Social_Links_Bool_Exp>;
};


export type Subscription_RootProfile_Social_Links_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootProfile_Social_Links_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Profile_Social_Links_Stream_Cursor_Input>>;
  where?: InputMaybe<Profile_Social_Links_Bool_Exp>;
};


export type Subscription_RootProfile_User_MetricsArgs = {
  distinct_on?: InputMaybe<Array<Profile_User_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_User_Metrics_Order_By>>;
  where?: InputMaybe<Profile_User_Metrics_Bool_Exp>;
};


export type Subscription_RootProfile_User_Metrics_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_User_Metrics_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_User_Metrics_Order_By>>;
  where?: InputMaybe<Profile_User_Metrics_Bool_Exp>;
};


export type Subscription_RootProfile_User_Metrics_By_PkArgs = {
  followersCount: Scalars['Int']['input'];
};


export type Subscription_RootProfile_User_Metrics_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Profile_User_Metrics_Stream_Cursor_Input>>;
  where?: InputMaybe<Profile_User_Metrics_Bool_Exp>;
};


export type Subscription_RootProfile_User_ProfilesArgs = {
  distinct_on?: InputMaybe<Array<Profile_User_Profiles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_User_Profiles_Order_By>>;
  where?: InputMaybe<Profile_User_Profiles_Bool_Exp>;
};


export type Subscription_RootProfile_User_Profiles_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_User_Profiles_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_User_Profiles_Order_By>>;
  where?: InputMaybe<Profile_User_Profiles_Bool_Exp>;
};


export type Subscription_RootProfile_User_Profiles_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootProfile_User_Profiles_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Profile_User_Profiles_Stream_Cursor_Input>>;
  where?: InputMaybe<Profile_User_Profiles_Bool_Exp>;
};


export type Subscription_RootProfile_WhatsappArgs = {
  distinct_on?: InputMaybe<Array<Profile_Whatsapp_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Whatsapp_Order_By>>;
  where?: InputMaybe<Profile_Whatsapp_Bool_Exp>;
};


export type Subscription_RootProfile_Whatsapp_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Profile_Whatsapp_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Profile_Whatsapp_Order_By>>;
  where?: InputMaybe<Profile_Whatsapp_Bool_Exp>;
};


export type Subscription_RootProfile_Whatsapp_By_PkArgs = {
  ID: Scalars['uuid']['input'];
  userID: Scalars['String']['input'];
};


export type Subscription_RootProfile_Whatsapp_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Profile_Whatsapp_Stream_Cursor_Input>>;
  where?: InputMaybe<Profile_Whatsapp_Bool_Exp>;
};


export type Subscription_RootQna_AnswersArgs = {
  distinct_on?: InputMaybe<Array<Qna_Answers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Qna_Answers_Order_By>>;
  where?: InputMaybe<Qna_Answers_Bool_Exp>;
};


export type Subscription_RootQna_Answers_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Qna_Answers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Qna_Answers_Order_By>>;
  where?: InputMaybe<Qna_Answers_Bool_Exp>;
};


export type Subscription_RootQna_Answers_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootQna_Answers_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Qna_Answers_Stream_Cursor_Input>>;
  where?: InputMaybe<Qna_Answers_Bool_Exp>;
};


export type Subscription_RootQna_QuestionsArgs = {
  distinct_on?: InputMaybe<Array<Qna_Questions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Qna_Questions_Order_By>>;
  where?: InputMaybe<Qna_Questions_Bool_Exp>;
};


export type Subscription_RootQna_Questions_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Qna_Questions_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Qna_Questions_Order_By>>;
  where?: InputMaybe<Qna_Questions_Bool_Exp>;
};


export type Subscription_RootQna_Questions_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootQna_Questions_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Qna_Questions_Stream_Cursor_Input>>;
  where?: InputMaybe<Qna_Questions_Bool_Exp>;
};


export type Subscription_RootReferrals_ReferralsArgs = {
  distinct_on?: InputMaybe<Array<Referrals_Referrals_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Referrals_Referrals_Order_By>>;
  where?: InputMaybe<Referrals_Referrals_Bool_Exp>;
};


export type Subscription_RootReferrals_Referrals_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Referrals_Referrals_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Referrals_Referrals_Order_By>>;
  where?: InputMaybe<Referrals_Referrals_Bool_Exp>;
};


export type Subscription_RootReferrals_Referrals_By_PkArgs = {
  userID: Scalars['String']['input'];
};


export type Subscription_RootReferrals_Referrals_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Referrals_Referrals_Stream_Cursor_Input>>;
  where?: InputMaybe<Referrals_Referrals_Bool_Exp>;
};


export type Subscription_RootReferrals_ReferrersArgs = {
  distinct_on?: InputMaybe<Array<Referrals_Referrers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Referrals_Referrers_Order_By>>;
  where?: InputMaybe<Referrals_Referrers_Bool_Exp>;
};


export type Subscription_RootReferrals_Referrers_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Referrals_Referrers_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Referrals_Referrers_Order_By>>;
  where?: InputMaybe<Referrals_Referrers_Bool_Exp>;
};


export type Subscription_RootReferrals_Referrers_By_PkArgs = {
  ID: Scalars['String']['input'];
};


export type Subscription_RootReferrals_Referrers_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Referrals_Referrers_Stream_Cursor_Input>>;
  where?: InputMaybe<Referrals_Referrers_Bool_Exp>;
};


export type Subscription_RootRequests_RequestsArgs = {
  distinct_on?: InputMaybe<Array<Requests_Requests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Requests_Requests_Order_By>>;
  where?: InputMaybe<Requests_Requests_Bool_Exp>;
};


export type Subscription_RootRequests_Requests_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Requests_Requests_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Requests_Requests_Order_By>>;
  where?: InputMaybe<Requests_Requests_Bool_Exp>;
};


export type Subscription_RootRequests_Requests_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootRequests_Requests_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Requests_Requests_Stream_Cursor_Input>>;
  where?: InputMaybe<Requests_Requests_Bool_Exp>;
};


export type Subscription_RootRequests_ResponsesArgs = {
  distinct_on?: InputMaybe<Array<Requests_Responses_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Requests_Responses_Order_By>>;
  where?: InputMaybe<Requests_Responses_Bool_Exp>;
};


export type Subscription_RootRequests_Responses_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Requests_Responses_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Requests_Responses_Order_By>>;
  where?: InputMaybe<Requests_Responses_Bool_Exp>;
};


export type Subscription_RootRequests_Responses_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootRequests_Responses_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Requests_Responses_Stream_Cursor_Input>>;
  where?: InputMaybe<Requests_Responses_Bool_Exp>;
};


export type Subscription_RootStore_CategoriesArgs = {
  distinct_on?: InputMaybe<Array<Store_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Categories_Order_By>>;
  where?: InputMaybe<Store_Categories_Bool_Exp>;
};


export type Subscription_RootStore_Categories_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Categories_Order_By>>;
  where?: InputMaybe<Store_Categories_Bool_Exp>;
};


export type Subscription_RootStore_Categories_By_PkArgs = {
  value: Scalars['String']['input'];
};


export type Subscription_RootStore_Categories_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Store_Categories_Stream_Cursor_Input>>;
  where?: InputMaybe<Store_Categories_Bool_Exp>;
};


export type Subscription_RootStore_ProductsArgs = {
  distinct_on?: InputMaybe<Array<Store_Products_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Products_Order_By>>;
  where?: InputMaybe<Store_Products_Bool_Exp>;
};


export type Subscription_RootStore_Products_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Products_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Products_Order_By>>;
  where?: InputMaybe<Store_Products_Bool_Exp>;
};


export type Subscription_RootStore_Products_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootStore_Products_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Store_Products_Stream_Cursor_Input>>;
  where?: InputMaybe<Store_Products_Bool_Exp>;
};


export type Subscription_RootStore_Store_CategoriesArgs = {
  distinct_on?: InputMaybe<Array<Store_Store_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Store_Categories_Order_By>>;
  where?: InputMaybe<Store_Store_Categories_Bool_Exp>;
};


export type Subscription_RootStore_Store_Categories_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Store_Categories_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Store_Categories_Order_By>>;
  where?: InputMaybe<Store_Store_Categories_Bool_Exp>;
};


export type Subscription_RootStore_Store_Categories_By_PkArgs = {
  category: Scalars['String']['input'];
  storeID: Scalars['uuid']['input'];
};


export type Subscription_RootStore_Store_Categories_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Store_Store_Categories_Stream_Cursor_Input>>;
  where?: InputMaybe<Store_Store_Categories_Bool_Exp>;
};


export type Subscription_RootStore_StoresArgs = {
  distinct_on?: InputMaybe<Array<Store_Stores_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Stores_Order_By>>;
  where?: InputMaybe<Store_Stores_Bool_Exp>;
};


export type Subscription_RootStore_Stores_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Stores_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Stores_Order_By>>;
  where?: InputMaybe<Store_Stores_Bool_Exp>;
};


export type Subscription_RootStore_Stores_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootStore_Stores_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Store_Stores_Stream_Cursor_Input>>;
  where?: InputMaybe<Store_Stores_Bool_Exp>;
};


export type Subscription_RootStore_ThemeArgs = {
  distinct_on?: InputMaybe<Array<Store_Theme_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Theme_Order_By>>;
  where?: InputMaybe<Store_Theme_Bool_Exp>;
};


export type Subscription_RootStore_Theme_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Store_Theme_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Store_Theme_Order_By>>;
  where?: InputMaybe<Store_Theme_Bool_Exp>;
};


export type Subscription_RootStore_Theme_By_PkArgs = {
  ID: Scalars['Int']['input'];
};


export type Subscription_RootStore_Theme_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Store_Theme_Stream_Cursor_Input>>;
  where?: InputMaybe<Store_Theme_Bool_Exp>;
};


export type Subscription_RootTips_TipsArgs = {
  distinct_on?: InputMaybe<Array<Tips_Tips_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Tips_Tips_Order_By>>;
  where?: InputMaybe<Tips_Tips_Bool_Exp>;
};


export type Subscription_RootTips_Tips_AggregateArgs = {
  distinct_on?: InputMaybe<Array<Tips_Tips_Select_Column>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<Array<Tips_Tips_Order_By>>;
  where?: InputMaybe<Tips_Tips_Bool_Exp>;
};


export type Subscription_RootTips_Tips_By_PkArgs = {
  ID: Scalars['uuid']['input'];
};


export type Subscription_RootTips_Tips_StreamArgs = {
  batch_size: Scalars['Int']['input'];
  cursor: Array<InputMaybe<Tips_Tips_Stream_Cursor_Input>>;
  where?: InputMaybe<Tips_Tips_Bool_Exp>;
};

/** Boolean expression to compare columns of type "timestamp". All fields are combined with logical 'AND'. */
export type Timestamp_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['timestamp']['input']>;
  _gt?: InputMaybe<Scalars['timestamp']['input']>;
  _gte?: InputMaybe<Scalars['timestamp']['input']>;
  _in?: InputMaybe<Array<Scalars['timestamp']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['timestamp']['input']>;
  _lte?: InputMaybe<Scalars['timestamp']['input']>;
  _neq?: InputMaybe<Scalars['timestamp']['input']>;
  _nin?: InputMaybe<Array<Scalars['timestamp']['input']>>;
};

/** Boolean expression to compare columns of type "timestamptz". All fields are combined with logical 'AND'. */
export type Timestamptz_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['timestamptz']['input']>;
  _gt?: InputMaybe<Scalars['timestamptz']['input']>;
  _gte?: InputMaybe<Scalars['timestamptz']['input']>;
  _in?: InputMaybe<Array<Scalars['timestamptz']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['timestamptz']['input']>;
  _lte?: InputMaybe<Scalars['timestamptz']['input']>;
  _neq?: InputMaybe<Scalars['timestamptz']['input']>;
  _nin?: InputMaybe<Array<Scalars['timestamptz']['input']>>;
};

/** columns and relationships of "tips.tips" */
export type Tips_Tips = {
  __typename?: 'tips_tips';
  ID: Scalars['uuid']['output'];
  amount: Scalars['Int']['output'];
  createdAt: Scalars['timestamptz']['output'];
  creatorID: Scalars['String']['output'];
  isAnonymous: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
  productID: Scalars['uuid']['output'];
  updatedAt: Scalars['timestamptz']['output'];
  userEmail: Scalars['String']['output'];
  youtubeURL: Scalars['String']['output'];
};

/** aggregated selection of "tips.tips" */
export type Tips_Tips_Aggregate = {
  __typename?: 'tips_tips_aggregate';
  aggregate?: Maybe<Tips_Tips_Aggregate_Fields>;
  nodes: Array<Tips_Tips>;
};

export type Tips_Tips_Aggregate_Bool_Exp = {
  bool_and?: InputMaybe<Tips_Tips_Aggregate_Bool_Exp_Bool_And>;
  bool_or?: InputMaybe<Tips_Tips_Aggregate_Bool_Exp_Bool_Or>;
  count?: InputMaybe<Tips_Tips_Aggregate_Bool_Exp_Count>;
};

export type Tips_Tips_Aggregate_Bool_Exp_Bool_And = {
  arguments: Tips_Tips_Select_Column_Tips_Tips_Aggregate_Bool_Exp_Bool_And_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Tips_Tips_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Tips_Tips_Aggregate_Bool_Exp_Bool_Or = {
  arguments: Tips_Tips_Select_Column_Tips_Tips_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Tips_Tips_Bool_Exp>;
  predicate: Boolean_Comparison_Exp;
};

export type Tips_Tips_Aggregate_Bool_Exp_Count = {
  arguments?: InputMaybe<Array<Tips_Tips_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
  filter?: InputMaybe<Tips_Tips_Bool_Exp>;
  predicate: Int_Comparison_Exp;
};

/** aggregate fields of "tips.tips" */
export type Tips_Tips_Aggregate_Fields = {
  __typename?: 'tips_tips_aggregate_fields';
  avg?: Maybe<Tips_Tips_Avg_Fields>;
  count: Scalars['Int']['output'];
  max?: Maybe<Tips_Tips_Max_Fields>;
  min?: Maybe<Tips_Tips_Min_Fields>;
  stddev?: Maybe<Tips_Tips_Stddev_Fields>;
  stddev_pop?: Maybe<Tips_Tips_Stddev_Pop_Fields>;
  stddev_samp?: Maybe<Tips_Tips_Stddev_Samp_Fields>;
  sum?: Maybe<Tips_Tips_Sum_Fields>;
  var_pop?: Maybe<Tips_Tips_Var_Pop_Fields>;
  var_samp?: Maybe<Tips_Tips_Var_Samp_Fields>;
  variance?: Maybe<Tips_Tips_Variance_Fields>;
};


/** aggregate fields of "tips.tips" */
export type Tips_Tips_Aggregate_FieldsCountArgs = {
  columns?: InputMaybe<Array<Tips_Tips_Select_Column>>;
  distinct?: InputMaybe<Scalars['Boolean']['input']>;
};

/** order by aggregate values of table "tips.tips" */
export type Tips_Tips_Aggregate_Order_By = {
  avg?: InputMaybe<Tips_Tips_Avg_Order_By>;
  count?: InputMaybe<Order_By>;
  max?: InputMaybe<Tips_Tips_Max_Order_By>;
  min?: InputMaybe<Tips_Tips_Min_Order_By>;
  stddev?: InputMaybe<Tips_Tips_Stddev_Order_By>;
  stddev_pop?: InputMaybe<Tips_Tips_Stddev_Pop_Order_By>;
  stddev_samp?: InputMaybe<Tips_Tips_Stddev_Samp_Order_By>;
  sum?: InputMaybe<Tips_Tips_Sum_Order_By>;
  var_pop?: InputMaybe<Tips_Tips_Var_Pop_Order_By>;
  var_samp?: InputMaybe<Tips_Tips_Var_Samp_Order_By>;
  variance?: InputMaybe<Tips_Tips_Variance_Order_By>;
};

/** input type for inserting array relation for remote table "tips.tips" */
export type Tips_Tips_Arr_Rel_Insert_Input = {
  data: Array<Tips_Tips_Insert_Input>;
  /** upsert condition */
  on_conflict?: InputMaybe<Tips_Tips_On_Conflict>;
};

/** aggregate avg on columns */
export type Tips_Tips_Avg_Fields = {
  __typename?: 'tips_tips_avg_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by avg() on columns of table "tips.tips" */
export type Tips_Tips_Avg_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** Boolean expression to filter rows from the table "tips.tips". All fields are combined with a logical 'AND'. */
export type Tips_Tips_Bool_Exp = {
  ID?: InputMaybe<Uuid_Comparison_Exp>;
  _and?: InputMaybe<Array<Tips_Tips_Bool_Exp>>;
  _not?: InputMaybe<Tips_Tips_Bool_Exp>;
  _or?: InputMaybe<Array<Tips_Tips_Bool_Exp>>;
  amount?: InputMaybe<Int_Comparison_Exp>;
  createdAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  creatorID?: InputMaybe<String_Comparison_Exp>;
  isAnonymous?: InputMaybe<Boolean_Comparison_Exp>;
  message?: InputMaybe<String_Comparison_Exp>;
  productID?: InputMaybe<Uuid_Comparison_Exp>;
  updatedAt?: InputMaybe<Timestamptz_Comparison_Exp>;
  userEmail?: InputMaybe<String_Comparison_Exp>;
  youtubeURL?: InputMaybe<String_Comparison_Exp>;
};

/** unique or primary key constraints on table "tips.tips" */
export enum Tips_Tips_Constraint {
  /** unique or primary key constraint on columns "ID" */
  TipsPkey = 'tips_pkey'
}

/** input type for incrementing numeric columns in table "tips.tips" */
export type Tips_Tips_Inc_Input = {
  amount?: InputMaybe<Scalars['Int']['input']>;
};

/** input type for inserting data into table "tips.tips" */
export type Tips_Tips_Insert_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  isAnonymous?: InputMaybe<Scalars['Boolean']['input']>;
  message?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
  youtubeURL?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate max on columns */
export type Tips_Tips_Max_Fields = {
  __typename?: 'tips_tips_max_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  amount?: Maybe<Scalars['Int']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userEmail?: Maybe<Scalars['String']['output']>;
  youtubeURL?: Maybe<Scalars['String']['output']>;
};

/** order by max() on columns of table "tips.tips" */
export type Tips_Tips_Max_Order_By = {
  ID?: InputMaybe<Order_By>;
  amount?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  message?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
  youtubeURL?: InputMaybe<Order_By>;
};

/** aggregate min on columns */
export type Tips_Tips_Min_Fields = {
  __typename?: 'tips_tips_min_fields';
  ID?: Maybe<Scalars['uuid']['output']>;
  amount?: Maybe<Scalars['Int']['output']>;
  createdAt?: Maybe<Scalars['timestamptz']['output']>;
  creatorID?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  productID?: Maybe<Scalars['uuid']['output']>;
  updatedAt?: Maybe<Scalars['timestamptz']['output']>;
  userEmail?: Maybe<Scalars['String']['output']>;
  youtubeURL?: Maybe<Scalars['String']['output']>;
};

/** order by min() on columns of table "tips.tips" */
export type Tips_Tips_Min_Order_By = {
  ID?: InputMaybe<Order_By>;
  amount?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  message?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
  youtubeURL?: InputMaybe<Order_By>;
};

/** response of any mutation on the table "tips.tips" */
export type Tips_Tips_Mutation_Response = {
  __typename?: 'tips_tips_mutation_response';
  /** number of rows affected by the mutation */
  affected_rows: Scalars['Int']['output'];
  /** data from the rows affected by the mutation */
  returning: Array<Tips_Tips>;
};

/** input type for inserting object relation for remote table "tips.tips" */
export type Tips_Tips_Obj_Rel_Insert_Input = {
  data: Tips_Tips_Insert_Input;
  /** upsert condition */
  on_conflict?: InputMaybe<Tips_Tips_On_Conflict>;
};

/** on_conflict condition type for table "tips.tips" */
export type Tips_Tips_On_Conflict = {
  constraint: Tips_Tips_Constraint;
  update_columns?: Array<Tips_Tips_Update_Column>;
  where?: InputMaybe<Tips_Tips_Bool_Exp>;
};

/** Ordering options when selecting data from "tips.tips". */
export type Tips_Tips_Order_By = {
  ID?: InputMaybe<Order_By>;
  amount?: InputMaybe<Order_By>;
  createdAt?: InputMaybe<Order_By>;
  creatorID?: InputMaybe<Order_By>;
  isAnonymous?: InputMaybe<Order_By>;
  message?: InputMaybe<Order_By>;
  productID?: InputMaybe<Order_By>;
  updatedAt?: InputMaybe<Order_By>;
  userEmail?: InputMaybe<Order_By>;
  youtubeURL?: InputMaybe<Order_By>;
};

/** primary key columns input for table: tips.tips */
export type Tips_Tips_Pk_Columns_Input = {
  ID: Scalars['uuid']['input'];
};

/** select columns of table "tips.tips" */
export enum Tips_Tips_Select_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Amount = 'amount',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  IsAnonymous = 'isAnonymous',
  /** column name */
  Message = 'message',
  /** column name */
  ProductId = 'productID',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserEmail = 'userEmail',
  /** column name */
  YoutubeUrl = 'youtubeURL'
}

/** select "tips_tips_aggregate_bool_exp_bool_and_arguments_columns" columns of table "tips.tips" */
export enum Tips_Tips_Select_Column_Tips_Tips_Aggregate_Bool_Exp_Bool_And_Arguments_Columns {
  /** column name */
  IsAnonymous = 'isAnonymous'
}

/** select "tips_tips_aggregate_bool_exp_bool_or_arguments_columns" columns of table "tips.tips" */
export enum Tips_Tips_Select_Column_Tips_Tips_Aggregate_Bool_Exp_Bool_Or_Arguments_Columns {
  /** column name */
  IsAnonymous = 'isAnonymous'
}

/** input type for updating data in table "tips.tips" */
export type Tips_Tips_Set_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  isAnonymous?: InputMaybe<Scalars['Boolean']['input']>;
  message?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
  youtubeURL?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate stddev on columns */
export type Tips_Tips_Stddev_Fields = {
  __typename?: 'tips_tips_stddev_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev() on columns of table "tips.tips" */
export type Tips_Tips_Stddev_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** aggregate stddev_pop on columns */
export type Tips_Tips_Stddev_Pop_Fields = {
  __typename?: 'tips_tips_stddev_pop_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_pop() on columns of table "tips.tips" */
export type Tips_Tips_Stddev_Pop_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** aggregate stddev_samp on columns */
export type Tips_Tips_Stddev_Samp_Fields = {
  __typename?: 'tips_tips_stddev_samp_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by stddev_samp() on columns of table "tips.tips" */
export type Tips_Tips_Stddev_Samp_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** Streaming cursor of the table "tips_tips" */
export type Tips_Tips_Stream_Cursor_Input = {
  /** Stream column input with initial value */
  initial_value: Tips_Tips_Stream_Cursor_Value_Input;
  /** cursor ordering */
  ordering?: InputMaybe<Cursor_Ordering>;
};

/** Initial value of the column from where the streaming should start */
export type Tips_Tips_Stream_Cursor_Value_Input = {
  ID?: InputMaybe<Scalars['uuid']['input']>;
  amount?: InputMaybe<Scalars['Int']['input']>;
  createdAt?: InputMaybe<Scalars['timestamptz']['input']>;
  creatorID?: InputMaybe<Scalars['String']['input']>;
  isAnonymous?: InputMaybe<Scalars['Boolean']['input']>;
  message?: InputMaybe<Scalars['String']['input']>;
  productID?: InputMaybe<Scalars['uuid']['input']>;
  updatedAt?: InputMaybe<Scalars['timestamptz']['input']>;
  userEmail?: InputMaybe<Scalars['String']['input']>;
  youtubeURL?: InputMaybe<Scalars['String']['input']>;
};

/** aggregate sum on columns */
export type Tips_Tips_Sum_Fields = {
  __typename?: 'tips_tips_sum_fields';
  amount?: Maybe<Scalars['Int']['output']>;
};

/** order by sum() on columns of table "tips.tips" */
export type Tips_Tips_Sum_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** update columns of table "tips.tips" */
export enum Tips_Tips_Update_Column {
  /** column name */
  Id = 'ID',
  /** column name */
  Amount = 'amount',
  /** column name */
  CreatedAt = 'createdAt',
  /** column name */
  CreatorId = 'creatorID',
  /** column name */
  IsAnonymous = 'isAnonymous',
  /** column name */
  Message = 'message',
  /** column name */
  ProductId = 'productID',
  /** column name */
  UpdatedAt = 'updatedAt',
  /** column name */
  UserEmail = 'userEmail',
  /** column name */
  YoutubeUrl = 'youtubeURL'
}

export type Tips_Tips_Updates = {
  /** increments the numeric columns with given value of the filtered values */
  _inc?: InputMaybe<Tips_Tips_Inc_Input>;
  /** sets the columns of the filtered rows to the given values */
  _set?: InputMaybe<Tips_Tips_Set_Input>;
  /** filter the rows which have to be updated */
  where: Tips_Tips_Bool_Exp;
};

/** aggregate var_pop on columns */
export type Tips_Tips_Var_Pop_Fields = {
  __typename?: 'tips_tips_var_pop_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by var_pop() on columns of table "tips.tips" */
export type Tips_Tips_Var_Pop_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** aggregate var_samp on columns */
export type Tips_Tips_Var_Samp_Fields = {
  __typename?: 'tips_tips_var_samp_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by var_samp() on columns of table "tips.tips" */
export type Tips_Tips_Var_Samp_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** aggregate variance on columns */
export type Tips_Tips_Variance_Fields = {
  __typename?: 'tips_tips_variance_fields';
  amount?: Maybe<Scalars['Float']['output']>;
};

/** order by variance() on columns of table "tips.tips" */
export type Tips_Tips_Variance_Order_By = {
  amount?: InputMaybe<Order_By>;
};

/** Boolean expression to compare columns of type "user_role". All fields are combined with logical 'AND'. */
export type User_Role_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['user_role']['input']>;
  _gt?: InputMaybe<Scalars['user_role']['input']>;
  _gte?: InputMaybe<Scalars['user_role']['input']>;
  _in?: InputMaybe<Array<Scalars['user_role']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['user_role']['input']>;
  _lte?: InputMaybe<Scalars['user_role']['input']>;
  _neq?: InputMaybe<Scalars['user_role']['input']>;
  _nin?: InputMaybe<Array<Scalars['user_role']['input']>>;
};

/** Boolean expression to compare columns of type "uuid". All fields are combined with logical 'AND'. */
export type Uuid_Comparison_Exp = {
  _eq?: InputMaybe<Scalars['uuid']['input']>;
  _gt?: InputMaybe<Scalars['uuid']['input']>;
  _gte?: InputMaybe<Scalars['uuid']['input']>;
  _in?: InputMaybe<Array<Scalars['uuid']['input']>>;
  _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  _lt?: InputMaybe<Scalars['uuid']['input']>;
  _lte?: InputMaybe<Scalars['uuid']['input']>;
  _neq?: InputMaybe<Scalars['uuid']['input']>;
  _nin?: InputMaybe<Array<Scalars['uuid']['input']>>;
};

export type CreatorAnalyticsFragment = { __typename?: 'CreatorAnalytics', storeViews: number, productViews: number, revenues: number, orders: number, contributors: Array<{ __typename?: 'AnalyticsContributor', email: string, amount: number }> };

export type CreatorAnalyticsQueryVariables = Exact<{ [key: string]: never; }>;


export type CreatorAnalyticsQuery = { __typename?: 'query_root', creatorAnalytics: { __typename?: 'CreatorAnalytics', storeViews: number, productViews: number, revenues: number, orders: number, contributors: Array<{ __typename?: 'AnalyticsContributor', email: string, amount: number }> } };

export type AvailableTimeSlotsQueryVariables = Exact<{
  productId: Scalars['String']['input'];
  date: Scalars['DateTime']['input'];
}>;


export type AvailableTimeSlotsQuery = { __typename?: 'query_root', availableTimeSlots: Array<any> };

export type CreateAnswerMutationVariables = Exact<{
  input: CreateAnswerInput;
}>;


export type CreateAnswerMutation = { __typename?: 'mutation_root', createAnswer: { __typename?: 'Answer', id: string, questionID: string, answerText: string } };

export type CreateCalendarProductMutationVariables = Exact<{
  productInput: CreateProductInput;
  calendarInput: CreateCalendarInput;
}>;


export type CreateCalendarProductMutation = { __typename?: 'mutation_root', createCalendarProduct: { __typename?: 'Product', id: string, name: string, description?: any | null, shortDescription?: string | null, price?: number | null, discount?: number | null, type: ProductType, status: ProductStatus } };

export type CreateFundraisingProductMutationVariables = Exact<{
  productInput: CreateProductInput;
  fundraisingInput: CreateFundraisingCampaignInput;
}>;


export type CreateFundraisingProductMutation = { __typename?: 'mutation_root', createFundraisingProduct: { __typename?: 'Product', id: string, name: string, description?: any | null, shortDescription?: string | null, price?: number | null, discount?: number | null, type: ProductType, status: ProductStatus } };

export type CreateLinkProductMutationVariables = Exact<{
  productInput: CreateProductInput;
  linkInput: CreateLinkInput;
}>;


export type CreateLinkProductMutation = { __typename?: 'mutation_root', createLinkProduct: { __typename?: 'Product', id: string, name: string, description?: any | null, shortDescription?: string | null, price?: number | null, discount?: number | null, type: ProductType, status: ProductStatus } };

export type ProductFragment = { __typename?: 'Product', id: string, name: string, description?: any | null, shortDescription?: string | null, price?: number | null, discount?: number | null, type: ProductType, status: ProductStatus };

export type CreateProductMutationVariables = Exact<{
  input: CreateProductInput;
}>;


export type CreateProductMutation = { __typename?: 'mutation_root', createProduct: { __typename?: 'Product', id: string, name: string, description?: any | null, shortDescription?: string | null, price?: number | null, discount?: number | null, type: ProductType, status: ProductStatus } };

export type CreateStoreMutationVariables = Exact<{
  name: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  slug: Scalars['String']['input'];
  categories: Array<Scalars['String']['input']> | Scalars['String']['input'];
}>;


export type CreateStoreMutation = { __typename?: 'mutation_root', createStore: boolean };

export type DeleteProductMutationVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type DeleteProductMutation = { __typename?: 'mutation_root', deleteProduct: boolean };

export type BalanceQueryVariables = Exact<{ [key: string]: never; }>;


export type BalanceQuery = { __typename?: 'query_root', balance: number };

export type CalendarBookingFragment = { __typename?: 'calendar_bookings', ID: any, userID?: string | null, start: any, end: any, status: string, createdAt: any, reasonRejected?: string | null, googleMeetURL?: string | null, userEmail: string, product: { __typename?: 'store_products', ID: any, name: string } };

export type GetCalendarBookingsQueryVariables = Exact<{
  userID: String_Comparison_Exp;
}>;


export type GetCalendarBookingsQuery = { __typename?: 'query_root', calendar_bookings: Array<{ __typename?: 'calendar_bookings', ID: any, userID?: string | null, start: any, end: any, status: string, createdAt: any, reasonRejected?: string | null, googleMeetURL?: string | null, userEmail: string, product: { __typename?: 'store_products', ID: any, name: string } }> };

export type CategoriesQueryVariables = Exact<{ [key: string]: never; }>;


export type CategoriesQuery = { __typename?: 'query_root', categories: Array<{ __typename?: 'Category', value: string, displayValue: string }> };

export type GetFundraisingDetailQueryVariables = Exact<{
  ID: Scalars['uuid']['input'];
}>;


export type GetFundraisingDetailQuery = { __typename?: 'query_root', fundraising_campaigns_by_pk?: { __typename?: 'fundraising_campaigns', ID: any, amount: any, createdAt: any, deadline?: any | null, status: any, productID: any, title: string, product: { __typename?: 'store_products', imageURLs: any }, contributions: Array<{ __typename?: 'fundraising_contributions', ID: any, amount: number, isAnonymous: boolean, message: string, userEmail: string, createdAt: any }>, contributions_aggregate: { __typename?: 'fundraising_contributions_aggregate', aggregate?: { __typename?: 'fundraising_contributions_aggregate_fields', count: number, sum?: { __typename?: 'fundraising_contributions_sum_fields', amount?: number | null } | null } | null } } | null };

export type FundraisingCampaignQueryFragment = { __typename?: 'fundraising_campaigns', ID: any, amount: any, createdAt: any, deadline?: any | null, status: any, productID: any, title: string, product: { __typename?: 'store_products', imageURLs: any }, contributions: Array<{ __typename?: 'fundraising_contributions', ID: any, amount: number, isAnonymous: boolean, message: string, userEmail: string, createdAt: any }>, contributions_aggregate: { __typename?: 'fundraising_contributions_aggregate', aggregate?: { __typename?: 'fundraising_contributions_aggregate_fields', count: number, sum?: { __typename?: 'fundraising_contributions_sum_fields', amount?: number | null } | null } | null } };

export type GetFundraisingsQueryVariables = Exact<{
  creatorID: String_Comparison_Exp;
}>;


export type GetFundraisingsQuery = { __typename?: 'query_root', fundraising_campaigns: Array<{ __typename?: 'fundraising_campaigns', ID: any, amount: any, createdAt: any, deadline?: any | null, status: any, productID: any, title: string, product: { __typename?: 'store_products', imageURLs: any }, contributions: Array<{ __typename?: 'fundraising_contributions', ID: any, amount: number, isAnonymous: boolean, message: string, userEmail: string, createdAt: any }>, contributions_aggregate: { __typename?: 'fundraising_contributions_aggregate', aggregate?: { __typename?: 'fundraising_contributions_aggregate_fields', count: number, sum?: { __typename?: 'fundraising_contributions_sum_fields', amount?: number | null } | null } | null } }> };

export type PayPerViewContentFragment = { __typename?: 'PayPerViewContent', id: string, productID: string, fileURL: string };

export type PayPerViewContentQueryVariables = Exact<{
  productID: Scalars['String']['input'];
}>;


export type PayPerViewContentQuery = { __typename?: 'query_root', payPerViewContent: { __typename?: 'PayPerViewContent', id: string, productID: string, fileURL: string } };

export type PaymentOrderFragment = { __typename?: 'Order', id: string, amount: number, createdAt: any, paymentStatus: PaymentStatus, userEmail: string, product: { __typename?: 'Product', id: string, name: string, imageURLs: Array<string>, type: ProductType } };

export type PaymentOrdersQueryVariables = Exact<{
  startDate: Scalars['DateTime']['input'];
  endDate: Scalars['DateTime']['input'];
}>;


export type PaymentOrdersQuery = { __typename?: 'query_root', orders: Array<{ __typename?: 'Order', id: string, amount: number, createdAt: any, paymentStatus: PaymentStatus, userEmail: string, product: { __typename?: 'Product', id: string, name: string, imageURLs: Array<string>, type: ProductType } }> };

export type PaymentWithdrawalFragment = { __typename?: 'Withdrawal', id: string, amount: number, status: string, createdAt: any };

export type PaymentWithdrawalsQueryVariables = Exact<{
  period: Scalars['Int']['input'];
}>;


export type PaymentWithdrawalsQuery = { __typename?: 'query_root', withdrawals: Array<{ __typename?: 'Withdrawal', id: string, amount: number, status: string, createdAt: any }> };

export type ProductFieldsFragment = { __typename?: 'store_products', ID: any, shortDescription?: string | null, description?: any | null, imageURLs: any, status: any, name: string, price?: any | null, discount?: any | null, ctaText?: string | null, index: number, type?: any | null, publishedAt?: any | null, updatedAt?: any | null, ctaEnabled: boolean, product_views_aggregate: { __typename?: 'analytics_product_views_aggregate', aggregate?: { __typename?: 'analytics_product_views_aggregate_fields', count: number } | null }, orders_aggregate: { __typename?: 'payments_orders_aggregate', aggregate?: { __typename?: 'payments_orders_aggregate_fields', count: number } | null }, availability?: { __typename?: 'calendar_availability', createdAt: any, productID: any, startDate: any, endDate: any, availabilityJson: any, slotDuration: number, timezone?: string | null } | null, campaign?: { __typename?: 'fundraising_campaigns', ID: any, amount: any, createdAt: any, creatorID: string, deadline?: any | null, productID: any, title: string, updatedAt: any, contributions: Array<{ __typename?: 'fundraising_contributions', amount: number, createdAt: any, isAnonymous: boolean, message: string, userEmail: string }> } | null, pay_per_view_contents: Array<{ __typename?: 'content_pay_per_view_content', fileURL: string, stock?: number | null }>, detail?: { __typename?: 'link_details', id: any, url: string } | null };

export type GetProductQueryVariables = Exact<{
  id: Scalars['uuid']['input'];
}>;


export type GetProductQuery = { __typename?: 'query_root', store_products: Array<{ __typename?: 'store_products', ID: any, shortDescription?: string | null, description?: any | null, imageURLs: any, status: any, name: string, price?: any | null, discount?: any | null, ctaText?: string | null, index: number, type?: any | null, publishedAt?: any | null, updatedAt?: any | null, ctaEnabled: boolean, product_views_aggregate: { __typename?: 'analytics_product_views_aggregate', aggregate?: { __typename?: 'analytics_product_views_aggregate_fields', count: number } | null }, orders_aggregate: { __typename?: 'payments_orders_aggregate', aggregate?: { __typename?: 'payments_orders_aggregate_fields', count: number } | null }, availability?: { __typename?: 'calendar_availability', createdAt: any, productID: any, startDate: any, endDate: any, availabilityJson: any, slotDuration: number, timezone?: string | null } | null, campaign?: { __typename?: 'fundraising_campaigns', ID: any, amount: any, createdAt: any, creatorID: string, deadline?: any | null, productID: any, title: string, updatedAt: any, contributions: Array<{ __typename?: 'fundraising_contributions', amount: number, createdAt: any, isAnonymous: boolean, message: string, userEmail: string }> } | null, pay_per_view_contents: Array<{ __typename?: 'content_pay_per_view_content', fileURL: string, stock?: number | null }>, detail?: { __typename?: 'link_details', id: any, url: string } | null }> };

export type ProductViewFragment = { __typename?: 'ProductView', views: number, clicks: number, revenue: number, totalPurchases: number, product: { __typename?: 'Product', id: string, name: string, imageURLs: Array<string>, type: ProductType } };

export type GetProductViewsQueryVariables = Exact<{
  period: Scalars['Int']['input'];
}>;


export type GetProductViewsQuery = { __typename?: 'query_root', productViews: Array<{ __typename?: 'ProductView', views: number, clicks: number, revenue: number, totalPurchases: number, product: { __typename?: 'Product', id: string, name: string, imageURLs: Array<string>, type: ProductType } }> };

export type ProductWithTipsFragment = { __typename?: 'ProductWithTips', id: string, title: string, description: string, createdAt: any, updatedAt: any, tips?: Array<{ __typename?: 'Tip', id: string, userEmail: string, amount: number, productID: string, message: string, youtubeURL?: string | null, isAnonymous: boolean, createdAt: any, updatedAt: any }> | null };

export type TipFragment = { __typename?: 'Tip', id: string, userEmail: string, amount: number, productID: string, message: string, youtubeURL?: string | null, isAnonymous: boolean, createdAt: any, updatedAt: any };

export type GetProductWithTipsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetProductWithTipsQuery = { __typename?: 'query_root', creatorTips: Array<{ __typename?: 'ProductWithTips', id: string, title: string, description: string, createdAt: any, updatedAt: any, tips?: Array<{ __typename?: 'Tip', id: string, userEmail: string, amount: number, productID: string, message: string, youtubeURL?: string | null, isAnonymous: boolean, createdAt: any, updatedAt: any }> | null }> };

export type QuestionFragment = { __typename?: 'Question', id: string, userEmail: string, creatorID: string, productID: string, questionText: string, status: QuestionStatus, isPublic: boolean, reasonRejected?: string | null, createdAt: any, updatedAt: any, answer?: { __typename?: 'Answer', id: string, questionID: string, creatorID: string, answerText: string, createdAt: any, updatedAt: any } | null };

export type GetQuestionsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetQuestionsQuery = { __typename?: 'query_root', creatorQuestions: Array<{ __typename?: 'Question', id: string, userEmail: string, creatorID: string, productID: string, questionText: string, status: QuestionStatus, isPublic: boolean, reasonRejected?: string | null, createdAt: any, updatedAt: any, answer?: { __typename?: 'Answer', id: string, questionID: string, creatorID: string, answerText: string, createdAt: any, updatedAt: any } | null }> };

export type ReferralCodeQueryVariables = Exact<{ [key: string]: never; }>;


export type ReferralCodeQuery = { __typename?: 'query_root', referralCode: string };

export type StoreDetailsQueryVariables = Exact<{
  creatorID: String_Comparison_Exp;
}>;


export type StoreDetailsQuery = { __typename?: 'query_root', store_stores: Array<{ __typename?: 'store_stores', ID: any, themeID: number, name: string, slug: string, isActive: boolean, description?: string | null, thankyouMessage?: string | null, tagline?: string | null, products: Array<{ __typename?: 'store_products', ID: any, shortDescription?: string | null, description?: any | null, imageURLs: any, status: any, name: string, price?: any | null, discount?: any | null, ctaText?: string | null, index: number, type?: any | null, publishedAt?: any | null, updatedAt?: any | null, ctaEnabled: boolean, product_views_aggregate: { __typename?: 'analytics_product_views_aggregate', aggregate?: { __typename?: 'analytics_product_views_aggregate_fields', count: number } | null }, orders_aggregate: { __typename?: 'payments_orders_aggregate', aggregate?: { __typename?: 'payments_orders_aggregate_fields', count: number } | null }, availability?: { __typename?: 'calendar_availability', createdAt: any, productID: any, startDate: any, endDate: any, availabilityJson: any, slotDuration: number, timezone?: string | null } | null, campaign?: { __typename?: 'fundraising_campaigns', ID: any, amount: any, createdAt: any, creatorID: string, deadline?: any | null, productID: any, title: string, updatedAt: any, contributions: Array<{ __typename?: 'fundraising_contributions', amount: number, createdAt: any, isAnonymous: boolean, message: string, userEmail: string }> } | null, pay_per_view_contents: Array<{ __typename?: 'content_pay_per_view_content', fileURL: string, stock?: number | null }>, detail?: { __typename?: 'link_details', id: any, url: string } | null }>, store_categories: Array<{ __typename?: 'store_store_categories', category: string }>, user: { __typename?: 'oauth_users', fullName: string, email: string, user_profile?: { __typename?: 'profile_user_profiles', avatarURL?: string | null, bannerURL?: string | null, bio?: string | null, website?: string | null } | null, user_profiles: Array<{ __typename?: 'profile_user_profiles', avatarURL?: string | null, bannerURL?: string | null, bio?: string | null, website?: string | null, username?: string | null }>, social_links: Array<{ __typename?: 'profile_social_links', ID: any, isVerified: boolean, platform: string, url: string, username: string, isActive: boolean }>, service_fees: Array<{ __typename?: 'profile_service_fees', ID: any, productType: any, feeTaker: any }>, emails: Array<{ __typename?: 'profile_email', ID: any, email: string, isActive: boolean, label?: string | null }>, whatsapps: Array<{ __typename?: 'profile_whatsapp', ID: any, label?: string | null, isActive: boolean, number: string }>, discords: Array<{ __typename?: 'profile_discord', ID: any, isActive: boolean, label?: string | null, url: string }> } }> };

export type StoreThemeFragment = { __typename?: 'store_theme', ID: number, createdAt: any, name: string };

export type StoreThemesQueryVariables = Exact<{ [key: string]: never; }>;


export type StoreThemesQuery = { __typename?: 'query_root', store_theme: Array<{ __typename?: 'store_theme', ID: number, createdAt: any, name: string }> };

export type StoreViewFragment = { __typename?: 'StoreView', ID: string, storeID: string, creatorID: string, referrer?: string | null, viewedAt: any, date: any, durationSeconds?: number | null, country?: string | null, city?: string | null, region?: string | null, os?: string | null, browser?: string | null, device?: string | null, screenHeight?: number | null, screenWidth?: number | null, mixpanelDeviceID?: string | null, referringDomain?: string | null, url?: string | null, mpInsertID?: string | null };

export type GetStoreViewsQueryVariables = Exact<{
  period: Scalars['Int']['input'];
}>;


export type GetStoreViewsQuery = { __typename?: 'query_root', storeViews: Array<{ __typename?: 'StoreView', ID: string, storeID: string, creatorID: string, referrer?: string | null, viewedAt: any, date: any, durationSeconds?: number | null, country?: string | null, city?: string | null, region?: string | null, os?: string | null, browser?: string | null, device?: string | null, screenHeight?: number | null, screenWidth?: number | null, mixpanelDeviceID?: string | null, referringDomain?: string | null, url?: string | null, mpInsertID?: string | null }> };

export type TipsFragment = { __typename?: 'tips_tips', ID: any, amount: number, createdAt: any, isAnonymous: boolean, message: string, userEmail: string };

export type TipsAggregateFragment = { __typename?: 'tips_tips_aggregate', aggregate?: { __typename?: 'tips_tips_aggregate_fields', count: number, sum?: { __typename?: 'tips_tips_sum_fields', amount?: number | null } | null, avg?: { __typename?: 'tips_tips_avg_fields', amount?: number | null } | null } | null };

export type GetTipsQueryVariables = Exact<{
  creatorID: String_Comparison_Exp;
}>;


export type GetTipsQuery = { __typename?: 'query_root', tips_tips: Array<{ __typename?: 'tips_tips', ID: any, amount: number, createdAt: any, isAnonymous: boolean, message: string, userEmail: string }>, tips_tips_aggregate: { __typename?: 'tips_tips_aggregate', aggregate?: { __typename?: 'tips_tips_aggregate_fields', count: number, sum?: { __typename?: 'tips_tips_sum_fields', amount?: number | null } | null, avg?: { __typename?: 'tips_tips_avg_fields', amount?: number | null } | null } | null } };

export type IsStoreSlugAvailableQueryVariables = Exact<{
  slug: Scalars['String']['input'];
  storeID?: InputMaybe<Scalars['String']['input']>;
}>;


export type IsStoreSlugAvailableQuery = { __typename?: 'query_root', isStoreSlugAvailable: boolean };

export type RegisterReferralMutationVariables = Exact<{
  code: Scalars['String']['input'];
}>;


export type RegisterReferralMutation = { __typename?: 'mutation_root', registerReferral: boolean };

export type RejectQuestionMutationVariables = Exact<{
  input: RejectQuestionInput;
}>;


export type RejectQuestionMutation = { __typename?: 'mutation_root', rejectQuestion: { __typename?: 'Question', id: string, reasonRejected?: string | null } };

export type UpdateCalendarBookingStatusMutationVariables = Exact<{
  bookingID: Scalars['String']['input'];
  status: Scalars['String']['input'];
  reasonRejected?: InputMaybe<Scalars['String']['input']>;
}>;


export type UpdateCalendarBookingStatusMutation = { __typename?: 'mutation_root', updateCalendarBookingStatus: boolean };

export type UpdateCalendarProductMutationVariables = Exact<{
  productInput: UpdateProductInput;
  calendarInput: UpdateCalendarInput;
}>;


export type UpdateCalendarProductMutation = { __typename?: 'mutation_root', updateCalendarProduct: { __typename?: 'Product', id: string, name: string, description?: any | null, shortDescription?: string | null, price?: number | null, discount?: number | null, type: ProductType, status: ProductStatus } };

export type UpdateFundraisingCampaignStatusMutationVariables = Exact<{
  campaignID: Scalars['String']['input'];
  status: Scalars['String']['input'];
}>;


export type UpdateFundraisingCampaignStatusMutation = { __typename?: 'mutation_root', updateFundraisingCampaignStatus: boolean };

export type UpdateFundraisingProductMutationVariables = Exact<{
  productInput: UpdateProductInput;
  fundraisingInput: UpdateFundraisingCampaignInput;
}>;


export type UpdateFundraisingProductMutation = { __typename?: 'mutation_root', updateFundraisingProduct: { __typename?: 'Product', id: string, name: string, description?: any | null, shortDescription?: string | null, price?: number | null, discount?: number | null, type: ProductType, status: ProductStatus } };

export type UpdateLinkProductMutationVariables = Exact<{
  productInput: UpdateProductInput;
  linkInput: UpdateLinkInput;
}>;


export type UpdateLinkProductMutation = { __typename?: 'mutation_root', updateLinkProduct: { __typename?: 'Product', id: string, name: string, description?: any | null, shortDescription?: string | null, price?: number | null, discount?: number | null, type: ProductType, status: ProductStatus } };

export type UpdateProductMutationVariables = Exact<{
  input: UpdateProductInput;
}>;


export type UpdateProductMutation = { __typename?: 'mutation_root', updateProduct: { __typename?: 'Product', id: string, name: string, description?: any | null, shortDescription?: string | null, price?: number | null, discount?: number | null, type: ProductType, status: ProductStatus } };

export type UpdateProductStatusMutationVariables = Exact<{
  id: Scalars['String']['input'];
  status: Scalars['String']['input'];
}>;


export type UpdateProductStatusMutation = { __typename?: 'mutation_root', updateProductStatus: boolean };

export type UpdateQuestionPublicityMutationVariables = Exact<{
  questionID: Scalars['String']['input'];
  isPublic: Scalars['Boolean']['input'];
}>;


export type UpdateQuestionPublicityMutation = { __typename?: 'mutation_root', updateQuestionPublicity: boolean };

export type UpdateStoreMutationVariables = Exact<{
  storeId: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  slug: Scalars['String']['input'];
  socials?: InputMaybe<SocialLinkInputs>;
  whatsapp?: InputMaybe<SocialLinkWhatsappInput>;
  email?: InputMaybe<SocialLinkEmailInput>;
  discord?: InputMaybe<SocialLinkDiscordInput>;
}>;


export type UpdateStoreMutation = { __typename?: 'mutation_root', updateStore: boolean };

export type UpdateStoreProfileMutationVariables = Exact<{
  input: UpdateStoreProfileInput;
}>;


export type UpdateStoreProfileMutation = { __typename?: 'mutation_root', updateStoreProfile: boolean };

export type UpdateThemeMutationVariables = Exact<{
  storeID: Scalars['String']['input'];
  themeID: Scalars['String']['input'];
}>;


export type UpdateThemeMutation = { __typename?: 'mutation_root', updateTheme: boolean };

export type UploadPayPerViewContentMutationVariables = Exact<{
  contentInput: PayPerViewContentInput;
}>;


export type UploadPayPerViewContentMutation = { __typename?: 'mutation_root', uploadPayPerViewContent: { __typename?: 'PayPerViewContent', id: string, productID: string, fileURL: string } };

export type WhoamiQueryVariables = Exact<{ [key: string]: never; }>;


export type WhoamiQuery = { __typename?: 'query_root', whoami: { __typename?: 'User', id: string, email: string, fullName: string, role: string, phoneNumber?: string | null, onboarded?: boolean | null } };

export const CreatorAnalyticsFragmentDoc = gql`
    fragment CreatorAnalytics on CreatorAnalytics {
  storeViews
  productViews
  revenues
  orders
  contributors {
    email
    amount
  }
}
    `;
export const ProductFragmentDoc = gql`
    fragment Product on Product {
  id
  name
  description
  shortDescription
  price
  discount
  type
  status
}
    `;
export const CalendarBookingFragmentDoc = gql`
    fragment CalendarBooking on calendar_bookings {
  ID
  product {
    ID
    name
  }
  userID
  start
  end
  status
  createdAt
  reasonRejected
  googleMeetURL
  userEmail
}
    `;
export const FundraisingCampaignQueryFragmentDoc = gql`
    fragment FundraisingCampaignQuery on fundraising_campaigns {
  ID
  amount
  createdAt
  deadline
  status
  product {
    imageURLs
  }
  productID
  title
  contributions {
    ID
    amount
    isAnonymous
    message
    userEmail
    createdAt
  }
  contributions_aggregate {
    aggregate {
      sum {
        amount
      }
      count
    }
  }
}
    `;
export const PayPerViewContentFragmentDoc = gql`
    fragment PayPerViewContent on PayPerViewContent {
  id
  productID
  fileURL
}
    `;
export const PaymentOrderFragmentDoc = gql`
    fragment PaymentOrder on Order {
  id
  product {
    id
    name
    imageURLs
    type
  }
  amount
  createdAt
  paymentStatus
  userEmail
}
    `;
export const PaymentWithdrawalFragmentDoc = gql`
    fragment PaymentWithdrawal on Withdrawal {
  id
  amount
  status
  createdAt
}
    `;
export const ProductFieldsFragmentDoc = gql`
    fragment ProductFields on store_products {
  ID
  shortDescription
  description
  imageURLs
  status
  name
  price
  discount
  ctaText
  index
  type
  publishedAt
  updatedAt
  ctaEnabled
  product_views_aggregate {
    aggregate {
      count
    }
  }
  orders_aggregate {
    aggregate {
      count
    }
  }
  availability {
    createdAt
    productID
    startDate
    endDate
    availabilityJson
    slotDuration
    timezone
  }
  campaign {
    ID
    amount
    createdAt
    creatorID
    deadline
    productID
    title
    updatedAt
    contributions {
      amount
      createdAt
      isAnonymous
      message
      userEmail
    }
  }
  pay_per_view_contents {
    fileURL
    stock
  }
  detail {
    id
    url
  }
}
    `;
export const ProductViewFragmentDoc = gql`
    fragment ProductView on ProductView {
  product {
    id
    name
    imageURLs
    type
  }
  views
  clicks
  revenue
  totalPurchases
}
    `;
export const TipFragmentDoc = gql`
    fragment Tip on Tip {
  id
  userEmail
  amount
  productID
  message
  youtubeURL
  isAnonymous
  createdAt
  updatedAt
}
    `;
export const ProductWithTipsFragmentDoc = gql`
    fragment ProductWithTips on ProductWithTips {
  id
  title
  description
  tips {
    ...Tip
  }
  createdAt
  updatedAt
}
    ${TipFragmentDoc}`;
export const QuestionFragmentDoc = gql`
    fragment Question on Question {
  id
  userEmail
  creatorID
  productID
  questionText
  status
  isPublic
  reasonRejected
  createdAt
  updatedAt
  answer {
    id
    questionID
    creatorID
    answerText
    createdAt
    updatedAt
  }
}
    `;
export const StoreThemeFragmentDoc = gql`
    fragment StoreTheme on store_theme {
  ID
  createdAt
  name
}
    `;
export const StoreViewFragmentDoc = gql`
    fragment StoreView on StoreView {
  ID
  storeID
  creatorID
  referrer
  viewedAt
  date
  durationSeconds
  country
  city
  region
  os
  browser
  device
  screenHeight
  screenWidth
  mixpanelDeviceID
  referringDomain
  url
  mpInsertID
}
    `;
export const TipsFragmentDoc = gql`
    fragment Tips on tips_tips {
  ID
  amount
  createdAt
  isAnonymous
  message
  userEmail
}
    `;
export const TipsAggregateFragmentDoc = gql`
    fragment TipsAggregate on tips_tips_aggregate {
  aggregate {
    sum {
      amount
    }
    count
    avg {
      amount
    }
  }
}
    `;
export const CreatorAnalyticsDocument = gql`
    query CreatorAnalytics {
  creatorAnalytics {
    ...CreatorAnalytics
  }
}
    ${CreatorAnalyticsFragmentDoc}`;

/**
 * __useCreatorAnalyticsQuery__
 *
 * To run a query within a React component, call `useCreatorAnalyticsQuery` and pass it any options that fit your needs.
 * When your component renders, `useCreatorAnalyticsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCreatorAnalyticsQuery({
 *   variables: {
 *   },
 * });
 */
export function useCreatorAnalyticsQuery(baseOptions?: Apollo.QueryHookOptions<CreatorAnalyticsQuery, CreatorAnalyticsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CreatorAnalyticsQuery, CreatorAnalyticsQueryVariables>(CreatorAnalyticsDocument, options);
      }
export function useCreatorAnalyticsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CreatorAnalyticsQuery, CreatorAnalyticsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CreatorAnalyticsQuery, CreatorAnalyticsQueryVariables>(CreatorAnalyticsDocument, options);
        }
export type CreatorAnalyticsQueryHookResult = ReturnType<typeof useCreatorAnalyticsQuery>;
export type CreatorAnalyticsLazyQueryHookResult = ReturnType<typeof useCreatorAnalyticsLazyQuery>;
export type CreatorAnalyticsQueryResult = Apollo.QueryResult<CreatorAnalyticsQuery, CreatorAnalyticsQueryVariables>;
export const AvailableTimeSlotsDocument = gql`
    query AvailableTimeSlots($productId: String!, $date: DateTime!) {
  availableTimeSlots(productID: $productId, date: $date)
}
    `;

/**
 * __useAvailableTimeSlotsQuery__
 *
 * To run a query within a React component, call `useAvailableTimeSlotsQuery` and pass it any options that fit your needs.
 * When your component renders, `useAvailableTimeSlotsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useAvailableTimeSlotsQuery({
 *   variables: {
 *      productId: // value for 'productId'
 *      date: // value for 'date'
 *   },
 * });
 */
export function useAvailableTimeSlotsQuery(baseOptions: Apollo.QueryHookOptions<AvailableTimeSlotsQuery, AvailableTimeSlotsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<AvailableTimeSlotsQuery, AvailableTimeSlotsQueryVariables>(AvailableTimeSlotsDocument, options);
      }
export function useAvailableTimeSlotsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<AvailableTimeSlotsQuery, AvailableTimeSlotsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<AvailableTimeSlotsQuery, AvailableTimeSlotsQueryVariables>(AvailableTimeSlotsDocument, options);
        }
export type AvailableTimeSlotsQueryHookResult = ReturnType<typeof useAvailableTimeSlotsQuery>;
export type AvailableTimeSlotsLazyQueryHookResult = ReturnType<typeof useAvailableTimeSlotsLazyQuery>;
export type AvailableTimeSlotsQueryResult = Apollo.QueryResult<AvailableTimeSlotsQuery, AvailableTimeSlotsQueryVariables>;
export const CreateAnswerDocument = gql`
    mutation CreateAnswer($input: CreateAnswerInput!) {
  createAnswer(input: $input) {
    id
    questionID
    answerText
  }
}
    `;
export type CreateAnswerMutationFn = Apollo.MutationFunction<CreateAnswerMutation, CreateAnswerMutationVariables>;

/**
 * __useCreateAnswerMutation__
 *
 * To run a mutation, you first call `useCreateAnswerMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateAnswerMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createAnswerMutation, { data, loading, error }] = useCreateAnswerMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateAnswerMutation(baseOptions?: Apollo.MutationHookOptions<CreateAnswerMutation, CreateAnswerMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateAnswerMutation, CreateAnswerMutationVariables>(CreateAnswerDocument, options);
      }
export type CreateAnswerMutationHookResult = ReturnType<typeof useCreateAnswerMutation>;
export type CreateAnswerMutationResult = Apollo.MutationResult<CreateAnswerMutation>;
export type CreateAnswerMutationOptions = Apollo.BaseMutationOptions<CreateAnswerMutation, CreateAnswerMutationVariables>;
export const CreateCalendarProductDocument = gql`
    mutation CreateCalendarProduct($productInput: CreateProductInput!, $calendarInput: CreateCalendarInput!) {
  createCalendarProduct(
    productInput: $productInput
    calendarInput: $calendarInput
  ) {
    ...Product
  }
}
    ${ProductFragmentDoc}`;
export type CreateCalendarProductMutationFn = Apollo.MutationFunction<CreateCalendarProductMutation, CreateCalendarProductMutationVariables>;

/**
 * __useCreateCalendarProductMutation__
 *
 * To run a mutation, you first call `useCreateCalendarProductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateCalendarProductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createCalendarProductMutation, { data, loading, error }] = useCreateCalendarProductMutation({
 *   variables: {
 *      productInput: // value for 'productInput'
 *      calendarInput: // value for 'calendarInput'
 *   },
 * });
 */
export function useCreateCalendarProductMutation(baseOptions?: Apollo.MutationHookOptions<CreateCalendarProductMutation, CreateCalendarProductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateCalendarProductMutation, CreateCalendarProductMutationVariables>(CreateCalendarProductDocument, options);
      }
export type CreateCalendarProductMutationHookResult = ReturnType<typeof useCreateCalendarProductMutation>;
export type CreateCalendarProductMutationResult = Apollo.MutationResult<CreateCalendarProductMutation>;
export type CreateCalendarProductMutationOptions = Apollo.BaseMutationOptions<CreateCalendarProductMutation, CreateCalendarProductMutationVariables>;
export const CreateFundraisingProductDocument = gql`
    mutation CreateFundraisingProduct($productInput: CreateProductInput!, $fundraisingInput: CreateFundraisingCampaignInput!) {
  createFundraisingProduct(
    productInput: $productInput
    fundraisingInput: $fundraisingInput
  ) {
    ...Product
  }
}
    ${ProductFragmentDoc}`;
export type CreateFundraisingProductMutationFn = Apollo.MutationFunction<CreateFundraisingProductMutation, CreateFundraisingProductMutationVariables>;

/**
 * __useCreateFundraisingProductMutation__
 *
 * To run a mutation, you first call `useCreateFundraisingProductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateFundraisingProductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createFundraisingProductMutation, { data, loading, error }] = useCreateFundraisingProductMutation({
 *   variables: {
 *      productInput: // value for 'productInput'
 *      fundraisingInput: // value for 'fundraisingInput'
 *   },
 * });
 */
export function useCreateFundraisingProductMutation(baseOptions?: Apollo.MutationHookOptions<CreateFundraisingProductMutation, CreateFundraisingProductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateFundraisingProductMutation, CreateFundraisingProductMutationVariables>(CreateFundraisingProductDocument, options);
      }
export type CreateFundraisingProductMutationHookResult = ReturnType<typeof useCreateFundraisingProductMutation>;
export type CreateFundraisingProductMutationResult = Apollo.MutationResult<CreateFundraisingProductMutation>;
export type CreateFundraisingProductMutationOptions = Apollo.BaseMutationOptions<CreateFundraisingProductMutation, CreateFundraisingProductMutationVariables>;
export const CreateLinkProductDocument = gql`
    mutation CreateLinkProduct($productInput: CreateProductInput!, $linkInput: CreateLinkInput!) {
  createLinkProduct(productInput: $productInput, linkInput: $linkInput) {
    ...Product
  }
}
    ${ProductFragmentDoc}`;
export type CreateLinkProductMutationFn = Apollo.MutationFunction<CreateLinkProductMutation, CreateLinkProductMutationVariables>;

/**
 * __useCreateLinkProductMutation__
 *
 * To run a mutation, you first call `useCreateLinkProductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateLinkProductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createLinkProductMutation, { data, loading, error }] = useCreateLinkProductMutation({
 *   variables: {
 *      productInput: // value for 'productInput'
 *      linkInput: // value for 'linkInput'
 *   },
 * });
 */
export function useCreateLinkProductMutation(baseOptions?: Apollo.MutationHookOptions<CreateLinkProductMutation, CreateLinkProductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateLinkProductMutation, CreateLinkProductMutationVariables>(CreateLinkProductDocument, options);
      }
export type CreateLinkProductMutationHookResult = ReturnType<typeof useCreateLinkProductMutation>;
export type CreateLinkProductMutationResult = Apollo.MutationResult<CreateLinkProductMutation>;
export type CreateLinkProductMutationOptions = Apollo.BaseMutationOptions<CreateLinkProductMutation, CreateLinkProductMutationVariables>;
export const CreateProductDocument = gql`
    mutation CreateProduct($input: CreateProductInput!) {
  createProduct(input: $input) {
    ...Product
  }
}
    ${ProductFragmentDoc}`;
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
 *      input: // value for 'input'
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
export const CreateStoreDocument = gql`
    mutation CreateStore($name: String!, $description: String, $slug: String!, $categories: [String!]!) {
  createStore(
    name: $name
    description: $description
    slug: $slug
    categories: $categories
  )
}
    `;
export type CreateStoreMutationFn = Apollo.MutationFunction<CreateStoreMutation, CreateStoreMutationVariables>;

/**
 * __useCreateStoreMutation__
 *
 * To run a mutation, you first call `useCreateStoreMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateStoreMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createStoreMutation, { data, loading, error }] = useCreateStoreMutation({
 *   variables: {
 *      name: // value for 'name'
 *      description: // value for 'description'
 *      slug: // value for 'slug'
 *      categories: // value for 'categories'
 *   },
 * });
 */
export function useCreateStoreMutation(baseOptions?: Apollo.MutationHookOptions<CreateStoreMutation, CreateStoreMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateStoreMutation, CreateStoreMutationVariables>(CreateStoreDocument, options);
      }
export type CreateStoreMutationHookResult = ReturnType<typeof useCreateStoreMutation>;
export type CreateStoreMutationResult = Apollo.MutationResult<CreateStoreMutation>;
export type CreateStoreMutationOptions = Apollo.BaseMutationOptions<CreateStoreMutation, CreateStoreMutationVariables>;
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
export const BalanceDocument = gql`
    query Balance {
  balance
}
    `;

/**
 * __useBalanceQuery__
 *
 * To run a query within a React component, call `useBalanceQuery` and pass it any options that fit your needs.
 * When your component renders, `useBalanceQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useBalanceQuery({
 *   variables: {
 *   },
 * });
 */
export function useBalanceQuery(baseOptions?: Apollo.QueryHookOptions<BalanceQuery, BalanceQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<BalanceQuery, BalanceQueryVariables>(BalanceDocument, options);
      }
export function useBalanceLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<BalanceQuery, BalanceQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<BalanceQuery, BalanceQueryVariables>(BalanceDocument, options);
        }
export type BalanceQueryHookResult = ReturnType<typeof useBalanceQuery>;
export type BalanceLazyQueryHookResult = ReturnType<typeof useBalanceLazyQuery>;
export type BalanceQueryResult = Apollo.QueryResult<BalanceQuery, BalanceQueryVariables>;
export const GetCalendarBookingsDocument = gql`
    query getCalendarBookings($userID: String_comparison_exp!) {
  calendar_bookings(where: {userID: $userID}) {
    ...CalendarBooking
  }
}
    ${CalendarBookingFragmentDoc}`;

/**
 * __useGetCalendarBookingsQuery__
 *
 * To run a query within a React component, call `useGetCalendarBookingsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetCalendarBookingsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetCalendarBookingsQuery({
 *   variables: {
 *      userID: // value for 'userID'
 *   },
 * });
 */
export function useGetCalendarBookingsQuery(baseOptions: Apollo.QueryHookOptions<GetCalendarBookingsQuery, GetCalendarBookingsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetCalendarBookingsQuery, GetCalendarBookingsQueryVariables>(GetCalendarBookingsDocument, options);
      }
export function useGetCalendarBookingsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetCalendarBookingsQuery, GetCalendarBookingsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetCalendarBookingsQuery, GetCalendarBookingsQueryVariables>(GetCalendarBookingsDocument, options);
        }
export type GetCalendarBookingsQueryHookResult = ReturnType<typeof useGetCalendarBookingsQuery>;
export type GetCalendarBookingsLazyQueryHookResult = ReturnType<typeof useGetCalendarBookingsLazyQuery>;
export type GetCalendarBookingsQueryResult = Apollo.QueryResult<GetCalendarBookingsQuery, GetCalendarBookingsQueryVariables>;
export const CategoriesDocument = gql`
    query categories {
  categories {
    value
    displayValue
  }
}
    `;

/**
 * __useCategoriesQuery__
 *
 * To run a query within a React component, call `useCategoriesQuery` and pass it any options that fit your needs.
 * When your component renders, `useCategoriesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCategoriesQuery({
 *   variables: {
 *   },
 * });
 */
export function useCategoriesQuery(baseOptions?: Apollo.QueryHookOptions<CategoriesQuery, CategoriesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CategoriesQuery, CategoriesQueryVariables>(CategoriesDocument, options);
      }
export function useCategoriesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CategoriesQuery, CategoriesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CategoriesQuery, CategoriesQueryVariables>(CategoriesDocument, options);
        }
export type CategoriesQueryHookResult = ReturnType<typeof useCategoriesQuery>;
export type CategoriesLazyQueryHookResult = ReturnType<typeof useCategoriesLazyQuery>;
export type CategoriesQueryResult = Apollo.QueryResult<CategoriesQuery, CategoriesQueryVariables>;
export const GetFundraisingDetailDocument = gql`
    query getFundraisingDetail($ID: uuid!) {
  fundraising_campaigns_by_pk(ID: $ID) {
    ...FundraisingCampaignQuery
  }
}
    ${FundraisingCampaignQueryFragmentDoc}`;

/**
 * __useGetFundraisingDetailQuery__
 *
 * To run a query within a React component, call `useGetFundraisingDetailQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetFundraisingDetailQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetFundraisingDetailQuery({
 *   variables: {
 *      ID: // value for 'ID'
 *   },
 * });
 */
export function useGetFundraisingDetailQuery(baseOptions: Apollo.QueryHookOptions<GetFundraisingDetailQuery, GetFundraisingDetailQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetFundraisingDetailQuery, GetFundraisingDetailQueryVariables>(GetFundraisingDetailDocument, options);
      }
export function useGetFundraisingDetailLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetFundraisingDetailQuery, GetFundraisingDetailQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetFundraisingDetailQuery, GetFundraisingDetailQueryVariables>(GetFundraisingDetailDocument, options);
        }
export type GetFundraisingDetailQueryHookResult = ReturnType<typeof useGetFundraisingDetailQuery>;
export type GetFundraisingDetailLazyQueryHookResult = ReturnType<typeof useGetFundraisingDetailLazyQuery>;
export type GetFundraisingDetailQueryResult = Apollo.QueryResult<GetFundraisingDetailQuery, GetFundraisingDetailQueryVariables>;
export const GetFundraisingsDocument = gql`
    query getFundraisings($creatorID: String_comparison_exp!) {
  fundraising_campaigns(where: {creatorID: $creatorID}) {
    ...FundraisingCampaignQuery
  }
}
    ${FundraisingCampaignQueryFragmentDoc}`;

/**
 * __useGetFundraisingsQuery__
 *
 * To run a query within a React component, call `useGetFundraisingsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetFundraisingsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetFundraisingsQuery({
 *   variables: {
 *      creatorID: // value for 'creatorID'
 *   },
 * });
 */
export function useGetFundraisingsQuery(baseOptions: Apollo.QueryHookOptions<GetFundraisingsQuery, GetFundraisingsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetFundraisingsQuery, GetFundraisingsQueryVariables>(GetFundraisingsDocument, options);
      }
export function useGetFundraisingsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetFundraisingsQuery, GetFundraisingsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetFundraisingsQuery, GetFundraisingsQueryVariables>(GetFundraisingsDocument, options);
        }
export type GetFundraisingsQueryHookResult = ReturnType<typeof useGetFundraisingsQuery>;
export type GetFundraisingsLazyQueryHookResult = ReturnType<typeof useGetFundraisingsLazyQuery>;
export type GetFundraisingsQueryResult = Apollo.QueryResult<GetFundraisingsQuery, GetFundraisingsQueryVariables>;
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
export const PaymentOrdersDocument = gql`
    query PaymentOrders($startDate: DateTime!, $endDate: DateTime!) {
  orders(startDate: $startDate, endDate: $endDate) {
    ...PaymentOrder
  }
}
    ${PaymentOrderFragmentDoc}`;

/**
 * __usePaymentOrdersQuery__
 *
 * To run a query within a React component, call `usePaymentOrdersQuery` and pass it any options that fit your needs.
 * When your component renders, `usePaymentOrdersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePaymentOrdersQuery({
 *   variables: {
 *      startDate: // value for 'startDate'
 *      endDate: // value for 'endDate'
 *   },
 * });
 */
export function usePaymentOrdersQuery(baseOptions: Apollo.QueryHookOptions<PaymentOrdersQuery, PaymentOrdersQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<PaymentOrdersQuery, PaymentOrdersQueryVariables>(PaymentOrdersDocument, options);
      }
export function usePaymentOrdersLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<PaymentOrdersQuery, PaymentOrdersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<PaymentOrdersQuery, PaymentOrdersQueryVariables>(PaymentOrdersDocument, options);
        }
export type PaymentOrdersQueryHookResult = ReturnType<typeof usePaymentOrdersQuery>;
export type PaymentOrdersLazyQueryHookResult = ReturnType<typeof usePaymentOrdersLazyQuery>;
export type PaymentOrdersQueryResult = Apollo.QueryResult<PaymentOrdersQuery, PaymentOrdersQueryVariables>;
export const PaymentWithdrawalsDocument = gql`
    query PaymentWithdrawals($period: Int!) {
  withdrawals(period: $period) {
    ...PaymentWithdrawal
  }
}
    ${PaymentWithdrawalFragmentDoc}`;

/**
 * __usePaymentWithdrawalsQuery__
 *
 * To run a query within a React component, call `usePaymentWithdrawalsQuery` and pass it any options that fit your needs.
 * When your component renders, `usePaymentWithdrawalsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = usePaymentWithdrawalsQuery({
 *   variables: {
 *      period: // value for 'period'
 *   },
 * });
 */
export function usePaymentWithdrawalsQuery(baseOptions: Apollo.QueryHookOptions<PaymentWithdrawalsQuery, PaymentWithdrawalsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<PaymentWithdrawalsQuery, PaymentWithdrawalsQueryVariables>(PaymentWithdrawalsDocument, options);
      }
export function usePaymentWithdrawalsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<PaymentWithdrawalsQuery, PaymentWithdrawalsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<PaymentWithdrawalsQuery, PaymentWithdrawalsQueryVariables>(PaymentWithdrawalsDocument, options);
        }
export type PaymentWithdrawalsQueryHookResult = ReturnType<typeof usePaymentWithdrawalsQuery>;
export type PaymentWithdrawalsLazyQueryHookResult = ReturnType<typeof usePaymentWithdrawalsLazyQuery>;
export type PaymentWithdrawalsQueryResult = Apollo.QueryResult<PaymentWithdrawalsQuery, PaymentWithdrawalsQueryVariables>;
export const GetProductDocument = gql`
    query getProduct($id: uuid!) {
  store_products(where: {ID: {_eq: $id}}) {
    ...ProductFields
  }
}
    ${ProductFieldsFragmentDoc}`;

/**
 * __useGetProductQuery__
 *
 * To run a query within a React component, call `useGetProductQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetProductQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetProductQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetProductQuery(baseOptions: Apollo.QueryHookOptions<GetProductQuery, GetProductQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetProductQuery, GetProductQueryVariables>(GetProductDocument, options);
      }
export function useGetProductLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetProductQuery, GetProductQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetProductQuery, GetProductQueryVariables>(GetProductDocument, options);
        }
export type GetProductQueryHookResult = ReturnType<typeof useGetProductQuery>;
export type GetProductLazyQueryHookResult = ReturnType<typeof useGetProductLazyQuery>;
export type GetProductQueryResult = Apollo.QueryResult<GetProductQuery, GetProductQueryVariables>;
export const GetProductViewsDocument = gql`
    query GetProductViews($period: Int!) {
  productViews(period: $period) {
    ...ProductView
  }
}
    ${ProductViewFragmentDoc}`;

/**
 * __useGetProductViewsQuery__
 *
 * To run a query within a React component, call `useGetProductViewsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetProductViewsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetProductViewsQuery({
 *   variables: {
 *      period: // value for 'period'
 *   },
 * });
 */
export function useGetProductViewsQuery(baseOptions: Apollo.QueryHookOptions<GetProductViewsQuery, GetProductViewsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetProductViewsQuery, GetProductViewsQueryVariables>(GetProductViewsDocument, options);
      }
export function useGetProductViewsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetProductViewsQuery, GetProductViewsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetProductViewsQuery, GetProductViewsQueryVariables>(GetProductViewsDocument, options);
        }
export type GetProductViewsQueryHookResult = ReturnType<typeof useGetProductViewsQuery>;
export type GetProductViewsLazyQueryHookResult = ReturnType<typeof useGetProductViewsLazyQuery>;
export type GetProductViewsQueryResult = Apollo.QueryResult<GetProductViewsQuery, GetProductViewsQueryVariables>;
export const GetProductWithTipsDocument = gql`
    query GetProductWithTips {
  creatorTips {
    ...ProductWithTips
  }
}
    ${ProductWithTipsFragmentDoc}`;

/**
 * __useGetProductWithTipsQuery__
 *
 * To run a query within a React component, call `useGetProductWithTipsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetProductWithTipsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetProductWithTipsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetProductWithTipsQuery(baseOptions?: Apollo.QueryHookOptions<GetProductWithTipsQuery, GetProductWithTipsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetProductWithTipsQuery, GetProductWithTipsQueryVariables>(GetProductWithTipsDocument, options);
      }
export function useGetProductWithTipsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetProductWithTipsQuery, GetProductWithTipsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetProductWithTipsQuery, GetProductWithTipsQueryVariables>(GetProductWithTipsDocument, options);
        }
export type GetProductWithTipsQueryHookResult = ReturnType<typeof useGetProductWithTipsQuery>;
export type GetProductWithTipsLazyQueryHookResult = ReturnType<typeof useGetProductWithTipsLazyQuery>;
export type GetProductWithTipsQueryResult = Apollo.QueryResult<GetProductWithTipsQuery, GetProductWithTipsQueryVariables>;
export const GetQuestionsDocument = gql`
    query GetQuestions {
  creatorQuestions {
    ...Question
  }
}
    ${QuestionFragmentDoc}`;

/**
 * __useGetQuestionsQuery__
 *
 * To run a query within a React component, call `useGetQuestionsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetQuestionsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetQuestionsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetQuestionsQuery(baseOptions?: Apollo.QueryHookOptions<GetQuestionsQuery, GetQuestionsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetQuestionsQuery, GetQuestionsQueryVariables>(GetQuestionsDocument, options);
      }
export function useGetQuestionsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetQuestionsQuery, GetQuestionsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetQuestionsQuery, GetQuestionsQueryVariables>(GetQuestionsDocument, options);
        }
export type GetQuestionsQueryHookResult = ReturnType<typeof useGetQuestionsQuery>;
export type GetQuestionsLazyQueryHookResult = ReturnType<typeof useGetQuestionsLazyQuery>;
export type GetQuestionsQueryResult = Apollo.QueryResult<GetQuestionsQuery, GetQuestionsQueryVariables>;
export const ReferralCodeDocument = gql`
    query referralCode {
  referralCode
}
    `;

/**
 * __useReferralCodeQuery__
 *
 * To run a query within a React component, call `useReferralCodeQuery` and pass it any options that fit your needs.
 * When your component renders, `useReferralCodeQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useReferralCodeQuery({
 *   variables: {
 *   },
 * });
 */
export function useReferralCodeQuery(baseOptions?: Apollo.QueryHookOptions<ReferralCodeQuery, ReferralCodeQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<ReferralCodeQuery, ReferralCodeQueryVariables>(ReferralCodeDocument, options);
      }
export function useReferralCodeLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<ReferralCodeQuery, ReferralCodeQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<ReferralCodeQuery, ReferralCodeQueryVariables>(ReferralCodeDocument, options);
        }
export type ReferralCodeQueryHookResult = ReturnType<typeof useReferralCodeQuery>;
export type ReferralCodeLazyQueryHookResult = ReturnType<typeof useReferralCodeLazyQuery>;
export type ReferralCodeQueryResult = Apollo.QueryResult<ReferralCodeQuery, ReferralCodeQueryVariables>;
export const StoreDetailsDocument = gql`
    query storeDetails($creatorID: String_comparison_exp!) {
  store_stores(where: {creatorID: $creatorID}) {
    products(order_by: {createdAt: desc}) {
      ...ProductFields
    }
    ID
    themeID
    name
    slug
    isActive
    description
    thankyouMessage
    tagline
    store_categories {
      category
    }
    user {
      fullName
      email
      user_profile {
        avatarURL
        bannerURL
        bio
        website
      }
      user_profiles {
        avatarURL
        bannerURL
        bio
        website
        username
      }
      social_links {
        ID
        isVerified
        platform
        url
        username
        isActive
      }
      service_fees {
        ID
        productType
        feeTaker
      }
      emails {
        ID
        email
        isActive
        label
      }
      whatsapps {
        ID
        label
        isActive
        number
      }
      discords {
        ID
        isActive
        label
        url
      }
    }
  }
}
    ${ProductFieldsFragmentDoc}`;

/**
 * __useStoreDetailsQuery__
 *
 * To run a query within a React component, call `useStoreDetailsQuery` and pass it any options that fit your needs.
 * When your component renders, `useStoreDetailsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStoreDetailsQuery({
 *   variables: {
 *      creatorID: // value for 'creatorID'
 *   },
 * });
 */
export function useStoreDetailsQuery(baseOptions: Apollo.QueryHookOptions<StoreDetailsQuery, StoreDetailsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<StoreDetailsQuery, StoreDetailsQueryVariables>(StoreDetailsDocument, options);
      }
export function useStoreDetailsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<StoreDetailsQuery, StoreDetailsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<StoreDetailsQuery, StoreDetailsQueryVariables>(StoreDetailsDocument, options);
        }
export type StoreDetailsQueryHookResult = ReturnType<typeof useStoreDetailsQuery>;
export type StoreDetailsLazyQueryHookResult = ReturnType<typeof useStoreDetailsLazyQuery>;
export type StoreDetailsQueryResult = Apollo.QueryResult<StoreDetailsQuery, StoreDetailsQueryVariables>;
export const StoreThemesDocument = gql`
    query StoreThemes {
  store_theme {
    ...StoreTheme
  }
}
    ${StoreThemeFragmentDoc}`;

/**
 * __useStoreThemesQuery__
 *
 * To run a query within a React component, call `useStoreThemesQuery` and pass it any options that fit your needs.
 * When your component renders, `useStoreThemesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useStoreThemesQuery({
 *   variables: {
 *   },
 * });
 */
export function useStoreThemesQuery(baseOptions?: Apollo.QueryHookOptions<StoreThemesQuery, StoreThemesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<StoreThemesQuery, StoreThemesQueryVariables>(StoreThemesDocument, options);
      }
export function useStoreThemesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<StoreThemesQuery, StoreThemesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<StoreThemesQuery, StoreThemesQueryVariables>(StoreThemesDocument, options);
        }
export type StoreThemesQueryHookResult = ReturnType<typeof useStoreThemesQuery>;
export type StoreThemesLazyQueryHookResult = ReturnType<typeof useStoreThemesLazyQuery>;
export type StoreThemesQueryResult = Apollo.QueryResult<StoreThemesQuery, StoreThemesQueryVariables>;
export const GetStoreViewsDocument = gql`
    query GetStoreViews($period: Int!) {
  storeViews(period: $period) {
    ...StoreView
  }
}
    ${StoreViewFragmentDoc}`;

/**
 * __useGetStoreViewsQuery__
 *
 * To run a query within a React component, call `useGetStoreViewsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetStoreViewsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetStoreViewsQuery({
 *   variables: {
 *      period: // value for 'period'
 *   },
 * });
 */
export function useGetStoreViewsQuery(baseOptions: Apollo.QueryHookOptions<GetStoreViewsQuery, GetStoreViewsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetStoreViewsQuery, GetStoreViewsQueryVariables>(GetStoreViewsDocument, options);
      }
export function useGetStoreViewsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetStoreViewsQuery, GetStoreViewsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetStoreViewsQuery, GetStoreViewsQueryVariables>(GetStoreViewsDocument, options);
        }
export type GetStoreViewsQueryHookResult = ReturnType<typeof useGetStoreViewsQuery>;
export type GetStoreViewsLazyQueryHookResult = ReturnType<typeof useGetStoreViewsLazyQuery>;
export type GetStoreViewsQueryResult = Apollo.QueryResult<GetStoreViewsQuery, GetStoreViewsQueryVariables>;
export const GetTipsDocument = gql`
    query getTips($creatorID: String_comparison_exp!) {
  tips_tips(where: {creatorID: $creatorID}) {
    ...Tips
  }
  tips_tips_aggregate(where: {creatorID: $creatorID}) {
    ...TipsAggregate
  }
}
    ${TipsFragmentDoc}
${TipsAggregateFragmentDoc}`;

/**
 * __useGetTipsQuery__
 *
 * To run a query within a React component, call `useGetTipsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetTipsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetTipsQuery({
 *   variables: {
 *      creatorID: // value for 'creatorID'
 *   },
 * });
 */
export function useGetTipsQuery(baseOptions: Apollo.QueryHookOptions<GetTipsQuery, GetTipsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetTipsQuery, GetTipsQueryVariables>(GetTipsDocument, options);
      }
export function useGetTipsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetTipsQuery, GetTipsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetTipsQuery, GetTipsQueryVariables>(GetTipsDocument, options);
        }
export type GetTipsQueryHookResult = ReturnType<typeof useGetTipsQuery>;
export type GetTipsLazyQueryHookResult = ReturnType<typeof useGetTipsLazyQuery>;
export type GetTipsQueryResult = Apollo.QueryResult<GetTipsQuery, GetTipsQueryVariables>;
export const IsStoreSlugAvailableDocument = gql`
    query IsStoreSlugAvailable($slug: String!, $storeID: String) {
  isStoreSlugAvailable(slug: $slug, storeID: $storeID)
}
    `;

/**
 * __useIsStoreSlugAvailableQuery__
 *
 * To run a query within a React component, call `useIsStoreSlugAvailableQuery` and pass it any options that fit your needs.
 * When your component renders, `useIsStoreSlugAvailableQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useIsStoreSlugAvailableQuery({
 *   variables: {
 *      slug: // value for 'slug'
 *      storeID: // value for 'storeID'
 *   },
 * });
 */
export function useIsStoreSlugAvailableQuery(baseOptions: Apollo.QueryHookOptions<IsStoreSlugAvailableQuery, IsStoreSlugAvailableQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<IsStoreSlugAvailableQuery, IsStoreSlugAvailableQueryVariables>(IsStoreSlugAvailableDocument, options);
      }
export function useIsStoreSlugAvailableLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<IsStoreSlugAvailableQuery, IsStoreSlugAvailableQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<IsStoreSlugAvailableQuery, IsStoreSlugAvailableQueryVariables>(IsStoreSlugAvailableDocument, options);
        }
export type IsStoreSlugAvailableQueryHookResult = ReturnType<typeof useIsStoreSlugAvailableQuery>;
export type IsStoreSlugAvailableLazyQueryHookResult = ReturnType<typeof useIsStoreSlugAvailableLazyQuery>;
export type IsStoreSlugAvailableQueryResult = Apollo.QueryResult<IsStoreSlugAvailableQuery, IsStoreSlugAvailableQueryVariables>;
export const RegisterReferralDocument = gql`
    mutation RegisterReferral($code: String!) {
  registerReferral(code: $code)
}
    `;
export type RegisterReferralMutationFn = Apollo.MutationFunction<RegisterReferralMutation, RegisterReferralMutationVariables>;

/**
 * __useRegisterReferralMutation__
 *
 * To run a mutation, you first call `useRegisterReferralMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRegisterReferralMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [registerReferralMutation, { data, loading, error }] = useRegisterReferralMutation({
 *   variables: {
 *      code: // value for 'code'
 *   },
 * });
 */
export function useRegisterReferralMutation(baseOptions?: Apollo.MutationHookOptions<RegisterReferralMutation, RegisterReferralMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RegisterReferralMutation, RegisterReferralMutationVariables>(RegisterReferralDocument, options);
      }
export type RegisterReferralMutationHookResult = ReturnType<typeof useRegisterReferralMutation>;
export type RegisterReferralMutationResult = Apollo.MutationResult<RegisterReferralMutation>;
export type RegisterReferralMutationOptions = Apollo.BaseMutationOptions<RegisterReferralMutation, RegisterReferralMutationVariables>;
export const RejectQuestionDocument = gql`
    mutation RejectQuestion($input: RejectQuestionInput!) {
  rejectQuestion(input: $input) {
    id
    reasonRejected
  }
}
    `;
export type RejectQuestionMutationFn = Apollo.MutationFunction<RejectQuestionMutation, RejectQuestionMutationVariables>;

/**
 * __useRejectQuestionMutation__
 *
 * To run a mutation, you first call `useRejectQuestionMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRejectQuestionMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [rejectQuestionMutation, { data, loading, error }] = useRejectQuestionMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useRejectQuestionMutation(baseOptions?: Apollo.MutationHookOptions<RejectQuestionMutation, RejectQuestionMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RejectQuestionMutation, RejectQuestionMutationVariables>(RejectQuestionDocument, options);
      }
export type RejectQuestionMutationHookResult = ReturnType<typeof useRejectQuestionMutation>;
export type RejectQuestionMutationResult = Apollo.MutationResult<RejectQuestionMutation>;
export type RejectQuestionMutationOptions = Apollo.BaseMutationOptions<RejectQuestionMutation, RejectQuestionMutationVariables>;
export const UpdateCalendarBookingStatusDocument = gql`
    mutation UpdateCalendarBookingStatus($bookingID: String!, $status: String!, $reasonRejected: String) {
  updateCalendarBookingStatus(
    bookingID: $bookingID
    status: $status
    reasonRejected: $reasonRejected
  )
}
    `;
export type UpdateCalendarBookingStatusMutationFn = Apollo.MutationFunction<UpdateCalendarBookingStatusMutation, UpdateCalendarBookingStatusMutationVariables>;

/**
 * __useUpdateCalendarBookingStatusMutation__
 *
 * To run a mutation, you first call `useUpdateCalendarBookingStatusMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateCalendarBookingStatusMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateCalendarBookingStatusMutation, { data, loading, error }] = useUpdateCalendarBookingStatusMutation({
 *   variables: {
 *      bookingID: // value for 'bookingID'
 *      status: // value for 'status'
 *      reasonRejected: // value for 'reasonRejected'
 *   },
 * });
 */
export function useUpdateCalendarBookingStatusMutation(baseOptions?: Apollo.MutationHookOptions<UpdateCalendarBookingStatusMutation, UpdateCalendarBookingStatusMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateCalendarBookingStatusMutation, UpdateCalendarBookingStatusMutationVariables>(UpdateCalendarBookingStatusDocument, options);
      }
export type UpdateCalendarBookingStatusMutationHookResult = ReturnType<typeof useUpdateCalendarBookingStatusMutation>;
export type UpdateCalendarBookingStatusMutationResult = Apollo.MutationResult<UpdateCalendarBookingStatusMutation>;
export type UpdateCalendarBookingStatusMutationOptions = Apollo.BaseMutationOptions<UpdateCalendarBookingStatusMutation, UpdateCalendarBookingStatusMutationVariables>;
export const UpdateCalendarProductDocument = gql`
    mutation UpdateCalendarProduct($productInput: UpdateProductInput!, $calendarInput: UpdateCalendarInput!) {
  updateCalendarProduct(
    productInput: $productInput
    calendarInput: $calendarInput
  ) {
    ...Product
  }
}
    ${ProductFragmentDoc}`;
export type UpdateCalendarProductMutationFn = Apollo.MutationFunction<UpdateCalendarProductMutation, UpdateCalendarProductMutationVariables>;

/**
 * __useUpdateCalendarProductMutation__
 *
 * To run a mutation, you first call `useUpdateCalendarProductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateCalendarProductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateCalendarProductMutation, { data, loading, error }] = useUpdateCalendarProductMutation({
 *   variables: {
 *      productInput: // value for 'productInput'
 *      calendarInput: // value for 'calendarInput'
 *   },
 * });
 */
export function useUpdateCalendarProductMutation(baseOptions?: Apollo.MutationHookOptions<UpdateCalendarProductMutation, UpdateCalendarProductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateCalendarProductMutation, UpdateCalendarProductMutationVariables>(UpdateCalendarProductDocument, options);
      }
export type UpdateCalendarProductMutationHookResult = ReturnType<typeof useUpdateCalendarProductMutation>;
export type UpdateCalendarProductMutationResult = Apollo.MutationResult<UpdateCalendarProductMutation>;
export type UpdateCalendarProductMutationOptions = Apollo.BaseMutationOptions<UpdateCalendarProductMutation, UpdateCalendarProductMutationVariables>;
export const UpdateFundraisingCampaignStatusDocument = gql`
    mutation UpdateFundraisingCampaignStatus($campaignID: String!, $status: String!) {
  updateFundraisingCampaignStatus(campaignID: $campaignID, status: $status)
}
    `;
export type UpdateFundraisingCampaignStatusMutationFn = Apollo.MutationFunction<UpdateFundraisingCampaignStatusMutation, UpdateFundraisingCampaignStatusMutationVariables>;

/**
 * __useUpdateFundraisingCampaignStatusMutation__
 *
 * To run a mutation, you first call `useUpdateFundraisingCampaignStatusMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateFundraisingCampaignStatusMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateFundraisingCampaignStatusMutation, { data, loading, error }] = useUpdateFundraisingCampaignStatusMutation({
 *   variables: {
 *      campaignID: // value for 'campaignID'
 *      status: // value for 'status'
 *   },
 * });
 */
export function useUpdateFundraisingCampaignStatusMutation(baseOptions?: Apollo.MutationHookOptions<UpdateFundraisingCampaignStatusMutation, UpdateFundraisingCampaignStatusMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateFundraisingCampaignStatusMutation, UpdateFundraisingCampaignStatusMutationVariables>(UpdateFundraisingCampaignStatusDocument, options);
      }
export type UpdateFundraisingCampaignStatusMutationHookResult = ReturnType<typeof useUpdateFundraisingCampaignStatusMutation>;
export type UpdateFundraisingCampaignStatusMutationResult = Apollo.MutationResult<UpdateFundraisingCampaignStatusMutation>;
export type UpdateFundraisingCampaignStatusMutationOptions = Apollo.BaseMutationOptions<UpdateFundraisingCampaignStatusMutation, UpdateFundraisingCampaignStatusMutationVariables>;
export const UpdateFundraisingProductDocument = gql`
    mutation UpdateFundraisingProduct($productInput: UpdateProductInput!, $fundraisingInput: UpdateFundraisingCampaignInput!) {
  updateFundraisingProduct(
    productInput: $productInput
    fundraisingInput: $fundraisingInput
  ) {
    ...Product
  }
}
    ${ProductFragmentDoc}`;
export type UpdateFundraisingProductMutationFn = Apollo.MutationFunction<UpdateFundraisingProductMutation, UpdateFundraisingProductMutationVariables>;

/**
 * __useUpdateFundraisingProductMutation__
 *
 * To run a mutation, you first call `useUpdateFundraisingProductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateFundraisingProductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateFundraisingProductMutation, { data, loading, error }] = useUpdateFundraisingProductMutation({
 *   variables: {
 *      productInput: // value for 'productInput'
 *      fundraisingInput: // value for 'fundraisingInput'
 *   },
 * });
 */
export function useUpdateFundraisingProductMutation(baseOptions?: Apollo.MutationHookOptions<UpdateFundraisingProductMutation, UpdateFundraisingProductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateFundraisingProductMutation, UpdateFundraisingProductMutationVariables>(UpdateFundraisingProductDocument, options);
      }
export type UpdateFundraisingProductMutationHookResult = ReturnType<typeof useUpdateFundraisingProductMutation>;
export type UpdateFundraisingProductMutationResult = Apollo.MutationResult<UpdateFundraisingProductMutation>;
export type UpdateFundraisingProductMutationOptions = Apollo.BaseMutationOptions<UpdateFundraisingProductMutation, UpdateFundraisingProductMutationVariables>;
export const UpdateLinkProductDocument = gql`
    mutation UpdateLinkProduct($productInput: UpdateProductInput!, $linkInput: UpdateLinkInput!) {
  updateLinkProduct(productInput: $productInput, linkInput: $linkInput) {
    ...Product
  }
}
    ${ProductFragmentDoc}`;
export type UpdateLinkProductMutationFn = Apollo.MutationFunction<UpdateLinkProductMutation, UpdateLinkProductMutationVariables>;

/**
 * __useUpdateLinkProductMutation__
 *
 * To run a mutation, you first call `useUpdateLinkProductMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateLinkProductMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateLinkProductMutation, { data, loading, error }] = useUpdateLinkProductMutation({
 *   variables: {
 *      productInput: // value for 'productInput'
 *      linkInput: // value for 'linkInput'
 *   },
 * });
 */
export function useUpdateLinkProductMutation(baseOptions?: Apollo.MutationHookOptions<UpdateLinkProductMutation, UpdateLinkProductMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateLinkProductMutation, UpdateLinkProductMutationVariables>(UpdateLinkProductDocument, options);
      }
export type UpdateLinkProductMutationHookResult = ReturnType<typeof useUpdateLinkProductMutation>;
export type UpdateLinkProductMutationResult = Apollo.MutationResult<UpdateLinkProductMutation>;
export type UpdateLinkProductMutationOptions = Apollo.BaseMutationOptions<UpdateLinkProductMutation, UpdateLinkProductMutationVariables>;
export const UpdateProductDocument = gql`
    mutation UpdateProduct($input: UpdateProductInput!) {
  updateProduct(input: $input) {
    ...Product
  }
}
    ${ProductFragmentDoc}`;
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
 *      input: // value for 'input'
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
export const UpdateProductStatusDocument = gql`
    mutation UpdateProductStatus($id: String!, $status: String!) {
  updateProductStatus(ID: $id, status: $status)
}
    `;
export type UpdateProductStatusMutationFn = Apollo.MutationFunction<UpdateProductStatusMutation, UpdateProductStatusMutationVariables>;

/**
 * __useUpdateProductStatusMutation__
 *
 * To run a mutation, you first call `useUpdateProductStatusMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateProductStatusMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateProductStatusMutation, { data, loading, error }] = useUpdateProductStatusMutation({
 *   variables: {
 *      id: // value for 'id'
 *      status: // value for 'status'
 *   },
 * });
 */
export function useUpdateProductStatusMutation(baseOptions?: Apollo.MutationHookOptions<UpdateProductStatusMutation, UpdateProductStatusMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateProductStatusMutation, UpdateProductStatusMutationVariables>(UpdateProductStatusDocument, options);
      }
export type UpdateProductStatusMutationHookResult = ReturnType<typeof useUpdateProductStatusMutation>;
export type UpdateProductStatusMutationResult = Apollo.MutationResult<UpdateProductStatusMutation>;
export type UpdateProductStatusMutationOptions = Apollo.BaseMutationOptions<UpdateProductStatusMutation, UpdateProductStatusMutationVariables>;
export const UpdateQuestionPublicityDocument = gql`
    mutation UpdateQuestionPublicity($questionID: String!, $isPublic: Boolean!) {
  updateQuestionPublicity(questionID: $questionID, isPublic: $isPublic)
}
    `;
export type UpdateQuestionPublicityMutationFn = Apollo.MutationFunction<UpdateQuestionPublicityMutation, UpdateQuestionPublicityMutationVariables>;

/**
 * __useUpdateQuestionPublicityMutation__
 *
 * To run a mutation, you first call `useUpdateQuestionPublicityMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateQuestionPublicityMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateQuestionPublicityMutation, { data, loading, error }] = useUpdateQuestionPublicityMutation({
 *   variables: {
 *      questionID: // value for 'questionID'
 *      isPublic: // value for 'isPublic'
 *   },
 * });
 */
export function useUpdateQuestionPublicityMutation(baseOptions?: Apollo.MutationHookOptions<UpdateQuestionPublicityMutation, UpdateQuestionPublicityMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateQuestionPublicityMutation, UpdateQuestionPublicityMutationVariables>(UpdateQuestionPublicityDocument, options);
      }
export type UpdateQuestionPublicityMutationHookResult = ReturnType<typeof useUpdateQuestionPublicityMutation>;
export type UpdateQuestionPublicityMutationResult = Apollo.MutationResult<UpdateQuestionPublicityMutation>;
export type UpdateQuestionPublicityMutationOptions = Apollo.BaseMutationOptions<UpdateQuestionPublicityMutation, UpdateQuestionPublicityMutationVariables>;
export const UpdateStoreDocument = gql`
    mutation UpdateStore($storeId: String!, $description: String, $imageUrl: String, $isActive: Boolean, $name: String!, $slug: String!, $socials: SocialLinkInputs, $whatsapp: SocialLinkWhatsappInput, $email: SocialLinkEmailInput, $discord: SocialLinkDiscordInput) {
  updateStore(
    storeID: $storeId
    description: $description
    imageURL: $imageUrl
    isActive: $isActive
    name: $name
    slug: $slug
    socials: $socials
    whatsapp: $whatsapp
    email: $email
    discord: $discord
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
 *      whatsapp: // value for 'whatsapp'
 *      email: // value for 'email'
 *      discord: // value for 'discord'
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
export const UpdateStoreProfileDocument = gql`
    mutation UpdateStoreProfile($input: UpdateStoreProfileInput!) {
  updateStoreProfile(input: $input)
}
    `;
export type UpdateStoreProfileMutationFn = Apollo.MutationFunction<UpdateStoreProfileMutation, UpdateStoreProfileMutationVariables>;

/**
 * __useUpdateStoreProfileMutation__
 *
 * To run a mutation, you first call `useUpdateStoreProfileMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateStoreProfileMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateStoreProfileMutation, { data, loading, error }] = useUpdateStoreProfileMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useUpdateStoreProfileMutation(baseOptions?: Apollo.MutationHookOptions<UpdateStoreProfileMutation, UpdateStoreProfileMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateStoreProfileMutation, UpdateStoreProfileMutationVariables>(UpdateStoreProfileDocument, options);
      }
export type UpdateStoreProfileMutationHookResult = ReturnType<typeof useUpdateStoreProfileMutation>;
export type UpdateStoreProfileMutationResult = Apollo.MutationResult<UpdateStoreProfileMutation>;
export type UpdateStoreProfileMutationOptions = Apollo.BaseMutationOptions<UpdateStoreProfileMutation, UpdateStoreProfileMutationVariables>;
export const UpdateThemeDocument = gql`
    mutation UpdateTheme($storeID: String!, $themeID: String!) {
  updateTheme(storeID: $storeID, themeID: $themeID)
}
    `;
export type UpdateThemeMutationFn = Apollo.MutationFunction<UpdateThemeMutation, UpdateThemeMutationVariables>;

/**
 * __useUpdateThemeMutation__
 *
 * To run a mutation, you first call `useUpdateThemeMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdateThemeMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updateThemeMutation, { data, loading, error }] = useUpdateThemeMutation({
 *   variables: {
 *      storeID: // value for 'storeID'
 *      themeID: // value for 'themeID'
 *   },
 * });
 */
export function useUpdateThemeMutation(baseOptions?: Apollo.MutationHookOptions<UpdateThemeMutation, UpdateThemeMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdateThemeMutation, UpdateThemeMutationVariables>(UpdateThemeDocument, options);
      }
export type UpdateThemeMutationHookResult = ReturnType<typeof useUpdateThemeMutation>;
export type UpdateThemeMutationResult = Apollo.MutationResult<UpdateThemeMutation>;
export type UpdateThemeMutationOptions = Apollo.BaseMutationOptions<UpdateThemeMutation, UpdateThemeMutationVariables>;
export const UploadPayPerViewContentDocument = gql`
    mutation UploadPayPerViewContent($contentInput: PayPerViewContentInput!) {
  uploadPayPerViewContent(contentInput: $contentInput) {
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
 *      contentInput: // value for 'contentInput'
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