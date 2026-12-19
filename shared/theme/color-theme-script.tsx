import {
  COLOR_THEME_KEY,
  DEFAULT_COLOR_THEME,
  DEFAULT_RADIUS_SCALE,
  DEFAULT_SURFACE_STYLE,
  GRAIN_KEY,
  RADIUS_THEME_KEY,
  SURFACE_THEME_KEY,
  colorThemes,
  radiusScales,
  surfaceStyles,
} from "./themes";

/**
 * Runs before first paint (server-rendered inline script) so color,
 * surface, radius, and film-grain preferences apply with zero flash.
 */
export function ColorThemeScript() {
  const themeIds = JSON.stringify(colorThemes.map((t) => t.id));
  const surfaceIds = JSON.stringify(surfaceStyles.map((s) => s.id));
  const radiusIds = JSON.stringify(radiusScales.map((r) => r.id));

  const code = `(function(){
    var d=document.documentElement.dataset;
    function pick(k,list,def){try{var v=localStorage.getItem(k);return list.indexOf(v)>-1?v:def;}catch(e){return def;}}
    d.theme=pick(${JSON.stringify(COLOR_THEME_KEY)},${themeIds},${JSON.stringify(DEFAULT_COLOR_THEME)});
    d.surface=pick(${JSON.stringify(SURFACE_THEME_KEY)},${surfaceIds},${JSON.stringify(DEFAULT_SURFACE_STYLE)});
    d.radius=pick(${JSON.stringify(RADIUS_THEME_KEY)},${radiusIds},${JSON.stringify(DEFAULT_RADIUS_SCALE)});
    d.grain=pick(${JSON.stringify(GRAIN_KEY)},["on","off"],"on");
  })();`;

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
