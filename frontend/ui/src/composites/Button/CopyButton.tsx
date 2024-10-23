import { CheckIcon, ClipboardIcon } from "lucide-react";
import React, { useState } from "react";
import { Button, ButtonProps, useToast } from "../../primitives";

interface CopyButtonProps extends Omit<ButtonProps, "value"> {
	value: string;
	iconSize: number;
	className?: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({ value, iconSize = 36, className, ...buttonProps }) => {
	const [copied, setCopied] = useState(false);
	const { toast } = useToast();

	const onClick = () => {
		navigator.clipboard.writeText(value);
		setCopied(true);
		setTimeout(() => setCopied(false), 5000);

		// toast copy message
		toast({
			title: "Copied to clipboard",
		});
	};

	return (
		<Button {...buttonProps} onClick={onClick} variant="text" className={className}>
			{copied ? <CheckIcon size={iconSize} /> : <ClipboardIcon size={iconSize} />}
		</Button>
	);
};
