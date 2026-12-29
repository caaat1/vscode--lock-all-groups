# Lock/Unlock All Editor Groups

Lock your entire editor layout at once, floating windows included — prevents files from opening in the wrong group when you have a carefully arranged workspace.

## Commands

Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) and run one of:

| Command                      | What it does                                                    |
| ---------------------------- | --------------------------------------------------------------- |
| **Lock All Editor Groups**   | Locks every group in the main window and all floating windows   |
| **Unlock All Editor Groups** | Unlocks every group in the main window and all floating windows |

## Notes

- Works with any layout, including grids and empty groups
- Works whatever the tabs hold: text, diffs, notebooks, webviews, terminals, Settings, the Welcome page
- Your focus stays where it is
- **Unlock All Editor Groups** also unlocks the groups VS Code locks by itself, such as one with a terminal in the editor area
- VS Code doesn't let an extension read whether a group is locked, so the closing message reports that the command has run, not a check of each group

## Requirements

VS Code 1.101 or later.

## More extensions

I also make these:

- [Mark & Pin Files](https://marketplace.visualstudio.com/items?itemName=fibber.mark-files-plus): mark files in the explorer with a push pin, a symbol or a color, and see them all in one list.
- [Empty File & Folder Highlighter](https://marketplace.visualstudio.com/items?itemName=fibber.empty-file-highlighter-plus): see in the explorer which files and folders are empty.
- [Workbench Color Editor](https://marketplace.visualstudio.com/items?itemName=fibber.workbench-color-customizations): change the colors of VS Code's window with sliders and see the result as you go.

See all my extensions on the [Marketplace](https://marketplace.visualstudio.com/publishers/fibber) or on [Open VSX](https://open-vsx.org/namespace/fibber).
