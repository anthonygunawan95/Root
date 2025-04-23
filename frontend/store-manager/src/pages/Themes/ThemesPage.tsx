import { ROUTES } from "@/constants/routes";
import { useStoreThemes } from "@/hooks";
import { useWhoami } from "@/hooks/auth/useWhoami";
import { StoreThemeFragment } from "@/queries/generated/graphql";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const ThemesPage = () => {
  const { data } = useWhoami();

  // themes
  const { getStoreThemes, loading, error, data: themes } = useStoreThemes();

  useEffect(() => {
    getStoreThemes();
  }, []);

  // navigation
  const navigate = useNavigate();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="h-full w-full">
      {/** Header */}
      <div className="py-4 px-6 w-full flex flex-row items-center justify-between">
        <div className="flex flex-col gap-0">
          <h2 className="text-xl font-normal text-foreground mb-1">
            Hey {data?.whoami.fullName},
          </h2>
          <h2 className="text-2xl font-semibold text-foreground">
            Which themes do you
          </h2>
          <h2 className="text-2xl font-semibold text-foreground">like?</h2>
        </div>
      </div>

      {/** Themes selection */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-6 p-6">
        {themes?.store_theme.map((theme) => (
          <ThemeItem
            key={theme.ID}
            theme={theme}
            onClick={() => {
              navigate(`${ROUTES.THEMES}/${theme.ID}`);
            }}
          />
        ))}
      </div>
    </div>
  );
};

const url =
  "https://s3-alpha-sig.figma.com/img/c84f/8258/b04206104670f223f48bdd03b355699b?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=cq4l8aSnkgh8DAhgGMuN-acEq0iqVfzFV7sU6JkG2WYyTMtSHexUjosY7M-nh0MpoOF2hDQzRlOOkSR~YR0JGQTOL7Y4DIuC1eDCWCBdGBMEGabjBRDU06ub0TM7n0K-rnkB-MvjmVguH3Uych5nYRLfL1HQ3hgJKT0kHCl-6qUz0ShMud12fqru1Tiz~nPu34-rSgYxQAz9X6Rog7tRcIn1QrjPZOOMEKq4xYWHuzN4pUbWETXSXSWUKLnLxOIeEijQ4Gzi6cCchSM6b0B8TTZxN2BNJKufyV5QazKMic4tgI2a4zDN-HUIekeg5EXk~U-YWZT~SJJqgT8oVtid3A__";
const ThemeItem = ({
  theme,
  onClick,
}: {
  theme: StoreThemeFragment;
  onClick: () => void;
}) => {
  return (
    <div onClick={onClick}>
      {/** image */}
      <div className=" aspect-[1/1.75] relative rounded-3xl overflow-hidden group cursor-pointer hover:opacity-80 duration-300">
        <img
          src={url}
          className="group-hover:-translate-y-[25%] transition-all duration-1000 ease-in-out"
        />
      </div>

      {/** description */}
      <div className="flex flex-col gap-0 mt-3">
        <p className="font-semibold text-xl">{theme.name}</p>
        <p className="text-sm text-gray-500">Free · General</p>
      </div>
    </div>
  );
};
