const GET_INSTAGRAM_INSIGHT = `
  query GetInstagramDemographics(SuserId: String!) {
    instagramFollowersDemographic(userId: $userId) {
      ageRange
      gender
      followerCount
      percentage
    }
  }
`