# Changelog

All notable changes to the "Lock/Unlock All Editor Groups" extension are documented
in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Tracking starts at v0.1.9, treated as the baseline; earlier iteration history
(v0.0.6 through v0.1.9) lives in the git log.

## [Unreleased]

## [0.2.4] - 2026-12-29

### Added

- The README links to the author's extensions on Open VSX too. Nothing else has changed.

## [0.2.3] - 2026-12-27

### Changed

- The lock on the icon is slightly wider.

## [0.2.2] - 2026-12-27

### Added

- The README links to the author's other extensions. Nothing else has changed.

## [0.2.1] - 2026-12-25

### Changed

- The extension is now called **Lock/Unlock All Editor Groups** (was Lock All
  Editor Groups). Its ID and its commands stay the same.

## [0.2.0] - 2026-12-25

### Added

- **Unlock All Editor Groups** command.
- Groups in floating windows are now locked reliably.

### Changed

- Locking no longer moves the focus or reopens tabs, so it works for every
  kind of tab, Settings and the Welcome page included.
- VS Code 1.101 or later is required (was 1.72).
- New icon: the lock on a black tile with a blue border.

### Removed

- **Lock Occupied Editor Groups** command (`lockAllGroups.lockOccupied`): the
  new way of locking can't tell occupied groups from empty ones.
- The output channel.

## [0.1.9] - 2026-07-04

### Added

- **Lock All Editor Groups** command — locks every editor group, including
  empty ones.
- **Lock Occupied Editor Groups** command — locks only groups that currently
  have tabs.
- Grid-layout (non-linear) awareness, including stacked and empty groups.
- Support for text editors, diff editors, notebooks, and custom editors.
- Idempotent locking — already-locked groups are safe to include.
- Output channel that opens automatically if any group fails to lock.
- Focus is restored to the originally active group after locking.

### Fixed

- Excluded internal dev tooling (Prettier config, the flat ESLint config, and
  the `todo/` workflow files) from the packaged `.vsix` — they were being
  bundled into the shipped extension by mistake.

[0.1.9]: https://github.com/caaat1/vscode--lock-all-groups/commits/main
[0.2.0]: https://github.com/caaat1/vscode--lock-all-groups/releases/tag/v0.2.0
[0.2.1]: https://github.com/caaat1/vscode--lock-all-groups/releases/tag/v0.2.1
[0.2.2]: https://github.com/caaat1/vscode--lock-all-groups/releases/tag/v0.2.2
[0.2.3]: https://github.com/caaat1/vscode--lock-all-groups/releases/tag/v0.2.3
[0.2.4]: https://github.com/caaat1/vscode--lock-all-groups/releases/tag/v0.2.4
[Unreleased]: https://github.com/caaat1/vscode--lock-all-groups/compare/v0.2.4...main
