import { REFERRAL_CODE_KEY } from '@/constants/localStorage'
import { useEffect } from 'react'
import {
  Outlet,
  useParams,
  useSearchParams,
  useNavigate,
} from 'react-router-dom'

export const AppLayout = () => {
  // parse code from params
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  // if code is present, set it in local storage
  useEffect(() => {
    const code = searchParams.get('code')
    console.log('code', code)
    if (code) {
      localStorage.setItem(REFERRAL_CODE_KEY, code)
      if (searchParams.has('code')) {
        searchParams.delete('code')
        const newUrl = `${window.location.pathname}${
          searchParams.toString() ? '?' + searchParams.toString() : ''
        }`
        navigate(newUrl, { replace: true })
      }
    }
  }, [searchParams])

  return <Outlet />
}
