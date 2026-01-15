import Fundraising from '@/pages/Themes/ThemeOne/Fundraising'
import { ProductType } from '@/queries/generated/graphql'
import { label } from 'motion/dist/react-client'
import { z } from 'zod'
import { calculateDiscountedPrice } from './functions'

export const PRODUCT_TYPES = {
  content: {
    label: 'Digital Product',
    description: 'Selling an e-book, template, video, or any downloadable.',
    generalInfo: {
      title: 'What are you offering?',
      description:
        'Give it a name, provide a description, and make it sound thrilling.',
      productNameLabel: 'Product Name',
      productNamePlaceholder: 'Example: Lightroom Presets for Fashion Shoots',
      shortDescriptionLabel: 'Short Description',
      shortDescriptionPlaceholder: 'Summarize what this is in 1 line',
      descriptionLabel: 'What’s inside?',
      descriptionPlaceholder:
        'Describe what they’ll get, and how it helps them',
    },
    price: {
      title: 'How much is this worth to your fans?',
      description:
        "Set your price and if you're feeling generous, throw in a little discount.",
    },
    cta: {
      title: 'What should the button say on your product page?',
      description:
        'Make it clear, direct, and aligned with the action you want fans to take.',
      ctaTextLabel: 'Button Name',
      ctaTextPlaceholder: 'Example: Buy Now',
    },
  },
  calendar: {
    label: 'Calendar Booking',
    description: 'Let fans schedule mentorship sessions and chats with you.',
    generalInfo: {
      title: 'Let your fans book time with you',
      description:
        'Offer live sessions, mentoring, or creative check-ins. Set the time, format, and vibe. We’ll handle the scheduling.',
      productNameLabel: 'Session Title',
      productNamePlaceholder: 'Example: Creative Jam with Me',
      shortDescriptionLabel: 'Short Description',
      shortDescriptionPlaceholder:
        'What’s this session for? Let fans know what to expect.',
      descriptionLabel: '',
      descriptionPlaceholder: '',
    },
    price: {
      title: 'How much is this worth to your audience?',
      description:
        'Set a price that feels fair for the value you’re offering. If you want to reward early supporters, you can also add a discount.',
    },
    cta: {
      title: 'What do you want your fans to do next?',
      description:
        'This is the button they’ll tap, keep it short, clear, and action-focused.',
      ctaTextLabel: 'Button Name',
      ctaTextPlaceholder: 'Example: Book a Session',
    },
  },
  qa: {
    label: 'Q&A',
    description:
      'Make space for fans to ask and get rewarded for your answers.',
    generalInfo: {
      title: 'Set up your Q&A',
      description:
        'Your audience is curious, now’s your chance to give them answers that matter (and get rewarded for it).',
      productNameLabel: 'What’s this Q&A called?',
      productNamePlaceholder: 'Example: Ask Me Anything',
      shortDescriptionLabel: 'How would you explain it in one line?',
      shortDescriptionPlaceholder:
        'I’ll reply with thoughtful based on my experience as a creator',
      descriptionLabel: 'Want to guide your audience a bit more? (Optional)',
      descriptionPlaceholder:
        'You can ask about brand deals, pricing content, managing creative burnout, or building your audience. I’ll reply with detailed answers or tips you can apply',
    },
    price: {
      title: 'How much is this worth to your audience?',
      description:
        'Set a price that feels fair for the value you’re offering. If you want to reward early supporters, you can also add a discount.',
    },
    cta: {
      title: 'What do you want your fans to do next?',
      description:
        'This is the button they’ll tap, keep it short, clear, and action-focused.',
      ctaTextLabel: 'Button Name',
      ctaTextPlaceholder: 'Example: Ask Me Anything',
    },
  },
  link: {
    label: 'Smart Link',
    description:
      'Put everything in one place your content, affiliate links, drops, and collabs.',
    generalInfo: {
      title: 'Set up your Smart Link page',
      description:
        'Make it easy for your audience to find everything about your latest drop, offers, and collabs, all in one place.',
      productNameLabel: 'Title of your Smart Link page',
      productNamePlaceholder:
        'Keep it short & punchy like “Start Here” or “Latest Drops”',
      shortDescriptionLabel: 'Short description',
      shortDescriptionPlaceholder:
        'Example: Find all my content, offers, and links regularly updated',
      descriptionLabel: '',
      descriptionPlaceholder: '',
    },
    price: {
      title: '',
      description: '',
    },
    cta: {
      title: 'What do you want your fans to do next?',
      description:
        'This is the button they’ll tap, keep it short, clear, and action-focused.',
      ctaTextLabel: 'Button Name',
      ctaTextPlaceholder: 'Example: Shop Now',
    },
  },
  // chat: 'Exclusive Chat',
  // course: 'Course',
  fundraising: {
    label: 'Fundraising',
    description:
      'Have a dream or project you want to bring to life? Let your fans support it.',
    generalInfo: {
      title: 'Start a Fundraising Campaign',
      description:
        'Whether it’s launching a podcast, upgrading gear, or creating something special, let them be part of your journey.',
      productNameLabel: 'Title of your fundraising campaign',
      productNamePlaceholder: 'Example: Help Me Launch My First Podcast',
      shortDescriptionLabel: 'Short description',
      shortDescriptionPlaceholder:
        'Example: I’m raising funds for the mic, editor, and studio time to launch',
      descriptionLabel: 'What’s this about?',
      descriptionPlaceholder:
        'Example: This project is a podcast where I talk to creators about their struggles and wins. Your support will help cover gear, editing, and promotion.',
    },
    price: {
      title: '',
      description: '',
    },
    cta: {
      title: 'What do you want your fans to do next?',
      description:
        'This is the button they’ll tap, keep it short, clear, and action-focused.',
      ctaTextLabel: 'Button Name',
      ctaTextPlaceholder: 'Example: Make It Happen',
    },
  },
  tips: {
    label: 'Tips',
    description: 'Let people support you in the simplest way.',
    generalInfo: {
      title: 'Open Your Tip Page',
      description:
        'Let your fans say thank you in the simplest way. Whether it’s after a helpful post, a live session, or just because they appreciate you.',
      productNameLabel: 'Title of your Tip Page',
      productNamePlaceholder: 'Example: Buy Me a Coffee',
      shortDescriptionLabel: 'Short description',
      shortDescriptionPlaceholder:
        'Tell your fans why this support matters to you',
      descriptionLabel: 'What’s this about?',
      descriptionPlaceholder:
        'Example: This project is a podcast where I talk to creators about their struggles and wins. Your support will help cover gear, editing, and promotion.',
    },
    price: {
      title: '',
      description: '',
    },
    cta: {
      title: 'What do you want your fans to do next?',
      description:
        'This is the button they’ll tap, keep it short, clear, and action-focused.',
      ctaTextLabel: 'Button Name',
      ctaTextPlaceholder: 'Example: Support Me',
    },
  },
  // request: 'Request',
}

export const CALENDAR_DURATIONS = [
  { value: '15', label: '15 minutes' },
  { value: '30', label: '30 minutes' },
  { value: '45', label: '45 minutes' },
  { value: '60', label: '1 hour' },
  { value: '75', label: '1 hour 15 minutes' },
  { value: '90', label: '1 hour 30 minutes' },
  { value: '105', label: '1 hour 45 minutes' },
  { value: '120', label: '2 hours' },
  { value: '135', label: '2 hours 15 minutes' },
  { value: '150', label: '2 hours 30 minutes' },
  { value: '165', label: '2 hours 45 minutes' },
  { value: '180', label: '3 hours' },
]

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
    imageURLs: z.array(z.any()),
    storeID: z.string(),
    ctaEnabled: z.boolean(),
    shortDescription: z.string(),
    status: z.string().optional(),
    description: z.any().optional(),
    price: z.any().optional(),
    discount: z.any().optional(),
    ctaText: z.string(),
    type: z.enum(Object.keys(PRODUCT_TYPES) as [string, ...string[]]),
    discountPrice: z.any().optional(),
    isFree: z.boolean().optional(),

    // optional inputs

    //calendar
    dateRange: z.any().optional(),
    duration: z.string().optional(),
    timezone: z.string().optional(),
    availability: z
      .record(
        z.array(
          z.object({
            from: z.string().min(1, 'From is required'),
            to: z.string().min(1, 'To is required'),
          })
        )
      )
      .optional(),

    //fundraising
    campaignId: z.string().optional(),
    amount: z.any(),
    deadline: z.any().optional(),

    //link
    url: z.string().url('Must be a valid URL').optional(),

    //content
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
    stock: z.string().optional(),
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

    if (!data.ctaText) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'CTA text is required',
        path: ['ctaText'],
      })
    }

    if (
      data.type === ProductType.Content ||
      data.type === ProductType.Qa ||
      data.type === ProductType.Calendar
    ) {
      const rawPrice = data.price
      const parsedPrice = Number(rawPrice)

      if (!rawPrice || isNaN(parsedPrice) || parsedPrice < 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Price must be a valid number',
          path: ['price'],
        })
      }

      if (!data.isFree && parsedPrice < 1000) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Minimum price is IDR 1,000',
          path: ['price'],
        })
      }
    }

    // Discount validation
    if (data.discount !== null && data.discount !== undefined) {
      const parsedDiscount = Number(data.discount)
      if (isNaN(parsedDiscount) || parsedDiscount < 0 || parsedDiscount > 100) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Discount must be a valid number between 0 and 100',
          path: ['discount'],
        })
      }
    }

    // discounted price validation
    if (
      data.price != null &&
      data.discount != null &&
      /^[0-9]+$/.test(data.price) &&
      /^[0-9]+$/.test(data.discount)
    ) {
      const price: number = Number(data.price)
      const discount: number = Number(data.discount)

      const discountedPrice =
        calculateDiscountedPrice(price, discount)

      if (discountedPrice !== null && discountedPrice < 1000) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Discounted price must be at least IDR 1,000',
          path: ['discountPrice']
        })
      }
    }

    // // imageURL (cover image)
    // if (data.imageURL instanceof File) {
    //   const validImageTypes = ['image/png', 'image/jpg', 'image/jpeg']
    //   if (!validImageTypes.includes(data.imageURL.type)) {
    //     ctx.addIssue({
    //       code: z.ZodIssueCode.custom,
    //       message: 'Image must be PNG, JPG, or JPEG',
    //       path: ['imageURL'],
    //     })
    //   }
    //   if (data.imageURL.size > 5 * 1024 * 1024) {
    //     ctx.addIssue({
    //       code: z.ZodIssueCode.custom,
    //       message: 'Image size must be less than 5MB',
    //       path: ['imageURL'],
    //     })
    //   }
    // }

    // calendar
    if (data.type === ProductType.Calendar) {
      if (!data.dateRange?.from || !data.dateRange?.to) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Availability date range is required',
          path: ['dateRange'],
        })
      }

      if (!data.duration) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Duration is required',
          path: ['duration'],
        })
      }

      const availability = (data as any).availability as Record<
        string,
        { from: string; to: string }[]
      >

      const hasAtLeastOneSlot = Object.values(availability).some(
        (slots) =>
          Array.isArray(slots) && slots.some((slot) => slot?.from && slot?.to)
      )

      if (!hasAtLeastOneSlot) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'At least one availability slot is required',
          path: ['availability'],
        })
      }

      const parseTime = (t: string) => {
        const [h, m] = t.split(':').map(Number)
        return h * 60 + m
      }

      for (const [day, slots] of Object.entries(availability || {})) {
        const seen: string[] = []

        for (let i = 0; i < slots.length; i++) {
          const slot = slots[i]
          const from = parseTime(slot.from)
          const to = parseTime(slot.to)

          if (!slot.from || !slot.to) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: 'Both start and end times are required',
              path: ['availability', day, i],
            })
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: 'Both start and end times are required',
              path: ['availability', day, i],
            })
            continue
          }

          if (from >= to) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: 'Start time must be earlier than end time',
              path: ['availability', day, i],
            })
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: 'End time must be later than start time',
              path: ['availability', day, i],
            })
          }

          // Check for overlaps
          for (let j = 0; j < slots.length; j++) {
            if (i === j) continue
            const other = slots[j]
            const oFrom = parseTime(other.from)
            const oTo = parseTime(other.to)

            const overlap = Math.max(from, oFrom) < Math.min(to, oTo)
            if (overlap) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'Time slots cannot overlap',
                path: ['availability', day, i],
              })
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'Time slots cannot overlap',
                path: ['availability', day, i],
              })
              break
            }
          }

          // Check for exact duplicates
          const slotKey = `${slot.from}-${slot.to}`
          if (seen.includes(slotKey)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: 'Duplicate time slot',
              path: ['availability', day, i],
            })
          }
          seen.push(slotKey)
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

      if (data.deadline) {
        const deadlineDate = new Date(data.deadline)
        if (isNaN(deadlineDate.getTime())) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Deadline must be a valid date',
            path: ['deadline'],
          })
        } else if (deadlineDate < new Date() && !data.ID) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Deadline must be in the future',
            path: ['deadline'],
          })
        }
      }
    }

    // content file (for pay-per-view)
    if (data.type === ProductType.Content) {
      if (!data.file) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'File or URL is required',
          path: ['file'],
        })
      }

      if (typeof data.file === 'string' && !data.file.startsWith('http')) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'File must be a valid URL',
          path: ['file'],
        })
      }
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

export type ProductFormType = z.infer<typeof productFormSchema>
