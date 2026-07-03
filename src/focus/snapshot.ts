import type * as vscode from 'vscode'

export interface FocusSnapshot {
  readonly group: vscode.TabGroup
  readonly tab: vscode.Tab | undefined
}
