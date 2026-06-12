const $ = (id) => document.getElementById(id);

async function activeTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

function siteKey(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return "default";
  }
}

async function apply(tab, state) {
  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (enabled, brightness, contrast) => {
      const ID = "__dark_mode_toggle_style";
      document.getElementById(ID)?.remove();
      if (!enabled) return;
      const s = document.createElement("style");
      s.id = ID;
      s.textContent = `html{filter:invert(1) hue-rotate(180deg) brightness(${brightness}) contrast(${contrast});background:#fff}img,video,picture,canvas,iframe,[style*="background-image"]{filter:invert(1) hue-rotate(180deg)}`;
      document.documentElement.appendChild(s);
    },
    args: [state.enabled, state.brightness, state.contrast],
  });
}

async function init() {
  const tab = await activeTab();
  const key = siteKey(tab.url);
  $("site").textContent = key;

  const stored = (await chrome.storage.local.get(key))[key] || {
    enabled: false,
    brightness: 1,
    contrast: 0.95,
  };

  $("toggle").checked = stored.enabled;
  $("brightness").value = stored.brightness;
  $("contrast").value = stored.contrast;
  $("bVal").textContent = (+stored.brightness).toFixed(2);
  $("cVal").textContent = (+stored.contrast).toFixed(2);

  async function save() {
    const state = {
      enabled: $("toggle").checked,
      brightness: +$("brightness").value,
      contrast: +$("contrast").value,
    };
    $("bVal").textContent = state.brightness.toFixed(2);
    $("cVal").textContent = state.contrast.toFixed(2);
    await chrome.storage.local.set({ [key]: state });
    await apply(tab, state);
  }

  ["toggle", "brightness", "contrast"].forEach((id) =>
    $(id).addEventListener("input", save)
  );
}

init();
