// The attachments folder name, shared by background.js and options.html so
// both always agree on the default and on what counts as a valid name.

const DEFAULT_ATTACHMENTS_FOLDER = "_attachments";

// One folder name, not a path. Removes characters that Windows, Android or
// ZIP tools reject, plus the trailing dots and spaces Windows drops.
// Blank, or nothing usable left, falls back to the default.
function cleanFolderName(raw) {
  const name = String(raw ?? "")
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
    .trim()
    .replace(/[. ]+$/, "");
  return name || DEFAULT_ATTACHMENTS_FOLDER;
}

// The same name as written in a Markdown link. "@" is legal there, so it
// stays readable (@attachments/…, not %40attachments/…).
function folderLinkPath(folder) {
  return encodeURIComponent(folder)
    .replace(/%40/g, "@")
    .replace(/\(/g, "%28")
    .replace(/\)/g, "%29");
}
