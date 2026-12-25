import { commands } from 'vscode'

const batchCount = 10

const batchSize = 1000

function listIndex(count: number): readonly number[] {
  return Array.from({ length: count }).keys().toArray()
}

async function sweepBatch(command: string, batch: number): Promise<unknown[]> {
  const start = batch * batchSize
  return await Promise.all(
    listIndex(batchSize).map(
      async (offset) =>
        await commands.executeCommand(command, { groupId: start + offset })
    )
  )
}

export async function sweepGroup(command: string): Promise<undefined> {
  await Array.fromAsync(
    listIndex(batchCount),
    async (batch) => await sweepBatch(command, batch)
  )
}
