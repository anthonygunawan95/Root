import { SelectItem } from "@setia/ui";
import { SelectContent } from "@setia/ui";
import { SelectTrigger } from "@setia/ui";
import { Select } from "@setia/ui";
import { MultiSelect } from "@setia/ui";
import { useEffect, useState } from "react";

interface Props {
  days: string[];
  setDays: (days: string[]) => void;
  duration: string;
  setDuration: (duration: string) => void;
  from: string;
  setFrom: (from: string) => void;
  to: string;
  setTo: (to: string) => void;
  fromOptions: string[];
  toOptions: string[];
  durations: string[];
  loading: boolean;
  error: {
    days?: string;
    duration?: string;
    from?: string;
    to?: string;
  };
}

export const AddCalendarProductForm = (props: Props) => {
  const {
    days,
    setDays,
    duration,
    setDuration,
    from,
    setFrom,
    to,
    setTo,
    fromOptions,
    toOptions,
    durations,
    loading,
    error,
  } = props;
  const renderDuration = (duration: string) => {
    switch (duration) {
      case "15m":
        return "15 minutes";
      case "30m":
        return "30 minutes";
      case "1h":
        return "1 hour";
      default:
        return "30 minutes";
    }
  };

  return (
    <>
      <div className="col-span-2 w-full">
        <p className="text-lg font-bold">Your availability</p>
      </div>
      <div className="col-span-2 w-full">
        <p className="text-base mb-1">Day of the week</p>
        <MultiSelect
          options={[
            { label: "Monday", value: "MO" },
            { label: "Tuesday", value: "TU" },
            { label: "Wednesday", value: "WE" },
            { label: "Thursday", value: "TH" },
            { label: "Friday", value: "FR" },
            { label: "Saturday", value: "SA" },
            { label: "Sunday", value: "SU" },
          ]}
          value={days}
          onChange={(value) => {
            console.log("set days: ", value);
            setDays(value);
          }}
          placeholder="Select days of the week"
          size="lg"
          className={error.days ? "border-red-500" : ""}
        />
        {error.days && <p className="text-red-500 text-sm">{error.days}</p>}
      </div>
      <div className="col-span-2">
        <p className="text-base mb-1">Duration</p>
        <Select
          value={duration}
          onValueChange={setDuration}
          size="lg"
          width="full"
          disabled={loading}
        >
          <SelectTrigger className={error.duration ? "border-red-500" : ""}>
            {renderDuration(duration)}
          </SelectTrigger>
          <SelectContent>
            {durations.map((duration) => (
              <SelectItem key={duration} value={duration}>
                {renderDuration(duration)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {error.duration && (
          <p className="text-red-500 text-sm">{error.duration}</p>
        )}
      </div>
      <div>
        <p className="text-base mb-1">From</p>
        <Select
          value={from}
          onValueChange={setFrom}
          size="lg"
          width="full"
          disabled={loading}
        >
          <SelectTrigger className={error.from ? "border-red-500" : ""}>
            {from}
          </SelectTrigger>
          <SelectContent>
            {fromOptions.map((from) => (
              <SelectItem key={from} value={from}>
                {from}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {error.from && <p className="text-red-500 text-sm">{error.from}</p>}
      </div>
      <div>
        <p className="text-base mb-1">To</p>
        <Select
          value={to}
          onValueChange={setTo}
          size="lg"
          width="full"
          disabled={loading}
        >
          <SelectTrigger className={error.to ? "border-red-500" : ""}>
            {to}
          </SelectTrigger>
          <SelectContent>
            {toOptions.map((to) => (
              <SelectItem key={to} value={to}>
                {to}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {error.to && <p className="text-red-500 text-sm">{error.to}</p>}
      </div>
    </>
  );
};
