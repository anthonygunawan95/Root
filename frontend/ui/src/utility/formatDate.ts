import { format } from "date-fns";

export const formatStartDate = (date?: Date) => {
  return `${format(date || new Date(), "yyyy-MM-dd")}T00:00:00.000Z`;
};

export const formatEndDate = (date?: Date) => {
  return `${format(date || new Date(), "yyyy-MM-dd")}T23:59:59.000Z`;
};

export const formatDate = (date: Date) => {
  if (!date) return "";
  var formattedDate = "";
  if (date.toString().includes("T")) {
    formattedDate = date.toString().split("T")[0];
  }
  return `${format(formattedDate, "yyyy-MM-dd")}T00:00:00`;
};

export const formatDateDDMMYYYY = (
  date: Date,
  _format: string = "dd/MM/yyyy"
) => {
  if (!date) return "";
  return format(date, _format);
};
