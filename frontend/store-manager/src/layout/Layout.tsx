import { Outlet, useNavigate } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { useWhoami } from "@/hooks/auth/useWhoami";
import { ROUTES } from "@/constants/routes";
import { useAuthState } from "@/state";

export const Layout = () => {
  const { getToken } = useAuth();
  const [tokenLoading, setTokenLoading] = useState(true);
  const [tokenError, setTokenError] = useState(null);

  useEffect(() => {
    async function fetchProtectedData() {
      try {
        // Get the JWT token from Clerk
        const token = await getToken();
        console.log("token", token);

        if (!token) {
          // not authenticated, redirect to sign in page
          navigate(ROUTES.SIGN_IN);
          return;
        }
      } catch (err: any) {
        console.log("err", err);
        setTokenError(err.message);
      } finally {
        setTokenLoading(false);
      }
    }

    fetchProtectedData();
  }, [getToken]);

  // whoami
  const navigate = useNavigate();
  const { setUserID } = useAuthState();
  const { data, loading, error } = useWhoami();
  useEffect(() => {
    if (data) {
      setUserID(data.whoami.id);
    }
    // if user's info not complete, navigate to onboarding page
    if (!data?.whoami.onboarded) {
      // navigate(ROUTES.ONBOARDING);
    }
  }, [data]);

  // clerk auth
  const { isSignedIn, isLoaded } = useAuth();
  useEffect(() => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      navigate(ROUTES.SIGN_IN);
    }
  }, [isSignedIn, isLoaded]);

  if (tokenLoading) return <p>Loading...</p>;
  if (tokenError) return <p>Error: {tokenError}</p>;

  return (
    <div className="flex h-screen bg-primary">
      <Sidebar />
      <div className="flex-1 h-full p-4 pb-0">
        <div className="flex-1 overflow-auto bg-white h-full rounded-t-3xl">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
