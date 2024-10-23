import { Button, Input, InputProps } from "../../primitives";

interface WithdrawalInputProps extends InputProps {
	maxAmount: number;
	minAmount: number;
	onSetMax: () => void;
}

export const WithdrawalInput: React.FC<WithdrawalInputProps> = ({ ...inputProps }) => {
	return (
		<div className="rounded-full border-2 border-secondary flex items-center bg-background text-white p-0.5 w-full max-w-[400px]">
			<div className="pl-4" style={{ paddingLeft: "16px" }}>
				<p className="font-semibold">Sats</p>
			</div>
			<div className="w-full">
				<Input
					{...inputProps}
					variant="text"
					className="bg-transparent h-full w-full rounded-none text-white text-base md:text-lg font-semibold"
				/>
			</div>
			<div>
				<Button variant="circle" className="bg-secondary font-semibold h-12 w-12" onClick={inputProps.onSetMax}>
					MAX
				</Button>
			</div>
		</div>
	);
};
