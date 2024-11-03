import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { classNames } from "../../utility";

interface Props {
  className?: string;
}
export const EditIcon = (props: Props) => {
  const { className } = props;
  return <PencilSquareIcon className={classNames("h-6 w-6", className)} />;
};
