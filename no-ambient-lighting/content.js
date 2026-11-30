// Toggles the CSS rule in content.css via an attribute on <html>.
// Enabled by default; the popup stores the user's choice in chrome.storage.

const ATTR = "data-no-cinema";

function apply(enabled) {
  document.documentElement.setAttribute(ATTR, enabled ? "on" : "off");
}

// Default to on immediately so there is no flash of the glow while storage loads.
apply(true);

chrome.storage.sync.get({ enabled: true }, ({ enabled }) => apply(enabled));

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "sync" && changes.enabled) apply(changes.enabled.newValue);
});
