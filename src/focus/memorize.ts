import * as vscode from "vscode";
import type { FocusSnapshot } from "./types";

export function memorizeFocus(): FocusSnapshot {
  const group = vscode.window.tabGroups.activeTabGroup;
  return { group, tab: group.activeTab };
}
