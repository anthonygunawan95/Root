import { usePayPerViewContent } from "@/hooks/store/usePayPerViewContent";
import { useUploadPayPerViewContent } from "@/hooks/store/useUploadPayPerViewContent";
import {
  Product,
  ProductType,
  Store_Products,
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
  MultiSelect,
  parseRRule,
  useToast,
} from "@setia/ui";
import { useEffect, useState } from "react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Store_Products;
  onSubmit: (product: ProductForm) => void;
  loading: boolean;
}

export interface ProductForm extends Store_Products {
  rrule: string;
  duration: number;
  file?: File;

  // image
  imageFile?: File;
}

export const EditProductForm = (props: Props) => {
  const { open, onOpenChange, product, onSubmit, loading } = props;
  const [formProduct, setFormProduct] = useState(product);

  const { toast } = useToast();
  // product image
  const [imageFile, setImageFile] = useState<File | null>(null);
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // max 5 mb
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File size must be less than 5MB",
          description: "Please try again",
        });
        return;
      }
      setImageFile(file);
    }
  };

  // File URL
  const { getPayPerViewContentURL } = usePayPerViewContent();
  const [fileURL, setFileURL] = useState("");
  useEffect(() => {
    if (product && product.type === ProductType.Content) {
      getFileURL(product.ID);
    }
  }, [product]);
  const getFileURL = async (productID: string) => {
    const url = await getPayPerViewContentURL(productID);
    setFileURL(url);
  };

  useEffect(() => {
    setFormProduct({ ...product });

    // parse RRule
    if (product && product.availability) {
      const parsed = parseRRule(product.availability?.rrulePattern || "");
      if (parsed.byDay) {
        setDays(parsed.byDay);
      }
      const from = parsed.byHour ? parsed.byHour[0] : 8;
      const to = parsed.byHour
        ? parsed.byHour[parsed.byHour.length - 1] + 1
        : 17;
      const duration =
        60 -
        (parsed.byMinute ? parsed.byMinute[parsed.byMinute.length - 1] : 0);
      console.log("duration: ", duration);
      setFrom(`${from}:00`);
      setTo(`${to}:00`);
      setDuration(duration === 15 ? "15m" : duration === 30 ? "30m" : "1h");
    }
  }, [product]);

  const generateRRule = (
    days: string[],
    duration: string,
    from: string,
    to: string
  ) => {
    // create rrule
    const daysString = days.join(",");

    // create byHour based on from and to
    const fromParts = from.split(":");
    const toParts = to.split(":");
    const byHourFrom = fromParts[0];
    const byHourTo = toParts[0];
    var byHour = "";
    for (let i = parseInt(byHourFrom); i < parseInt(byHourTo); i++) {
      byHour += `${i}`;
      if (i < parseInt(byHourTo) - 1) {
        byHour += ",";
      }
    }

    // create byMinute based on duration
    var numDuration = 30;
    if (duration === "15m") {
      numDuration = 15;
    } else if (duration === "30m") {
      numDuration = 30;
    } else if (duration === "1h") {
      numDuration = 60;
    }
    var byMinute;
    if (numDuration === 15) {
      byMinute = "0,15,30,45";
    } else if (numDuration === 30) {
      byMinute = "0,30";
    } else if (numDuration === 60) {
      byMinute = "0";
    }
    const rrule = `FREQ=WEEKLY;BYDAY=${daysString};BYHOUR=${byHour};BYMINUTE=${byMinute};`;
    return rrule;
  };

  // pay-per-view content
  const {
    upload,
    loading: uploadLoading,
    error: uploadError,
  } = useUploadPayPerViewContent();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("handle file change");
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      console.log("selected file: ", file);
    }
  };

  const handleSaveAndPublish = () => {
    // check if all required fields are filled
    if (!formProduct.name || !formProduct.price) {
      return;
    }
    if (days.length === 0) {
      return;
    }
    // Convert time strings to comparable numbers
    const fromParts = from.split(":");
    const toParts = to.split(":");
    const fromValue =
      parseInt(fromParts[0]) * 60 + parseInt(fromParts[1] || "0");
    const toValue = parseInt(toParts[0]) * 60 + parseInt(toParts[1] || "0");

    if (fromValue >= toValue) {
      return;
    }

    var numDuration = 30;
    if (duration === "15m") {
      numDuration = 15;
    } else if (duration === "30m") {
      numDuration = 30;
    } else if (duration === "1h") {
      numDuration = 60;
    }
    const rrule = generateRRule(days, duration, from, to);
    console.log("rrule: ", rrule);
    console.log("selected file: ", selectedFile);
    // form product
    const newFormProduct = {
      ...formProduct,
      isActive: true,
      duration: numDuration,
      rrule: rrule,
      file: selectedFile || undefined,
    };
    onSubmit(newFormProduct);
  };

  const handleSubmit = () => {
    var numDuration = 30;
    if (duration === "15m") {
      numDuration = 15;
    } else if (duration === "30m") {
      numDuration = 30;
    } else if (duration === "1h") {
      numDuration = 60;
    }
    const rrule = generateRRule(days, duration, from, to);
    console.log("rrule: ", rrule);

    onSubmit({
      ...formProduct,
      duration: numDuration,
      rrule: rrule,
      file: selectedFile || undefined,
      imageFile: imageFile || undefined,
    });
  };

  // availability
  const [days, setDays] = useState<string[]>([
    "MO",
    "TU",
    "WE",
    "TH",
    "FR",
    "SA",
    "SU",
  ]);
  const DURATIONS = ["15m", "30m", "1h"];
  const [duration, setDuration] = useState<string>(DURATIONS[2]);
  const renderDuration = (duration: string) => {
    switch (duration) {
      case "15m":
        return "15 minutes";
      case "30m":
        return "30 minutes";
      case "1h":
        return "1 hour";
      default:
        return "30 minutes";
    }
  };
  const [fromOptions, setFromOptions] = useState<string[]>([]);
  const [from, setFrom] = useState<string>("8:00");
  const [toOptions, setToOptions] = useState<string[]>([]);
  const [to, setTo] = useState<string>("17:00");
  useEffect(() => {
    // set from options
    const fromOptions = [];
    const toOptions = [];
    for (let i = 0; i < 24; i++) {
      fromOptions.push(`${i}:00`);
      toOptions.push(`${i}:00`);

      if (duration === "15m") {
        fromOptions.push(`${i}:15`);
        fromOptions.push(`${i}:30`);
        fromOptions.push(`${i}:45`);
        toOptions.push(`${i}:15`);
        toOptions.push(`${i}:30`);
        toOptions.push(`${i}:45`);
      } else if (duration === "30m") {
        fromOptions.push(`${i}:30`);
        toOptions.push(`${i}:30`);
      }
    }
    setFromOptions(fromOptions);
    setToOptions(toOptions);
    if (!fromOptions.includes(from)) {
      setFrom(fromOptions[0]);
    }
    if (!toOptions.includes(to)) {
      setFrom(toOptions[0]);
    }
  }, [duration]);

  if (!product) return null;
  const isActive = formProduct.isActive;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[640px] max-h-[90vh] overflow-y-auto">
        <div className="flex flex-row gap-4 items-center">
          <DialogTitle>Edit Product</DialogTitle>
          {!isActive && (
            <div className="rounded-lg py-1 px-4 flex items-center justify-center bg-primary-100">
              <p className="text-primary text-sm">Draft</p>
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-2 flex flex-row gap-4">
            <div>
              <Input
                id="image-upload"
                type="file"
                inputSize="lg"
                width="full"
                accept=".png,.jpg,.jpeg"
                onChange={handleImageFileChange}
                className="hidden"
              />
              <Button
                className="group h-auto !p-0 relative"
                disabled={loading}
                onClick={() => document.getElementById("image-upload")?.click()}
              >
                {imageFile ? (
                  <img
                    src={URL.createObjectURL(imageFile)}
                    className="h-24 w-24 rounded-lg"
                  />
                ) : formProduct.imageURL ? (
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
            <div className="flex flex-col items-start justify-center">
              <p className="text-base mb-0">
                You can upload image for your product
              </p>
              <p className="text-sm text-neutral-500">
                max. 5MB (accepts .png, .jpg, .jpeg)
              </p>
            </div>
          </div>
          <div>
            <p className="text-base mb-1">Name</p>
            <Input
              value={formProduct.name}
              inputSize="lg"
              onChange={(e) => {
                setFormProduct({ ...formProduct, name: e.target.value });
              }}
              className="w-full"
              disabled={loading}
            />
          </div>
          <div
            className={classNames(
              formProduct.type === "fundraising" ? "hidden" : "",
              formProduct.type === "tips" ? "hidden" : ""
            )}
          >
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
              className="w-full"
              disabled={loading}
            />
          </div>
          <div className="col-span-1 w-full">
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
              className="w-full"
              disabled={!formProduct.ctaEnabled || loading}
            />
          </div>
          {/* <div>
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
          </div> */}
          <div className="col-span-2 w-full">
            <p
              className={classNames(
                "text-base mb-1",
                formProduct.shortDescription?.length &&
                  formProduct.shortDescription?.length > 160
                  ? "text-red-500"
                  : ""
              )}
            >
              Short Description ({formProduct.shortDescription?.length || 0}
              /160 characters)
            </p>
            <Input
              value={formProduct.shortDescription || ""}
              onChange={(e) => {
                setFormProduct({
                  ...formProduct,
                  shortDescription: e.target.value,
                });
              }}
              inputSize="lg"
              className={classNames(
                "w-full py-3 px-4 bg-white focus:border-black rounded-md border border-neutral-300",
                formProduct.shortDescription?.length &&
                  formProduct.shortDescription?.length > 160
                  ? "border-red-500 text-red-500 border ring-0 focus:ring-0 focus:outline-none"
                  : ""
              )}
              disabled={loading}
            />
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

          {/** Calendar */}
          {product.type === ProductType.Calendar && (
            <>
              <div className="col-span-2 w-full">
                <p className="text-lg font-bold">Your availability</p>
              </div>
              <div className="col-span-2 w-full">
                <p className="text-base mb-1">Day of the week</p>
                <MultiSelect
                  options={[
                    { label: "Monday", value: "MO" },
                    { label: "Tuesday", value: "TU" },
                    { label: "Wednesday", value: "WE" },
                    { label: "Thursday", value: "TH" },
                    { label: "Friday", value: "FR" },
                    { label: "Saturday", value: "SA" },
                    { label: "Sunday", value: "SU" },
                  ]}
                  value={days}
                  onChange={(value) => {
                    console.log("set days: ", value);
                    setDays(value);
                  }}
                  placeholder="Select days of the week"
                  size="lg"
                />
              </div>
              <div className="col-span-2">
                <p className="text-base mb-1">Duration</p>
                <Select
                  value={duration}
                  onValueChange={setDuration}
                  size="lg"
                  width="full"
                >
                  <SelectTrigger>{renderDuration(duration)}</SelectTrigger>
                  <SelectContent>
                    {DURATIONS.map((duration) => (
                      <SelectItem key={duration} value={duration}>
                        {renderDuration(duration)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <p className="text-base mb-1">From</p>
                <Select
                  value={from}
                  onValueChange={setFrom}
                  size="lg"
                  width="full"
                >
                  <SelectTrigger>{from}</SelectTrigger>
                  <SelectContent>
                    {fromOptions.map((from) => (
                      <SelectItem key={from} value={from}>
                        {from}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <p className="text-base mb-1">To</p>
                <Select value={to} onValueChange={setTo} size="lg" width="full">
                  <SelectTrigger>{to}</SelectTrigger>
                  <SelectContent>
                    {toOptions.map((to) => (
                      <SelectItem key={to} value={to}>
                        {to}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          {/** Pay-per-view content */}
          {product.type === ProductType.Content && (
            <div className="col-span-2 grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="col-span-2 w-full">
                <p className="text-lg font-bold">Your content</p>
              </div>
              <div className="col-span-2">
                <p>
                  Current:{" "}
                  <a
                    className="text-blue-500 hover:underline underline-offset-2"
                    href={
                      product.pay_per_view_contents.length > 0
                        ? product.pay_per_view_contents[0].fileURL
                        : ""
                    }
                  >
                    {product.pay_per_view_contents.length > 0
                      ? product.pay_per_view_contents[0].fileURL
                      : ""}
                  </a>
                </p>
              </div>
              <div className="col-span-2 w-full">
                <p className="mb-1">
                  Upload file (accepts .pdf, .png, .jpg, .jpeg)
                </p>
                <Input
                  type="file"
                  inputSize="lg"
                  width="full"
                  accept=".pdf,.png,.jpg,.jpeg"
                  onChange={handleFileChange}
                />
              </div>
              {/* <div className="col-span-2">
                <Button
                  variant="primary"
                  onClick={handleSaveAndPublishContent}
                  disabled={!selectedFile || uploadLoading}
                >
                  {uploadLoading ? "Uploading..." : "Upload Content"}
                </Button>
              </div> */}
            </div>
          )}

          {/** Fundraising */}
          {product.type === ProductType.Fundraising && (
            <div className="col-span-2 grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="col-span-2 w-full">
                <p className="text-lg font-bold">Fundraising Details</p>
              </div>
              {/* <div className="col-span-2 w-full">
                <p className="text-base mb-1">Title</p>
                <Input
                  value={formProduct.campaign?.title || ""}
                  inputSize="lg"
                  onChange={(e) => {
                    const campaign = formProduct.campaign;
                    setFormProduct({
                      ...formProduct,
                      // @ts-ignore
                      campaign: {
                        ...campaign,
                        title: e.target.value,
                      },
                    });
                  }}
                  className="w-full"
                  disabled={loading}
                />
              </div>
              <div className="col-span-2">
                <p className="text-base mb-1">Description</p>
                <textarea
                  value={formProduct.campaign?.description || ""}
                  onChange={(e) => {
                    const campaign = formProduct.campaign;
                    setFormProduct({
                      ...formProduct,
                      // @ts-ignore
                      campaign: {
                        ...campaign,
                        description: e.target.value,
                      },
                    });
                  }}
                  className="w-full py-3 px-4 bg-white focus:border-black rounded-md border border-neutral-300"
                  rows={5}
                  disabled={loading}
                />
              </div> */}
              <div className="w-full">
                <p className="text-base mb-1">Target Amount (in Rupiah)</p>
                <Input
                  type="number"
                  value={formProduct.campaign?.amount || ""}
                  inputSize="lg"
                  onChange={(e) => {
                    const campaign = formProduct.campaign;
                    if (!campaign) return;
                    setFormProduct({
                      ...formProduct,
                      campaign: {
                        ...campaign,
                        amount: Number(e.target.value),
                      },
                    });
                  }}
                  className="w-full"
                  disabled={loading}
                />
              </div>
              <div>
                <p className="text-base mb-1">Deadline</p>
                <Input
                  type="date"
                  value={
                    formProduct.campaign?.deadline
                      ? new Date(formProduct.campaign.deadline)
                          .toISOString()
                          .split("T")[0]
                      : ""
                  }
                  inputSize="lg"
                  onChange={(e) => {
                    const campaign = formProduct.campaign;
                    if (!campaign) return;
                    setFormProduct({
                      ...formProduct,
                      campaign: {
                        ...campaign,
                        deadline: e.target.value,
                      },
                    });
                  }}
                  className="w-full"
                  disabled={loading}
                />
              </div>
            </div>
          )}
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
              onClick={handleSubmit}
              loading={loading}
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
