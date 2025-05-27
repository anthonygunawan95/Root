export const getPrefix = (platform: string) => {
  switch (platform) {
    case 'instagram':
      return 'https://instagram.com/'
    case 'tiktok':
      return 'https://tiktok.com/'
    case 'youtube':
      return 'https://youtube.com/'
    case 'twitter':
      return 'https://x.com/'
    case 'linkedin':
      return 'https://linkedin.com/in/'
    case 'personal_website':
      return 'https://'
    default:
      return 'https://'
  }
}

export const removePrefix = (platform: string, username: string): string => {
  const prefix = getPrefix(platform)
  return username.startsWith(prefix) ? username.slice(prefix.length) : username
}
