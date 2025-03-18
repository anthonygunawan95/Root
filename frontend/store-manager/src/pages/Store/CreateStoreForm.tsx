import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Input,
  classNames,
} from "@setia/ui";
import { useState } from "react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (store: {
    name: string;
    description: string;
    slug: string;
  }) => void;
  loading?: boolean;
}

export const CreateStoreForm = (props: Props) => {
  const { open, onOpenChange, onSubmit, loading } = props;
  const [formStore, setFormStore] = useState({
    name: "",
    description: "",
    slug: "",
  });

  const handleSubmit = () => {
    if (!formStore.name || !formStore.slug) {
      return;
    }
    onSubmit(formStore);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[640px] max-h-[90vh] overflow-y-auto">
        <div className="flex flex-row gap-4 items-center">
          <DialogTitle>Create Store</DialogTitle>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-2">
            <p className="text-base mb-1">Store Name</p>
            <Input
              value={formStore.name}
              inputSize="lg"
              width="full"
              onChange={(e) => {
                setFormStore({ ...formStore, name: e.target.value });
              }}
              disabled={loading}
              placeholder="Enter your store name"
            />
          </div>
          <div className="col-span-2">
            <p className="text-base mb-1">Store URL</p>
            <Input
              value={formStore.slug}
              inputSize="lg"
              width="full"
              prefix="https://store.rootnow.online/"
              onChange={(e) => {
                setFormStore({ ...formStore, slug: e.target.value });
              }}
              disabled={loading}
              placeholder="your-store-name"
            />
          </div>
          <div className="col-span-2 w-full">
            <p className="text-base mb-1">Description</p>
            <textarea
              value={formStore.description}
              onChange={(e) => {
                setFormStore({ ...formStore, description: e.target.value });
              }}
              className="w-full py-3 px-4 bg-white focus:border-black rounded-md border border-neutral-300"
              rows={5}
              disabled={loading}
              placeholder="Describe your store in a few sentences"
            />
          </div>
          <div className="col-span-2 w-full flex flex-col gap-2">
            <Button
              variant="primary"
              width="full"
              size="xl"
              onClick={handleSubmit}
              disabled={loading || !formStore.name || !formStore.slug}
              loading={loading}
            >
              <p className="text-lg">Create Store</p>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
