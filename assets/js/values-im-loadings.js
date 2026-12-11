"use strict";

document.querySelectorAll("[data-values-im-explorer]").forEach((explorer) => {
  const tablist = explorer.querySelector('[role="tablist"]');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
  const compact = window.matchMedia("(max-width: 42rem)");

  function updateOrientation() {
    tablist.setAttribute("aria-orientation", compact.matches ? "horizontal" : "vertical");
  }

  function select(index) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
  }

  panels.forEach((panel, index) => {
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tabs[index].id);
    panel.tabIndex = 0;
  });

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(index));
    tab.addEventListener("keydown", (event) => {
      const previous = compact.matches ? "ArrowLeft" : "ArrowUp";
      const next = compact.matches ? "ArrowRight" : "ArrowDown";
      let target;

      switch (event.key) {
        case previous:
          target = (index - 1 + tabs.length) % tabs.length;
          break;
        case next:
          target = (index + 1) % tabs.length;
          break;
        case "Home":
          target = 0;
          break;
        case "End":
          target = tabs.length - 1;
          break;
        default:
          return;
      }

      event.preventDefault();
      select(target);
      tabs[target].focus();
    });
  });

  compact.addEventListener("change", updateOrientation);
  updateOrientation();
  select(0);
  explorer.classList.add("values-im-enhanced");
  tablist.hidden = false;
});

const valueDefinitions = [...document.querySelectorAll(".values-im-definition")];
let openDefinition;
let hideDefinitionTimer;

function positionDefinition() {
  if (!openDefinition) return;
  const trigger = openDefinition.firstElementChild.getBoundingClientRect();
  const tooltip = openDefinition.lastElementChild;
  const edge = 12;
  const gap = 5;
  if (trigger.bottom < edge || trigger.top > window.innerHeight - edge) {
    hideDefinition();
    return;
  }
  const x = trigger.left + (trigger.width - tooltip.offsetWidth) / 2;
  const y = trigger.bottom + gap + tooltip.offsetHeight <= window.innerHeight - edge
    ? trigger.bottom + gap
    : trigger.top - tooltip.offsetHeight - gap;
  tooltip.style.left = Math.max(edge, Math.min(x, window.innerWidth - tooltip.offsetWidth - edge)) + "px";
  tooltip.style.top = Math.max(edge, y) + "px";
}

function hideDefinition() {
  clearTimeout(hideDefinitionTimer);
  if (openDefinition) openDefinition.lastElementChild.hidden = true;
  openDefinition = undefined;
}

function showDefinition(definition) {
  clearTimeout(hideDefinitionTimer);
  if (openDefinition === definition) return;
  hideDefinition();
  openDefinition = definition;
  openDefinition.lastElementChild.hidden = false;
  positionDefinition();
}

valueDefinitions.forEach((definition) => {
  const trigger = definition.firstElementChild;
  definition.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "touch") showDefinition(definition);
  });
  definition.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "touch" && !trigger.matches(":focus-visible")) {
      hideDefinitionTimer = setTimeout(hideDefinition, 150);
    }
  });
  trigger.addEventListener("focus", () => showDefinition(definition));
  trigger.addEventListener("blur", () => {
    if (openDefinition === definition) hideDefinition();
  });
  trigger.addEventListener("click", () => showDefinition(definition));
});

document.addEventListener("pointerdown", (event) => {
  if (openDefinition && !openDefinition.contains(event.target)) hideDefinition();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideDefinition();
});
window.addEventListener("resize", positionDefinition);
window.addEventListener("scroll", positionDefinition, { passive: true });
