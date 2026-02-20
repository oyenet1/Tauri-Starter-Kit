# Cross-Platform CI/CD for Tauri v2

This guide explains how to set up an automated release pipeline using GitHub Actions to build and bundle your Tauri v2 application for macOS, Windows, and Linux simultaneously.

## Prerequisites

1.  Your code must be pushed to a GitHub repository.
2.  You should use Semantic Versioning git tags (e.g., `v1.0.0`) to trigger the release workflow.

## GitHub Actions Workflow

Create a new file in your repository at `.github/workflows/release.yml` with the following content:

```yaml
name: "Publish Tauri App"
on:
  push:
    tags:
      - "v*" # Trigger the workflow on version tags

jobs:
  publish-tauri:
    permissions:
      contents: write # Required for creating GitHub Releases
    strategy:
      fail-fast: false
      matrix:
        include:
          - platform: "macos-latest"
            args: "--target aarch64-apple-darwin" # Apple Silicon
          - platform: "macos-latest"
            args: "--target x86_64-apple-darwin" # Intel Macs
          - platform: "ubuntu-22.04"
            args: "" # Default x86_64 linux build
          - platform: "windows-latest"
            args: "" # Default x64 windows build

    runs-on: ${{ matrix.platform }}
    steps:
      - uses: actions/checkout@v4

      # 1. Install Linux dependencies (webkit2gtk 4.1 is required for Tauri v2)
      - name: install dependencies (ubuntu only)
        if: matrix.platform == 'ubuntu-22.04'
        run: |
          sudo apt-get update
          sudo apt-get install -y libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf

      # 2. Setup Node.js
      - name: setup node
        uses: actions/setup-node@v4
        with:
          node-version: lts/*

      # 3. Setup Bun (Our package manager constraint)
      - name: setup bun
        uses: oven-sh/setup-bun@v2
        with:
          bun-version: latest

      # 4. Install Rust
      - name: install Rust stable
        uses: dtolnay/rust-toolchain@stable
        with:
          targets: ${{ matrix.platform == 'macos-latest' && 'aarch64-apple-darwin,x86_64-apple-darwin' || '' }}

      # 5. Rust cache
      - name: Rust cache
        uses: swatinem/rust-cache@v2
        with:
          workspaces: "./src-tauri -> target"

      # 6. Install frontend dependencies using Bun
      - name: install frontend dependencies
        run: bun install

      # 7. Build and Release using Tauri Action
      - uses: tauri-apps/tauri-action@v0
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        with:
          tagName: app-v__VERSION__ # The action replaces __VERSION__ with the app version from tauri.conf.json
          releaseName: "App v__VERSION__"
          releaseBody: "See the assets below to download and install this version."
          releaseDraft: true # Creates a draft release for you to review before publishing
          prerelease: false
          args: ${{ matrix.args }}
```

## How It Works

1.  **Triggering**: Whenever you push a Git tag starting with `v` (like `git tag v1.0.0 && git push --tags`), the workflow runs.
2.  **Matrix Build**: It spins up 4 distinct runners simultaneously:
    - Ubuntu for Linux (`.AppImage`, `.deb`)
    - Windows for PC (`.msi`, `.exe`)
    - macOS (x2): Builds a targeted `.app` and `.dmg` for both Intel (x86_64) and Apple Silicon (aarch64/M-series) Macs.
3.  **Dependency Gathering**: It installs WebKit (Linux), Node, Bun, and Rust.
4.  **Tauri Action**: The official `tauri-action` runs `bun run tauri build` under the hood, bundles the artifacts, creates a GitHub Release, and uploads all the executables automatically.

## Notes for Production

- **macOS Code Signing**: By default, macOS binaries won't be code-signed. To distribute outside the Mac App Store without triggering Gatekeeper warnings, you must add Apple Developer certificates and credentials to your repository secrets and pass them to the Tauri action (`APPLE_CERTIFICATE`, `APPLE_CERTIFICATE_PASSWORD`, etc.).
- **Auto-Updater**: If you enable Tauri v2's auto-updater feature, the `tauri-action` can automatically generate the `latest.json` file needed for clients to pull updates from GitHub Releases.
