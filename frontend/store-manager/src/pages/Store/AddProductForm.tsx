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
import { AddCalendarProductForm } from "./AddCalendarProductForm";
import {
  AddFundraisingProductForm,
  FormFundraisingProduct,
} from "./AddFundraisingProductForm";
import {
  AddPayPerViewContentForm,
  FormPayPerViewContentProduct,
} from "./AddPayPerViewContentForm";

export type FormProduct = Omit<Store_Products_Insert_Input, "imageURL"> & {
  imageURL?: File | string;
} & Partial<FormCalendarProduct> &
  Partial<TypeFormFundraisingProduct> &
  Partial<TypeFormPayPerViewContentProduct>;

type TypeFormFundraisingProduct = {
  fundraising: FormFundraisingProduct;
};

type TypeFormPayPerViewContentProduct = {
  content: FormPayPerViewContentProduct;
};

export type FormCalendarProduct = {
  rrule: string;
  duration: number;
};

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (product: FormProduct) => Promise<boolean>;
  loading: boolean;
}

export const AddProductForm = (props: Props) => {
  const { open, onOpenChange, onSubmit, loading } = props;
  const [formProduct, setFormProduct] = useState<FormProduct>({
    name: "",
    price: 0,
    shortDescription: "",
    description: "",
    ctaText: "",
    ctaEnabled: true,
    type: "calendar",
  });

  // error handling
  const [error, setError] = useState<{
    name: string;
    price: string;
    shortDescription: string;
    description: string;
    ctaText: string;
  }>({
    name: "",
    price: "",
    shortDescription: "",
    description: "",
    ctaText: "",
  });
  const [calendarError, setCalendarError] = useState<{
    days: string;
    duration: string;
    from: string;
    to: string;
  }>({
    days: "",
    duration: "",
    from: "",
    to: "",
  });
  const [fundraisingError, setFundraisingError] = useState<{
    amount: string;
    deadline: string;
  }>({
    amount: "",
    deadline: "",
  });
  const [contentError, setContentError] = useState<{
    file: string;
  }>({
    file: "",
  });

  // image upload
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("handle file change");
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      console.log("selected file: ", file);
    }
  };

  // calendar availability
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
    return {
      rrule,
      numDuration,
    };
  };

  const isError = () => {
    var success = true;
    var newError = {
      name: "",
      description: "",
      ctaText: "",
      price: "",
      shortDescription: "",
    };
    if (formProduct.name === "") {
      newError.name = "Name is required";
      success = false;
    }
    if (formProduct.description === "") {
      newError.description = "Description is required";
      success = false;
    }
    if (formProduct.shortDescription === "") {
      newError.shortDescription = "Short description is required";
      success = false;
    }
    if (
      formProduct.shortDescription?.length &&
      formProduct.shortDescription.length > 160
    ) {
      newError.shortDescription =
        "Short description must be less than 160 characters";
      success = false;
    }
    if (formProduct.ctaText === "") {
      newError.ctaText = "CTA text is required";
      success = false;
    }

    // skip check if fundraising/tips
    if (formProduct.type !== "fundraising" && formProduct.type !== "tips") {
      if (formProduct.price <= 0) {
        newError.price = "Price must be greater than 0";
        success = false;
      }
    }

    // check calendar error
    var newCalendarError = {
      days: "",
      duration: "",
      from: "",
      to: "",
    };
    if (formProduct.type === "calendar") {
      console.log("checking calendar error");
      if (days.length === 0) {
        newCalendarError.days = "Days are required";
        success = false;
      }
      if (duration === "") {
        newCalendarError.duration = "Duration is required";
        success = false;
      }

      if (from === "") {
        newCalendarError.from = "From is required";
        success = false;
      }
      if (to === "") {
        newCalendarError.to = "To is required";
        success = false;
      }

      // check if from is greater than to
      const fromNum = parseInt(from.split(":").join(""));
      const toNum = parseInt(to.split(":").join(""));
      if (fromNum > toNum) {
        newCalendarError.from = "Start time must be earlier than end time";
        newCalendarError.to = "End time must be later than start time";
        success = false;
      }
      if (fromNum === toNum) {
        newCalendarError.from = "Start time and end time must be different";
        newCalendarError.to = "Start time and end time must be different";
        success = false;
      }
    }

    // check fundraising error
    var newFundraisingError = {
      amount: "",
      deadline: "",
    };
    if (formProduct.type === "fundraising") {
      console.log("checking fundraising error");
      if (fundraisingForm.amount <= 0) {
        newFundraisingError.amount = "Amount must be greater than 0";
        success = false;
      }
      if (fundraisingForm.deadline === "") {
        newFundraisingError.deadline = "Deadline is required";
        success = false;
      }

      // Check if deadline is a valid date
      const deadlineDate = new Date(fundraisingForm.deadline);
      if (isNaN(deadlineDate.getTime())) {
        newFundraisingError.deadline = "Deadline must be a valid date";
        success = false;
      }
    }

    // check content error
    var newContentError = {
      file: "",
    };
    if (formProduct.type === "content") {
      console.log("checking content error");
      if (contentForm.file === null) {
        newContentError.file = "File is required";
        success = false;
      }
    }

    console.log("newError: ", newError);
    console.log("newCalendarError: ", newCalendarError);
    console.log("newFundraisingError: ", newFundraisingError);
    console.log("newContentError: ", newContentError);
    console.log("success: ", success);
    if (!success) {
      setError(newError);
      setCalendarError(newCalendarError);
      setFundraisingError(newFundraisingError);
      setContentError(newContentError);
    }

    return success;
  };

  const resetError = () => {
    setError({
      name: "",
      description: "",
      shortDescription: "",
      ctaText: "",
      price: "",
    });
    setCalendarError({
      days: "",
      duration: "",
      from: "",
      to: "",
    });
  };

  const resetState = () => {
    setFormProduct({
      name: "",
      price: 0,
      shortDescription: "",
      description: "",
      ctaText: "",
      ctaEnabled: true,
      type: "calendar",
    });

    // calendar state
    setDays(["MO", "TU", "WE", "TH", "FR", "SA", "SU"]);
    setDuration(DURATIONS[2]);
    setFrom("8:00");
    setTo("17:00");
    setFromOptions([]);
    setToOptions([]);
    resetError();
    setSelectedFile(null);
  };

  const handleSaveAsDraft = async () => {
    resetError();
    if (!isError()) {
      return;
    }

    const submissionData = {
      ...formProduct,
      isActive: false,
      imageURL: selectedFile || undefined,
    };

    // calendar product
    if (formProduct.type === "calendar") {
      const { rrule, numDuration } = generateRRule(days, duration, from, to);
      submissionData.rrule = rrule;
      submissionData.duration = numDuration;
    }

    // fundraising product
    if (formProduct.type === "fundraising") {
      submissionData.fundraising = fundraisingForm;
      submissionData.fundraising.campaign = fundraisingForm.campaign;
      submissionData.fundraising.campaign.title = formProduct.name || "";
      submissionData.fundraising.campaign.description =
        formProduct.description || "";
    }
    console.log("submission data: ", submissionData);

    const success = await onSubmit(submissionData);
    if (success) {
      resetState();
    }
  };

  const handleSaveAndPublish = async () => {
    resetError();
    if (!isError()) {
      return;
    }

    const submissionData = {
      ...formProduct,
      isActive: true,
      imageURL: selectedFile || undefined,
    };

    // calendar product
    if (formProduct.type === "calendar") {
      const { rrule, numDuration } = generateRRule(days, duration, from, to);
      submissionData.rrule = rrule;
      submissionData.duration = numDuration;
    }

    // fundraising product
    if (formProduct.type === "fundraising") {
      submissionData.fundraising = fundraisingForm;
      submissionData.fundraising.campaign = fundraisingForm.campaign;
      submissionData.fundraising.campaign.title = formProduct.name || "";
      submissionData.fundraising.campaign.description =
        formProduct.description || "";
    }

    // content product
    if (formProduct.type === "content") {
      submissionData.content = contentForm;
    }
    console.log("submission data: ", submissionData);

    const success = await onSubmit(submissionData);
    if (success) {
      resetState();
    }
  };

  // fundraising product
  const [fundraisingForm, setFundraisingForm] =
    useState<FormFundraisingProduct>({
      title: "",
      description: "",
      amount: 0,
      deadline: "",
      campaign: {
        title: "",
        description: "",
        imageURL: "",
      },
    });
  const handleSetFundraisingForm = (form: FormFundraisingProduct) => {
    setFundraisingForm(form);
  };

  // content product
  const [contentForm, setContentForm] = useState<FormPayPerViewContentProduct>({
    file: null,
  });
  const handleSetContentForm = (form: FormPayPerViewContentProduct) => {
    setContentForm(form);
  };

  // detailed part
  const renderDetailedSection = () => {
    switch (formProduct.type) {
      case "calendar":
        return (
          <AddCalendarProductForm
            days={days}
            setDays={setDays}
            duration={duration}
            setDuration={setDuration}
            from={from}
            setFrom={setFrom}
            to={to}
            setTo={setTo}
            fromOptions={fromOptions}
            toOptions={toOptions}
            durations={DURATIONS}
            loading={loading}
            error={calendarError}
          />
        );
      case "fundraising":
        return (
          <AddFundraisingProductForm
            fundraisingForm={fundraisingForm}
            setFundraisingForm={handleSetFundraisingForm}
            loading={loading}
            error={fundraisingError}
          />
        );
      case "content":
        return (
          <AddPayPerViewContentForm
            contentForm={contentForm}
            setContentForm={handleSetContentForm}
            loading={loading}
            error={contentError}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[640px] max-h-[90vh] overflow-y-auto">
        <div className="flex flex-row gap-4 items-center">
          <DialogTitle>Add Product</DialogTitle>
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
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    if (file.size > 5 * 1024 * 1024) {
                      alert(
                        "File size exceeds 5MB limit. Please select a smaller file."
                      );
                      e.target.value = "";
                    } else {
                      handleFileChange(e);
                    }
                  }
                }}
                disabled={loading}
                className="hidden"
              />
              <Button
                className="group h-auto !p-0 relative"
                onClick={() => document.getElementById("image-upload")?.click()}
                disabled={loading}
              >
                {selectedFile ? (
                  <img
                    src={URL.createObjectURL(selectedFile)}
                    className="h-24 w-24 rounded-lg"
                  />
                ) : formProduct.imageURL ? (
                  <img
                    // @ts-ignore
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
              value={formProduct.name || ""}
              inputSize="lg"
              onChange={(e) => {
                setFormProduct({ ...formProduct, name: e.target.value });
              }}
              className={classNames(
                "!w-full",
                error.name ? "border-red-500" : ""
              )}
              disabled={loading}
            />
            {error.name && <p className="text-sm text-red-500">{error.name}</p>}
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
              disabled={loading}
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
          <div>
            <p className="text-base mb-1">Button Text</p>
            <Input
              value={formProduct.ctaText || ""}
              inputSize="lg"
              onChange={(e) => {
                setFormProduct({
                  ...formProduct,
                  ctaText: e.target.value,
                });
              }}
              className={classNames(
                "!w-full",
                error.ctaText ? "border-red-500" : ""
              )}
              disabled={loading}
              // disabled={!formProduct.ctaEnabled}
            />
            {error.ctaText && (
              <p className="text-sm text-red-500">{error.ctaText}</p>
            )}
          </div>
          <div
            className={classNames(
              "w-full",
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
              disabled={loading}
              width="full"
              className={classNames(
                "!w-full",
                error.price ? "border-red-500" : ""
              )}
            />
            {error.price && (
              <p className="text-sm text-red-500">{error.price}</p>
            )}
          </div>
          {/* <div>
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
                  : "",
                error.shortDescription ? "border-red-500" : ""
              )}
              disabled={loading}
            />
            {error.shortDescription && (
              <p className="text-sm text-red-500">{error.shortDescription}</p>
            )}
          </div>
          <div className="col-span-2 w-full">
            <p className="text-base mb-1">Description</p>
            <textarea
              value={formProduct.description || ""}
              onChange={(e) => {
                setFormProduct({ ...formProduct, description: e.target.value });
              }}
              disabled={loading}
              className={classNames(
                "w-full py-3 px-4 bg-white focus:border-black rounded-md border border-neutral-300",
                error.description ? "border-red-500" : ""
              )}
              rows={5}
            />
            {error.description && (
              <p className="text-sm text-red-500">{error.description}</p>
            )}
          </div>
          {renderDetailedSection()}
          <div className="col-span-2 w-full flex flex-col gap-2">
            <Button
              variant="primary"
              width="full"
              size="xl"
              loading={loading}
              disabled={loading}
              onClick={handleSaveAndPublish}
            >
              <p className="text-lg">Save and publish</p>
            </Button>
            <Button
              variant={"border"}
              width="full"
              size="xl"
              className="rounded-md"
              loading={loading}
              disabled={loading}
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
