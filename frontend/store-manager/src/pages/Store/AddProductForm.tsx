import { PRODUCT_TYPES } from "@/constants/product";
import {
  Product,
  Store_Products,
  Store_Products_Insert_Input,
} from "@/queries/generated/graphql";
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  EditIcon,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Switch,
  classNames,
  renderProductTypeLogo,
} from "@setia/ui";
import { useEffect, useState } from "react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (product: Store_Products_Insert_Input) => void;
}

export const AddProductForm = (props: Props) => {
  const { open, onOpenChange, onSubmit } = props;
  const [formProduct, setFormProduct] = useState<Store_Products_Insert_Input>({
    name: "",
    price: 0,
    description: "",
    ctaText: "",
    ctaEnabled: false,
    type: "calendar",
    // imageURL:"",
  });

  const handleSaveAsDraft = () => {
    onSubmit({ ...formProduct, isActive: false });
  };

  const handleSaveAndPublish = () => {
    onSubmit({ ...formProduct, isActive: true });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[640px] max-h-[90vh] overflow-y-auto">
        <div className="flex flex-row gap-4 items-center">
          <DialogTitle>Add Product</DialogTitle>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-2">
            <Button className="group h-auto !p-0 relative">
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
              value={formProduct.name || ""}
              inputSize="lg"
              onChange={(e) => {
                setFormProduct({ ...formProduct, name: e.target.value });
              }}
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
              disabled={!formProduct.ctaEnabled}
            />
          </div>
          <div>
            <p className="text-base mb-1">Enable call-to-action text</p>
            <div className="flex items-center justify-start h-10">
              <Switch
                className={formProduct.ctaEnabled ? "bg-primary" : ""}
                checked={formProduct.ctaEnabled || false}
                onCheckedChange={(value: boolean) => {
                  setFormProduct({ ...formProduct, ctaEnabled: value });
                }}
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
            />
          </div>
          <div>
            <p className="text-base mb-1">Product Type</p>
            <Select
              size="lg"
              width="full"
              value={formProduct.type}
              onValueChange={(value) => {
                console.log("value: ", value);
                setFormProduct({ ...formProduct, type: value });
              }}
            >
              <SelectTrigger>
                {PRODUCT_TYPES.find((p) => p.value === formProduct.type)?.label}
              </SelectTrigger>
              <SelectContent>
                {PRODUCT_TYPES.map((product) => (
                  <SelectItem key={product.value} value={product.value}>
                    {product.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="col-span-2 w-full flex flex-col gap-2">
            <Button
              variant="primary"
              width="full"
              size="xl"
              onClick={handleSaveAndPublish}
            >
              <p className="text-lg">Save and publish</p>
            </Button>
            <Button
              variant={"border"}
              width="full"
              size="xl"
              className="rounded-md"
              onClick={handleSaveAsDraft}
            >
              <p className={classNames("text-lg text-primary")}>
                Save as draft
              </p>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
