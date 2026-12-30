#!/bin/sh
# Installs Trawl Local for this user, without root:
#   curl -fsSL https://raw.githubusercontent.com/duozokker/trawl/main/install.sh | sh
# It writes ~/.local/share/trawl-local and ~/.local/bin/trawl-local, and nothing else.
# Sonde, the program that reads the pages, is checked against the SHA-256 in src/sonde.js.
set -eu

fail() { echo "error: $1" >&2; exit 1; }

main() {
  case "$(uname -s)" in
    Linux | Darwin) ;;
    *) fail "Trawl Local runs on Linux and macOS. On Windows, run this inside WSL 2." ;;
  esac
  runtime=$(command -v node || command -v bun || true)
  [ -n "$runtime" ] || fail "Node.js 22 or newer is needed: https://nodejs.org"
  "$runtime" -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 22 ? 0 : 1)' ||
    fail "Node.js 22 or newer is needed, this is $("$runtime" --version): https://nodejs.org"

  data=${TRAWL_LOCAL_DIR:-${XDG_DATA_HOME:-$HOME/.local/share}/trawl-local}
  bin=$HOME/.local/bin
  mkdir -p "$data" "$bin"
  tmp=$(mktemp -d "$data/install-XXXXXX")
  trap 'rm -rf "$tmp"' EXIT

  here=$(dirname "$0")
  if [ -f "$here/src/cli.js" ]; then
    cp -R "$here/src" "$here/package.json" "$here/LICENSE" "$tmp/"
  else
    curl -fsSL https://codeload.github.com/duozokker/trawl/tar.gz/refs/heads/main -o "$tmp/trawl.tar.gz" ||
      fail "could not download Trawl Local"
    tar -xzf "$tmp/trawl.tar.gz" -C "$tmp" --strip-components=1
    rm "$tmp/trawl.tar.gz"
  fi
  rm -rf "$data/app"
  mv "$tmp" "$data/app"
  chmod 755 "$data/app"

  # Full paths, because desktop apps do not know the PATH of the shell. If this Node.js is
  # gone after an update, the one on the PATH is used.
  cat > "$bin/trawl-local" <<LAUNCHER
#!/bin/sh
runtime='$runtime'
[ -x "\$runtime" ] || runtime=node
export TRAWL_LOCAL_LAUNCHER='$bin/trawl-local'
exec "\$runtime" '$data/app/src/cli.js' "\$@"
LAUNCHER
  chmod 755 "$bin/trawl-local"

  "$bin/trawl-local" setup
  echo
  echo "A first read, https://x.com/NASA:"
  "$bin/trawl-local" https://x.com/NASA || echo "The installation is complete. Only this first read did not work."
}

main
