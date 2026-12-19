/** Global UI events so any component can open the overlays. */
export const OPEN_COMMAND_MENU = "gh:open-command-menu";

export function openCommandMenu() {
  window.dispatchEvent(new CustomEvent(OPEN_COMMAND_MENU));
}

/** The recruiter view is driven by the URL hash so it can be linked to directly. */
export const RECRUITER_HASH = "#recruiter";

export function openRecruiterView() {
  if (window.location.hash === RECRUITER_HASH) {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = RECRUITER_HASH;
  }
}
