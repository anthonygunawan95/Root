interface RRuleComponents {
  freq: string | null;
  byDay: string[] | null;
  byHour: number[] | null;
  byMinute: number[] | null;
}

export const parseRRule = (rrule: string): RRuleComponents => {
  // Initialize with null values
  const components: RRuleComponents = {
    freq: null,
    byDay: null,
    byHour: null,
    byMinute: null,
  };

  // Split the RRULE into components
  const parts = rrule.split(";");

  parts.forEach((part) => {
    if (part.startsWith("FREQ=")) {
      components.freq = part.replace("FREQ=", "");
    } else if (part.startsWith("BYDAY=")) {
      components.byDay = part.replace("BYDAY=", "").split(",");
    } else if (part.startsWith("BYHOUR=")) {
      components.byHour = part
        .replace("BYHOUR=", "")
        .split(",")
        .map((h) => parseInt(h, 10));
    } else if (part.startsWith("BYMINUTE=")) {
      components.byMinute = part
        .replace("BYMINUTE=", "")
        .split(",")
        .map((m) => parseInt(m, 10));
    }
  });

  return components;
};
