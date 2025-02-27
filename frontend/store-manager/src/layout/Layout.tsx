import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";

export const Layout = () => {
  const { getToken } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProtectedData() {
      try {
        // Get the JWT token from Clerk
        const token = await getToken();
        console.log("token: ", token);

        // Make authenticated request to your backend
        const response = await fetch(
          "https://your-api.com/protected-endpoint",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const responseData = await response.json();
        setData(responseData);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProtectedData();
  }, [getToken]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="min-h-screen w-full bg-gray-50 overflow-x-hidden">
      <Header />
      <Sidebar />
      <main className="flex flex-row pl-24 lg:pl-64 overflow-x-hidden w-full">
        <Outlet />
      </main>
    </div>
  );
};
