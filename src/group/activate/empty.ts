import * as vscode from 'vscode'

/**
 * Empty groups are a normal, expected case for this extension (not a failure
 * to recover from) — locking them is one of its explicit jobs. There's no
 * content to reopen, so a throwaway document is opened to give the group an
 * active editor for lockEditorGroup to target. Returns a cleanup that closes
 * that specific tab by reference, once the caller is done locking.
 */
export async function activateEmpty(
  group: vscode.TabGroup
): Promise<(() => Promise<void>) | undefined> {
  const doc = await vscode.workspace.openTextDocument({ content: '' })
  await vscode.window.showTextDocument(doc, {
    viewColumn: group.viewColumn,
    preserveFocus: false,
    preview: true,
  })

  const tab = vscode.window.tabGroups.activeTabGroup.activeTab
  if (tab === undefined) {
    return undefined
  }

  return async (): Promise<void> => {
    await vscode.window.tabGroups.close(tab)
  }
}
