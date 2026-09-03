import type { EntityFilter } from "../../../../../common/entity/entity_filter";
import type { LocalizeFunc } from "../../../../../common/translations/localize";

export type HomeSummary =
  | "alerts"
  | "light"
  | "climate"
  | "security"
  | "media_players"
  | "maintenance"
  | "energy"
  | "persons";

export const HOME_SUMMARIES_ICONS: Record<HomeSummary, string> = {
  alerts: "mdi:alarm-plus",
  light: "mdi:lightbulb-group",
  climate: "mdi:thermometer",
  security: "mdi:shield-home",
  media_players: "mdi:play-network",
  maintenance: "mdi:wrench",
  energy: "mdi:lightning-bolt",
  persons: "mdi:home-account",
};

export const HOME_SUMMARIES_COLORS: Record<HomeSummary, string> = {
  alerts: "red",
  light: "var(--state-light-active-color)",
  climate: "var(--state-climate-active-color)",
  security: "var(--state-lock-active-color)",
  media_players: "var(--state-media_player-active-color)",
  maintenance: "var(--state-sensor-active-color)",
  energy: "var(--state-sensor-active-color)",
  persons: "var(--state-person-active-color)",
};

// Filters are used by the summary card to collect entities per domain.
export const HOME_SUMMARIES_FILTERS: Record<HomeSummary, EntityFilter[]> = {
  alerts: [],
  light: [{ domain: "light" }],
  climate: [],
  security: [{ domain: ["lock", "alarm_control_panel"] }],
  media_players: [{ domain: "media_player" }],
  maintenance: [
    {
      domain: "sensor",
      device_class: ["battery"],
    },
    {
      domain: "binary_sensor",
      device_class: ["battery"],
    },
  ],
  energy: [],
  persons: [{ domain: "person" }],
};

const HOME_SUMMARY_LABELS: Record<HomeSummary, string> = {
  alerts: "Alerts",
  light: "Lights",
  climate: "Climate",
  security: "Security",
  media_players: "Media players",
  maintenance: "Maintenance",
  energy: "Today's energy",
  persons: "Presence",
};

export const getSummaryLabel = (
  localize: LocalizeFunc,
  summary: HomeSummary
): string => {
  switch (summary) {
    case "light":
      return (
        localize("ui.panel.lovelace.strategy.areas.groups.lights") ||
        HOME_SUMMARY_LABELS.light
      );
    case "climate":
      return (
        localize("ui.panel.lovelace.strategy.areas.groups.climate") ||
        HOME_SUMMARY_LABELS.climate
      );
    case "security":
      return (
        localize("ui.panel.lovelace.strategy.areas.groups.security") ||
        HOME_SUMMARY_LABELS.security
      );
    case "media_players":
      return (
        localize("ui.panel.lovelace.strategy.home.summary_list.media_players") ||
        HOME_SUMMARY_LABELS.media_players
      );
    case "maintenance":
      return (
        localize("ui.panel.lovelace.strategy.home.summary_list.maintenance") ||
        HOME_SUMMARY_LABELS.maintenance
      );
    case "energy":
      return (
        localize("ui.panel.lovelace.strategy.home.summary_list.energy") ||
        HOME_SUMMARY_LABELS.energy
      );
    case "persons":
      return (
        localize("ui.panel.lovelace.strategy.home.summary_list.persons") ||
        HOME_SUMMARY_LABELS.persons
      );
    default:
      return HOME_SUMMARY_LABELS[summary];
  }
};
