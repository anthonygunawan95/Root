const USER_EMAIL_KEY = 'user_email'
export const storeUserEmail = (email: string) => {
  localStorage.setItem(USER_EMAIL_KEY, email)
}

export const getUserEmail = () => {
  return localStorage.getItem(USER_EMAIL_KEY) || ''
}

export const isValidEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}
