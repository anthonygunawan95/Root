import { useParams } from "react-router-dom";
import { Button, classNames } from "@setia/ui";
import { useProducts, useStore, useStoreState } from "@/state";
import {
  EmailLogo,
  InstagramLogo,
  TiktokLogo,
  TwitterLogo,
  WebsiteLogo,
  YoutubeLogo,
} from "@/components";
import { useMemo, useState } from "react";
import {
  AcademicCapIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  LockClosedIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";
import { MeetingForm } from "./MeetingForm";
import { ProductType } from "@/queries/generated/graphql";
import { ContentForm } from "./ContentForm";
import useCreateOrder from "@/state/store/useCreateOrder";
import TriggerPayment from "./TriggerPayment";

import { QnAForm } from "./QnAForm";

export const StorePageOld = () => {
  const { store, storeLoading, storeError } = useStore();
  const { products, productsLoading, productsError } = useProducts();
  const { setSelectedProduct, selectedProduct } = useStoreState();

  const { createOrder, loading } = useCreateOrder()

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

  // sort products
  var sortedProducts = useMemo(() => {
    if (!store?.products) return [];
    return [...store.products].sort((a, b) => a.index - b.index);
  }, [store?.products]);
  sortedProducts = sortedProducts.filter((product) => product.isActive);

  // render product type logo
  const renderProductTypeLogo = (type: string) => {
    if (type === "calendar") {
      return <CalendarDaysIcon className="h-12 w-12" />;
    } else if (type === "qa") {
      return <QuestionMarkCircleIcon className="h-12 w-12" />;
    } else if (type === "chat") {
      return <ChatBubbleLeftRightIcon className="h-12 w-12" />;
    } else if (type === "content") {
      return <LockClosedIcon className="h-12 w-12" />;
    } else if (type === "course") {
      return <AcademicCapIcon className="h-12 w-12" />;
    }
  };

  return (
    <div className="h-full min-h-screen bg-gradient-to-br from-slate-300 to-slate-400 w-full overflow-x-hidden">
      <div className="flex flex-col items-center justify-center gap-2 w-full bg-opacity-50 py-6">
        {store?.user.user_profile?.avatarURL && (
          <img
            src={store?.user.user_profile?.avatarURL}
            alt="avatar"
            className="w-16 h-16 rounded-full"
          />
        )}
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
      <div className="flex flex-col gap-4 pt-0 p-6">
        {sortedProducts?.map((product) => (
          <div
            key={`${store?.user.fullName}-${product.name}`}
            className="flex flex-col gap-4 w-full bg-white p-4 rounded-lg"
          >
            <div className="flex flex-row gap-4">
              {product.imageURL ? (
                <div>
                  <img
                    src={product.imageURL}
                    alt={product.name}
                    className="w-16 h-16 min-w-16 min-h-16 rounded-lg object-cover"
                  />
                </div>
              ) : (
                <div className="h-16 w-16 min-w-16 min-h-16 flex items-center justify-center">
                  {renderProductTypeLogo(product.type)}
                </div>
              )}
              <div className="flex flex-col">
                <p className="text-black font-bold">{product.name}</p>
                <p className="text-neutral-700 text-sm">
                  {product.description}
                </p>
              </div>
            </div>
            <TriggerPayment 
              enabled={product.ctaEnabled}
              text={product.ctaText}
              loading={loading}
              price={product.price}
              handleClick={(payment, totalAmount) => createOrder({ ...product, payment, totalAmount })}
            />
          </div>
        ))}
      </div>

      {selectedProduct && selectedProduct.type === ProductType.Calendar && (
        <div className="fixed inset-0">
          <div className="fixed inset-0 bg-black/50 h-screen w-screen"></div>
          <div className="bg-white p-6 rounded-t-xl z-10 fixed w-screen bottom-0">
            <MeetingForm />
          </div>
        </div>
      )}

      {selectedProduct && selectedProduct.type === ProductType.Content && (
        <div className="fixed inset-0">
          <div className="fixed inset-0 bg-black/50 h-screen w-screen"></div>
          <div className="bg-white p-6 rounded-t-xl z-10 fixed w-screen bottom-0">
            <ContentForm />
          </div>
        </div>
      )}

      {selectedProduct && selectedProduct.type === ProductType.Qa && (
        <div className="fixed inset-0">
          <div className="fixed inset-0 bg-black/50 h-screen w-screen"></div>
          <div className="bg-white p-6 rounded-t-xl z-10 fixed w-screen bottom-0">
            <QnAForm />
          </div>
        </div>
      )}
    </div>
  );
};
