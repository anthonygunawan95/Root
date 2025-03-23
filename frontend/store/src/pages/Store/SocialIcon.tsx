import {
  EmailLogo,
  InstagramLogo,
  TiktokLogo,
  TwitterLogo,
  WebsiteLogo,
  YoutubeLogo,
} from "@/components";

const SocialIcon = ({ platform }: { platform: string }) => {
  const color = "black";
  const height = 25;

  const platformIcons: Record<string, React.ReactNode> = {
    twitter: <TwitterLogo color={color} height={height} />,
    instagram: <InstagramLogo color={color} height={height} />,
    tiktok: <TiktokLogo color={color} height={height} />,
    youtube: <YoutubeLogo color={color} height={height} />,
    email: <EmailLogo color={color} height={height} />,
    website: <WebsiteLogo color={color} height={height} />,
  };

  return (
    <div className="w-7 h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 bg-white/90 rounded-full flex items-center justify-center p-1.5 md:p-2 text-[#282828] hover:bg-white hover:text-[#a27035] transition-colors cursor-pointer">
      {platformIcons[platform]}
    </div>
  ); 
};

export default SocialIcon;