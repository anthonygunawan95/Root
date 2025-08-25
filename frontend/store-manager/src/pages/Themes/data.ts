export const template_fundraising = {
  ID: '1',
  name: 'Sample Fundraising',
  shortDescription: 'Sample Fundraising',
  description: 'Sample Fundraising',
  type: 'fundraising',
  isActive: true,
  bookings: [],
  ctaEnabled: true,
  ctaText: 'Donate',
  imageURLs: ['/placeholder.svg'],
  campaign: {
    deadline: new Date(),
    description: 'Fundraising',
    amount: 100000000,
    ID: '1',
    title: 'Fundraising',
    contributions: [
      {
        amount: 50000000,
        ID: '1',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
  },
}

export const template_tips = {
  ID: '1',
  name: 'Sample Tips',
  shortDescription: 'Sample Tips',
  description: 'Sample Tips',
  ctaText: 'Tip me!',
}

export const template_qa = {
  ID: '1',
  name: 'Sample Q&A',
  shortDescription: 'Sample Q&A',
  description: 'Sample Q&A',
  ctaText: 'Ask me!',
}

export const template_calendar = {
  ID: '1',
  name: 'Sample Calendar',
  shortDescription: 'Sample Calendar',
  description: 'Sample Calendar',
  ctaText: 'Book me!',
  bookings: [
    {
      ID: '1',
      startTime: new Date(),
      endTime: new Date(),
      status: 'available',
    },
  ],
}

export const template_content = {
  ID: '1',
  name: 'Sample Content',
  shortDescription:
    "Experience personalized 1:1 sessions tailored to your needs. Let's work together to achieve your goals. Limited spots available!",
  description: 'Sample Content',
  type: 'content',
  isActive: true,
  ctaEnabled: true,
  ctaText: 'Read me!',
  imageURLs: ['/placeholder.svg'],
}

export const template_products = [template_content]
