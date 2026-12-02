/* Only copy server addresses. No status checks or release dashboards. */
(() => {
  "use strict";
  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    const address = document.getElementById(button.dataset.copyTarget)?.textContent.trim();
    const feedback = button.parentElement.querySelector(".feedback");
    if (!address || !feedback) return;
    button.hidden = false;
    let reset;
    button.addEventListener("click", async () => {
      button.disabled = true;
      clearTimeout(reset);
      let copied = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(address);
          copied = true;
        }
      } catch { /* Try the user-initiated fallback below. */ }
      if (!copied) {
        const field = document.createElement("textarea");
        field.value = address;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        try { field.select(); copied = document.execCommand("copy") === true; }
        catch { copied = false; }
        finally { field.remove(); }
      }
      button.disabled = false;
      button.focus({ preventScroll: true });
      button.textContent = copied ? "Copied" : "Copy address";
      feedback.textContent = copied ? "Address copied." : "Select the address above and copy it manually.";
      reset = setTimeout(() => { button.textContent = "Copy address"; if (copied) feedback.textContent = ""; }, 2200);
    });
  });
})();
