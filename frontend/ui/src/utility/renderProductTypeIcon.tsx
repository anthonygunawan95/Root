import {
  AcademicCapIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  LockClosedIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";
import { classNames } from "./joinClassNames";
import { ImageIcon } from "@radix-ui/react-icons";

// render product type logo
export const renderProductTypeLogo = (type: string, className?: string) => {
  if (type === "calendar") {
    return <CalendarDaysIcon className={classNames("h-12 w-12", className)} />;
  } else if (type === "qa") {
    return (
      <QuestionMarkCircleIcon className={classNames("h-12 w-12", className)} />
    );
  } else if (type === "chat") {
    return (
      <ChatBubbleLeftRightIcon className={classNames("h-12 w-12", className)} />
    );
  } else if (type === "content") {
    return <LockClosedIcon className={classNames("h-12 w-12", className)} />;
  } else if (type === "course") {
    return <AcademicCapIcon className={classNames("h-12 w-12", className)} />;
  } else {
    return <ImageIcon className={classNames("h-12 w-12", className)} />;
  }
};
