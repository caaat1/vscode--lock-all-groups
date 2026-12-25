import {
  type ExtensionContext,
  ProgressLocation,
  commands,
  window,
} from 'vscode'

import { sweepGroup } from './group/sweep.ts'
import { message } from './message.ts'

type ActivationContext = Readonly<{
  subscriptions: Readonly<Pick<ExtensionContext['subscriptions'], 'push'>>
}>

async function sweepWithNotice(
  command: string,
  progressTitle: string,
  notice: string
): Promise<undefined> {
  await window.withProgress(
    { location: ProgressLocation.Window, title: progressTitle },
    async () => {
      await sweepGroup(command)
    }
  )
  window.showInformationMessage(notice)
}

export function activate(context: ActivationContext): undefined {
  context.subscriptions.push(
    commands.registerCommand('lockAllGroups.lockAll', async () => {
      await sweepWithNotice(
        'workbench.action.lockEditorGroup',
        message.progress.locking,
        message.notice.allLocked
      )
    }),
    commands.registerCommand('lockAllGroups.unlockAll', async () => {
      await sweepWithNotice(
        'workbench.action.unlockEditorGroup',
        message.progress.unlocking,
        message.notice.allUnlocked
      )
    })
  )
}
