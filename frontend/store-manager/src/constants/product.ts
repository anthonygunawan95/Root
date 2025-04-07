import { ProductType } from "@/queries/generated/graphql";

export const PRODUCT_TYPES = [
  {
    label: "Calendar",
    value: ProductType.Calendar,
  },
  {
    label: "Q&A",
    value: ProductType.Qa,
  },
  // {
  //   label: "Exclusive Chat",
  //   value: ProductType.Chat,
  // },
  {
    label: "Exclusive Content",
    value: ProductType.Content,
  },
  // {
  //   label: "Course",
  //   value: ProductType.Course,
  // },
  {
    label: "Fundraising",
    value: ProductType.Fundraising,
  },
  {
    label: "Tips",
    value: ProductType.Tips,
  },
  // {
  //   label: "Request",
  //   value: ProductType.Request,
  // },
];
