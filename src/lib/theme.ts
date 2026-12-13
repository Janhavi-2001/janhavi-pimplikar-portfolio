export type Theme = "light" | "dark";

export function nextTheme(theme: Theme): Theme {
  return theme === "light" ? "dark" : "light";
}