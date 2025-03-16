import { Outlet, useNavigate } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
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

  if (tokenLoading) return <p>Loading...</p>;
  if (tokenError) return <p>Error: {tokenError}</p>;

  return (
    <div className="min-h-screen w-full bg-gray-50 overflow-x-hidden">
      <Header />
      <Sidebar />
      <main className="flex flex-row pl-24 lg:pl-64 overflow-x-hidden w-full py-16">
        <Outlet />
      </main>
    </div>
  );
};
