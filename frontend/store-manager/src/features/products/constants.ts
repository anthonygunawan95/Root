import { ProductType } from '@/queries/generated/graphql'
import { z } from 'zod'

export const PRODUCT_TYPES = {
  calendar: 'Calendar',
  qa: 'Q&A',
  // chat: 'Exclusive Chat',
  content: 'Exclusive Content',
  // course: 'Course',
  fundraising: 'Fundraising',
  tips: 'Tips',
  link: 'Link',
  // request: 'Request',
}

export const PRODUCT_STATUS = {
  active: 'Active',
  inactive: 'Inactive',
  draft: 'Draft',
  deleted: 'Deleted',
}

export const ACTIVE_STATUSES = Object.keys(PRODUCT_STATUS)
  .filter((status) => status !== 'deleted')
  .map((status) => ({
    label: PRODUCT_STATUS[status as keyof typeof PRODUCT_STATUS],
    value: status,
  }))

export const productFormSchema = z
  .object({
    ID: z.string().optional(),
    name: z.string(),
    imageURL: z.any(),
    storeID: z.string(),
    ctaEnabled: z.boolean(),
    shortDescription: z.string(),
    description: z.string(),
    price: z.any(),
    ctaText: z.string(),
    type: z.enum(Object.keys(PRODUCT_TYPES) as [string, ...string[]]),

    // optional inputs
    days: z.array(z.string()).optional(),
    duration: z.string().optional(),
    from: z.string().optional(),
    to: z.string().optional(),
    campaignId: z.string().optional(),
    amount: z.any(),
    deadline: z.string().optional(),
    url: z.string().optional(),
    file: z
      .any()
      .refine((file) => typeof file === 'string' || file instanceof File, {
        message: 'File must be a valid URL or a File',
      })
      .refine(
        (file) =>
          typeof file === 'string' ||
          !file ||
          ['application/pdf', 'image/png', 'image/jpg', 'image/jpeg'].includes(
            file.type
          ),
        { message: 'File must be a PDF, PNG, JPG, or JPEG' }
      )
      .refine(
        (file) =>
          typeof file === 'string' || !file || file.size <= 20 * 1024 * 1024,
        { message: 'File size must be less than 20MB' }
      )
      .optional(),
  })
  .superRefine((data, ctx) => {
    // required field validations
    if (!data.name) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Product name is required',
        path: ['name'],
      })
    }

    if (!data.shortDescription || data.shortDescription.length > 140) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          'Short description is required and must be 140 characters or fewer',
        path: ['shortDescription'],
      })
    }

    if (!data.description) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Description is required',
        path: ['description'],
      })
    }

    if (!data.ctaText) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'CTA text is required',
        path: ['ctaText'],
      })
    }

    const parsedPrice = Number(data.price)
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Price must be a valid number greater than 0',
        path: ['price'],
      })
    }

    // imageURL (cover image)
    if (data.imageURL instanceof File) {
      const validImageTypes = ['image/png', 'image/jpg', 'image/jpeg']
      if (!validImageTypes.includes(data.imageURL.type)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Image must be PNG, JPG, or JPEG',
          path: ['imageURL'],
        })
      }
      if (data.imageURL.size > 5 * 1024 * 1024) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Image size must be less than 5MB',
          path: ['imageURL'],
        })
      }
    }

    // calendar
    if (data.type === ProductType.Calendar) {
      if (!data.days?.length) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Days are required',
          path: ['days'],
        })
      }
      if (!data.duration) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Duration is required',
          path: ['duration'],
        })
      }
      if (!data.from) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'From is required',
          path: ['from'],
        })
      }
      if (!data.to) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'To is required',
          path: ['to'],
        })
      }

      if (data.from && data.to) {
        const fromNum = parseInt(data.from.replace(':', ''))
        const toNum = parseInt(data.to.replace(':', ''))

        if (fromNum >= toNum) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Start time must be earlier than end time',
            path: ['from'],
          })
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'End time must be later than start time',
            path: ['to'],
          })
        }
      }
    }

    // fundraising
    if (data.type === ProductType.Fundraising) {
      const parsedAmount = Number(data.amount)
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Amount must be greater than 0',
          path: ['amount'],
        })
      }

      if (!data.deadline) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Deadline is required',
          path: ['deadline'],
        })
      } else {
        const deadlineDate = new Date(data.deadline)
        if (isNaN(deadlineDate.getTime())) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Deadline must be a valid date',
            path: ['deadline'],
          })
        } else if (deadlineDate < new Date()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Deadline must be in the future',
            path: ['deadline'],
          })
        }
      }
    }

    // content file (for pay-per-view)
    if (data.type === ProductType.Content && !data.file) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'File is required',
        path: ['file'],
      })
    }

    // link
    if (data.type === ProductType.Link && !data.url) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Link is required',
        path: ['url'],
      })
    }
  })
