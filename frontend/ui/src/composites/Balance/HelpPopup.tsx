import QRCode from "react-qr-code";
import { isMobileSafari } from "../../utility";
import { Dialog, DialogContent } from "../../primitives";

interface Props {
	open: boolean;
	onClose: () => void;
	invoice: string;
}
const HelpPopup = (props: Props) => {
	const { open, onClose, invoice } = props;
	const height = isMobileSafari ? "95vh" : "100vh";

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="max-h-[90vh] border-secondary border-2 rounded-xl bg-black p-8 overflow-y-auto md:max-w-2xl max-md:w-full max-md:max-w-[95vw]">
				<div className="mt-3 flex flex-col justify-between text-center sm:mt-5">
					<h2 className="text-2xl font-semibold text-white md:text-4xl">Claim Reward</h2>
					<a href={`lightning:${invoice}`}>
						<div className="my-6 flex items-center justify-center">
							<div className="p-6 bg-white">
								<QRCode size={200} value={invoice} />
							</div>
						</div>
					</a>
					<div className="mb-4">
						<p className="text-white">
							You can scan this QR code with a Lightning Wallet to withdraw your Bitcoin or you can click
							to open it in your wallet. We have a few Lightning Wallets we prefer such as Muun, Wallet Of
							Satoshi & Breez.
						</p>
					</div>
					<div className="flex">
						<button
							type="submit"
							className="flex w-full justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
							onClick={onClose}
						>
							Close
						</button>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
};

export default HelpPopup;
