import { useWhoami } from "@/hooks/auth/useWhoami";

export const Homepage = () => {
  const { data, loading, error } = useWhoami();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="h-full w-full">
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold">Home</h1>
        <p>{data?.whoami.email}</p>
      </div>
    </div>
  );
};
