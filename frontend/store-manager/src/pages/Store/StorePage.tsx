import { ActionButton } from "@/components/ActionButton";
import {
  useCreateProduct,
  useDeleteProduct,
  useStore,
  useUpdateProduct,
  useUpdateStoreProfile,
} from "@/hooks";
import {
  Store_Products,
  Store_Products_Insert_Input,
  Store_Stores,
} from "@/queries/generated/graphql";
import {
  Bars3BottomLeftIcon,
  CheckIcon,
  PencilIcon,
  SparklesIcon,
  Square2StackIcon,
  AcademicCapIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  LockClosedIcon,
  QuestionMarkCircleIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  Button,
  classNames,
  formatLocaleCurrency,
  renderSocialIcon,
} from "@setia/ui";
import { useState } from "react";
import { EditProductForm, ProductForm } from "./EditProductForm";
import { AddProductForm } from "./AddProductForm";
import { EditStoreForm } from "./EditStoreProfileForm";
import { useUpdateCalendarAvailability } from "@/hooks/store/useUpdateCalendarAvailability";
import { useUploadPayPerViewContent } from "@/hooks/store/useUploadPayPerViewContent";
import { getAccessToken } from "@/AuthProvider";
import { CreateStoreForm } from "./CreateStoreForm";
import { useCreateStore } from "@/hooks/store/useCreateStore";
import { useFundraisingCampaigns } from "@/hooks/store/useFundraisingCampaigns";

export default function StorePage() {
  // create store form
  const [isCreateStoreFormOpen, setIsCreateStoreFormOpen] = useState(false);
  const { createStore, isLoading: isCreatingStore } = useCreateStore();
  const onSubmitCreateStore = async (store: {
    name: string;
    description: string;
    slug: string;
  }) => {
    console.log("create store: ", store);
    await createStore(store);
    setIsCreateStoreFormOpen(false);
    await refetchStore();
  };

  // copy
  const [isCopied, setIsCopied] = useState(false);
  const copyLink = () => {
    setIsCopied(true);
    navigator.clipboard.writeText(link);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  // store
  const { store, storeError, storeLoading, refetchStore } = useStore();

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

  // edit store
  const { updateStore, updateStoreError, updateStoreLoading } =
    useUpdateStoreProfile();
  const [isEditStoreFormOpen, setIsEditStoreFormOpen] = useState(false);
  const onClickEditStore = () => {
    setIsEditStoreFormOpen(true);
  };
  const onSubmitEditStore = async (store: Store_Stores) => {
    // console.log("edit: ", store);

    // update store
    const success = await updateStore({
      storeID: store.ID,
      description: store.description || undefined,
      imageUrl: store.user.user_profiles[0]?.avatarURL || undefined,
      isActive: store.isActive,
      name: store.name,
      slug: store.slug,
      socials: {
        socials: store.user.social_links.map((link) => ({
          id: link.ID,
          platform: link.platform,
          url: link.url,
          username: link.username,
          isActive: link.isActive,
        })),
      },
    });
    if (success) {
      setIsEditStoreFormOpen(false);
      refetchStore();
    }
  };

  // add product
  const { createProduct, createProductLoading } = useCreateProduct();
  const [isAddProductFormOpen, setIsAddProductFormOpen] = useState(false);
  const onClickAddProduct = () => {
    setIsAddProductFormOpen(true);
  };
  const onSubmitAddProduct = async (product: Store_Products_Insert_Input) => {
    console.log("add: ", product);

    // create product
    const lastProductIndex = store?.products.length || 0;
    const success = await createProduct({
      name: product.name || "",
      storeID: store?.ID,
      description: product.description || undefined,
      price: product.price,
      type: product.type,
      metadata: product.metadata,
      isActive: product.isActive || false,
      imageURL: product.imageURL || undefined,
      ctaEnabled: product.ctaEnabled || false,
      ctaText: product.ctaText || undefined,
      index: lastProductIndex + 1,
    });

    if (success) {
      refetchStore();
      setIsAddProductFormOpen(false);
    }
  };

  // edit product
  const { updateProduct, updateProductLoading } = useUpdateProduct();
  const [isEditProductFormOpen, setIsEditProductFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const onClickEditProduct = (product: Store_Products) => {
    console.log("edit: ", product);

    // open edit product form
    setSelectedProduct(product);
    setIsEditProductFormOpen(true);
  };
  const { updateCalendarAvailability } = useUpdateCalendarAvailability();
  const {
    upload,
    loading: uploadLoading,
    error: uploadError,
  } = useUploadPayPerViewContent();
  const [loading, setLoading] = useState(false);
  const { createFundraisingCampaign, updateFundraisingCampaign } =
    useFundraisingCampaigns();

  const onSubmitEditProduct = async (product: ProductForm) => {
    console.log("edit: ", product);
    setLoading(true);
    // edit product
    const success = await updateProduct({
      id: product.ID,
      name: product.name,
      description: product.description || undefined,
      price: product.price,
      isActive: product.isActive || undefined,
      imageURL: product.imageURL || undefined,
      ctaEnabled: product.ctaEnabled || undefined,
      ctaText: product.ctaText || undefined,
    });

    // fundraising
    if (product.type === "fundraising") {
      if (product.campaign?.ID) {
        try {
          const res = await updateFundraisingCampaign({
            id: product.campaign?.ID,
            title: product.campaign?.title || "",
            description: product.campaign?.description || "",
            amount: product.campaign?.amount || 0,
            deadline: `${product.campaign?.deadline || ""}T00:00:00`,
            imageURL: product.campaign?.imageURL || "",
          });
          setLoading(false);
        } catch (error) {
          console.error("Error updating fundraising campaign:", error);
          setLoading(false);
        }
      } else {
        // if no campaign ID, create new campaign
        try {
          const res = await createFundraisingCampaign({
            productID: product.ID,
            title: product.campaign?.title || "",
            description: product.campaign?.description || "",
            goalAmount: product.campaign?.amount || 0,
            deadline: `${product.campaign?.deadline || ""}T00:00:00`,
            imageURL: product.campaign?.imageURL || "",
          });
          setLoading(false);
        } catch (error) {
          console.error("Error creating fundraising campaign:", error);
          setLoading(false);
        }
      }
    }

    // calendar
    if (product.type === "calendar") {
      updateCalendarAvailability({
        productID: product.ID,
        rrulePattern: product.rrule || "",
        slotDuration: product.duration || 0,
      });
    }

    // pay-per-view content
    if (product.type === "content" && product.file) {
      try {
        const formData = new FormData();
        formData.append("file", product.file);
        formData.append("productID", product.ID);

        const response = await fetch(
          "http://localhost:9999/api/content/upload",
          {
            method: "POST",
            body: formData,
            headers: {
              Authorization: `Bearer fca1c052-efeb-4dcb-8bed-942fa2130b26`,
            },
            // The auth header will be added by your API client automatically
          }
        );

        if (!response.ok) {
          const errorData = await response.json();
          console.error("Upload failed:", errorData.error);
          // Optionally show error to user
          return;
        }

        const data = await response.json();
        console.log("Upload successful:", data.fileUrl);
        // Optionally update UI with new file URL
        setLoading(false);
      } catch (error) {
        console.error("Upload error:", error);
        // Optionally show error to user
        setLoading(false);
      }
    }

    if (success) {
      setIsEditProductFormOpen(false);
      refetchStore();
    }
  };

  // delete product
  const { deleteProduct, deleteProductLoading } = useDeleteProduct();
  const [isDeleteProductAlertOpen, setIsDeleteProductAlertOpen] =
    useState(false);
  const onClickDeleteProduct = (product: Store_Products) => {
    console.log("delete: ", product);

    // open delete confirmation alert
    setSelectedProduct(product);
    setIsDeleteProductAlertOpen(true);
  };
  const onDeleteProduct = async (product: Store_Products) => {
    console.log("delete: ", product);

    // delete product
    const success = await deleteProduct(product.ID);
    if (success) {
      setIsDeleteProductAlertOpen(false);
      refetchStore();
    }
  };
  const link = `https://store.rootnow.online/${store?.slug}`;

  if (!store)
    return (
      <div className="h-full w-full">
        {/** Header */}
        <div className="py-4 px-6 w-full border-b border-neutral-200 flex flex-row items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">My Store</h2>
        </div>
        <div className="p-6 flex flex-col items-center justify-center">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-foreground mb-2">
              No Store Found
            </h3>
            <p className="text-neutral-500">
              Create your first store to get started
            </p>
          </div>
          <Button
            variant="primary"
            className="!rounded-lg flex items-center justify-center gap-2"
            size="xl"
            onClick={() => setIsCreateStoreFormOpen(true)}
          >
            <PlusIcon className="w-6 h-6" strokeWidth={2} />
            <p className="text-base text-white font-bold">Create New Store</p>
          </Button>
        </div>

        {/** Create store form */}
        <CreateStoreForm
          open={isCreateStoreFormOpen}
          onOpenChange={(value: boolean) => setIsCreateStoreFormOpen(value)}
          onSubmit={onSubmitCreateStore}
        />
      </div>
    );

  return (
    <div className="h-full w-full">
      {/** Header */}
      <div className="py-4 px-6 w-full border-b border-neutral-200 flex flex-row items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">My Store</h2>
        <div className="flex flex-row items-center gap-4">
          <a
            href={link}
            target="_blank"
            className="text-primary hover:underline underline-offset-2"
          >
            {link}
          </a>
          <Button
            variant="border"
            className="!rounded-md border gap-1"
            onClick={() => copyLink()}
          >
            {isCopied ? (
              <CheckIcon className="w-5 h-5 text-primary" />
            ) : (
              <Square2StackIcon className="w-5 h-5 text-primary" />
            )}
            <p className="text-primary">{isCopied ? "Copied" : "Copy"}</p>
          </Button>
        </div>
      </div>
      <div className="p-6 flex flex-col gap-6 max-w-[1000px]">
        {/** Section header */}
        <div className="flex flex-row gap-4 mb-0">
          <Button variant="border" className="gap-2" size="default">
            <Bars3BottomLeftIcon className="w-5 h-5 text-primary" />
            <p className="text-primary">Your products</p>
          </Button>
          <Button disabled className="gap-2">
            <SparklesIcon className="w-5 h-5 text-foreground" />
            <p className="text-foreground">Edit Design (Coming soon!)</p>
          </Button>
        </div>

        {/** Store profile information */}
        <div className="p-6 bg-white rounded-xl shadow-even flex flex-row gap-6">
          <div>
            <img
              src={store?.user.user_profiles[0]?.avatarURL || ""}
              className="h-28 w-28 rounded-lg"
            />
          </div>
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex flex-row items-center gap-2">
                <p className="text-foreground font-bold text-2xl">
                  {store?.name}
                </p>
                <Button className="!p-0" onClick={onClickEditStore}>
                  <PencilIcon className="w-4 h-4 text-neutral-600" />
                </Button>
              </div>
              <p className="font-bold text-neutral-400">
                @{store?.user.user_profiles[0]?.username}
              </p>
            </div>
            <div className="flex flex-row gap-2 items-center mt-2">
              {store?.user.social_links.map((link) => (
                <div
                  key={`${link.username}-${link.platform}`}
                  className={classNames(
                    "bg-primary-100 p-2 rounded-md hover:opacity-60 cursor-pointer",
                    link.isActive ? "" : "hidden"
                  )}
                >
                  <a
                    href={link.url!}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground transition-all h-4 w-4"
                  >
                    {renderSocialIcon(link.platform, "", 20)}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/** Products section */}
        {store?.products.map((product) => (
          <div
            key={product.name}
            className="p-6 bg-white rounded-xl shadow-even flex flex-row items-center gap-4"
          >
            <div className="hover:cursor-grab flex items-center justify-center">
              <img src={"/2x3grid.svg"} className="h-4 " />
            </div>
            <div className="flex items-center justify-center">
              {product.imageURL ? (
                <img
                  src={product.imageURL || ""}
                  className="h-12 w-12 rounded-lg"
                />
              ) : (
                renderProductTypeLogo(product.type)
              )}
            </div>
            <div className="flex flex-col justify-center flex-1">
              <p className="text-foreground font-bold text-lg">
                {product.name}
              </p>
              <p className="text-primary">
                {formatLocaleCurrency(product.price, "en-id", "idr")}
              </p>
            </div>
            <div className="flex items-row gap-4">
              {!product.isActive && (
                <div className="rounded-lg py-1 px-4 flex items-center justify-center bg-neutral-200">
                  <p className="text-neutral-500 text-sm">Draft</p>
                </div>
              )}
              <ActionButton
                // @ts-ignore
                onClickEdit={() => onClickEditProduct(product)}
                // @ts-ignore
                onClickDelete={() => onClickDeleteProduct(product)}
                isPublished={product.isActive || false}
              />
            </div>
          </div>
        ))}

        {/** Add product button */}
        <Button
          variant="primary"
          className="!rounded-lg flex items-center justify-center gap-2"
          size="xl"
          onClick={onClickAddProduct}
        >
          <PlusIcon className="w-6 h-6" strokeWidth={2} />
          <p className="text-lg text-white font-bold">Add product</p>
        </Button>
      </div>

      {/** Edit store profile form */}
      <EditStoreForm
        // @ts-ignore
        store={store}
        open={isEditStoreFormOpen}
        onOpenChange={(value: boolean) => setIsEditStoreFormOpen(value)}
        onSubmit={onSubmitEditStore}
      />

      {/** Add product form */}
      <AddProductForm
        open={isAddProductFormOpen}
        onOpenChange={(value: boolean) => setIsAddProductFormOpen(value)}
        onSubmit={onSubmitAddProduct}
      />

      {/** Edit product form */}
      <EditProductForm
        open={isEditProductFormOpen}
        onOpenChange={(value: boolean) => setIsEditProductFormOpen(value)}
        product={selectedProduct}
        loading={updateProductLoading || loading}
        onSubmit={onSubmitEditProduct}
      />

      {/** Delete alert dialog */}
      <AlertDialog
        open={isDeleteProductAlertOpen}
        onOpenChange={setIsDeleteProductAlertOpen}
      >
        <AlertDialogContent className="text-black">
          <AlertDialogTitle className="text-black">
            Delete Product
          </AlertDialogTitle>
          <AlertDialogDescription className="text-black">
            Are you sure you want to delete this product? This action can't be
            undone.
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel
              disabled={deleteProductLoading}
              className="bg-neutral-400"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={deleteProductLoading}
              className="bg-red-600 text-white"
              onClick={() => onDeleteProduct(selectedProduct)}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
