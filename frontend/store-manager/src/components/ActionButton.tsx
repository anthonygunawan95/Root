import {
  ArchiveBoxXMarkIcon,
  EllipsisVerticalIcon,
  PencilIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { Button, Popover, PopoverContent, PopoverTrigger } from "@setia/ui";
import { useState } from "react";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClickEdit?: () => void;
  onClickDelete?: () => void;
  isPublished: boolean;
}

export const ActionButton = (props: Props) => {
  const { onClickEdit, onClickDelete, isPublished } = props;

  return (
    <Popover>
      <PopoverTrigger>
        <EllipsisVerticalIcon className="h-8 text-primary" />
      </PopoverTrigger>
      <PopoverContent className="w-auto" side="right">
        <div className="flex flex-col gap-2 p-4">
          <Button
            className="flex items-center gap-2 p-0 justify-start h-auto"
            onClick={onClickEdit}
          >
            <PencilIcon className="h-4 w-4" />
            <span>Edit</span>
          </Button>
          <Button
            className="flex items-center gap-2 text-red-600 p-0 justify-start h-auto"
            onClick={onClickDelete}
          >
            <TrashIcon className="h-4 w-4" />
            <span>Delete</span>
          </Button>
          {/* {isPublished && (
            <Button
              className="flex items-center gap-2 p-0 justify-start h-auto"
              onClick={onClickDelete}
            >
              <ArchiveBoxXMarkIcon className="h-4 w-4 text-red-600" />
              <span className="text-red-600">Unpublish</span>
            </Button>
          )} */}
        </div>
      </PopoverContent>
    </Popover>
  );
};
