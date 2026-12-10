// Stable Selectors Lab config. Edit, commit and push to change what the scanner sees on its next scan.
// Query parameters override it in the browser (?seed=, ?off=, ?churn=0, ?swap=1, ?count=, ?device=, ?site-attr=1,
// ?badge=0).
//
// seed      null: a new random seed on every page load (every refresh churns). A string: frozen, reproducible values.
// seedMode  'load' (default), or 'time:<minutes>': one seed per time window, so the desktop and mobile scans of a page
//           usually get the same values (with 'load' they never do, so nothing is found on both devices).
// off       categories to freeze (they keep a constant value): 'hash', 'state', 'ids', 'attrs', 'vue', 'angular', 'wrap',
//           'template' (Shopify template--… / sections--… ids).
// presets   false: don't add <style data-styled> / <style data-emotion>, so the scanner can't detect those frameworks.
// siteAttr  true: every element also gets data-stable-selector="<page>-<n>", a stable attribute of the site's own, to
//           save in the site's stable selector settings. Off by default: the auditor sees it (legacy selectors,
//           snippets), so harness runs with it on aren't comparable to runs without it.
window.LAB_CONFIG = {
  defaults: { seed: null, seedMode: 'load', off: [], presets: true, siteAttr: true },
  pages: {
    // Ambiguity recipe (README): scan 1 seed 'one'; scan 2 seed 'two'; scan 3 seed 'two' + swap true.
    twins: { seed: 'one', swap: false },
    // 'desktop': the device-move button exists only at >= 768px. 'both': it exists on both devices.
    device: { deviceMove: 'desktop' },
    sneaky: { presets: false },
    // A template update: only the Shopify template and section-group ids change between loads.
    shopify: { off: ['hash', 'state', 'ids', 'attrs', 'vue', 'angular', 'wrap'] },
    // Recurring split (AC-3379): same body and seed → one legacy selector on every split page. Scan, then change the
    // seed on all of them (and add split-c): the old pages continue by stable, split-c gets the new legacy selector.
    'split-a': { seed: 'three', siteAttr: false, off: ['state', 'ids', 'attrs', 'wrap'] },
    'split-b': { seed: 'three', siteAttr: false, off: ['state', 'ids', 'attrs', 'wrap'] },
    'split-c': { seed: 'three', siteAttr: false, off: ['state', 'ids', 'attrs', 'wrap'] },
  },
};
