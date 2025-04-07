import { ROUTES } from "@/constants/routes";
import { SignInButton, useAuth } from "@clerk/clerk-react";
import { SignedOut } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc"; // Google icon with colors
import { FaFacebook } from "react-icons/fa"; // Facebook icon
import { FaTiktok } from "react-icons/fa"; // TikTok icon

export const SignInPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [stayLoggedIn, setStayLoggedIn] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log({ email, password, stayLoggedIn });
  };

  // navigation
  const navigate = useNavigate();

  // check auth
  const { isSignedIn } = useAuth();
  useEffect(() => {
    if (isSignedIn) {
      navigate(ROUTES.HOME);
    }
  }, [isSignedIn]);

  return (
    <div className="min-h-screen bg-[#ccc] flex items-center justify-center">
      {/* Main Content */}
      <div className="bg-white relative rounded-2xl rounded-tl-none container mx-auto px-8 py-12 flex flex-col md:flex-row gap-8 max-w-6xl lg:h-[450px]">
        {/** Tabs */}
        <div className="absolute -top-12 left-0 h-12">
          <div className="flex items-center justify-center gap-1 h-12">
            <button className="text-primary relative font-bold text-2xl px-4 bg-white h-12 rounded-t-2xl w-48 text-start">
              <p className="text-primary">LOGIN</p>
              <div className="h-1 bg-primary absolute bottom-0 left-0 right-0 w-[85%] mx-auto"></div>
            </button>
            <button
              className="font-bold text-2xl bg-primary text-white h-12 rounded-t-2xl pl-4 w-48 text-start hover:bg-primary/80 hover:text-white group transition-all duration-300"
              onClick={() => navigate(ROUTES.SIGN_UP)}
            >
              <p className="text-white">SIGNUP</p>
            </button>
          </div>
        </div>

        {/* Left section */}
        <div className="w-full md:w-1/2 flex flex-col justify-between">
          <div className="flex flex-col">
            <div className="flex flex-col">
              <h1 className="text-5xl md:text-7xl font-bold text-primary mb-4">
                Be a part
              </h1>
              <div className="text-5xl lg:text-7xl lg:pl-24 font-bold text-primary mb-4 flex items-center gap-4">
                <h1>of</h1>
                <img src={"/logo.png"} className="h-[72px]" />
                <h1>.</h1>
              </div>
            </div>
            <p className="text-2xl md:text-3xl text-primary mt-4">
              Your creator journey starts here!
            </p>
          </div>

          <div className="mt-8 flex items-center">
            <div className="rounded-full bg-primary p-4 text-white mr-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                />
              </svg>
            </div>
            <div>
              <p className="text-xl text-primary">Need more guidance?</p>
              <p className="text-2xl text-primary">
                Book a{" "}
                <span className="text-primary font-bold">call with us</span>{" "}
                now!
              </p>
            </div>
          </div>
        </div>

        {/* Right section - Login form */}
        <div className="w-full md:w-1/2 h-full">
          <div className="bg-primary text-white p-8 rounded-2xl shadow-md h-full flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-6 text-center">
              Hey! Welcome back
            </h2>
            <div className="flex flex-col w-full items-center justify-center gap-2 h-full">
              <SignedOut>
                <div className="w-[300px] flex items-center justify-center bg-white text-primary font-bold h-10 rounded-full cursor-pointer transition-all hover:opacity-80">
                  <SignInButton
                    mode="modal"
                    appearance={{
                      elements: {},
                    }}
                    forceRedirectUrl={ROUTES.HOME}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <FcGoogle size={20} />
                      <p className="w-full text-center flex items-center justify-center gap-2">
                        LOG IN WITH GOOGLE
                      </p>
                    </div>
                  </SignInButton>
                </div>
                <div className="w-[300px] flex items-center justify-center bg-white text-primary font-bold h-10 rounded-full cursor-pointer transition-all hover:opacity-80">
                  <SignInButton
                    mode="modal"
                    appearance={{
                      elements: {},
                    }}
                    forceRedirectUrl={ROUTES.HOME}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <FaFacebook size={20} />
                      <p className="w-full text-center">LOG IN WITH FACEBOOK</p>
                    </div>
                  </SignInButton>
                </div>
                <div className="w-[300px] flex items-center justify-center bg-white text-primary font-bold h-10 rounded-full cursor-pointer transition-all hover:opacity-80">
                  <SignInButton
                    mode="modal"
                    appearance={{
                      elements: {},
                    }}
                    forceRedirectUrl={ROUTES.HOME}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <FaTiktok size={20} />
                      <p className="w-full text-center">LOG IN WITH TIKTOK</p>
                    </div>
                  </SignInButton>
                </div>
              </SignedOut>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
