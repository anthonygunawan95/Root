import React from "react";
import { Button, ButtonProps } from "../../primitives/Button";
import { classNames } from "../../utility";

interface Props extends ButtonProps {}

export const SignOutButton: React.FC<Props> = ({ ...props }) => {
	return (
		<Button
			size="xl"
			variant="border-secondary"
			{...props}
			className={classNames("hover:!scale-[0.97] transition-all text-base", props.className)}
		>
			<p className="font-bold">Sign out</p>
		</Button>
	);
};
