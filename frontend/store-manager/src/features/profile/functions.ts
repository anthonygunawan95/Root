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

export const removePrefix = (platform: string, url: string): string => {
  // clean the URL
  // 1. remove www.
  // 2. remove / from the end
  var cleanUrl = url
  cleanUrl = cleanUrl.replace('www.', '')
  cleanUrl = cleanUrl.replace(/\/$/, '')

  // get the prefix
  const prefix = getPrefix(platform)

  // if the clean URL is the same as the prefix, return an empty string
  // which means https://youtube.com === https://youtube.com/, then username should be empty
  if (cleanUrl === prefix.replace(/\/$/, '')) {
    return ''
  }

  // if the clean URL starts with the prefix, return the value after the prefix
  // which means https://youtube.com/username === https://youtube.com/, then username should be username
  const value = cleanUrl.slice(prefix.length)
  if (cleanUrl.startsWith(prefix)) {
    return value
  }

  return cleanUrl
}
