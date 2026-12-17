import { COLOR_THEME_KEY, DEFAULT_COLOR_THEME, colorThemes } from "./themes";

/**
 * Runs before first paint (server-rendered inline script) so the saved color
 * theme is applied with zero flash. Mode (light/dark) is handled by next-themes.
 */
export function ColorThemeScript() {
  const ids = JSON.stringify(colorThemes.map((t) => t.id));
  const code = `(function(){try{var ids=${ids};var s=localStorage.getItem(${JSON.stringify(
    COLOR_THEME_KEY,
  )});document.documentElement.dataset.theme=ids.indexOf(s)>-1?s:${JSON.stringify(
    DEFAULT_COLOR_THEME,
  )};}catch(e){document.documentElement.dataset.theme=${JSON.stringify(DEFAULT_COLOR_THEME)};}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
