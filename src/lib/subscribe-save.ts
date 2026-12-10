/** Collections / categories eligible for optional subscribe-and-save. */
export const SUBSCRIBE_SAVE_COLLECTIONS = new Set([
  "Hair Rituals",
  "Radiance Cream Soap",
]);

export const SUBSCRIBE_SAVE_INTERVALS = [
  { id: "30d", label: "Every 30 days", days: 30 },
  { id: "45d", label: "Every 45 days", days: 45 },
  { id: "60d", label: "Every 60 days", days: 60 },
] as const;

export type SubscribeIntervalId =
  (typeof SUBSCRIBE_SAVE_INTERVALS)[number]["id"];

export function supportsSubscribeSave(collection?: string | null): boolean {
  if (!collection) return false;
  return SUBSCRIBE_SAVE_COLLECTIONS.has(collection);
}
