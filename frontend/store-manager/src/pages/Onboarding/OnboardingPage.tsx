import { ROUTES } from "@/constants/routes";
import { useWhoami } from "@/hooks/auth/useWhoami";
import { Button, Input } from "@setia/ui";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const OnboardingPage = () => {
  const { data, loading, error } = useWhoami();

  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    phoneNumber: "",
  });
  useEffect(() => {
    if (data) {
      setFormData({
        email: data.whoami.email,
        fullName: data.whoami.fullName,
        phoneNumber: data.whoami.phoneNumber || "8113019898",
      });
    }
  }, [data]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    console.log(name, value);
    setFormData({ ...formData, [name]: value });
  };

  // submit
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData);

    // update profile

    // navigate to home
    navigate(ROUTES.HOME);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-4">Complete your profile</h2>
        <p className="text-neutral-700 mb-4">
          Please fill in the following information to complete your profile.
        </p>
        <form className="grid md:grid-cols-1 gap-y-0" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-neutral-700"
            >
              Email
            </label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              id="email"
              className="mt-1 block w-full rounded-md border-neutral-300 shadow-sm focus:border-primary focus:ring-primary focus:ring-opacity-50"
              placeholder="Email"
              disabled
              onChange={handleInputChange}
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="fullName"
              className="block text-sm font-medium text-neutral-700"
            >
              Full Name
            </label>
            <Input
              type="text"
              name="fullName"
              value={formData.fullName}
              id="fullName"
              className="mt-1 block w-full rounded-md border-neutral-300 shadow-sm focus:border-primary focus:ring-primary focus:ring-opacity-50"
              placeholder="Full Name"
              onChange={handleInputChange}
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="phoneNumber"
              className="block text-sm font-medium text-neutral-700"
            >
              Phone Number
            </label>
            <Input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              id="phoneNumber"
              className="mt-1 block w-full rounded-md border-neutral-300 shadow-sm focus:border-primary focus:ring-primary focus:ring-opacity-50"
              placeholder="Phone Number"
              prefix="🇮🇩 +62"
              onChange={handleInputChange}
              prefixClassName="text-black h-9 absolute flex items-center mt-1"
            />
          </div>
          <Button variant="primary" className="w-full" type="submit">
            Save
          </Button>
        </form>
      </div>
    </div>
  );
};
