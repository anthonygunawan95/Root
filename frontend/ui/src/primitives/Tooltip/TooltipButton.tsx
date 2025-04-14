import { InfoIcon } from "lucide-react";
import { TooltipTrigger } from "./Tooltip";

import { TooltipContent } from "./Tooltip";

import { TooltipProvider } from "./Tooltip";

import { Tooltip } from "./Tooltip";

interface Props {
  children?: React.ReactNode;
  content?: string;
}

export const TooltipButton = (props: Props) => {
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <InfoIcon className="w-4 h-4" />
        </TooltipTrigger>
        <TooltipContent>
          {props.children ? props.children : <p>{props.content}</p>}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
