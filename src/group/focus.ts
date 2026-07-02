import * as vscode from "vscode";

/**
 * The only activation strategy that doesn't depend on viewColumn addressing —
 * walks groups one at a time from the first, so it reaches a target group
 * regardless of why viewColumn-based addressing failed.
 *
 * Deliberately not using the numbered commands (focusSecondEditorGroup, ...,
 * focusEighthEditorGroup) as a shortcut for indices 0-7: per VS Code's own
 * source, they resolve through the same GroupsOrder.GRID_APPEARANCE-ordered
 * array this cycling walks, so they buy nothing extra for the indices they
 * cover. Worse, landing exactly one past the last real group makes their
 * handler silently split the layout and create a new group — a documented
 * "backwards compatibility (pre-grid)" fallback — instead of safely no-op.
 * focusFirstEditorGroup/focusNextGroup (used here) has no such side effect.
 */
export async function focusGroup(index: number): Promise<void> {
  await vscode.commands.executeCommand("workbench.action.focusFirstEditorGroup");
  for (let step = 0; step < index; step++) {
    await vscode.commands.executeCommand("workbench.action.focusNextGroup");
  }
}
