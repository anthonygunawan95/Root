import { COUNTRY_CA, COUNTRY_US } from "../constants";

export const getCurrency = (countryCode: string) => {
	switch (countryCode) {
		case COUNTRY_CA:
			return "cad";
		case COUNTRY_US:
			return "usd";
		default:
			return "usd";
	}
};
