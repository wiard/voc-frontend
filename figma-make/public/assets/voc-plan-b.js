(() => {
  if (document.getElementById("voc-plan-b-widget")) return;

  const widget = document.createElement("div");
  widget.id = "voc-plan-b-widget";
  widget.innerHTML = `
    <button class="voc-plan-b-trigger" type="button" aria-haspopup="dialog" aria-controls="voc-plan-b">
      <span aria-hidden="true">!</span> PLAN B
    </button>
    <dialog id="voc-plan-b" class="voc-plan-b-dialog" aria-labelledby="voc-plan-b-title" aria-describedby="voc-plan-b-notice voc-plan-b-emergency">
      <div class="voc-plan-b-content">
        <div class="voc-plan-b-header">
          <h2 id="voc-plan-b-title">PLAN B</h2>
          <button type="button" aria-label="PLAN B sluiten">×</button>
        </div>
        <p id="voc-plan-b-notice">Dit is een demonstratie. Er worden geen alarmmeldingen verstuurd.</p>
        <p id="voc-plan-b-emergency" class="voc-plan-b-emergency">Bij direct gevaar: bel <strong>112</strong>.</p>
        <details name="voc-plan-b-opties">
          <summary>Ik heb hulp nodig <span class="voc-plan-b-mark" aria-hidden="true"></span></summary>
          <p>Bedenk wie je nu kunt bereiken en zeg welke hulp je nodig hebt. Bij direct gevaar bel je 112.</p>
        </details>
        <details name="voc-plan-b-opties">
          <summary>Ik kan helpen <span class="voc-plan-b-mark" aria-hidden="true"></span></summary>
          <p>Bedenk welke hulp je veilig kunt bieden en op welke momenten je bereikbaar bent. Maak vooraf afspraken met de mensen die je wilt helpen.</p>
        </details>
        <details name="voc-plan-b-opties">
          <summary>PLAN B-netwerk <span class="voc-plan-b-mark" aria-hidden="true"></span></summary>
          <p>PLAN B is een voorstel voor een vrijwillig hulp- en waarschuwingsnetwerk. Deelnemers spreken af wie ze kunnen bereiken als extra hulp nodig is.</p>
        </details>
      </div>
    </dialog>`;

  const trigger = widget.querySelector(".voc-plan-b-trigger");
  const dialog = widget.querySelector("dialog");
  const close = widget.querySelector(".voc-plan-b-header button");
  trigger.addEventListener("click", () => dialog.showModal());
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });

  if (typeof widget.showPopover === "function") widget.popover = "manual";
  document.body.append(widget);
  if (widget.popover) widget.showPopover();
})();
