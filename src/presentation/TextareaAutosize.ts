import type { Component } from "obsidian";

export function attachTextareaAutosize(
  input: HTMLTextAreaElement,
  scope: Component,
  heightProperty: `--${string}`
): () => void {
  const ownerWindow = input.ownerDocument.defaultView;
  const resize = (): void => {
    const scrollTop = input.scrollTop;
    // Measure with the full text width before CSS applies the height limit.
    input.setCssProps({
      [heightProperty]: "auto",
      "--homepage-textarea-measure-overflow": "hidden"
    });
    const style = ownerWindow?.getComputedStyle(input);
    const border = style ? parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth) : 0;
    input.setCssProps({
      [heightProperty]: `${input.scrollHeight + border}px`,
      "--homepage-textarea-measure-overflow": ""
    });
    if (scrollTop > 0) input.scrollTop = scrollTop;
  };
  let lastWidth = input.offsetWidth;
  const Observer = ownerWindow?.ResizeObserver ?? ResizeObserver;
  const widthObserver = new Observer(() => {
    const width = input.offsetWidth;
    if (width === lastWidth) return;
    lastWidth = width;
    resize();
  });
  widthObserver.observe(input, { box: "border-box" });
  scope.register(() => widthObserver.disconnect());
  resize();
  scope.registerDomEvent(input, "input", resize);
  return resize;
}
