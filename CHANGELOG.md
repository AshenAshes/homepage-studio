# Changelog

All notable changes to Homepage Studio are documented in this file.

## 1.6.1 — 2026-12-09

### 更新内容

#### 改进

- 日记输入框随正文增减自动伸缩，使用前后日期按钮或日历跳转时会按当天内容调整高度。
- 长日记达到自动高度上限时才显示滚动条和右下角的斜线手柄，可拖动手柄继续增高输入框。

### What's changed

#### Improved

- The journal editor grows and shrinks with its content and adjusts to the selected entry when you use the date arrows or calendar.
- Long entries show a scrollbar and a single diagonal resize grip in the lower-right corner once the editor reaches its automatic height limit. Drag the grip to enlarge the editor.

**Full Changelog**: [https://github.com/AshenAshes/homepage-studio/compare/1.6.0...1.6.1](https://github.com/AshenAshes/homepage-studio/compare/1.6.0...1.6.1)

## 1.6.0 — 2026-10-16

### 更新内容

#### 新增

- 新增任务归档日期记录与显示，可在设置中开启或关闭。

#### 改进

- 新增和编辑任务时，输入框随内容自动换行增高。
- 优化各主题的归档日期样式和任务布局间距。

#### 修复

- 修复任务跨行拖动及不同完成状态之间拖动时的预览闪烁和位置判定问题。
- 修复多行归档任务重叠及水彩手账输入框提示文字未居中的问题。

### What's changed

#### Added

- Added archive date recording and display for tasks, with a settings toggle.

#### Improved

- Task creation and editing inputs now expand automatically as text wraps.
- Refined archive date styling and task spacing across themes.

#### Fixed

- Fixed flickering drag previews and inaccurate drop targeting across rows and completion states.
- Fixed overlapping multiline archived tasks and placeholder alignment in the Watercolor Journal theme.

**Full Changelog**: [https://github.com/AshenAshes/homepage-studio/compare/1.5.0...1.6.0](https://github.com/AshenAshes/homepage-studio/compare/1.5.0...1.6.0)

## 1.5.0 — 2026-09-27

### 中文

- 新增可视化布局编辑，支持拖拽调整模块位置、宽度及显示状态，并实时预览各主题布局。
- 文件分组支持拖拽排序和滚轮滚动，优化分组内文件显示。
- 改进任务拖拽定位与归档列表滚动，修复任务编辑对齐问题。
- 修复布局预览高亮、恢复默认及浅色模式文字显示，简化布局设置操作。

### English

- Added a visual layout editor with drag-and-drop positioning, width controls, visibility toggles, and live theme previews.
- Added drag-and-drop ordering and wheel scrolling for file groups, with more compact file rows.
- Improved task drop positioning and archived-list scrolling, and fixed task editor alignment.
- Fixed layout preview highlights, repeated layout resets, and light-mode text visibility, and simplified layout controls.

## 1.4.0 — 2026-09-23

### 中文

- 简化任务编辑，设置中的任务、模板、分组名称及计划时段支持自动保存。
- 周期任务支持自定义刷新星期和时间，并可选择是否显示具体刷新时间。
- 计划时段支持拖拽排序，优化单行布局和输入校验提示。

### English

- Simplified task editing and added autosave for task, template and group names, and plan periods in settings.
- Added custom refresh weekdays and times for recurring tasks, with optional schedule labels.
- Added drag-and-drop ordering for plan periods, with a compact single-row layout and clearer validation messages.

## 1.3.0 — 2026-09-16

### 中文

- 新增日记悬浮日历，支持快速切换年月、跳转日记和返回今天。
- 标记已有日记、当前查看日期与今天，支持补写历史日记。
- 适配全部主题，优化日历与日期入口的交互样式。

### English

- Added a journal calendar popover with quick month and year navigation, date selection, and a Today shortcut.
- Highlighted existing entries, the selected date, and today, with support for writing past entries.
- Matched the calendar and date controls to all homepage themes.

## 1.2.2 — 2026-09-08

### 中文

- 优化笔记打开和首页切换的响应速度，减少不必要的刷新与保存。
- 修复重复刷新后的事件监听器累积问题，改善长时间使用的流畅度。
- 改善热力图统计及后台刷新行为。

### English

- Improved responsiveness when opening notes and switching to the homepage by reducing unnecessary refreshes and saves.
- Fixed event listeners accumulating after repeated refreshes, improving responsiveness during extended use.
- Improved heatmap tracking and background refresh behavior.

## 1.2.1 — 2026-09-02

### Fixed

- Removed new-tab stutter caused by rebuilding the complete homepage snapshot whenever Obsidian requested the Homepage Studio tab title.
- Deferred hidden homepage renders, used lightweight same-day clock updates, and eliminated redundant state cloning and cross-date refreshes.
- Filtered and batched vault resource events so unrelated file changes and bulk imports do not trigger repeated homepage rebuilds.
- Read editor content only after heatmap debounce, delegated heatmap interactions at grid level, and debounced text-heavy settings updates.
- Released clock listeners when pop-out windows close and loaded large Banner images lazily with asynchronous decoding hints.

### Performance

- Reduced 100 unrelated vault changes to zero homepage snapshots and a related batch to one snapshot.
- Reduced heatmap cell event listeners from two per day to two listeners for the complete grid.

## 1.2.0 — 2026-08-25

### Added

- Added press-and-hold file entry reordering within and across file groups on both the homepage and settings page, with atomic persistence that preserves entry identities.
- Added press-and-hold task reordering within incomplete, completed, and archived task lists.
- Added a task setting that can hide the archived-task entry point on the homepage.

### Fixed

- Preserved task drafts and journal focus across clock refreshes, window visibility changes, and view rebuilds.
- Stabilized file and task drag previews, drop targeting, pointer feedback, cleanup, and ordering during live clock updates.
- Allowed unchanged task edits to close normally and shortened the edit action label to Save.
- Accepted the archive-toggle setting in persisted plugin data without entering read-only safe mode.

### Release

- Added pull-request CI and combined curated 1.2.0 highlights with GitHub-generated release notes.

## 1.1.1 — 2026-08-20

### Fixed

- Preserved the journal editor input session when the first entry of a new day is autosaved.

## 1.1.0 — 2026-08-13

### Added

- Added daily and weekly recurring Homepage tasks managed from plugin settings.
- Reset recurring task completion automatically at the start of each day or week while keeping task files queryable.

### Fixed

- Stabilized recurring task parsing, conflict reporting, serialized writes, and startup refresh behavior.
- Completed settings search coverage for recurring-task and template-related options.
- Preserved task input surfaces when hovering in the Klein blue and Celestial orbit themes.

## 1.0.3 — 2026-08-10

### Fixed

- Kept journal editor focus and caret position stable after Chinese IME input and autosave.
- Prevented a journal's own save event from rebuilding the active editor unnecessarily.
- Moved daily and weekly plan period validation messages next to the affected Save period button.

## 1.0.2 — 2026-08-10

### Fixed

- Restored file-path autocomplete for Banner images, file groups, missing-file replacement, journals, and task sources.
- File suggestions now share a lazy cache while settings are open and refresh after vault files are created, deleted, or renamed.

## 1.0.1 — 2026-08-10

### Changed

- Removed vault-wide file enumeration from settings path inputs; paths are now validated by direct lookup.
- Removed system clipboard access. Conflict drafts and diagnostic reports remain selectable in the interface for manual recovery.
- Replaced CSS features that are only partially supported by the Obsidian 1.7.4 compatibility scanner.

### Release

- Added GitHub artifact provenance attestations for `main.js` and `styles.css`.
- Release titles now contain only the version number.

## 1.0.0 — 2026-08-10

### Added

- Dedicated desktop homepage with six responsive themes and light/dark appearances.
- Writing heatmap with date details and configurable retention and thresholds.
- Date-section journal with edit/preview navigation and conflict-safe writes.
- Active and archived Homepage tasks with conflict handling and pagination.
- Daily and weekly plans, overnight blocks, current-period status, and templates.
- Curated file groups, missing-file recovery, rename tracking, and accessible navigation.
- Vault and optional remote banners with original offline fallback artwork.
- Chinese and English interfaces, layout editor, backup/reset flow, keyboard support, reduced motion, and safe mode for invalid plugin data.

### Security and privacy

- No telemetry, analytics, crash reporting, hidden network request, or runtime CDN.
- User-configured remote Banner URLs are the only optional external request.
- Plugin data is serialized, backed up, schema-validated, and never replaced with defaults when corrupt.

### Compatibility

- Supports Obsidian desktop 1.8.7 or later; the development API types are pinned to the same baseline.

### Known persistence boundary

Normal plugin disable attempts to flush pending plugin data, journal drafts, and heatmap counters. Operating-system force quit, power loss, or termination before a debounced write completes can lose changes that existed only in memory. Restart restores the last successfully persisted data and does not silently overwrite corrupt data.
