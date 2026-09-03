import type { Connection } from "home-assistant-js-websocket";
import { createCollection } from "home-assistant-js-websocket";
import type { Panels } from "../types";

const REMOVED_BUILT_IN_PANELS = new Set([
  "home",
  "light",
  "security",
  "climate",
]);

const filterPanels = (panels: Panels): Panels =>
  Object.fromEntries(
    Object.entries(panels).filter(
      ([urlPath]) => !REMOVED_BUILT_IN_PANELS.has(urlPath)
    )
  );

const fetchPanels = async (conn): Promise<Panels> => {
  const panels = await conn.sendMessagePromise<Panels>({
    type: "get_panels",
  });
  return filterPanels(panels);
};

const subscribeUpdates = (conn, store) =>
  conn.subscribeEvents(
    () => fetchPanels(conn).then((panels) => store.setState(panels, true)),
    "panels_updated"
  );

export const subscribePanels = (
  conn: Connection,
  onChange: (panels: Panels) => void
) =>
  createCollection<Panels>(
    "_pnl",
    fetchPanels,
    subscribeUpdates,
    conn,
    onChange
  );
