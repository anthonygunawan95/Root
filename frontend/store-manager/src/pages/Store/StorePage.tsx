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
  formatDate,
  formatLocaleCurrency,
  renderSocialIcon,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  useToast,
} from "@setia/ui";
import { useState } from "react";
import { EditProductForm, ProductForm } from "./EditProductForm";
import { AddProductForm, FormProduct } from "./AddProductForm";
import { EditStoreForm, StoreForm } from "./EditStoreProfileForm";
import { useUpdateCalendarAvailability } from "@/hooks/store/useUpdateCalendarAvailability";
import { useUploadPayPerViewContent } from "@/hooks/store/useUploadPayPerViewContent";
import { getAccessToken } from "@/AuthProvider";
import { CreateStoreForm } from "./CreateStoreForm";
import { useCreateStore } from "@/hooks/store/useCreateStore";
import { useFundraisingCampaigns } from "@/hooks/store/useFundraisingCampaigns";
import { useUploadImage } from "@/hooks/store/useUploadImage";
import { useCalendarAvailability } from "@/hooks/store/useCalendarAvailability";
import { InfoIcon } from "lucide-react";

export default function StorePage() {
  // toast
  const { toast } = useToast();

  // create store form
  const [isCreateStoreFormOpen, setIsCreateStoreFormOpen] = useState(false);
  const { createStore, isLoading: isCreatingStore } = useCreateStore();
  const onSubmitCreateStore = async (store: {
    name: string;
    description: string;
    slug: string;
    imageFile?: File;
  }) => {
    setLoading(true);
    console.log("create store: ", store);
    await createStore(store);

    // if imageFile is a file, upload it
    if (store.imageFile) {
      try {
        const fileURL = await uploadProfilePicture(store.imageFile);
      } catch (error) {
        console.error("error uploading image: ", error);
        setLoading(false);
        toast({
          title: "Error creating store",
          description: "Please try again. Error code: 9",
        });
        return;
      }
    }

    toast({
      title: "Store created successfully",
      description: "Your store has been created successfully",
    });
    setIsCreateStoreFormOpen(false);
    setTimeout(async () => {
      await refetchStore();
    }, 500);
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
  const onSubmitEditStore = async (store: StoreForm) => {
    setLoading(true);
    // console.log("edit: ", store);

    // update store
    var success: boolean = false;
    try {
      await updateStore({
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
      success = true;
    } catch (error) {
      console.error("error updating store: ", error);
      setLoading(false);
      toast({
        title: "Error updating store",
        description: "Please try again. Error code: 8",
      });
      return;
    }

    // if imageURL is a file, upload it
    if (store.imageFile) {
      try {
        const fileURL = await uploadProfilePicture(store.imageFile);
      } catch (error) {
        console.error("error uploading image: ", error);
        setLoading(false);
        toast({
          title: "Error updating store",
          description: "Please try again. Error code: 7",
        });
        return;
      }
    }

    if (success) {
      setIsEditStoreFormOpen(false);
      refetchStore();
      setLoading(false);
      toast({
        title: "Store updated successfully",
        description: "Your store has been updated successfully",
      });
    }
  };

  // add product
  const { createProduct, createProductLoading } = useCreateProduct();
  const [isAddProductFormOpen, setIsAddProductFormOpen] = useState(false);
  const onClickAddProduct = () => {
    setIsAddProductFormOpen(true);
  };
  const {
    uploadImage,
    loading: uploadImageLoading,
    uploadProfilePicture,
    uploadPayPerViewContentFile,
  } = useUploadImage();
  const { createCalendarAvailability } = useCalendarAvailability();
  const onSubmitAddProduct = async (product: FormProduct) => {
    setLoading(true);
    console.log("add: ", product);

    // create product
    const lastProductIndex = store?.products.length || 0;
    var p: any;
    try {
      p = await createProduct({
        name: product.name || "",
        storeID: store?.ID,
        shortDescription: product.shortDescription || undefined,
        description: product.description || undefined,
        price: product.price,
        type: product.type,
        metadata: product.metadata,
        isActive: product.isActive || false,
        ctaEnabled: product.ctaEnabled || false,
        ctaText: product.ctaText || undefined,
        index: lastProductIndex + 1,
      });
    } catch (error) {
      console.error("error creating product: ", error);
      setLoading(false);
      return false;
    }
    console.log("success create product: ", p);

    // if imageURL is a file, upload it
    if (product.imageURL && product.imageURL instanceof File) {
      console.log("uploading image: ", product.imageURL, p.id);
      const fileURL = await uploadImage(product.imageURL, p.id);
      product.imageURL = fileURL;
    }

    // if type is calendar, then create calendar availability
    if (product.type === "calendar") {
      console.log(
        "creating calendar availability: ",
        p.id,
        product.rrule,
        product.duration
      );
      try {
        await createCalendarAvailability({
          productID: p.id,
          rrulePattern: product.rrule || "",
          slotDuration: product.duration || 0,
        });
      } catch (error) {
        console.error("error creating calendar availability: ", error);
        setLoading(false);
        return false;
      }
    }

    // if type is fundraising, then create fundraising campaign
    if (product.type === "fundraising" && product.fundraising) {
      try {
        await createFundraisingCampaign({
          productID: p.id,
          title: product.name || "",
          description: product.description || "",
          goalAmount: product.fundraising.amount,
          deadline: `${product.fundraising.deadline}T00:00:00`,
          imageURL:
            typeof product.imageURL === "string" ? product.imageURL : "",
        });
      } catch (error) {
        console.error("error creating fundraising campaign: ", error);
        setLoading(false);
        return false;
      }
    }

    // if type is content, then upload pay-per-view content
    if (product.type === "content" && product.content && product.content.file) {
      try {
        await uploadPayPerViewContentFile(product.content.file, p.id);
      } catch (error) {
        console.error("error uploading pay-per-view content: ", error);
        setLoading(false);
        return false;
      }
    }

    if (p) {
      refetchStore();
      setIsAddProductFormOpen(false);
      setLoading(false);
      toast({
        title: "Product created successfully",
        description: "Your product has been created successfully",
      });
      return true;
    }
    return false;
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
    var success: boolean = false;
    try {
      await updateProduct({
        id: product.ID,
        name: product.name,
        shortDescription: product.shortDescription || undefined,
        description: product.description || undefined,
        price: product.price,
        isActive: product.isActive || undefined,
        imageURL: product.imageURL || undefined,
        ctaEnabled: product.ctaEnabled || undefined,
        ctaText: product.ctaText || undefined,
      });
      success = true;
    } catch (error) {
      console.error("error updating product: ", error);
      setLoading(false);
      toast({
        title: "Error updating product",
        description: "Please try again. Error code: 1",
      });
      return;
    }

    // if imageURL is a file, upload it
    if (product.imageFile) {
      try {
        const fileURL = await uploadImage(product.imageFile, product.ID);
        product.imageURL = fileURL;
      } catch (error) {
        console.error("error uploading image: ", error);
        setLoading(false);
        toast({
          title: "Error uploading image",
          description: "Please try again. Error code: 2",
        });
        return;
      }
    }

    // fundraising
    if (product.type === "fundraising") {
      if (product.campaign?.ID) {
        try {
          const res = await updateFundraisingCampaign({
            id: product.campaign?.ID,
            title: product.campaign?.title || "",
            description: product.campaign?.description || "",
            amount: product.campaign?.amount || 0,
            deadline: formatDate(product.campaign?.deadline || new Date()),
            imageURL: product.campaign?.imageURL || "",
          });
          setLoading(false);
        } catch (error) {
          console.error("Error updating fundraising campaign:", error);
          setLoading(false);
          toast({
            title: "Error updating fundraising campaign",
            description: "Please try again. Error code: 3",
          });
          return;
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
          toast({
            title: "Error creating fundraising campaign",
            description: "Please try again. Error code: 4",
          });
          return;
        }
      }
    }

    // calendar
    if (product.type === "calendar") {
      try {
        await updateCalendarAvailability({
          productID: product.ID,
          rrulePattern: product.rrule || "",
          slotDuration: product.duration || 0,
        });
        setLoading(false);
      } catch (error) {
        console.error("error updating calendar availability: ", error);
        setLoading(false);
        toast({
          title: "Error updating calendar availability",
          description: "Please try again. Error code: 5",
        });
        return;
      }
    }

    // pay-per-view content
    if (product.type === "content" && product.file) {
      try {
        const fileURL = await uploadPayPerViewContentFile(
          product.file,
          product.ID
        );
        setLoading(false);
      } catch (error) {
        console.error("error uploading pay-per-view content: ", error);
        setLoading(false);
        toast({
          title: "Error uploading pay-per-view content",
          description: "Please try again. Error code: 6",
        });
        return;
      }
    }

    if (success) {
      setIsEditProductFormOpen(false);
      refetchStore();
      setLoading(false);
      toast({
        title: "Product updated successfully",
        description: "Your product has been updated successfully",
      });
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
          loading={loading || uploadImageLoading}
        />
      </div>
    );

  return (
    <div className="h-full w-full">
      {/** Header */}
      <div className="py-4 px-6 w-full border-b border-neutral-200 flex flex-row items-center justify-between">
        <div className="flex flex-row items-center gap-2">
          <h2 className="text-2xl font-bold text-foreground">My Store</h2>

          <TooltipProvider delayDuration={100}>
            <Tooltip>
              <TooltipTrigger asChild>
                <InfoIcon className="w-4 h-4" />
              </TooltipTrigger>
              <TooltipContent>
                <p>Add to library</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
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
              <p
                className={classNames(
                  "text-primary",
                  product.type === "tips" && "hidden",
                  product.type === "fundraising" && "hidden"
                )}
              >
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
        loading={updateStoreLoading || loading || uploadImageLoading}
      />

      {/** Add product form */}
      <AddProductForm
        open={isAddProductFormOpen}
        onOpenChange={(value: boolean) => setIsAddProductFormOpen(value)}
        onSubmit={onSubmitAddProduct}
        loading={loading || createProductLoading || uploadImageLoading}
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
