import { format } from "date-fns";

export const formatStartDate = (date?: Date) => {
	return `${format(date || new Date(), "yyyy-MM-dd")}T00:00:00.000Z`;
};

export const formatEndDate = (date?: Date) => {
	return `${format(date || new Date(), "yyyy-MM-dd")}T23:59:59.000Z`;
};
