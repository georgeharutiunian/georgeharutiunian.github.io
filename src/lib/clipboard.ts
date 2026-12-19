import { track } from "./analytics";
import { toast } from "./toast";

export async function copyEmail(email: string) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(email);
    ok = true;
  } catch {
    // Fallback for older browsers / insecure contexts
    try {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand("copy");
      ta.remove();
    } catch {
      ok = false;
    }
  }
  if (ok) {
    toast(`Copied: ${email}`);
    track("email-copy");
  } else {
    toast(`Couldn't copy. My email is ${email}`, 4000);
  }
  return ok;
}
