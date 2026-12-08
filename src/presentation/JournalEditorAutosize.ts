import type { Component } from "obsidian";
import { attachTextareaAutosize } from "./TextareaAutosize";

export function attachJournalEditorAutosize(editor: HTMLTextAreaElement, scope: Component): void {
  const ownerWindow = editor.ownerDocument.defaultView;
  if (ownerWindow === null) return;

  const resizeFallback = ownerWindow.CSS.supports("field-sizing", "content")
    ? undefined
    : attachTextareaAutosize(editor, scope, "--homepage-journal-editor-height");

  const syncOverflow = (): void => {
    // The native grip writes an inline height. Use it as the new limit for autosizing.
    const manualHeight = editor.style.height;
    if (manualHeight !== "") {
      editor.setCssProps({ "--homepage-journal-editor-limit": manualHeight });
      editor.style.removeProperty("height");
    }
    const wasOverflowing = editor.hasAttribute("data-overflowing");
    const overflowing = editor.scrollHeight > editor.clientHeight;
    editor.toggleAttribute("data-overflowing", overflowing);
    if (wasOverflowing && !overflowing) resizeFallback?.();
  };

  let resizeFrame: number | null = null;
  const observer = new ownerWindow.ResizeObserver(() => {
    if (resizeFrame !== null) return;
    resizeFrame = ownerWindow.requestAnimationFrame(() => {
      resizeFrame = null;
      syncOverflow();
    });
  });
  observer.observe(editor);
  scope.register(() => {
    observer.disconnect();
    if (resizeFrame !== null) ownerWindow.cancelAnimationFrame(resizeFrame);
  });

  const syncAfterFocusChange = (): void => {
    resizeFallback?.();
    syncOverflow();
  };
  scope.registerDomEvent(editor, "focus", syncAfterFocusChange);
  scope.registerDomEvent(editor, "blur", syncAfterFocusChange);
  scope.registerDomEvent(editor, "input", syncOverflow);
  syncOverflow();
}
