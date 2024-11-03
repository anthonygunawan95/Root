import {
  EmailLogo,
  InstagramLogo,
  TiktokLogo,
  TwitterLogo,
  WebsiteLogo,
  YoutubeLogo,
} from "../primitives";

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
  } else if (platform === "website") {
    return <WebsiteLogo color={color} height={height} />;
  }
};
