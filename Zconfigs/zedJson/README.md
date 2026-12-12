# Zed configuration

Sanitized snapshot of the Ubuntu setup in `~/.config/zed/`. Credentials are deliberately excluded.

## Windows 11

1. Install [Zed for Windows](https://zed.dev/download), then close it. Clone/download this repository.
2. In PowerShell, run `& ".\Zconfigs\zedJson\setup-windows.ps1"` from the repository root. The script writes `settings.json`, `keymap.json`, and `sql-formatter.json` into `%APPDATA%\Zed` (`$env:APPDATA\Zed`). It refuses to overwrite existing files. If PowerShell blocks scripts, copy the three files there manually, then apply the path and keymap changes described below.
3. Install the extensions in [extensions.md](extensions.md) from Zed's Extensions gallery (`Ctrl+Shift+X`). Install [Ruff](https://docs.astral.sh/ruff/installation/) and `sql-formatter` (`npm install -g sql-formatter`). Make sure `ruff` and `sql-formatter` are available on PATH when launching Zed.
4. Supply your own GitHub and Context7 credentials in Zed settings for the corresponding context servers. Never commit tokens. Sign in to any agent providers and install their required tools as needed. The saved model names may not be available on your Windows installation, change them if necessary.

The script replaces the Ubuntu-only Ruff executable path with `ruff`, changes the SQL configuration path to your Windows profile, updates the formatter buffer-path placeholder, and maps `cmd-` shortcuts to `secondary-` (Ctrl on Windows). Existing `ctrl-1/2/3` pane bindings remain unchanged.

For manual setup, copy the three JSON files into `%APPDATA%\Zed`, make the same substitutions, then open Zed. `sql-formatter.json` preserves the SQLite keyword casing preferences. The original Linux files remain a record of the Ubuntu setup.

## Ubuntu

Live config: `~/.config/zed/`. The Ruff path in this snapshot is version-specific and may need updating after Zed updates it. Credentials in the live file are not included here.
