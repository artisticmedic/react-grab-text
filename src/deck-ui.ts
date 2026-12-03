import {
  DECK_BADGE_DRAG_SUPPRESS_THRESHOLD_PX,
  DECK_COPIED_FLASH_DURATION_MS,
  DECK_MAX_ITEMS,
  DECK_UI_ATTRIBUTE,
  SUCCESS_FLASH_DURATION_MS,
} from "./constants.js";
import { createDeckAffordance } from "./deck-affordance.js";
import { createDeckPanelView, PANEL_EXIT_MS } from "./deck-panel.js";
import { iconDeckList } from "./deck-icons.js";
import {
  applyIconColor,
  createToolbarIconButton,
  DECK_CONTROLS_CLASS,
  DECK_CONTROLS_GAP_PX,
} from "./deck-toolbar-button.js";
import { subscribeDeckMode, toggleDeckMode } from "./deck-mode.js";
import {
  clearDeck,
  getDeckItems,
  removeDeckItems,
  subscribeDeck,
  updateDeckItem,
  type DeckItem,
} from "./deck-store.js";
import { createHintPill } from "./utils/create-hint-pill.js";
import { syncToolbarSegment } from "./utils/sync-toolbar-segment.js";
import { getToolbarEdge } from "./utils/get-toolbar-edge.js";

export interface DeckUi {
  update: (count: number) => void;
  destroy: () => void;
}

const TOOLBAR_HOST_SELECTOR = "[data-react-grab]";
const TEXT_ACTION_SELECTOR = '[data-react-grab-toolbar-action="text"]';
const REATTACH_INTERVAL_MS = 500;
const FAILED_ATTACH_WARN_AT = 20;

const getToolbarActionAnchor = (button: Element | null | undefined): Element | null => {
  if (!button) return null;
  return button.parentElement ?? button;
};

type DeckAffordanceStatus = "idle" | "copying" | "flash";

// React Grab closes its style panel and menus on a mousedown outside them, but
// ignores presses inside its own toolbar, where the deck toggle sits. Dispatch
// one on window so the deck replaces whatever React Grab had open. It does not
// bubble, so only window listeners see it, not the page's document or elements.
const dismissReactGrabPanels = (): void => {
  window.dispatchEvent(new MouseEvent("mousedown"));
};

export const createDeckUi = (onCopyAll: () => Promise<boolean>): DeckUi => {
  let count = 0;
  let batchMode = false;
  let panelOpen = false;
  let status: DeckAffordanceStatus = "idle";
  let flashTimer: number | undefined;
  let drag: { x: number; y: number; peak: number } | null = null;

  const controls = document.createElement("div");
  controls.setAttribute(DECK_UI_ATTRIBUTE, "controls");
  controls.className = DECK_CONTROLS_CLASS;
  Object.assign(controls.style, { gap: `${DECK_CONTROLS_GAP_PX}px` });
  const layout = syncToolbarSegment(controls);

  const deckAffordance = createDeckAffordance();
  const deckButton = deckAffordance.button;

  const panelMount = createToolbarIconButton(
    "panel-toggle",
    "Review deck items",
    iconDeckList(),
    false,
  );
  const panelToggle = panelMount.button;
  panelToggle.setAttribute("aria-expanded", "false");
  panelMount.wrapper.style.display = "none";

  const deckPanel = createDeckPanelView();
  const panel = deckPanel.panel;

  controls.append(deckAffordance.wrapper, panelMount.wrapper);

  const getAffordanceFace = (): "stack" | "count" | "check" => {
    if (status === "flash") return "check";
    if (count > 0) return "count";
    return "stack";
  };

  const positionPanel = (): void => {
    const anchor = panelToggle;
    const rect = anchor.getBoundingClientRect();
    const panelHeight = panel.offsetHeight || 240;
    const gap = 10;
    const edge = getToolbarEdge(panelToggle);
    if (edge === "left" || edge === "right") {
      const toolbarBounds = panelToggle.closest("[data-react-grab-toolbar-panel]")!.getBoundingClientRect();
      const panelWidth = panel.offsetWidth || 420;
      const left = edge === "left" ? toolbarBounds.right + gap : toolbarBounds.left - gap - panelWidth;
      panel.style.left = `${Math.max(12, Math.min(left, window.innerWidth - panelWidth - 12))}px`;
      const top = Math.max(12, Math.min(rect.top, window.innerHeight - Math.min(panelHeight, 360) - 12));
      panel.style.top = `${top}px`;
      panel.style.right = "auto";
      panel.style.bottom = "auto";
      panel.style.maxHeight = `${Math.min(360, window.innerHeight - 24)}px`;
      panel.style.transformOrigin = `${edge === "left" ? "0" : "100%"} ${rect.top + rect.height / 2 - top}px`;
      return;
    }
    const spaceAbove = rect.top - gap;
    const openUp = spaceAbove >= Math.min(panelHeight, 200) || spaceAbove > window.innerHeight - rect.bottom;

    if (openUp) {
      panel.style.top = "auto";
      panel.style.bottom = `${window.innerHeight - rect.top + gap}px`;
    } else {
      panel.style.bottom = "auto";
      panel.style.top = `${rect.bottom + gap}px`;
    }

    const panelWidth = panel.offsetWidth || 420;
    let left = rect.right - panelWidth;
    left = Math.max(12, Math.min(left, window.innerWidth - panelWidth - 12));
    panel.style.left = `${left}px`;
    panel.style.right = "auto";
    panel.style.transformOrigin = `${rect.left + rect.width / 2 - left}px ${openUp ? "100%" : "0"}`;
    panel.style.maxHeight = openUp
      ? `${Math.max(160, Math.min(360, spaceAbove - 8))}px`
      : `${Math.max(160, Math.min(360, window.innerHeight - rect.bottom - gap - 12))}px`;
  };

  let unmountTimer: number | undefined;

  // Mount, then flip data-state on the next frame so the open transition runs
  // from the scaled-down state; on close, wait out the exit before unmounting.
  const syncPanelMount = (): void => {
    if (panelOpen && count > 0) {
      window.clearTimeout(unmountTimer);
      unmountTimer = undefined;
      const isMounting = !panel.isConnected;
      if (isMounting) {
        panel.removeAttribute("data-state");
        document.body.append(panel);
      }
      panel.style.display = "flex";
      positionPanel();
      panelToggle.setAttribute("aria-expanded", "true");
      if (isMounting) void panel.offsetHeight;
      panel.setAttribute("data-state", "open");
      return;
    }
    // Blur first so an open edit is saved: removal alone does not reliably
    // fire blur on the textarea.
    const focused = document.activeElement;
    if (focused instanceof HTMLElement && panel.contains(focused)) focused.blur();
    panelToggle.setAttribute("aria-expanded", "false");
    if (!panel.isConnected || unmountTimer !== undefined) return;
    panel.removeAttribute("data-state");
    unmountTimer = window.setTimeout(() => {
      unmountTimer = undefined;
      panel.style.display = "none";
      panel.remove();
    }, PANEL_EXIT_MS);
  };

  const affordanceLabel = (): string => {
    if (status === "flash") return "Deck copied to clipboard";
    if (status === "copying") return `Copying ${count} deck items`;
    if (count > 0) {
      return count >= DECK_MAX_ITEMS
        ? `Copy all ${count} deck items — deck full (${DECK_MAX_ITEMS})`
        : `Copy all ${count} deck items`;
    }
    return batchMode
      ? "Batch mode on — grabs queue in the deck"
      : "Batch mode off — grabs copy to clipboard only";
  };

  const renderDeckAffordance = (): void => {
    deckAffordance.setBatchActive(batchMode);
    deckPanel.setBatchActive(batchMode);
    deckAffordance.setFace(getAffordanceFace(), count);
    const label = affordanceLabel();
    deckButton.title = label;
    deckButton.setAttribute("aria-label", label);
  };

  const renderPanelToggle = (): void => {
    const visible = count > 0;
    panelMount.wrapper.style.display = visible ? "" : "none";
    if (!visible) panelOpen = false;
    const icon = panelToggle.querySelector("svg");
    if (icon) applyIconColor(icon, panelOpen);
    panelToggle.title = panelOpen ? "Close deck panel" : "Review deck items";
    panelToggle.setAttribute("aria-label", panelOpen ? "Close deck panel" : "Review deck items");
  };

  const showCopiedPill = (copiedCount: number): void => {
    const pill = createHintPill();
    pill.showCopied(`Copied ${copiedCount} ${copiedCount === 1 ? "item" : "items"}`);
    // The toolbar segment re-lays out once the panel toggle hides; anchor
    // after that settles.
    requestAnimationFrame(() => pill.reposition(deckButton.getBoundingClientRect()));
    window.setTimeout(() => pill.destroy(), SUCCESS_FLASH_DURATION_MS);
  };

  // One path for the toolbar badge and the panel button, so both close the
  // panel, flash the check and show the same Copied label.
  const copyAll = (): void => {
    if (status !== "idle" || count === 0) return;
    const copiedCount = count;
    panelOpen = false;
    setStatus("copying");
    void onCopyAll()
      .then((didCopy) => {
        if (!didCopy) return;
        showCopiedPill(copiedCount);
        if (getDeckItems().length === 0) setStatus("flash");
      })
      .catch(() => {
        // Clipboard failure or subscriber throw — unlock the affordance.
      })
      .finally(() => {
        if (status === "copying") setStatus("idle");
      });
  };

  const panelHandlers = {
    onCopyAll: copyAll,
    onClearAll: () => {
      clearDeck();
    },
    onRemoveItem: (id: string) => {
      removeDeckItems([id]);
    },
    onUpdateItem: (id: string, content: string) => {
      updateDeckItem(id, content);
    },
    onToggleMode: () => {
      toggleDeckMode();
    },
  };

  const renderPanelItems = (items: readonly DeckItem[]): void => {
    if (items.length === 0) {
      deckPanel.sync([], panelHandlers);
      panelOpen = false;
      syncPanelMount();
      return;
    }

    deckPanel.sync(items, panelHandlers);
    syncPanelMount();
    if (panelOpen) positionPanel();
  };

  const render = (items: readonly DeckItem[] = getDeckItems()): void => {
    renderDeckAffordance();
    renderPanelToggle();
    renderPanelItems(items);
  };

  const closePanel = (): void => {
    if (!panelOpen) return;
    panelOpen = false;
    render();
  };

  const onPointerDownOutsidePanel = (event: PointerEvent): void => {
    if (!panelOpen) return;
    const path = event.composedPath();
    if (path.includes(panel) || path.includes(controls)) return;
    closePanel();
  };

  window.addEventListener("pointerdown", onPointerDownOutsidePanel, true);

  const setStatus = (next: DeckAffordanceStatus): void => {
    if (status === next) return;
    if (flashTimer !== undefined) {
      window.clearTimeout(flashTimer);
      flashTimer = undefined;
    }
    status = next;
    if (next === "flash") {
      renderDeckAffordance();
      flashTimer = window.setTimeout(() => {
        flashTimer = undefined;
        status = "idle";
        render();
      }, DECK_COPIED_FLASH_DURATION_MS);
      return;
    }
    render();
  };

  const trackDragTravel = (event: PointerEvent): void => {
    if (!drag) return;
    drag.peak = Math.max(drag.peak, Math.hypot(event.clientX - drag.x, event.clientY - drag.y));
  };
  const endDragTracking = (): void => {
    window.removeEventListener("pointermove", trackDragTravel);
    window.removeEventListener("pointerup", endDragTracking);
    window.removeEventListener("pointercancel", endDragTracking);
  };

  deckButton.addEventListener("pointerdown", (event) => {
    drag = { x: event.clientX, y: event.clientY, peak: 0 };
    window.addEventListener("pointermove", trackDragTravel);
    window.addEventListener("pointerup", endDragTracking);
    window.addEventListener("pointercancel", endDragTracking);
  });

  deckButton.addEventListener("click", () => {
    const wasDrag = drag !== null && drag.peak > DECK_BADGE_DRAG_SUPPRESS_THRESHOLD_PX;
    drag = null;
    if (wasDrag || status !== "idle") return;

    if (count > 0) {
      copyAll();
      return;
    }

    toggleDeckMode();
  });

  panelToggle.addEventListener("click", () => {
    if (count === 0) return;
    panelOpen = !panelOpen;
    if (panelOpen) dismissReactGrabPanels();
    render();
  });

  const onViewportChange = (): void => {
    if (panelOpen) positionPanel();
  };
  window.addEventListener("resize", onViewportChange);
  window.addEventListener("scroll", onViewportChange, true);

  // Docked on a side, the panel's top is clamped with the height it had when
  // placed, so an item opening inside it can push the footer off screen.
  // Placement on a side never changes the panel's size, so this cannot loop.
  const panelResize = new ResizeObserver(() => {
    const edge = getToolbarEdge(panelToggle);
    if (panelOpen && (edge === "left" || edge === "right")) positionPanel();
  });
  panelResize.observe(panel);

  let lastPanelEdge: ReturnType<typeof getToolbarEdge> | null = null;
  let failedAttachAttempts = 0;
  const attach = (): void => {
    failedAttachAttempts += 1;
    if (failedAttachAttempts === FAILED_ATTACH_WARN_AT) {
      console.warn(
        "[react-grab-text] deck UI found no toolbar anchor after 10s — host toolbar markup may have changed",
      );
    }
    const root = document
      .querySelector(TOOLBAR_HOST_SELECTOR)
      ?.shadowRoot?.querySelector(TOOLBAR_HOST_SELECTOR);
    const actionButtons = root?.querySelectorAll("[data-react-grab-toolbar-action]");
    const textButton = root?.querySelector(TEXT_ACTION_SELECTOR);
    const fallbackButton = actionButtons?.length
      ? actionButtons[actionButtons.length - 1]
      : null;
    const anchor = getToolbarActionAnchor(textButton) ?? getToolbarActionAnchor(fallbackButton);
    if (!anchor?.parentElement) return;
    layout.attach(anchor);

    const existing = root?.querySelector(`[${DECK_UI_ATTRIBUTE}="controls"]`);
    if (existing && existing !== controls) existing.remove();

    const isCorrectlyPlaced =
      controls.isConnected &&
      controls.previousElementSibling === anchor &&
      controls.parentElement === anchor.parentElement;

    if (!isCorrectlyPlaced) {
      if (controls.isConnected) controls.remove();
      anchor.insertAdjacentElement("afterend", controls);
    }

    const edge = getToolbarEdge(panelToggle);
    if (edge !== lastPanelEdge) {
      lastPanelEdge = edge;
      if (panelOpen) positionPanel();
    }

    failedAttachAttempts = 0;
  };

  attach();
  const reattachTimer = window.setInterval(attach, REATTACH_INTERVAL_MS);

  const unsubscribeDeck = subscribeDeck((items) => {
    count = items.length;
    if (count === 0) panelOpen = false;
    if (count > 0 && status === "flash") setStatus("idle");
    else render(items);
  });

  const unsubscribeMode = subscribeDeckMode((mode) => {
    batchMode = mode === "batch";
    render();
  });

  return {
    update: (nextCount: number) => {
      count = nextCount;
      if (count === 0) panelOpen = false;
      if (count > 0 && status === "flash") setStatus("idle");
      else render();
    },
    destroy: () => {
      window.clearInterval(reattachTimer);
      layout.destroy();
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange, true);
      panelResize.disconnect();
      window.removeEventListener("pointerdown", onPointerDownOutsidePanel, true);
      if (flashTimer !== undefined) window.clearTimeout(flashTimer);
      window.clearTimeout(unmountTimer);
      endDragTracking();
      unsubscribeDeck();
      unsubscribeMode();
      panel.remove();
      controls.remove();
    },
  };
};
