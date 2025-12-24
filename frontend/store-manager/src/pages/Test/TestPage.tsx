import { UserProfile } from '@clerk/clerk-react'

export const TestPage = () => {
  return (
    <div className="h-full w-full">
      <UserProfile
        additionalOAuthScopes={{
          facebook: [
            'instagram_basic',
            'instagram_manage_insights',
            'instagram_manage_comments',
          ],
        }}
      />
    </div>
  )
}
