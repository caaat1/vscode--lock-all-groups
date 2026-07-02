import * as vscode from "vscode";
import { activateTabContent, focusGroupByIndex } from "../groups";
import type { FocusSnapshot } from "./types";

export async function restoreFocus(snapshot: FocusSnapshot): Promise<void> {
  const allGroups = vscode.window.tabGroups.all;
  const index = allGroups.indexOf(snapshot.group);
  if (index < 0) return;

  await focusGroupByIndex(index);

  const current = vscode.window.tabGroups.activeTabGroup;
  if (
    snapshot.tab !== undefined &&
    current.activeTab !== snapshot.tab &&
    current.tabs.includes(snapshot.tab)
  ) {
    try {
      await activateTabContent(snapshot.tab.input, current.viewColumn);
    } catch {
      /* group focus already restored; exact tab activation is best-effort */
    }
  }
}
