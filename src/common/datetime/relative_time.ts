import memoizeOne from "memoize-one";
import type { FrontendLocaleData } from "../../data/translation";
import { selectUnit } from "../util/select-unit";

const formatRelTimeMem = memoizeOne(
  (locale: FrontendLocaleData, style: Intl.RelativeTimeFormatStyle) =>
    new Intl.RelativeTimeFormat(locale.language, { numeric: "auto", style })
);

export const relativeTime = (
  from: Date,
  locale: FrontendLocaleData,
  to?: Date,
  includeTense = true,
  style: Intl.RelativeTimeFormatStyle = "long"
): string => {
  const diff = selectUnit(from, to, locale);
  if (includeTense) {
    return formatRelTimeMem(locale, style).format(diff.value, diff.unit);
  }
  return Intl.NumberFormat(locale.language, {
    style: "unit",
    unit: diff.unit,
    unitDisplay: style,
  }).format(Math.abs(diff.value));
};

const formatUnitMem = memoizeOne(
  (
    locale: FrontendLocaleData,
    unit: Intl.NumberFormatOptions["unit"],
    unitDisplay: "narrow" | "long",
    decimals: number
  ) =>
    new Intl.NumberFormat(locale.language, {
      style: "unit",
      unit,
      unitDisplay,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
);

/**
 * Format an elapsed duration with its two most significant units,
 * e.g. "9.5s", "42s", "5m 3s", "3h 20m", "2 days 4 hours",
 * "3 weeks 2 days", "4 months 12 days".
 */
export const formatElapsedTime = (
  milliseconds: number,
  locale: FrontendLocaleData
): string => {
  const format = (
    value: number,
    unit: Intl.NumberFormatOptions["unit"],
    unitDisplay: "narrow" | "long" = "narrow",
    decimals = 0
  ) => formatUnitMem(locale, unit, unitDisplay, decimals).format(value);

  const totalSeconds = Math.max(milliseconds, 0) / 1000;

  if (totalSeconds < 10) {
    return format(Math.floor(totalSeconds * 10) / 10, "second", "narrow", 1);
  }
  if (totalSeconds < 60) {
    return format(Math.floor(totalSeconds), "second");
  }
  const totalMinutes = Math.floor(totalSeconds / 60);
  if (totalMinutes < 60) {
    return `${format(totalMinutes, "minute")} ${format(
      Math.floor(totalSeconds % 60),
      "second"
    )}`;
  }
  const totalHours = Math.floor(totalMinutes / 60);
  if (totalHours < 24) {
    return `${format(totalHours, "hour")} ${format(totalMinutes % 60, "minute")}`;
  }
  const totalDays = Math.floor(totalHours / 24);
  if (totalDays < 7) {
    return `${format(totalDays, "day", "long")} ${format(totalHours % 24, "hour", "long")}`;
  }
  if (totalDays < 35) {
    return `${format(Math.floor(totalDays / 7), "week", "long")} ${format(totalDays % 7, "day", "long")}`;
  }
  return `${format(Math.floor(totalDays / 30), "month", "long")} ${format(totalDays % 30, "day", "long")}`;
};
