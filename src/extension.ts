import * as vscode from 'vscode'

import { memorizeFocus } from './focus/memorize'
import { restoreFocus } from './focus/restore'
import { activateGroup } from './group/activate'

async function lockGroups(
  groups: readonly vscode.TabGroup[],
  out: vscode.OutputChannel
): Promise<number> {
  out.clear()

  const focusSnapshot = memorizeFocus()

  let locked = 0

  for (const [i, group] of groups.entries()) {
    let cleanup: (() => Promise<void>) | undefined
    try {
      cleanup = await activateGroup(group)
    } catch (error) {
      out.appendLine(`[${i}] col ${group.viewColumn}: ${String(error)}`)
      continue
    }

    try {
      await vscode.commands.executeCommand('workbench.action.lockEditorGroup')
      locked++
    } catch (error) {
      out.appendLine(`[${i}] lock failed: ${String(error)}`)
    }

    if (cleanup !== undefined) {
      try {
        await cleanup()
      } catch {
        /* ignore */
      }
    }
  }

  const verb = locked === 1 ? 'is' : 'are'
  const msg =
    groups.length === 0
      ? 'No editor groups to lock.'
      : locked === groups.length
        ? groups.length === 1
          ? `The editor group ${verb} now locked.`
          : `All ${locked} editor groups ${verb} now locked.`
        : `${locked} of ${groups.length} editor groups ${verb} now locked.`
  vscode.window.showInformationMessage(msg)

  if (locked < groups.length) {
    out.appendLine(
      `locked ${locked} of ${groups.length} — see above for skipped groups`
    )
    out.show(true)
  }

  try {
    await restoreFocus(focusSnapshot)
  } catch {
    /* ignore */
  }

  return locked
}

export function activate(context: vscode.ExtensionContext): void {
  const out = vscode.window.createOutputChannel('Lock All Groups')
  context.subscriptions.push(
    out,
    vscode.commands.registerCommand(
      'lockAllGroups.lockAll',
      (): Promise<number> => lockGroups(vscode.window.tabGroups.all, out)
    ),
    vscode.commands.registerCommand(
      'lockAllGroups.lockOccupied',
      (): Promise<number> =>
        lockGroups(
          vscode.window.tabGroups.all.filter((g): boolean => g.tabs.length > 0),
          out
        )
    )
  )
}
export function deactivate(): void {}
