import { COUNTRY_CA, COUNTRY_US } from "../constants";

export const getCountryEmoji = (countryCode: string) => {
	switch (countryCode) {
		case COUNTRY_CA:
			return "🇨🇦";
		case COUNTRY_US:
			return "🇺🇸";
		default:
			return "";
	}
};
