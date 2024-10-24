import { useParams } from "react-router-dom";
import { Button, classNames } from "@setia/ui";
import { useProducts, useStore } from "@/state";
import {
  EmailLogo,
  InstagramLogo,
  TiktokLogo,
  TwitterLogo,
  WebsiteLogo,
  YoutubeLogo,
} from "@/components";

export const StorePage = () => {
  const { store, storeLoading, storeError } = useStore();
  const { products, productsLoading, productsError } = useProducts();
  console.log("products: ", products);
  console.log("store: ", store);

  const color = "black";
  const height = 20;

  const renderSocialIcon = (platform: string) => {
    if (platform === "twitter") {
      return <TwitterLogo color={color} height={height} />;
    } else if (platform === "instagram") {
      return <InstagramLogo color={color} height={height} />;
    } else if (platform === "tiktok") {
      return <TiktokLogo color={color} height={height} />;
    } else if (platform === "youtube") {
      return <YoutubeLogo color={color} height={height} />;
    } else if (platform === "email") {
      return <EmailLogo color={color} height={height} />;
    } else if (platform === "website") {
      return <WebsiteLogo color={color} height={height} />;
    }
  };

  return (
    <div className="h-screen overflow-auto bg-white p-6 w-full">
      <div className="flex flex-col items-center justify-center gap-2">
        <p className="text-black font-bold text-3xl">{store?.user.fullName}</p>
        <div className="flex flex-row items-center justify-center gap-1">
          {store?.user.social_links.map((link) => (
            <div
              key={`${link.username}-${link.platform}`}
              className={link.isActive ? "" : "hidden"}
            >
              <a
                href={link.url!}
                target="_blank"
                rel="noreferrer"
                className="text-black hover:opacity-60 transition-all"
              >
                {renderSocialIcon(link.platform)}
              </a>
            </div>
          ))}
        </div>
      </div>
      <p className="text-white">TESSSSSSSSSSSSSTTTT</p>
      <Button>Test</Button>
    </div>
  );
};
