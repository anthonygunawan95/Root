import { Store, Store_Stores } from "@/queries/generated/graphql";
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  EditIcon,
  Input,
  InstagramLogo,
  Switch,
  TiktokLogo,
  Tooltip,
  TooltipButton,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  TwitterLogo,
  WebsiteLogo,
  YoutubeLogo,
  classNames,
} from "@setia/ui";
import { InfoIcon, Linkedin, LinkedinIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { FaLinkedin } from "react-icons/fa";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  store: Store_Stores;
  onSubmit: (store: StoreForm) => void;
  loading: boolean;
}

export interface StoreForm extends Store_Stores {
  imageFile?: File;
}
interface SocialLinkInput {
  platform: string;
  username: string;
  active: boolean;
}
export const EditStoreForm = (props: Props) => {
  const { open, onOpenChange, store, loading } = props;
  const [formStore, setFormStore] = useState<StoreForm>(store);
  useEffect(() => {
    setFormStore({ ...store });
  }, [store]);

  // image upload
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("handle file change");
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  // handle submit
  const handleSubmit = () => {
    props.onSubmit({ ...formStore, imageFile: selectedFile || undefined });
  };

  const updateSocialLink = (value: SocialLinkInput) => {
    const updatedSocialLinks = formStore.user.social_links.map((socialLink) => {
      if (socialLink.platform === value.platform) {
        return {
          ...socialLink,
          username: value.username,
          isActive: value.active,
          url: value.platform.includes("personal_website")
            ? `https://${value.username}`
            : value.platform.includes("linkedin")
            ? `https://linkedin.com/in/${value.username}`
            : `https://${value.platform}.com/${value.username}`,
        };
      }
      return socialLink;
    });
    setFormStore({
      ...formStore,
      user: {
        ...formStore.user,
        social_links: updatedSocialLinks,
      },
    });
  };

  if (!store) return null;
  const isActive = formStore.isActive;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[640px] max-h-[90vh] overflow-y-auto">
        <div className="flex flex-row gap-4 items-center">
          <DialogTitle>Edit Store</DialogTitle>
          {!isActive && (
            <div className="rounded-lg py-1 px-4 flex items-center justify-center bg-primary-100">
              <p className="text-primary text-sm">Draft</p>
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-2 flex flex-row gap-4">
            <div>
              <Input
                id="image-upload"
                type="file"
                inputSize="lg"
                width="full"
                accept=".png,.jpg,.jpeg"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    if (file.size > 5 * 1024 * 1024) {
                      alert(
                        "File size exceeds 5MB limit. Please select a smaller file."
                      );
                      e.target.value = "";
                    } else {
                      handleFileChange(e);
                    }
                  }
                }}
                className="hidden"
              />
              <Button
                className="group h-auto !p-0 relative"
                disabled={loading}
                onClick={() => document.getElementById("image-upload")?.click()}
              >
                <div className="relative">
                  {selectedFile ? (
                    <img
                      src={URL.createObjectURL(selectedFile)}
                      className="h-24 w-24 rounded-lg"
                    />
                  ) : (
                    <img
                      src={formStore.user.user_profiles[0].avatarURL || ""}
                      className="h-24 w-24 rounded-lg"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
                  <EditIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 font-bold text-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                </div>
              </Button>
            </div>
            <div className="flex flex-col items-start justify-center">
              <p className="text-base mb-0">
                You can upload image for your store
              </p>
              <p className="text-sm text-neutral-500">
                max. 5MB (accepts .png, .jpg, .jpeg)
              </p>
            </div>
          </div>
          <div className="col-span-2 w-full">
            <p className="text-base mb-1">Name</p>
            <Input
              value={formStore.name}
              inputSize="lg"
              onChange={(e) => {
                setFormStore({ ...formStore, name: e.target.value });
              }}
              disabled={loading}
              className="w-full"
            />
          </div>
          <div className="col-span-2">
            <div className="flex flex-row items-center gap-1 mb-1">
              <p className="text-base">Store URL</p>
              <TooltipButton>
                <p>
                  Your store URL will be{" "}
                  <span className="font-semibold text-blue-500">
                    https://store.rootnow.online/
                    {formStore.slug === "" ? "your-store-url" : formStore.slug}
                  </span>
                </p>
              </TooltipButton>
            </div>
            <Input
              value={formStore.slug}
              inputSize="lg"
              prefix="https://store.rootnow.online/"
              onChange={(e) => {
                setFormStore({
                  ...formStore,
                  slug: e.target.value,
                });
              }}
              className="w-full"
              disabled={loading}
            />
          </div>
          <div className="col-span-2 w-full">
            <p className="text-base mb-1">Description</p>
            <textarea
              value={formStore.description || ""}
              onChange={(e) => {
                setFormStore({ ...formStore, description: e.target.value });
              }}
              className="w-full py-3 px-4 bg-white focus:border-black rounded-md border border-neutral-300"
              rows={5}
              disabled={loading}
            />
          </div>
          <div className="col-span-2">
            <p className="text-xl font-bold">Socials</p>
          </div>
          <div className="col-span-2 flex flex-row justify-between gap-4 items-center w-full">
            <InstagramLogo className="w-8 h-8" />
            <Input
              prefix="https://instagram.com/"
              value={
                formStore.user.social_links.find(
                  (s) => s.platform === "instagram"
                )?.username || ""
              }
              inputSize="lg"
              onChange={(e) => {
                updateSocialLink({
                  platform: "instagram",
                  username: e.target.value,
                  active: true,
                });
              }}
              width="full"
              className="!w-full"
              disabled={
                !formStore.user.social_links.find(
                  (s) => s.platform === "instagram"
                )?.isActive || loading
              }
            />
            <Switch
              checked={
                formStore.user.social_links.find(
                  (s) => s.platform === "instagram"
                )?.isActive || false
              }
              onCheckedChange={(checked) => {
                console.log("checked: ", checked);
                updateSocialLink({
                  platform: "instagram",
                  username:
                    formStore.user.social_links.find(
                      (s) => s.platform === "instagram"
                    )?.username || "",
                  active: checked,
                });
              }}
              disabled={loading}
            />
          </div>
          <div className="col-span-2 flex flex-row justify-between gap-4 items-center w-full">
            <TiktokLogo className="h-8 w-8" />
            <Input
              prefix="https://tiktok.com/"
              value={
                formStore.user.social_links.find((s) => s.platform === "tiktok")
                  ?.username || ""
              }
              inputSize="lg"
              onChange={(e) => {
                updateSocialLink({
                  platform: "tiktok",
                  username: e.target.value,
                  active: true,
                });
              }}
              width="full"
              className="!w-full"
              disabled={
                !formStore.user.social_links.find(
                  (s) => s.platform === "tiktok"
                )?.isActive || loading
              }
            />
            <Switch
              checked={
                formStore.user.social_links.find((s) => s.platform === "tiktok")
                  ?.isActive || false
              }
              onCheckedChange={(checked) => {
                updateSocialLink({
                  platform: "tiktok",
                  username:
                    formStore.user.social_links.find(
                      (s) => s.platform === "tiktok"
                    )?.username || "",
                  active: checked,
                });
              }}
              disabled={loading}
            />
          </div>
          <div className="col-span-2 flex flex-row justify-between gap-4 items-center w-full">
            <YoutubeLogo className="h-8 w-8" />
            <Input
              prefix="https://youtube.com/"
              value={
                formStore.user.social_links.find(
                  (s) => s.platform === "youtube"
                )?.username || ""
              }
              inputSize="lg"
              onChange={(e) => {
                updateSocialLink({
                  platform: "youtube",
                  username: e.target.value,
                  active: true,
                });
              }}
              width="full"
              className="!w-full"
              disabled={
                !formStore.user.social_links.find(
                  (s) => s.platform === "youtube"
                )?.isActive || loading
              }
            />
            <Switch
              checked={
                formStore.user.social_links.find(
                  (s) => s.platform === "youtube"
                )?.isActive || false
              }
              onCheckedChange={(checked) => {
                updateSocialLink({
                  platform: "youtube",
                  username:
                    formStore.user.social_links.find(
                      (s) => s.platform === "youtube"
                    )?.username || "",
                  active: checked,
                });
              }}
              disabled={loading}
            />
          </div>
          <div className="col-span-2 flex flex-row justify-between gap-4 items-center w-full">
            <TwitterLogo className="h-8 w-8" />
            <Input
              prefix="https://twitter.com/"
              value={
                formStore.user.social_links.find(
                  (s) => s.platform === "twitter"
                )?.username || ""
              }
              inputSize="lg"
              onChange={(e) => {
                updateSocialLink({
                  platform: "twitter",
                  username: e.target.value,
                  active: true,
                });
              }}
              width="full"
              className="!w-full"
              disabled={
                !formStore.user.social_links.find(
                  (s) => s.platform === "twitter"
                )?.isActive || loading
              }
            />
            <Switch
              checked={
                formStore.user.social_links.find(
                  (s) => s.platform === "twitter"
                )?.isActive || false
              }
              onCheckedChange={(checked) => {
                updateSocialLink({
                  platform: "twitter",
                  username:
                    formStore.user.social_links.find(
                      (s) => s.platform === "twitter"
                    )?.username || "",
                  active: checked,
                });
              }}
              disabled={loading}
            />
          </div>
          <div className="col-span-2 flex flex-row justify-between gap-4 items-center w-full">
            <FaLinkedin className="w-8 h-8" />
            <Input
              prefix="https://linkedin.com/in/"
              value={
                formStore.user.social_links.find(
                  (s) => s.platform === "linkedin"
                )?.username || ""
              }
              inputSize="lg"
              onChange={(e) => {
                updateSocialLink({
                  platform: "linkedin",
                  username: e.target.value,
                  active: true,
                });
              }}
              width="full"
              className="!w-full"
              disabled={
                !formStore.user.social_links.find(
                  (s) => s.platform === "linkedin"
                )?.isActive || loading
              }
            />
            <Switch
              checked={
                formStore.user.social_links.find(
                  (s) => s.platform === "linkedin"
                )?.isActive || false
              }
              onCheckedChange={(checked) => {
                console.log("checked: ", checked);
                updateSocialLink({
                  platform: "linkedin",
                  username:
                    formStore.user.social_links.find(
                      (s) => s.platform === "linkedin"
                    )?.username || "",
                  active: checked,
                });
              }}
              disabled={loading}
            />
          </div>
          <div className="col-span-2 flex flex-row justify-between gap-4 items-center w-full">
            <WebsiteLogo className="h-8 w-8" />
            <Input
              prefix="https://"
              value={
                formStore.user.social_links.find(
                  (s) => s.platform === "personal_website"
                )?.username || ""
              }
              inputSize="lg"
              onChange={(e) => {
                updateSocialLink({
                  platform: "personal_website",
                  username: e.target.value,
                  active: true,
                });
              }}
              width="full"
              className="!w-full"
              disabled={
                !formStore.user.social_links.find(
                  (s) => s.platform === "personal_website"
                )?.isActive || loading
              }
            />
            <Switch
              checked={
                formStore.user.social_links.find(
                  (s) => s.platform === "personal_website"
                )?.isActive || false
              }
              onCheckedChange={(checked) => {
                updateSocialLink({
                  platform: "personal_website",
                  username:
                    formStore.user.social_links.find(
                      (s) => s.platform === "personal_website"
                    )?.username || "",
                  active: checked,
                });
              }}
              disabled={loading}
            />
          </div>
          <div className="col-span-2 flex flex-row justify-between gap-4 items-center w-full">
            <WebsiteLogo className="h-8 w-8" />
            <Input
              prefix="https://"
              value={
                formStore.user.social_links.find(
                  (s) => s.platform === "personal_website_2"
                )?.username || ""
              }
              inputSize="lg"
              onChange={(e) => {
                updateSocialLink({
                  platform: "personal_website_2",
                  username: e.target.value,
                  active: true,
                });
              }}
              width="full"
              className="!w-full"
              disabled={
                !formStore.user.social_links.find(
                  (s) => s.platform === "personal_website_2"
                )?.isActive || loading
              }
            />
            <Switch
              checked={
                formStore.user.social_links.find(
                  (s) => s.platform === "personal_website_2"
                )?.isActive || false
              }
              onCheckedChange={(checked) => {
                updateSocialLink({
                  platform: "personal_website_2",
                  username:
                    formStore.user.social_links.find(
                      (s) => s.platform === "personal_website_2"
                    )?.username || "",
                  active: checked,
                });
              }}
              disabled={loading}
            />
          </div>
          <div className="col-span-2 flex flex-row justify-between gap-4 items-center w-full">
            <WebsiteLogo className="h-8 w-8" />
            <Input
              prefix="https://"
              value={
                formStore.user.social_links.find(
                  (s) => s.platform === "personal_website_3"
                )?.username || ""
              }
              inputSize="lg"
              onChange={(e) => {
                updateSocialLink({
                  platform: "personal_website_3",
                  username: e.target.value,
                  active: true,
                });
              }}
              width="full"
              className="!w-full"
              disabled={
                !formStore.user.social_links.find(
                  (s) => s.platform === "personal_website_3"
                )?.isActive || loading
              }
            />
            <Switch
              checked={
                formStore.user.social_links.find(
                  (s) => s.platform === "personal_website_3"
                )?.isActive || false
              }
              onCheckedChange={(checked) => {
                updateSocialLink({
                  platform: "personal_website_3",
                  username:
                    formStore.user.social_links.find(
                      (s) => s.platform === "personal_website_3"
                    )?.username || "",
                  active: checked,
                });
              }}
              disabled={loading}
            />
          </div>
          <div className="col-span-2 w-full flex flex-col gap-4">
            {!isActive && (
              <Button
                variant="primary"
                width="full"
                size="lg"
                disabled={loading}
                loading={loading}
              >
                <p className="text-lg">Save and publish</p>
              </Button>
            )}
            <Button
              variant={!isActive ? "border" : "primary"}
              width="full"
              size="xl"
              className="rounded-md"
              onClick={handleSubmit}
              disabled={loading}
              loading={loading}
            >
              <p
                className={classNames(
                  "text-lg",
                  !isActive ? "text-primary" : ""
                )}
              >
                Save
              </p>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
