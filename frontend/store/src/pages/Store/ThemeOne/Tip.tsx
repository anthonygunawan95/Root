import { useRef, useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import { Store_Products } from "@/queries/generated/graphql";
import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  useToast,
} from "@setia/ui";
import { useTips } from "@/state/store/useTips";
import { useStoreState } from "@/state";
import { tracker } from "@/utils/tracker";

interface Props {
  tip: Store_Products;
}

const Tip = ({ tip }: Props) => {
  const { slug } = useParams();
  const { setSelectedProduct } = useStoreState();
  const sectionRef = useRef<HTMLDivElement>(null);

  // Track Tip section view when it appears on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tracker.track('Product View', {
              product_id: tip.ID,
              product_name: tip.name,
              product_type: tip.type,
              creator_slug: slug || ''
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [tip.ID, tip.name, tip.type, slug])

  return (
    <div ref={sectionRef}>
      <p className="text-center mb-3 text-sm">
        For more products from <b>@{slug}</b>
      </p>
      <div className="px-4 md:px-6 lg:px-8 flex gap-2 md:gap-4">
        <Button
          className="flex-1 border-2 border-[#a27035] py-3 font-semibold text-[#A27035] h-12 rounded-xl"
          onClick={() => {
            // Track Tip button click
            tracker.track('Product Click', {
              product_id: tip.ID,
              product_name: tip.name,
              product_type: tip.type,
              creator_slug: slug || ''
            })
            setSelectedProduct(tip)
          }}
        >
          {tip.ctaText}
        </Button>
      </div>
    </div>
  );
};

export default Tip;
