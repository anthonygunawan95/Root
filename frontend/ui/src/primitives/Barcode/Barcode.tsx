import React, { useEffect, useRef } from "react";
import JsBarcode from "jsbarcode";

interface BarcodeProps {
	value: string;
	format?: string;
}

export const Barcode: React.FC<BarcodeProps> = ({ value, format = "CODE128" }) => {
	const barcodeRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		if (barcodeRef.current) {
			JsBarcode(barcodeRef.current, value, {
				format: format,
				displayValue: false,
			});
		}
	}, [value]);

	return <canvas ref={barcodeRef} className="w-full" />;
};
