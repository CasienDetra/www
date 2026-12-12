export interface ThemeDef {
  id: string;
  label: string;
  dark: boolean;
}

export const themes: ThemeDef[] = [
  { id: "paper", label: "Paper", dark: false },
  { id: "ink", label: "Ink", dark: true },
];

export const defaultTheme = "paper";

/**
 * One-time migration map: every pre-two-theme id (including the older
 * legacy keys "dark"/"light") resolves to a current id, so a stored value
 * from before the trim keeps working instead of falling back to default.
 */
export const themeMap: Record<string, string> = {
  paper: "paper",
  ink: "ink",
  light: "paper",
  dark: "ink",
  "oled-dark": "ink",
  "gruvbox-dark": "ink",
  "catppuccin-mocha": "ink",
  "solarized-dark": "ink",
  "gruvbox-light": "paper",
  "catppuccin-latte": "paper",
  "solarized-light": "paper",
};

export function applyTheme(theme: ThemeDef): void {
  document.documentElement.classList.toggle("dark", theme.dark);
  document.documentElement.dataset.theme = theme.id;
}
