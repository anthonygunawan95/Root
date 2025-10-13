import { ROUTES } from '@/constants/routes'
import { SignInButton, useAuth } from '@clerk/clerk-react'
import { SignedOut } from '@clerk/clerk-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FcGoogle } from 'react-icons/fc' // Google icon with colors
import { FaFacebook } from 'react-icons/fa' // Facebook icon
import { FaTiktok } from 'react-icons/fa' // TikTok icon

export const SignInPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [stayLoggedIn, setStayLoggedIn] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle login logic here
    console.log({ email, password, stayLoggedIn })
  }

  // navigation
  const navigate = useNavigate()

  // check auth
  const { isSignedIn } = useAuth()
  useEffect(() => {
    if (isSignedIn) {
      navigate(ROUTES.HOME)
    }
  }, [isSignedIn])

  return (
    <div className="min-h-screen bg-[#ccc] flex flex-col items-center justify-center">
      {/* Main Content */}
      <div className="bg-white relative rounded-2xl rounded-tl-none container lg:mx-auto px-4 lg:px-8 py-6 max-md:mt-10 flex flex-col md:flex-row gap-8 lg:max-w-6xl lg:h-[520px] lg:max-h-[90%]">
        {/** Tabs */}
        <div className="absolute -top-12 left-0 h-12">
          <div className="flex items-center justify-center gap-1 h-12">
            <button className="text-primary relative font-bold text-lg lg:text-2xl px-4 bg-white h-12 rounded-t-2xl w-72 text-start">
              <p className="text-primary">LOG IN & SIGN UP</p>
            </button>
          </div>
        </div>

        {/* Left section */}
        <div className="w-full md:w-1/2 flex flex-col justify-between">
          <div className="flex flex-col h-full justify-center">
            <div className="flex flex-col">
              <h1 className="text-4xl md:text-7xl font-bold text-primary mb-1 lg:mb-4">
                Be a part
              </h1>
              <div className="text-4xl lg:text-7xl lg:pl-24 font-bold text-primary mb-4 flex items-center gap-4 max-md:pl-20">
                <h1>of</h1>
                <img src={'/logo.png'} className="h-[44px] lg:h-[72px]" />
                <h1>.</h1>
              </div>
            </div>
            <p className="text-xl md:text-3xl text-primary mt-4">
              Your creator journey starts here!
            </p>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <img src={'/smile.svg'} className="max-md:h-[40px]" />
            <div>
              <p className="text-lg md:text-xl text-primary font-light">
                Need more guidance?
              </p>
              <p className="text-lg md:text-2xl text-primary font-light">
                Book a{' '}
                <span className="text-primary font-semibold">call with us</span>{' '}
                now!
              </p>
            </div>
          </div>
        </div>

        {/* Right section - Login form */}
        <div className="w-full md:w-1/2 h-full">
          <div className="bg-primary text-white p-4 lg:p-8 rounded-2xl shadow-md h-full flex flex-col justify-center">
            <div className="flex flex-col w-full items-center justify-center gap-2 h-full">
              <h2 className="text-3xl lg:text-5xl font-semibold mb-6 text-center ">
                Hey, welcome!
              </h2>
              <SignedOut>
                <div className="w-full flex h-14 items-center justify-center bg-white text-primary font-bold rounded-full cursor-pointer transition-all hover:opacity-80">
                  <SignInButton
                    mode="modal"
                    appearance={{
                      elements: {},
                    }}
                    forceRedirectUrl={ROUTES.HOME}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <img src={'/google.svg'} className="w-6 h-6" />
                      <p className="w-full text-center flex text-lg items-center justify-center gap-2">
                        LOG IN WITH GOOGLE
                      </p>
                    </div>
                  </SignInButton>
                </div>
                <div className="w-full h-14 flex items-center justify-center bg-white text-primary font-bold rounded-full cursor-pointer transition-all hover:opacity-80">
                  <SignInButton
                    mode="modal"
                    appearance={{
                      elements: {},
                    }}
                    forceRedirectUrl={ROUTES.HOME}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <img src={'/facebook.svg'} className="w-6 h-6" />
                      <p className="w-full text-center flex text-lg items-center justify-center gap-2">
                        LOG IN WITH FACEBOOK
                      </p>
                    </div>
                  </SignInButton>
                </div>
                <div className="w-full h-14 flex items-center justify-center bg-white text-primary font-bold rounded-full cursor-pointer transition-all hover:opacity-80">
                  <SignInButton
                    mode="modal"
                    appearance={{
                      elements: {},
                    }}
                    forceRedirectUrl={ROUTES.HOME}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <img src={'/tiktok.svg'} className="w-6 h-6" />
                      <p className="w-full text-center flex text-lg items-center justify-center gap-2">
                        LOG IN WITH TIKTOK
                      </p>
                    </div>
                  </SignInButton>
                </div>
              </SignedOut>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center mt-4">
        <p className="text-base text-black">
          See our{' '}
          <a
            href={ROUTES.PRIVACY_POLICY}
            target="_blank"
            className="text-primary font-semibold hover:underline underline-offset-2"
          >
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  )
}
