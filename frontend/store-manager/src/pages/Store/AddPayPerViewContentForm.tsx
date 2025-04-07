import { classNames, Input } from "@setia/ui";

export interface FormPayPerViewContentProduct {
  file: File | null;
}
interface Props {
  contentForm: FormPayPerViewContentProduct;
  setContentForm: (contentForm: FormPayPerViewContentProduct) => void;
  loading: boolean;
  error: {
    file: string;
  };
}
export const AddPayPerViewContentForm = (props: Props) => {
  const { contentForm, setContentForm, loading, error } = props;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setContentForm({ ...contentForm, file: file });
    }
  };

  return (
    <div className="col-span-2 grid grid-cols-1 md:grid-cols-2 gap-2">
      <div className="col-span-2 w-full">
        <p className="text-lg font-bold">Your content</p>
      </div>
      <div className="col-span-2">
        <p>
          Current:{" "}
          <a
            className="text-blue-500 hover:underline underline-offset-2"
            href={contentForm.file?.name || ""}
          >
            {contentForm.file?.name || ""}
          </a>
        </p>
      </div>
      <div className="col-span-2 w-full">
        <p className="mb-1">Upload file (accepts .pdf, .png, .jpg, .jpeg)</p>
        <p className="text-sm text-gray-500 mb-2">Max 5MB</p>
        <Input
          type="file"
          inputSize="lg"
          width="full"
          accept=".pdf,.png,.jpg,.jpeg"
          onChange={handleFileChange}
          disabled={loading}
          className={classNames(error.file ? "border-red-500" : "")}
        />
        {error.file && <p className="text-sm text-red-500">{error.file}</p>}
      </div>
    </div>
  );
};
