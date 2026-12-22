const DEFAULT_MODE = "toolbar";
const radios = document.querySelectorAll('input[name="uiMode"]');

(async () => {
  const { uiMode = DEFAULT_MODE } = await browser.storage.local.get("uiMode");
  for (const r of radios) r.checked = r.value === uiMode;
})();

for (const r of radios) {
  r.addEventListener("change", async () => {
    if (!r.checked) return;
    await browser.storage.local.set({ uiMode: r.value });
    // The sidebar can stay open on its own (you can toggle it manually via
    // Firefox's sidebar picker, separate from our toolbar button) — so
    // switching to toolbar mode should also close it if it's currently open,
    // rather than leaving a stale panel sitting there.
    if (r.value === "toolbar") {
      const isOpen = await browser.sidebarAction.isOpen({});
      if (isOpen) await browser.sidebarAction.close();
    }
  });
}

// v2.1.0: attachments ZIP toggle. Default must match background.js.
const DEFAULT_DOWNLOAD_ATTACHMENTS = true;
const attachBox = document.getElementById("downloadAttachments");
// Attachments folder name. cleanFolderName() and the default come from
// attachments-folder.js, which background.js uses too.
const folderBox = document.getElementById("attachmentsFolder");
const folderHint = document.getElementById("folderHint");
folderBox.placeholder = DEFAULT_ATTACHMENTS_FOLDER;

function showFolderHint() {
  folderHint.textContent = `Files will be in ${cleanFolderName(folderBox.value)}/ — leave blank for ${DEFAULT_ATTACHMENTS_FOLDER}.`;
}

(async () => {
  const { downloadAttachments = DEFAULT_DOWNLOAD_ATTACHMENTS, attachmentsFolder = DEFAULT_ATTACHMENTS_FOLDER } =
    await browser.storage.local.get(["downloadAttachments", "attachmentsFolder"]);
  attachBox.checked = downloadAttachments;
  folderBox.value = attachmentsFolder;
  folderBox.disabled = !downloadAttachments;
  showFolderHint();
})();

attachBox.addEventListener("change", () => {
  folderBox.disabled = !attachBox.checked;
  browser.storage.local.set({ downloadAttachments: attachBox.checked });
});

// Save on every keystroke, so closing the tab right after typing keeps the
// name; tidy what's shown in the box once you leave it.
folderBox.addEventListener("input", () => {
  showFolderHint();
  browser.storage.local.set({ attachmentsFolder: cleanFolderName(folderBox.value) });
});
folderBox.addEventListener("change", () => {
  folderBox.value = cleanFolderName(folderBox.value);
  showFolderHint();
});
