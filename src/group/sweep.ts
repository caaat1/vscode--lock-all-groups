import * as vscode from 'vscode'

const groupIdLimit = 10_000
const batchSize = 1000

export async function sweepGroup(command: string): Promise<void> {
  for (let start = 0; start < groupIdLimit; start += batchSize) {
    await Promise.all(
      Array.from({ length: batchSize }, (_, offset): Thenable<unknown> =>
        vscode.commands.executeCommand(command, { groupId: start + offset })
      )
    )
  }
}
