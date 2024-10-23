import React from "react";
import { Button, Dialog, DialogContent, DialogTitle, DialogTrigger } from "../../primitives";

interface Props {
	onOpenChange: (value: boolean) => void;
	open: boolean;
	showIcon?: boolean;
}

export const LearnButton = (props: Props) => {
	const { onOpenChange, open, showIcon } = props;

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogTrigger>
				<Button
					variant="text"
					width="full"
					className="group flex items-center justify-center text-white gap-2"
					onClick={() => onOpenChange(true)}
				>
					{showIcon && (
						<svg width="24" height="20" viewBox="0 0 24 20" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path
								d="M12 0L0 7L12 14L22 8.1667V15.5H24V7L12 0ZM3.99902 11.4905V16.0001C5.82344 18.429 8.72812 20.0001 11.9998 20.0001C15.2714 20.0001 18.1761 18.429 20.0005 16.0001L20.0001 11.4913L12.0003 16.1579L3.99902 11.4905Z"
								fill="white"
							/>
						</svg>
					)}
					<p className="text-base font-semibold group-hover:underline">Learn</p>
				</Button>
			</DialogTrigger>
			<DialogContent className="max-w-2xl max-h-[70vh] overflow-y-auto rounded-xl border-2 border-solid border-secondary bg-black p-8 transition-all">
				<DialogTitle className="hidden">Help</DialogTitle>
				<div className="flex-auto">
					<div className="mt-3 flex flex-col justify-between text-center sm:mt-5">
						<div className="flex items-center justify-center">
							<p className="mb-8 w-3/4 text-3xl font-semibold text-white md:w-2/3 md:text-4xl">
								What can you do with your Bitcoin?
							</p>
						</div>
						<div className="flex flex-col gap-8 text-black">
							<section className="flex flex-col gap-2">
								<p className="text-left text-2xl font-semibold text-white">Earn</p>
								<p className="text-left text-lg text-white">
									Interested in earning more bitcoin? Shop at our other great partners!{" "}
									<span
										className="text-secondary cursor-pointer underline"
										onClick={() => window.open("https://joltzrewards.com/", "_blank")}
									>
										https://joltzrewards.com/
									</span>
								</p>
							</section>
							<section className="flex flex-col gap-2">
								<p className="text-left text-2xl font-semibold text-white">Spend</p>
								<p className="text-left text-lg text-white">
									While many will choose to hodl (hold) their bitcoin, others choose to spend it.
									Check out{" "}
									<span
										className="text-secondary cursor-pointer underline"
										onClick={() => window.open("https://www.bitrefill.com/", "_blank")}
									>
										https://www.bitrefill.com/
									</span>{" "}
									where you can purchase pre-paid cards and gift cards from the world's biggest
									merchants!
								</p>
							</section>
							<section className="flex flex-col gap-2">
								<p className="text-left text-2xl font-semibold text-white">Learn</p>
								<p className="text-left text-lg text-white">
									Curious to learn more about how Bitcoin works and its world-changing potential?
									Check out Yzer (
									<span
										className="text-secondary cursor-pointer underline"
										onClick={() => window.open("https://yzer.io/", "_blank")}
									>
										https://yzer.io/
									</span>
									) which is like the Duolingo for Bitcoin!
								</p>
							</section>
							<section className="flex flex-col gap-2">
								<p className="text-left text-2xl font-semibold text-white">Donate</p>
								<p className="text-left text-lg text-white">
									Want to give back? You can donate bitcoin to a variety of causes at{" "}
									<span
										className="text-secondary cursor-pointer underline"
										onClick={() => window.open("https://geyser.fund/", "_blank")}
									>
										https://geyser.fund/
									</span>{" "}
									or the Human Rights Foundation!{" "}
									<span
										className="text-secondary cursor-pointer underline"
										onClick={() => window.open("https://hrf.org/", "_blank")}
									>
										https://hrf.org/
									</span>
								</p>
							</section>
						</div>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
};
