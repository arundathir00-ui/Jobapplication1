document.addEventListener("DOMContentLoaded", () => {
  const copyButtons = document.querySelectorAll("[data-copy-target]");
  const statusToggle = document.querySelector("[data-status-toggle]");
  const statusBadge = document.querySelector(".status-badge");
  const checklistControls = document.querySelectorAll("[data-checklist-item]");

  copyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetSelector = button.getAttribute("data-copy-target");
      const target = targetSelector
        ? document.querySelector(targetSelector)
        : null;

      if (!target) {
        return;
      }

      const text = target.innerText.trim();

      navigator.clipboard
        .writeText(text)
        .then(() => {
          const originalText = button.textContent;
          button.textContent = "Copied";
          button.disabled = true;

          window.setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
          }, 1500);
        })
        .catch(() => {
          // If clipboard access fails, keep the interface quiet.
        });
    });
  });

  if (statusToggle && statusBadge) {
    statusToggle.addEventListener("click", () => {
      const isIdle = statusBadge.classList.contains("status-badge--idle");
      const isActive = statusBadge.classList.contains("status-badge--active");

      if (isIdle) {
        statusBadge.classList.remove("status-badge--idle");
        statusBadge.classList.add("status-badge--active");
        statusBadge.textContent = "In Progress";
        statusToggle.textContent = "Mark as shipped";
      } else if (isActive) {
        statusBadge.classList.remove("status-badge--active");
        statusBadge.classList.add("status-badge--shipped");
        statusBadge.textContent = "Shipped";
        statusToggle.textContent = "Reset status";
      } else {
        statusBadge.classList.remove("status-badge--shipped");
        statusBadge.classList.add("status-badge--idle");
        statusBadge.textContent = "Not Started";
        statusToggle.textContent = "Mark as in progress";
      }
    });
  }

  checklistControls.forEach((control) => {
    control.addEventListener("click", () => {
      const currentlyChecked = control.getAttribute("data-checked") === "true";
      const newValue = !currentlyChecked;
      control.setAttribute("data-checked", String(newValue));

      const box = control.querySelector(".checklist__box");
      if (box) {
        box.textContent = newValue ? "▣" : "□";
      }
    });
  });
});

