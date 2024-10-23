import { COUNTRY_CA, COUNTRY_US } from "../constants";

export const getCountryName = (countryCode: string) => {
	switch (countryCode) {
		case COUNTRY_CA:
			return "Canada";
		case COUNTRY_US:
			return "United States";
		default:
			return "Unknown";
	}
};
