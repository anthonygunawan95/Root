const USER_EMAIL_KEY = 'user_email'
const USER_NAME_KEY = 'user_name'

export const storeUserEmail = (email: string) => {
  localStorage.setItem(USER_EMAIL_KEY, email)
}

export const getUserEmail = () => {
  return localStorage.getItem(USER_EMAIL_KEY) || ''
}

export const storeUserName = (name: string) => {
  localStorage.setItem(USER_NAME_KEY, name)
}

export const getUserName = () => {
  return localStorage.getItem(USER_NAME_KEY) || ''
}

export const isValidEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}
