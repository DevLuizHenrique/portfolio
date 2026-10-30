export const OPEN_PALETTE_EVENT = "lhos:open-palette";

export function openPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
}
