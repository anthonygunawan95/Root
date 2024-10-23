import React, { useState } from "react";
import { Button, ButtonProps } from "../../primitives/Button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, Input } from "../../primitives";

interface Props extends ButtonProps {
	onSignIn: () => void;
	email: string;
	onEmailChange: (value: string) => void;
	loading?: boolean;
	isOpen: boolean;
	setIsOpen: (value: boolean) => void;
}

export const SignInButton: React.FC<Props> = ({ ...props }) => {
	return (
		<Dialog open={props.isOpen} onOpenChange={props.setIsOpen}>
			<DialogTrigger>
				<Button
					size="xl"
					variant="border-secondary"
					{...props}
					loading={false}
					className="hover:!scale-[0.97] transition-all"
					onClick={() => {
						props.setIsOpen(true);
					}}
				>
					<p className="text-base font-bold">Sign in</p>
				</Button>
			</DialogTrigger>
			<DialogContent className="bg-background border-2 border-secondary max-w-[95%] md:max-w-sm p-8 rounded-xl">
				<DialogHeader>
					<DialogTitle>Sign in</DialogTitle>
				</DialogHeader>
				<div className="flex flex-col gap-4">
					<Input
						type="email"
						placeholder="Enter your email"
						width="full"
						value={props.email}
						onChange={(e) => props.onEmailChange(e.target.value)}
					/>
					<Button
						size="lg"
						onClick={props.onSignIn}
						disabled={props.email === ""}
						loading={props.loading}
						variant="default"
					>
						<p className="text-base">Sign in</p>
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
};
