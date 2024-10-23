import React from "react";
import { XIcon } from "lucide-react";
import { Button, ButtonProps } from "../../primitives";

interface CloseButtonProps extends Omit<ButtonProps, "onSearch"> {
	onClose: () => void;
}

export const CloseButton: React.FC<CloseButtonProps> = ({ onClose, ...buttonProps }) => {
	return (
		<Button {...buttonProps} onClick={onClose} variant="text">
			<XIcon size={36} className="text-white" />
		</Button>
	);
};
