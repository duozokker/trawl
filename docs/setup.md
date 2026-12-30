# Setup

You need Node.js 22 or newer on Linux or macOS. Sonde comes by itself the first time, as a ready program for:

| Computer | |
|---|---|
| Linux with glibc, x64 and arm64 | Works. Alpine has no glibc: build Sonde, as for macOS on Intel |
| macOS, Apple silicon | Works |
| macOS, Intel | Sonde has no ready program. [Build it](https://github.com/duozokker/sonde/blob/main/docs/install.md) and set `TRAWL_LOCAL_SONDE` to its path |
| Windows | Sonde has no Windows program. Install [WSL 2](https://learn.microsoft.com/windows/wsl/install), then use Trawl Local and your assistant inside it |

## Claude Code

```sh
claude plugin marketplace add duozokker/trawl
claude plugin install trawl-local@trawl
```

In a session that is already open, type `/reload-plugins`. This also installs the skills.

## Other assistants

```sh
curl -fsSL https://raw.githubusercontent.com/duozokker/trawl/main/install.sh | sh
```

You can [read the script](../install.sh) first, or clone this repository and run `sh install.sh`. It ends with the lines below, with
your paths filled in. `~/.local/bin/trawl-local setup` prints them again.

**Codex**

```sh
codex mcp add trawl-local -- ~/.local/bin/trawl-local mcp
```

**Claude Code**, without the plugin

```sh
claude mcp add --scope user trawl-local -- ~/.local/bin/trawl-local mcp
```

**Cursor** (`~/.cursor/mcp.json`) and **Claude Desktop** (on macOS
`~/Library/Application Support/Claude/claude_desktop_config.json`). Write your home folder in full, then restart the app:

```json
{
  "mcpServers": {
    "trawl-local": { "command": "/home/you/.local/bin/trawl-local", "args": ["mcp"] }
  }
}
```

**The four skills**, for assistants other than Claude Code:

```sh
npx -y skills add duozokker/trawl --skill '*' --yes --global
```

They have the same names as the [skills of Trawl Cloud](https://github.com/Artesiana/trawl-skills). Install one set or the other.

## Update and remove

Run the installer again to update, or `claude plugin update trawl-local@trawl`.

To remove it, delete `~/.local/share/trawl-local` and `~/.local/bin/trawl-local`, and the entry in your assistant.

## Settings

| Variable | Meaning |
|---|---|
| `TRAWL_LOCAL_SONDE` | Path of a Sonde you built or installed yourself |
| `TRAWL_LOCAL_DIR` | Where Sonde and its files are kept. Default `~/.local/share/trawl-local` |
