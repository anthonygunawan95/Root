import { LinkedInLogoIcon } from "@radix-ui/react-icons";
import {
  EmailLogo,
  InstagramLogo,
  TiktokLogo,
  TwitterLogo,
  WebsiteLogo,
  YoutubeLogo,
} from "../primitives";
import { FaLinkedin } from "react-icons/fa";
export const renderSocialIcon = (
  platform: string,
  color?: string,
  height?: number
) => {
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
  } else if (platform === "personal_website") {
    return <WebsiteLogo color={color} height={height} />;
  } else if (platform === "personal_website_2") {
    return <WebsiteLogo color={color} height={height} />;
  } else if (platform === "personal_website_3") {
    return <WebsiteLogo color={color} height={height} />;
  } else if (platform === "linkedin") {
    return <FaLinkedin color={color} height={height} />;
  }
};
