export type ViewKey =
  | "overview"
  | "tickets"
  | "my-tickets"
  | "query"
  | "categories"
  | "analytics"
  | "insights"
  | "settings";

export type NavigationItem = {
  id: ViewKey;
  label: string;
  shortLabel?: string;
};
