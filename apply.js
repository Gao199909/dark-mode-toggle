// Injected into the page. Applies or removes a CSS filter-based dark mode.
((enabled, brightness, contrast) => {
  const ID = "__dark_mode_toggle_style";
  document.getElementById(ID)?.remove();
  if (!enabled) return;
  const style = document.createElement("style");
  style.id = ID;
  // invert + hue-rotate keeps colors readable; re-invert media so images look normal.
  style.textContent = `
    html { filter: invert(1) hue-rotate(180deg) brightness(${brightness}) contrast(${contrast}); background: #fff; }
    img, video, picture, canvas, [style*="background-image"], iframe {
      filter: invert(1) hue-rotate(180deg);
    }`;
  document.documentElement.appendChild(style);
})(/*INJECT_ARGS*/);
