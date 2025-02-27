import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";

export const Header = () => {
  return (
    <div className="fixed top-0 w-full h-16 p-4 flex flex-row items-center justify-between bg-primary-100 border-b shadow-sm z-[100]">
      <div className="pl-0">
        <img src={"/logo.png"} className="h-8" />
      </div>
      <div>
        <SignedOut>
          <SignInButton />
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>
    </div>
  );
};
