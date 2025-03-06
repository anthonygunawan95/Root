import { ROUTES } from "@/constants/routes";
import { SignInButton } from "@clerk/clerk-react";
import { SignedOut } from "@clerk/clerk-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const SignUpPage = () => {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log({ email, password });
  };

  // navigation
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#ccc] flex items-center justify-center">
      {/* Main Content */}
      <div className="bg-primary relative rounded-2xl rounded-tl-none container mx-auto px-8 py-12 flex flex-col md:flex-row gap-8 max-w-6xl">
        {/** Tabs */}
        <div className="absolute -top-12 left-0 h-12">
          <div className="flex items-center justify-center gap-1 h-12">
            <button className="text-white relative font-bold text-2xl px-4 bg-primary h-12 rounded-t-2xl w-48 text-start">
              <p className="text-white">SIGNUP</p>
              <div className="h-1 bg-white absolute bottom-0 left-0 right-0 w-[85%] mx-auto"></div>
            </button>
            <button
              className="font-bold text-2xl bg-white text-primary h-12 rounded-t-2xl pl-4 w-48 text-start hover:bg-primary/80 hover:text-white group transition-all duration-300"
              onClick={() => navigate(ROUTES.SIGN_IN)}
            >
              <p className="text-primary group-hover:text-white">LOGIN</p>
            </button>
          </div>
        </div>

        {/* Left section */}
        <div className="w-full md:w-1/2 flex flex-col justify-between">
          <div className="flex flex-col">
            <div className="flex flex-col">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
                Be a part
              </h1>
              <div className="text-5xl lg:text-7xl lg:pl-24 font-bold text-white mb-4 flex items-center gap-4">
                <h1>of</h1>
                <img
                  src={"/logo.png"}
                  className="h-[72px] brightness-0 invert"
                />
                <h1>.</h1>
              </div>
            </div>
            <p className="text-2xl md:text-3xl text-white mt-4">
              Your creator journey starts here!
            </p>
          </div>

          <div className="mt-8 flex items-center">
            <div className="rounded-full bg-white p-4 text-white mr-4">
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
              <p className="text-xl text-white">Need more guidance?</p>
              <p className="text-2xl text-white">
                Book a{" "}
                <span className="text-white font-bold">call with us</span> now!
              </p>
            </div>
          </div>
        </div>

        {/* Right section - Login form */}
        <div className="w-full md:w-1/2">
          <div className="bg-white text-primary p-8 rounded-2xl shadow-md">
            <h2 className="text-3xl font-bold mb-6 text-center">
              Hey! Welcome back
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-neutral-100 h-10 p-3 rounded-full text-black"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Username"
                  className="w-full bg-neutral-100 h-10 p-3 rounded-full text-black"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Email Address"
                  className="w-full bg-neutral-100 h-10 p-3 rounded-full text-black"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-4 flex gap-2">
                <div className="bg-neutral-100 text-neutral-500 w-[100px] rounded-full flex items-center justify-center">
                  (+62)
                </div>
                <input
                  type="text"
                  placeholder="Phone Number"
                  className="w-full bg-neutral-100 h-10 p-3 rounded-full text-black"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full bg-neutral-100 h-10 p-3 rounded-full text-black"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="flex flex-col items-center justify-center gap-3 mt-8">
                <button
                  type="submit"
                  className="w-[300px] h-10 bg-primary text-white font-bold rounded-full"
                >
                  SIGN UP
                </button>

                <SignedOut>
                  <div className="w-[300px] flex items-center justify-center bg-primary text-white font-bold h-10 rounded-full hover cursor-pointer transition-all hover:bg-primary/80">
                    <SignInButton
                      mode="modal"
                      appearance={{
                        elements: {
                          formButtonPrimary: "bg-primary text-white w-full",
                        },
                      }}
                      forceRedirectUrl={ROUTES.HOME}
                    >
                      <p className="w-full text-center">SIGN UP WITH GOOGLE</p>
                    </SignInButton>
                  </div>
                </SignedOut>
              </div>

              <div className="text-center mt-6">
                <p className="text-black">By signing up, you agree to our</p>
                <p className="text-black">
                  <a
                    href="#"
                    className="text-primary font-bold hover:underline underline-offset-2"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="#"
                    className="text-primary font-bold hover:underline underline-offset-2"
                  >
                    Privacy Policy
                  </a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
