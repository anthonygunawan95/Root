import { z } from 'zod'
import { PRODUCT_TYPES } from '../products/constants'

export const profileFormSchema = z
  .object({
    storeID: z.string().optional(),
    categories: z.array(z.string()).min(1, 'At least one category is required'),
    others: z.string().optional(),
    storeName: z.string().min(1, 'Store Name is required'),
    slug: z.string().min(1, 'Store URL is required'),
    tagline: z.string().optional(),
    description: z.string().optional(),
    whatsapp: z.object({
      id: z.string().optional(),
      number: z.string().optional(),
      isActive: z.boolean().default(false).optional(),
    }),
    email: z.object({
      id: z.string().optional(),
      email: z.string().optional(),
      isActive: z.boolean().default(false).optional(),
    }),
    discord: z.object({
      id: z.string().optional(),
      url: z.string().optional(),
      isActive: z.boolean().default(false).optional(),
    }),
    socials: z.array(
      z
        .object({
          ID: z.string().optional(),
          url: z.string().optional(),
          platform: z.string(),
          isActive: z.boolean().default(false).optional(),
        })
        .refine(
          (data) => {
            if (data.isActive) {
              if (!data.url || data.url.length === 0) return false
              try {
                // Ensure it's a valid absolute URL
                // new URL will throw for invalid strings
                new URL(data.url)
                return true
              } catch {
                return false
              }
            }
            return true
          },
          {
            message: 'A valid URL is required',
            path: ['url'],
          }
        )
    ),
    serviceFees: z.array(
      z.object({
        ID: z.string(),
        productType: z.enum(
          Object.keys(PRODUCT_TYPES) as [string, ...string[]]
        ),
        feeTaker: z.string(),
      })
    ),
    thankyouMessage: z.string().optional(),
    avatarURL: z
      .any()
      .optional()
      .superRefine((value, ctx) => {
        if (value instanceof File) {
          const validTypes = ['image/png', 'image/jpg', 'image/jpeg']
          if (!validTypes.includes(value.type)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: 'Image must be PNG, JPG, or JPEG',
            })
          }
          if (value.size > 5 * 1024 * 1024) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: 'Image size must be less than 5MB',
            })
          }
        }
      }),
  })
  .refine(
    (data) => {
      if (data.categories.includes('others')) {
        return !!data.others && data.others.length > 0
      }
      return true
    },
    {
      message: 'Please specify your niche',
      path: ['others'],
    }
  )

export const socialLinkTypes = [
  'instagram',
  'tiktok',
  'youtube',
  'twitter',
  'linkedin',
  'personal_website',
  'personal_website_2',
  'personal_website_3',
]

export const FEE_TAKERS = ['Creator', 'Supporter']
