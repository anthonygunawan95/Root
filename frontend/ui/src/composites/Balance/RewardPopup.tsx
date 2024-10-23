import React, { Fragment, useState, useEffect } from "react";
import { ChevronDownIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { WalletHelp } from "./WalletHelp";
import { classNames, formatUSD, isMobileSafari } from "../../utility";
import { Loading, Input, Dialog, DialogContent, Button } from "../../primitives";
import { WithdrawalInput } from "../Input/WithdrawalInput";

interface Props {
	open: boolean;
	onClose: () => void;
	rewardAmount: {
		sats: number;
		USD: number;
		onHold: number;
		onHoldUSD: number;
	};
	withdrawalAmount: number;
	setWithdrawalAmount: (amount: number) => void;
	onSubmit: () => void;
	withdrawalLoading: boolean;
}
const RewardPopup = (props: Props) => {
	const { open, onClose, rewardAmount, withdrawalAmount, setWithdrawalAmount, onSubmit, withdrawalLoading } = props;

	const [height, setHeight] = useState(isMobileSafari ? "95vh" : "100vh");
	const [error, setError] = useState<string | null>(null);
	const totalSats = rewardAmount.sats + rewardAmount.onHold;
	const totalUSD = rewardAmount.USD + rewardAmount.onHoldUSD;

	useEffect(() => {
		if (withdrawalAmount > rewardAmount.sats) {
			setError("Withdrawal amount can not exceed balance.");
		} else {
			setError(null);
		}
	}, [withdrawalAmount, rewardAmount.sats]);
	const buttonDisabled = error !== null || Number(withdrawalAmount) === 0 || withdrawalLoading;

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="max-h-[90vh] border-secondary border-2 rounded-xl bg-black p-8 overflow-y-auto md:max-w-2xl max-md:w-full max-md:max-w-[95vw]">
				<div className="mt-3 flex flex-col justify-between text-center sm:mt-5">
					<h2 className="mb-8 text-2xl font-semibold text-white md:text-4xl">Withdraw Reward</h2>
					<div className="mb-5 text-white">
						<p className="mb-0.5 text-white">
							You have rewards of <span className="font-bold">{totalSats.toLocaleString()}</span> sats (={" "}
							{formatUSD(totalUSD)}).
						</p>
						{rewardAmount.onHold > 0 && (
							<p>
								Currently you have{" "}
								<span className="font-bold">{rewardAmount.onHold?.toLocaleString() || 0}</span> sats (={" "}
								{formatUSD(rewardAmount.onHoldUSD)}) on hold.
							</p>
						)}
						<p>
							You can withdraw up to{" "}
							<span className="font-bold">{rewardAmount.sats?.toLocaleString() || 0}</span> sats (={" "}
							{formatUSD(rewardAmount.USD)}) or enter custom amount.
						</p>
					</div>
					<div className="mb-8 flex flex-col items-center justify-center md:mb-16 gap-6">
						<WithdrawalInput
							id="withdrawal-amount-input"
							value={withdrawalAmount}
							onChange={(e) => setWithdrawalAmount(Number(e.target.value))}
							name="reward-amount"
							maxAmount={rewardAmount.sats}
							minAmount={0}
							onSetMax={() => setWithdrawalAmount(rewardAmount.sats)}
							placeholder="Enter withdrawal amount (sats)"
							onFocus={() => {
								if (isMobileSafari) {
									setHeight(`${window.innerHeight / 1.5}px`);
								}
							}}
							onBlur={() => {
								if (isMobileSafari) {
									setHeight("95vh");
								}
							}}
						/>
						<Button
							variant="secondary"
							onClick={onSubmit}
							disabled={buttonDisabled}
							width="full"
							size="xl"
							className="rounded-full max-w-[400px]"
						>
							{withdrawalLoading ? <Loading /> : <p className="text-base">Withdraw Reward</p>}
						</Button>
					</div>
					<div>
						<WalletHelp />
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
};

export default RewardPopup;
