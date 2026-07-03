import * as vscode from 'vscode'

/**
 * Reopens a tab's content by its type, targeting a specific view column —
 * there is no single VS Code API to "activate group N, whatever is in it."
 * Returns false for tab kinds with no direct reopen API (webview, terminal, ...).
 */
export async function activateTabContent(
  input: unknown,
  viewColumn: vscode.ViewColumn
): Promise<boolean> {
  if (input instanceof vscode.TabInputText) {
    await vscode.window.showTextDocument(input.uri, {
      viewColumn,
      preserveFocus: false,
    })
    return true
  }
  if (input instanceof vscode.TabInputTextDiff) {
    await vscode.commands.executeCommand(
      'vscode.diff',
      input.original,
      input.modified,
      undefined,
      { viewColumn }
    )
    return true
  }
  if (input instanceof vscode.TabInputNotebook) {
    await vscode.commands.executeCommand(
      'vscode.openWith',
      input.uri,
      input.notebookType,
      {
        viewColumn,
      }
    )
    return true
  }
  if (input instanceof vscode.TabInputCustom) {
    await vscode.commands.executeCommand(
      'vscode.openWith',
      input.uri,
      input.viewType,
      {
        viewColumn,
      }
    )
    return true
  }
  return false
}
