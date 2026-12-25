import * as vscode from 'vscode'

import { sweepGroup } from './group/sweep'
import { message } from './message'

async function sweepWithNotice(
  command: string,
  progressTitle: string,
  notice: string
): Promise<void> {
  await vscode.window.withProgress(
    { location: vscode.ProgressLocation.Window, title: progressTitle },
    (): Promise<void> => sweepGroup(command)
  )
  void vscode.window.showInformationMessage(notice)
}

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand(
      'lockAllGroups.lockAll',
      (): Promise<void> =>
        sweepWithNotice(
          'workbench.action.lockEditorGroup',
          message.progress.locking,
          message.notice.allLocked
        )
    ),
    vscode.commands.registerCommand(
      'lockAllGroups.unlockAll',
      (): Promise<void> =>
        sweepWithNotice(
          'workbench.action.unlockEditorGroup',
          message.progress.unlocking,
          message.notice.allUnlocked
        )
    )
  )
}
