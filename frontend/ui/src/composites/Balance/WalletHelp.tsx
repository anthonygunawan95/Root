import React, { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { classNames } from "../../utility";

const WALLET_OF_SATOSHI_ICON_URL = "https://pub-3bc37f03817d4869bdb2770e3d2e1413.r2.dev/wallet-of-satoshi.webp";
const ALBY_ICON_URL = "https://pub-3bc37f03817d4869bdb2770e3d2e1413.r2.dev/alby.png";
const PHOENIX_ICON_URL = "https://pub-3bc37f03817d4869bdb2770e3d2e1413.r2.dev/phoenix.webp";

export const WalletHelp = () => {
	const [walletHelpOpen, setWalletHelpOpen] = useState(true);
	const WALLET_SELECTION = [
		{
			logo: (
				<img
					src={WALLET_OF_SATOSHI_ICON_URL}
					alt="wallet of satoshi"
					className="min-w-8 min-h-8 w-8 h-8 md:min-w-14 md:min-h-14 md:h-14 md:w-14 rounded-full"
				/>
			),
			title: <p className="text-left text-base font-semibold text-white md:text-lg">Wallet of Satoshi</p>,
			description: (
				<p className="text-left text-sm text-white/60 md:text-base">
					A great option for beginners, Wallet of Satoshi is a custodial Bitcoin Lightning wallet for your
					phone. Simply download the app, click &quot;Receive&quot;, and scan the QR code after clicking
					&quot;Withdraw Reward&quot; in Joltz. Check out our{" "}
					<span
						className="text-secondary cursor-pointer underline"
						onClick={() => window.open("https://youtu.be/Wp8F8DjfHnk?si=fNz4riCjuACOdrAS&t=95", "_blank")}
					>
						video
					</span>{" "}
					for a step-by-step walkthrough. As a custodial wallet, keep in mind that you&apos;re trusting Wallet
					of Satoshi with your bitcoin.
				</p>
			),
		},
		{
			logo: (
				<img
					src={ALBY_ICON_URL}
					alt="alby wallet"
					className="min-w-8 min-h-8 w-8 h-8 md:min-w-14 md:min-h-14 md:h-14 md:w-14 rounded-full"
				/>
			),
			title: <p className="text-left text-base font-semibold text-white md:text-lg">Alby</p>,
			description: (
				<p className="text-left text-sm text-white/60 md:text-base">
					Alby is a Bitcoin Lightning wallet for the web. Simply download the browser extension and then click
					on t he QR code in Joltz to connect Alby and claim your reward. By default, Alby is custodial, and
					you can find more info and a tutorial on it{" "}
					<span
						className="text-secondary cursor-pointer underline"
						onClick={() => window.open("https://youtu.be/eYlFHTGZhq4?si=4reFnB6Tf3V69oFg", "_blank")}
					>
						here
					</span>
					.
				</p>
			),
		},
		{
			logo: (
				<img
					src={PHOENIX_ICON_URL}
					className="min-w-8 min-h-8 w-8 h-8 md:min-w-14 md:min-h-14 md:h-14 md:w-14 rounded-full"
					alt="phoenix wallet"
				/>
			),
			title: <p className="text-left text-base font-semibold text-white md:text-lg">Phoenix</p>,
			description: (
				<p className="text-left text-sm text-white/60 md:text-base">
					Phoenix is a Bitcoin Lightning wallet for your phone that is non-custodial. By using the latest
					techniques, Phoenix enables you to fully own & control your bitcoin in a way that is also
					user-friendly. While not as easy as Wallet of Satoshi, Phoenix Wallet is an excellent option once
					you&quot;ve gotten your feet wet.
				</p>
			),
		},
	];

	return (
		<div className="rounded-2xl bg-[#191919]">
			<button
				className="flex w-full items-center justify-between rounded-full px-4 py-3 text-lg md:px-6 md:py-4"
				onClick={() => setWalletHelpOpen(!walletHelpOpen)}
			>
				<p className="pr-2 text-left text-sm font-semibold md:text-lg">Not sure which wallet to use?</p>
				<ChevronDownIcon
					className={classNames(
						"h-5 w-5 text-white transition-all duration-300 md:h-7 md:w-7",
						walletHelpOpen ? "rotate-180" : ""
					)}
					strokeWidth={2}
				/>
			</button>
			<div
				className={classNames(
					"max-h-[200px] overflow-y-auto transition-all duration-500 md:max-h-[400px]",
					walletHelpOpen ? "h-0 opacity-0" : "h-auto opacity-100"
				)}
			>
				{WALLET_SELECTION.map((wallet, index) => (
					<div key={`wallet-selection-${index}`} className="flex flex-col gap-8 px-6 py-4 md:p-6">
						<div className="hidden gap-6 md:flex">
							<div>{wallet.logo}</div>
							<div className="flex flex-col gap-2">
								{wallet.title}
								{wallet.description}
							</div>
						</div>
						<div className="flex flex-col gap-2 md:hidden">
							<div className="flex items-center gap-4">
								{wallet.logo}
								{wallet.title}
							</div>
							<div className="">{wallet.description}</div>
						</div>
						<div
							className={classNames(
								"h-0.5 w-full bg-[#484848]",
								index === WALLET_SELECTION.length - 1 ? "hidden" : ""
							)}
						/>
					</div>
				))}
			</div>
		</div>
	);
};
