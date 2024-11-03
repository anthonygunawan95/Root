import { Product, Store_Products } from "@/queries/generated/graphql";
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  EditIcon,
  Input,
  Switch,
  classNames,
  renderProductTypeLogo,
} from "@setia/ui";
import { useEffect, useState } from "react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Store_Products;
  onSubmit: (product: Store_Products) => void;
  loading: boolean;
}

export const EditProductForm = (props: Props) => {
  const { open, onOpenChange, product, onSubmit, loading } = props;
  const [formProduct, setFormProduct] = useState(product);
  useEffect(() => {
    setFormProduct({ ...product });
  }, [product]);

  const handleSaveAndPublish = () => {
    onSubmit({ ...formProduct, isActive: true });
  };

  if (!product) return null;
  const isActive = formProduct.isActive;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[640px]">
        <div className="flex flex-row gap-4 items-center">
          <DialogTitle>Edit Product</DialogTitle>
          {!isActive && (
            <div className="rounded-lg py-1 px-4 flex items-center justify-center bg-primary-100">
              <p className="text-primary text-sm">Draft</p>
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-2">
            <Button className="group h-auto !p-0 relative" disabled={loading}>
              {formProduct.imageURL ? (
                <img
                  src={formProduct.imageURL}
                  className="h-24 w-24 rounded-lg"
                />
              ) : (
                renderProductTypeLogo(formProduct.type, "h-24 w-24")
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
              <EditIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 font-bold text-neutral-200 group-hover:opacity-100 opacity-0 z-10" />
            </Button>
          </div>
          <div>
            <p className="text-base mb-1">Name</p>
            <Input
              value={formProduct.name}
              inputSize="lg"
              onChange={(e) => {
                setFormProduct({ ...formProduct, name: e.target.value });
              }}
              disabled={loading}
            />
          </div>
          <div>
            <p className="text-base mb-1">Price (in Rupiah)</p>
            <Input
              value={formProduct.price}
              inputSize="lg"
              onChange={(e) => {
                setFormProduct({
                  ...formProduct,
                  price: Number(e.target.value),
                });
              }}
              disabled={loading}
            />
          </div>
          <div>
            <p className="text-base mb-1">Call-to-action Text</p>
            <Input
              value={formProduct.ctaText || ""}
              inputSize="lg"
              onChange={(e) => {
                setFormProduct({
                  ...formProduct,
                  ctaText: e.target.value,
                });
              }}
              disabled={!formProduct.ctaEnabled || loading}
            />
          </div>
          <div>
            <p className="text-base mb-1">Enable call-to-action text</p>
            <div className="flex items-center justify-start h-10">
              <Switch
                className={formProduct.ctaEnabled ? "bg-primary" : ""}
                checked={formProduct.ctaEnabled}
                onCheckedChange={(value: boolean) => {
                  setFormProduct({ ...formProduct, ctaEnabled: value });
                }}
                disabled={loading}
              />
            </div>
          </div>
          <div className="col-span-2 w-full">
            <p className="text-base mb-1">Description</p>
            <textarea
              value={formProduct.description || ""}
              onChange={(e) => {
                setFormProduct({ ...formProduct, description: e.target.value });
              }}
              className="w-full py-3 px-4 bg-white focus:border-black rounded-md border border-neutral-300"
              rows={5}
              disabled={loading}
            />
          </div>
          <div className="col-span-2 w-full flex flex-col gap-2">
            {!isActive && (
              <Button
                variant="primary"
                width="full"
                size="xl"
                disabled={loading}
                onClick={handleSaveAndPublish}
              >
                <p className="text-lg">Save and publish</p>
              </Button>
            )}
            <Button
              variant={!isActive ? "border" : "primary"}
              width="full"
              size="xl"
              className="rounded-md"
              onClick={() => onSubmit(formProduct)}
              disabled={loading}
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
