import * as vscode from "vscode";

/**
 * The only activation strategy that doesn't depend on viewColumn addressing —
 * walks groups one at a time from the first, so it reaches a target group
 * regardless of why viewColumn-based addressing failed.
 */
export async function focusGroup(index: number): Promise<void> {
  await vscode.commands.executeCommand("workbench.action.focusFirstEditorGroup");
  for (let step = 0; step < index; step++) {
    await vscode.commands.executeCommand("workbench.action.focusNextGroup");
  }
}
