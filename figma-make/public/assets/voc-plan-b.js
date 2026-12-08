(() => {
  if (document.getElementById("voc-plan-b-widget")) return;

  const widget = document.createElement("div");
  widget.id = "voc-plan-b-widget";

  const trigger = document.createElement("a");
  trigger.className = "voc-plan-b-trigger";
  trigger.href = new URL("../plan-b/", document.currentScript.src).href;
  trigger.innerHTML = '<span aria-hidden="true">!</span> PLAN B';
  widget.append(trigger);

  if (typeof widget.showPopover === "function") widget.popover = "manual";
  document.body.append(widget);
  if (widget.popover) widget.showPopover();
})();
