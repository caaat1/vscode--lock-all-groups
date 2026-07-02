import * as vscode from "vscode";
import { activateEmptyGroup } from "./activate-empty-group";
import { activateTabContent } from "./activate-tab-content";
import { focusGroupByIndex } from "./focus-by-index";

// Activates a group by reopening its content at the group's viewColumn —
// grid-aware, since viewColumn is a stable flattened index (documented order
// for a 2x2 grid: 1,2 / 3,4), not a visual-column position. Empty groups are
// handled directly rather than via fallback, since locking them is a normal
// part of this extension's job. Cycling is the sole true fallback, reserved
// for tab kinds with no direct reopen API (webview, terminal, ...) — it's
// the only strategy that doesn't depend on viewColumn addressing, so it's
// the only thing left to try if that addressing itself is the problem.
export async function activateGroup(
  group: vscode.TabGroup,
): Promise<(() => Promise<void>) | undefined> {
  const input = group.activeTab?.input;
  let cleanup: (() => Promise<void>) | undefined;

  if (input === undefined) {
    cleanup = await activateEmptyGroup(group);
  } else if (!(await activateTabContent(input, group.viewColumn))) {
    const fullIndex = vscode.window.tabGroups.all.indexOf(group);
    if (fullIndex >= 0) {
      await focusGroupByIndex(fullIndex);
    }
  }

  // None of the strategies above guarantee they land on the intended group
  // (cycling especially — it has no addressing precision to verify against).
  // Confirm before the caller locks whatever is currently active, otherwise
  // a mistarget would silently lock a neighboring group instead.
  if (vscode.window.tabGroups.activeTabGroup !== group) {
    if (cleanup !== undefined) {
      try {
        await cleanup();
      } catch {
        /* ignore */
      }
    }
    throw new Error("activation landed on a different group than intended");
  }

  return cleanup;
}
