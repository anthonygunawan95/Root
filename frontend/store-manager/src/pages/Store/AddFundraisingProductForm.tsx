import { classNames, Input } from "@setia/ui";

export interface FormFundraisingProduct {
  title: string;
  description: string;
  amount: number;
  deadline: string;
  campaign: {
    title: string;
    description: string;
    imageURL: string;
  };
}
interface Props {
  fundraisingForm: FormFundraisingProduct;
  setFundraisingForm: (fundraisingForm: FormFundraisingProduct) => void;
  loading: boolean;
  error: {
    amount: string;
    deadline: string;
  };
}

export const AddFundraisingProductForm = (props: Props) => {
  const { fundraisingForm, setFundraisingForm, loading, error } = props;
  return (
    <div className="col-span-2 grid grid-cols-1 md:grid-cols-2 gap-2">
      <div className="col-span-2 w-full">
        <p className="text-lg font-bold">Fundraising Details</p>
      </div>
      <div className="w-full">
        <p className="text-base mb-1">Target Amount (in Rupiah)</p>
        <Input
          type="number"
          value={fundraisingForm.amount || ""}
          inputSize="lg"
          onChange={(e) => {
            const campaign = fundraisingForm.campaign;
            if (!campaign) return;
            setFundraisingForm({
              ...fundraisingForm,
              amount: Number(e.target.value),
            });
          }}
          className={classNames("w-full", error.amount ? "border-red-500" : "")}
          disabled={loading}
        />
        {error.amount && <p className="text-sm text-red-500">{error.amount}</p>}
      </div>
      <div>
        <p className="text-base mb-1">Deadline</p>
        <Input
          type="date"
          value={
            fundraisingForm.deadline
              ? new Date(fundraisingForm.deadline).toISOString().split("T")[0]
              : ""
          }
          inputSize="lg"
          onChange={(e) => {
            setFundraisingForm({
              ...fundraisingForm,
              deadline: e.target.value,
            });
          }}
          className={classNames(
            "w-full",
            error.deadline ? "border-red-500" : ""
          )}
          disabled={loading}
        />
        {error.deadline && (
          <p className="text-sm text-red-500">{error.deadline}</p>
        )}
      </div>
    </div>
  );
};
