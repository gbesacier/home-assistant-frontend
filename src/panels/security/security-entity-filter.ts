import type { HassEntities, HassEntity } from "home-assistant-js-websocket";
import {
  findFilteredEntities,
  generateEntityFilter,
  type EntityFilter,
  type EntityFilterSources,
} from "../../common/entity/entity_filter";
import type { HomeAssistant, HomeAssistantRegistries } from "../../types";

export const securityEntityFilters: EntityFilter[] = [
  { domain: "camera", entity_category: "none" },
  { domain: "alarm_control_panel", entity_category: "none" },
  { domain: "lock", entity_category: "none" },
  {
    domain: "cover",
    device_class: ["door", "garage", "gate", "window"],
    entity_category: "none",
  },
  {
    domain: "binary_sensor",
    device_class: [
      "lock",
      "door",
      "window",
      "garage_door",
      "opening",
      "carbon_monoxide",
      "gas",
      "glass_break",
      "moisture",
      "safety",
      "smoke",
      "tamper",
    ],
    entity_category: "none",
  },
  {
    domain: "binary_sensor",
    device_class: ["tamper"],
    entity_category: "diagnostic",
  },
];

export const findSecurityEntities = (sources: EntityFilterSources): string[] =>
  findFilteredEntities(sources, securityEntityFilters);

export const isSecurityPanelEntity = (
  states: HomeAssistant["states"],
  entities: HomeAssistant["entities"],
  devices: HomeAssistant["devices"],
  areas: HomeAssistant["areas"],
  floors: HomeAssistant["floors"],
  stateObj: HassEntity
): boolean =>
  securityEntityFilters.some((filter) =>
    generateEntityFilter(
      states,
      entities,
      devices,
      areas,
      floors,
      filter
    )(stateObj.entity_id)
  );

export const createSecurityEntityFilter =
  (
    getStates: () => HassEntities | null | undefined,
    getRegistries: () => HomeAssistantRegistries | null | undefined
  ) =>
  (entity: HassEntity): boolean => {
    const states = getStates();
    const registries = getRegistries();
    return states && registries
      ? isSecurityPanelEntity(
          states,
          registries.entities,
          registries.devices,
          registries.areas,
          registries.floors,
          entity
        )
      : false;
  };
