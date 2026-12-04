import { REACT_GRAB_ATTRIBUTE, TOOLBAR_STORAGE_KEY, expect, test, type DemoPageObject } from "./fixtures.js";

const HEADLINE = '[data-testid="headline"]';
const TAGLINE = '[data-testid="tagline"]';

const DECK_TOGGLE = '[data-react-grab-deck-ui="mode-toggle"]';
const DECK_COUNT = `${DECK_TOGGLE} [data-react-grab-deck-face="count"]`;
const DECK_CHECK = `${DECK_TOGGLE} [data-react-grab-deck-face="check"]`;
const DECK_STACK = `${DECK_TOGGLE} [data-react-grab-deck-face="stack"]`;
const PANEL_TOGGLE = '[data-react-grab-deck-ui="panel-toggle"]';
const PANEL = '[data-react-grab-deck-ui="panel"]';
const DELETE_ITEM = '[data-react-grab-deck-ui="delete-item"]';
const PANEL_MODE_TOGGLE = '[data-react-grab-deck-ui="panel-mode-toggle"]';
const PANEL_SUMMARY = '[data-react-grab-deck-ui="panel-summary"]';
const PANEL_PREVIEW = '[data-react-grab-deck-ui="panel-preview"]';
const PANEL_COPY_ALL = '[data-react-grab-deck-ui="copy-all"]';
const PANEL_BACK = '[data-react-grab-deck-ui="panel-back"]';
const PANEL_ITEM = '[data-react-grab-deck-ui="panel-item"]';

const clickDeckAffordance = async (demo: DemoPageObject): Promise<void> => {
  await demo.page.evaluate((attributeName) => {
    const host = document.querySelector(`[${attributeName}]`);
    const root = host?.shadowRoot?.querySelector(`[${attributeName}]`);
    root?.querySelector<HTMLButtonElement>('[data-react-grab-deck-ui="mode-toggle"]')?.click();
  }, REACT_GRAB_ATTRIBUTE);
};

const enableBatchMode = async (demo: DemoPageObject): Promise<void> => {
  const toggle = demo.page.locator(DECK_TOGGLE);
  if ((await toggle.getAttribute("aria-pressed")) === "true") return;
  await clickDeckAffordance(demo);
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
};

const disableBatchMode = async (demo: DemoPageObject): Promise<void> => {
  const toggle = demo.page.locator(DECK_TOGGLE);
  if ((await toggle.getAttribute("aria-pressed")) === "false") return;
  await clickDeckAffordance(demo);
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
};

const clickPanelToggle = async (demo: DemoPageObject): Promise<void> => {
  await demo.page.evaluate((attributeName) => {
    const host = document.querySelector(`[${attributeName}]`);
    const root = host?.shadowRoot?.querySelector(`[${attributeName}]`);
    root
      ?.querySelector<HTMLButtonElement>('[data-react-grab-deck-ui="panel-toggle"]')
      ?.click();
  }, REACT_GRAB_ATTRIBUTE);
};

const expectDeckCount = async (
  demo: DemoPageObject,
  expected: string,
): Promise<void> => {
  await expect(demo.page.locator(DECK_COUNT)).toHaveText(expected, { timeout: 10_000 });
};

const expectDeckStackVisible = async (demo: DemoPageObject): Promise<void> => {
  await expect(demo.page.locator(DECK_STACK)).toHaveCSS("opacity", "1");
  await expect(demo.page.locator(DECK_COUNT)).toHaveCSS("opacity", "0");
};

// Queue a copy grab into the deck (batch mode). Uses the API directly because
// the default select tool is comment-first — a click opens the prompt instead
// of copying immediately.
const copyGrab = async (
  demo: DemoPageObject,
  selector: string,
  expectedCount: number,
): Promise<void> => {
  await enableBatchMode(demo);
  const copied = await demo.page.evaluate(async (sel) => {
    const element = document.querySelector(sel);
    if (!element) return false;
    return (await window.__REACT_GRAB__?.copyElement(element)) ?? false;
  }, selector);
  expect(copied).toBe(true);
  await expectDeckCount(demo, String(expectedCount));
};

test.describe("deck", () => {
  test("the deck controls sit next to the toolbar Text action", async ({ demo }) => {
    const controls = demo.page.locator('[data-react-grab-deck-ui="controls"]');
    await expect(controls).toBeAttached({ timeout: 10_000 });
    // Colour parity is an at-rest claim: batch mode is on by default, which
    // paints the deck icon active on purpose.
    await disableBatchMode(demo);
    await expectDeckStackVisible(demo);
    await expect(demo.page.locator(DECK_TOGGLE)).toBeVisible();
    const placement = await demo.page.evaluate((attributeName) => {
      const host = document.querySelector(`[${attributeName}]`);
      const root = host?.shadowRoot?.querySelector(`[${attributeName}]`);
      const textButton = root?.querySelector('[data-react-grab-toolbar-action="text"]');
      const textWrapper = textButton?.parentElement ?? null;
      const deckControls = root?.querySelector('[data-react-grab-deck-ui="controls"]');
      return {
        isAfterTextWrapper:
          textWrapper?.nextElementSibling?.getAttribute("data-react-grab-deck-ui") === "controls",
        sharesToolbarRow: deckControls?.parentElement === textWrapper?.parentElement,
        notInsideTextWrapper: !textWrapper?.contains(deckControls ?? null),
      };
    }, REACT_GRAB_ATTRIBUTE);
    expect(placement.isAfterTextWrapper).toBe(true);
    expect(placement.sharesToolbarRow).toBe(true);
    expect(placement.notInsideTextWrapper).toBe(true);

    // Poll: the icon colour is transitioned, so leaving batch mode animates the
    // deck icon down to the idle token rather than snapping to it.
    await expect
      .poll(async () =>
        demo.page.evaluate((attributeName) => {
          const host = document.querySelector(`[${attributeName}]`);
          const root = host?.shadowRoot?.querySelector(`[${attributeName}]`);
          const deckIcon = root?.querySelector('[data-react-grab-deck-ui="mode-toggle"] svg');
          const textIcon = root?.querySelector('[data-react-grab-toolbar-action="text"] svg');
          if (!deckIcon || !textIcon) return null;
          return getComputedStyle(deckIcon).color === getComputedStyle(textIcon).color;
        }, REACT_GRAB_ATTRIBUTE),
      )
      .toBe(true);
  });

  test("single mode keeps copy grabs off the deck", async ({ demo }) => {
    await disableBatchMode(demo);
    await demo.activate();
    await demo.hoverUntilTargeted(HEADLINE);
    await demo.clickTarget(HEADLINE);
    await expectDeckStackVisible(demo);
  });

  test("batch mode queues copy grabs on the deck affordance", async ({ demo }) => {
    await copyGrab(demo, HEADLINE, 1);

    const clipboard = await demo.readClipboard();
    expect(clipboard).toMatch(/^```\n\[<h1 data-testid="headline">/);
    expect(clipboard).toMatch(/\n```$/);

    await copyGrab(demo, TAGLINE, 2);
  });

  test("clicking the deck affordance copies the numbered, --separated deck and flushes it", async ({
    demo,
  }) => {
    await copyGrab(demo, HEADLINE, 1);
    await copyGrab(demo, TAGLINE, 2);
    await demo.waitForActive(false);

    await clickDeckAffordance(demo);

    await expect(demo.page.locator(DECK_CHECK)).toHaveCSS("opacity", "1");
    const clipboard = await demo.readClipboard();
    expect(clipboard).toMatch(/^1\.\n```\n\[<h1 data-testid="headline">/);
    expect(clipboard).toContain("\n--\n2.\n```\n");
    expect(clipboard).toMatch(/\[<p data-testid="tagline">/);
    expect(clipboard).toMatch(/\n```$/);

    await expectDeckStackVisible(demo);
    expect(
      await demo.page.evaluate(() => sessionStorage.getItem("react-grab-deck")),
    ).toBe("[]");
  });

  test("an empty deck shows the stack affordance, not a count", async ({ demo }) => {
    await expectDeckStackVisible(demo);
  });

  test("the deck survives a reload within the tab", async ({ demo }) => {
    await copyGrab(demo, HEADLINE, 1);

    await demo.goto();
    await expectDeckCount(demo, "1");
  });

  test("a text edit commit lands in the deck when batch mode is on", async ({ demo }) => {
    await enableBatchMode(demo);
    await demo.startEditing(HEADLINE);
    await demo.selectAllInEditor();
    await demo.page.keyboard.type("A different headline");
    await demo.page.keyboard.press("Enter");
    await demo.waitForTextEdit();

    await expectDeckCount(demo, "1");
  });

  test("a text edit commit stays off the deck in single mode", async ({ demo }) => {
    await disableBatchMode(demo);
    await demo.startEditing(HEADLINE);
    await demo.selectAllInEditor();
    await demo.page.keyboard.type("A different headline");
    await demo.page.keyboard.press("Enter");
    await demo.waitForTextEdit();

    await expectDeckStackVisible(demo);
  });

  test("deck panel items can be edited in place", async ({ demo }) => {
    await copyGrab(demo, HEADLINE, 1);
    await clickPanelToggle(demo);
    // Rows are summaries until clicked, so no row is a scroll container of its
    // own; the editor only exists while one item is open.
    await expect(demo.page.locator(PANEL_PREVIEW)).toHaveCount(0);
    await demo.page.locator(PANEL_SUMMARY).first().click();
    const preview = demo.page.locator(PANEL_PREVIEW);
    await expect(preview).toBeFocused();
    await preview.fill("edited grab body");
    await preview.blur();
    await expect(preview).toHaveCount(0);
    await expect(demo.page.locator(PANEL_SUMMARY).first()).toContainText("edited grab body");

    await clickDeckAffordance(demo);
    await expect(demo.page.locator(DECK_CHECK)).toHaveCSS("opacity", "1");
    const clipboard = await demo.readClipboard();
    expect(clipboard).toContain("edited grab body");
  });

  test("the deck panel can delete one queued item", async ({ demo }) => {
    await copyGrab(demo, HEADLINE, 1);
    await copyGrab(demo, TAGLINE, 2);

    await clickPanelToggle(demo);
    await expect(demo.page.locator(PANEL)).toBeVisible();
    await expect(demo.page.locator(DELETE_ITEM)).toHaveCount(2);

    await demo.page.locator(DELETE_ITEM).first().click({ force: true });

    await expectDeckCount(demo, "1");
    await expect(demo.page.locator(DELETE_ITEM)).toHaveCount(1);
  });

  test("batch mode stays switchable from the panel once the deck has items", async ({
    demo,
  }) => {
    // The toolbar affordance becomes copy-all at the first queued item, so the
    // panel is the only way back to single mode without emptying the deck.
    await copyGrab(demo, HEADLINE, 1);
    await clickPanelToggle(demo);

    const modeButton = demo.page.locator(PANEL_MODE_TOGGLE);
    await expect(modeButton).toHaveAttribute("aria-pressed", "true");
    await expect(modeButton).toHaveAccessibleName("Turn batch mode off");

    await modeButton.click();
    await expect(modeButton).toHaveAttribute("aria-pressed", "false");
    await expect(modeButton).toHaveAccessibleName("Turn batch mode on");
    await expect(demo.page.locator(DECK_TOGGLE)).toHaveAttribute("aria-pressed", "false");

    // Switching mode leaves the queue alone; it only stops new grabs joining it.
    await expectDeckCount(demo, "1");
    const copied = await demo.page.evaluate(async (sel) => {
      const element = document.querySelector(sel);
      if (!element) return false;
      return (await window.__REACT_GRAB__?.copyElement(element)) ?? false;
    }, TAGLINE);
    expect(copied).toBe(true);
    await expectDeckCount(demo, "1");
  });

  test("a queued text edit reads as a word diff in the panel", async ({ demo }) => {
    await enableBatchMode(demo);
    await demo.startEditing(HEADLINE);
    await demo.selectAllInEditor();
    await demo.page.keyboard.type("Ship copy without a handoff");
    await demo.page.keyboard.press("Enter");
    await demo.waitForTextEdit();
    await expectDeckCount(demo, "1");

    await clickPanelToggle(demo);
    const summary = demo.page.locator(PANEL_SUMMARY).first();
    await expect(summary.locator("del")).toHaveText("better");
    await expect(summary.locator("ins")).toHaveCount(0);
    await expect(summary).toContainText("Text edit · <h1>");
  });

  test("copy all from the panel copies the deck, closes the panel and says so", async ({
    demo,
  }) => {
    await copyGrab(demo, HEADLINE, 1);
    await copyGrab(demo, TAGLINE, 2);
    await clickPanelToggle(demo);

    const copyButton = demo.page.locator(PANEL_COPY_ALL);
    await expect(copyButton).toHaveText("Copy 2 items");
    await copyButton.click();

    // The label and the check both clear after a flash, so look for them
    // together rather than one after the other.
    await Promise.all([
      expect(demo.page.locator(PANEL)).toBeHidden(),
      expect(demo.page.getByRole("status").filter({ hasText: "Copied 2 items" })).toBeVisible(),
      expect(demo.page.locator(DECK_CHECK)).toHaveCSS("opacity", "1"),
    ]);
    const clipboard = await demo.readClipboard();
    expect(clipboard).toMatch(/^1\.\n```\n\[<h1 data-testid="headline">/);
    expect(clipboard).toContain("\n--\n2.\n```\n");
  });

  test("an open item edits alone and the header leads back to the list", async ({ demo }) => {
    await copyGrab(demo, HEADLINE, 1);
    await copyGrab(demo, TAGLINE, 2);
    await clickPanelToggle(demo);
    await expect(demo.page.locator(PANEL_BACK)).toBeHidden();

    await demo.page.locator(PANEL_SUMMARY).nth(1).click();
    await expect(demo.page.locator(PANEL_PREVIEW)).toBeFocused();
    await expect(demo.page.locator(PANEL_ITEM).first()).toBeHidden();
    await expect(demo.page.locator('[data-react-grab-deck-ui="panel-position"]')).toHaveText("2 of 2");

    await demo.page.locator(PANEL_BACK).click();
    await expect(demo.page.locator(PANEL_PREVIEW)).toHaveCount(0);
    await expect(demo.page.locator(PANEL_ITEM)).toHaveCount(2);
    await expect(demo.page.locator(PANEL_ITEM).first()).toBeVisible();
    await expect(demo.page.locator(PANEL_SUMMARY).nth(1)).toBeFocused();

    // Escape takes the same way back.
    await demo.page.locator(PANEL_SUMMARY).first().click();
    await expect(demo.page.locator(PANEL_PREVIEW)).toBeFocused();
    await demo.page.keyboard.press("Escape");
    await expect(demo.page.locator(PANEL_PREVIEW)).toHaveCount(0);
    await expect(demo.page.locator(PANEL_SUMMARY).first()).toBeFocused();
    await expect(demo.page.locator(PANEL)).toBeVisible();
  });

  test("opening the deck panel closes the React Grab menu that was open", async ({ demo }) => {
    await copyGrab(demo, HEADLINE, 1);
    await demo.activate();
    await demo.page.locator(TAGLINE).hover({ force: true });
    await demo.rightClickTarget(TAGLINE);

    await clickPanelToggle(demo);
    await expect(demo.page.locator(PANEL)).toBeVisible();
    await expect
      .poll(async () => (await demo.getContextMenuRow("Copy")).isPresent)
      .toBe(false);
  });

  test("the deck panel closes on an outside click", async ({ demo }) => {
    await copyGrab(demo, HEADLINE, 1);
    await clickPanelToggle(demo);
    await expect(demo.page.locator(PANEL)).toBeVisible();

    await demo.page.locator(HEADLINE).click({ force: true });
    await expect(demo.page.locator(PANEL)).toBeHidden();
  });

  // With the toolbar on top the panel grows downward, so the rows an open item
  // hides come back between a footer button's mousedown and its mouseup.
  test("footer buttons act on the first click while an item is open", async ({ demo }) => {
    await seedDeck(demo, ["Review item 1", "Review item 2", "Review item 3", "Review item 4"], {
      edge: "top",
    });

    await clickPanelToggle(demo);
    await demo.page.locator(PANEL_SUMMARY).nth(1).click();
    await demo.page.locator(PANEL_PREVIEW).fill("Review item 2, edited");
    const modeButton = demo.page.locator(PANEL_MODE_TOGGLE);
    const wasBatch = await modeButton.getAttribute("aria-pressed");
    await modeButton.click();
    await expect(modeButton).toHaveAttribute("aria-pressed", wasBatch === "true" ? "false" : "true");
    await expect(demo.page.locator(PANEL_PREVIEW)).toHaveCount(0);
    await expect(demo.page.locator(PANEL_SUMMARY).nth(1)).toContainText("Review item 2, edited");

    await demo.page.locator(PANEL_SUMMARY).nth(2).click();
    await demo.page.locator(PANEL_ITEM).nth(2).locator(DELETE_ITEM).click();
    await expectDeckCount(demo, "3");
    await expect(demo.page.locator(PANEL_SUMMARY)).not.toContainText(["Review item 3"]);

    await demo.page.locator(PANEL_SUMMARY).nth(0).click();
    await demo.page.locator(PANEL_PREVIEW).fill("Review item 1, edited");
    await demo.page.locator(PANEL_COPY_ALL).click();
    await expect(demo.page.locator(PANEL)).toBeHidden();
    const clipboard = await demo.readClipboard();
    expect(clipboard).toContain("Review item 1, edited");
    expect(clipboard).toContain("Review item 2, edited");
    expect(clipboard).not.toContain("Review item 3");
  });

  // Placed while it showed one short row, the panel then grows when the long
  // item opens. Nothing scrolls, so the scroll listener never re-places it.
  test("a side-docked panel keeps its footer on screen when a long item opens", async ({
    demo,
  }) => {
    const longItem = Array.from({ length: 24 }, (_, index) => `Line ${index + 1}`).join("\n");
    await seedDeck(demo, [longItem], { edge: "right", ratio: 0.95 });
    const viewport = demo.page.viewportSize()!;
    // The toolbar settles onto its edge after load; place the panel after that.
    await expect
      .poll(async () => (await demo.page.locator(PANEL_TOGGLE).boundingBox())?.x ?? 0)
      .toBeGreaterThan(viewport.width - 80);

    await clickPanelToggle(demo);
    await demo.page.locator(PANEL_SUMMARY).first().click();
    await expect(demo.page.locator(PANEL_PREVIEW)).toBeFocused();

    await expect
      .poll(async () => {
        const footer = await demo.page.locator(PANEL_COPY_ALL).boundingBox();
        return footer ? footer.y + footer.height : Number.POSITIVE_INFINITY;
      })
      .toBeLessThanOrEqual(viewport.height);
  });

  test("a comment that names a tag keeps the grabbed element's tag", async ({ demo }) => {
    await seedDeck(demo, [
      'Use a <button> here\n```\n[<a href="/pricing">See pricing</a> in PricingLink (at src/pricing.tsx:12:5)]\n```',
    ]);

    await clickPanelToggle(demo);
    await expect(demo.page.locator('[data-react-grab-deck-ui="panel-meta"]')).toHaveText(
      "Comment · <a> · PricingLink",
    );
  });

  test("a text edit whose new text has a code fence keeps its element", async ({ demo }) => {
    await enableBatchMode(demo);
    await demo.startEditing(HEADLINE);
    await demo.selectAllInEditor();
    await demo.page.keyboard.type("Ship ``` copy");
    await demo.page.keyboard.press("Enter");
    await demo.waitForTextEdit();
    await expectDeckCount(demo, "1");

    await clickPanelToggle(demo);
    await expect(demo.page.locator('[data-react-grab-deck-ui="panel-meta"]')).toContainText(
      "Text edit · <h1>",
    );
  });

  test("removing an open item discards its draft instead of saving it", async ({ demo }) => {
    await seedDeck(demo, ["Review item 1", "Review item 2"]);
    await demo.page.evaluate(() => {
      window.__deckChanges = [];
      window.addEventListener("react-grab-deck:change", (event) => {
        const { items } = (event as CustomEvent<{ items: { content: string }[] }>).detail;
        window.__deckChanges!.push(items.map((item) => item.content));
      });
    });

    await clickPanelToggle(demo);
    await demo.page.locator(PANEL_SUMMARY).nth(1).click();
    await demo.page.locator(PANEL_PREVIEW).fill("Draft that is about to go");
    await demo.page.locator(PANEL_ITEM).nth(1).locator(DELETE_ITEM).click();
    await expectDeckCount(demo, "1");

    const changes = await demo.page.evaluate(() => window.__deckChanges);
    expect(changes).toEqual([["Review item 1"]]);
  });

  test("Batch takes focus on click when no item is open", async ({ demo }) => {
    await seedDeck(demo, ["Review item 1"]);
    await clickPanelToggle(demo);

    const modeButton = demo.page.locator(PANEL_MODE_TOGGLE);
    await modeButton.click();
    await expect(modeButton).toBeFocused();
  });
});

// Seeds the deck and, optionally, the toolbar's dock before the page loads.
// The fixture's init script resets the toolbar state on every load, so the
// override is registered as a second init script that runs after it.
const seedDeck = async (
  demo: DemoPageObject,
  contents: readonly string[],
  toolbar?: { edge: "top" | "bottom" | "left" | "right"; ratio?: number },
): Promise<void> => {
  if (toolbar) {
    await demo.page.addInitScript(
      ({ storageKey, override }) => {
        const state = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
        localStorage.setItem(storageKey, JSON.stringify({ ...state, ...override }));
      },
      { storageKey: TOOLBAR_STORAGE_KEY, override: toolbar },
    );
  }
  await demo.page.evaluate((items) => {
    sessionStorage.setItem(
      "react-grab-deck",
      JSON.stringify(items.map((content, index) => ({ id: `seed-${index}`, content }))),
    );
  }, contents);
  await demo.goto("/");
  await expectDeckCount(demo, String(contents.length));
};
