import React, { useState, useEffect, useRef } from "react";
import ReactTooltip from "react-tooltip";
import { ArrowUpIcon } from "@heroicons/react/24/outline";
import HelpPopup from "./HelpPopup";
import RewardPopup from "./RewardPopup";

interface Props {
	balance: {
		sats: number;
		USD: number;
		onHold: number;
		onHoldUSD: number;
	};
	showWithdrawal: boolean;
	setShowWithdrawal: (show: boolean) => void;
	withdrawalAmount: number;
	setWithdrawalAmount: (amount: number) => void;
	showInstruction: boolean;
	setShowInstruction: (show: boolean) => void;
	invoice: string;
	handleWithdrawal: () => void;
	withdrawalLoading: boolean;
	hideUSD?: boolean;
}

export const Balance = (props: Props) => {
	const {
		balance,
		showWithdrawal,
		setShowWithdrawal,
		withdrawalAmount,
		setWithdrawalAmount,
		showInstruction,
		setShowInstruction,
		invoice,
		handleWithdrawal,
		withdrawalLoading,
		hideUSD = false,
	} = props;

	const formatter = new Intl.NumberFormat("en-US", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	});
	const tooltip = useRef(null);

	useEffect(() => {
		if (balance?.sats > 0 && tooltip?.current) {
			ReactTooltip.show(tooltip?.current);
		}
	}, [balance, tooltip]);

	const [formattedBalance, setFormattedBalance] = useState("");
	const [showSymbol, setShowSymbol] = useState(true);
	const [showWithdrawText, setShowWithdrawText] = useState(true);

	useEffect(() => {
		const update = () => {
			let formatted = "";
			let totalSats = balance.sats ? balance.sats + balance.onHold : 0;
			let totalUSD = balance.USD ? balance.USD + balance.onHoldUSD : 0;

			if (window.innerWidth >= 425 || totalSats < 1000) {
				formatted = totalSats.toLocaleString("en-us");
			} else {
				formatted = `${(totalSats / 1000).toFixed(1)}k`;
			}

			formatted += " sats";

			if (window.innerWidth > 340) {
				if (!hideUSD) {
					formatted += ` / $${formatter.format(totalUSD)}`;
				}
			}

			if (window.innerWidth <= 361) {
				setShowSymbol(false);
				formatted += " >";
			} else {
				setShowSymbol(true);
			}

			if (window.innerWidth <= 500) {
				setShowWithdrawText(false);
			} else {
				setShowWithdrawText(true);
			}

			if (window.innerWidth >= 400 && !hideUSD) {
				formatted += " USD";
			}

			setFormattedBalance(formatted);
		};

		window.addEventListener("resize", update);
		update();

		return () => window.removeEventListener("resize", update);
	}, [balance, hideUSD]);

	return (
		<div className="w-50 justify-center">
			<div
				className="w-100 flex flex-col items-center justify-center group min-w-[95px]"
				data-tip
				data-for="tooltip"
				ref={tooltip}
			>
				<div
					className="rounded-full border-2 border-secondary duration-300 group-hover:scale-[0.97] cursor-pointer flex items-center bg-black p-1 pl-2 sm:pl-4"
					onClick={() => {
						setShowWithdrawal(true);
					}}
				>
					<p className="my-0 whitespace-nowrap px-2 py-2 text-base font-semibold text-white no-underline">
						{formattedBalance}
					</p>

					{showSymbol && (
						<div className="flex items-center gap-1 rounded-full px-3 py-3 sm:ml-4 sm:px-4 bg-primary-400">
							{showWithdrawText && <p className="text-sm font-semibold text-white">Withdraw</p>}
							<ArrowUpIcon className="h-4 w-4 rotate-45 text-white sm:h-5 sm:w-5" strokeWidth={2} />
						</div>
					)}
				</div>
			</div>

			<ReactTooltip id="tooltip" aria-haspopup="true" effect="solid" className="bg-primary-900" place="bottom">
				Click to Claim
			</ReactTooltip>

			<RewardPopup
				open={showWithdrawal}
				onClose={() => {
					setShowWithdrawal(false);
				}}
				rewardAmount={balance}
				withdrawalAmount={withdrawalAmount}
				setWithdrawalAmount={setWithdrawalAmount}
				onSubmit={handleWithdrawal}
				withdrawalLoading={withdrawalLoading}
			/>

			<HelpPopup
				open={showInstruction}
				onClose={() => {
					setShowInstruction(false);
				}}
				invoice={invoice}
			/>
		</div>
	);
};
