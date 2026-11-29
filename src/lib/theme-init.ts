export const THEME_STORAGE_KEY = "about-me-theme";

/**
 * Inlined into <head> so a stored theme is applied before first paint and
 * never flashes. Without a stored choice the CSS follows prefers-color-scheme.
 */
export const themeInitScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;
