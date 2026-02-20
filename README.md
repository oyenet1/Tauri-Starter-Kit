# Wazobia Client

> **Tauri + Vue 3 + TypeScript** SaaS template by [Bonifade Technologies](https://bowofade.com)

A production-ready, cross-platform desktop application template built with Tauri v2, Vue 3, and Nuxt UI v4. Follows a Nuxt-like project structure with file-based routing, middleware, layouts, and a custom Milk & Cocoa Butter design system.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Design System — Milk & Cocoa Butter](#design-system--milk--cocoa-butter)
- [Layouts & Color Mode](#layouts--color-mode)
- [Device Detection (Browser, OS, Platform)](#device-detection-browser-os-platform)
- [Middleware & Route Protection](#middleware--route-protection)
- [API Response Handling](#api-response-handling)
- [Tauri Integration & Rust Commands](#tauri-integration--rust-commands)
- [Tauri Project Structure](#tauri-project-structure)
- [Adding New Features](#adding-new-features)
- [Recommended IDE Setup](#recommended-ide-setup)

---

## Tech Stack

| Layer      | Technology                                                                       |
| ---------- | -------------------------------------------------------------------------------- |
| Framework  | [Tauri v2](https://v2.tauri.app/) (Rust backend + webview)                       |
| Frontend   | [Vue 3](https://vuejs.org) (`<script setup>`)                                    |
| Language   | TypeScript (strict mode)                                                         |
| Routing    | [unplugin-vue-router](https://github.com/posva/unplugin-vue-router) (file-based) |
| UI Library | [Nuxt UI v4](https://ui.nuxt.com/) (standalone for Vite)                         |
| Styling    | [Tailwind CSS v4](https://tailwindcss.com/) (via `@theme`)                       |
| State      | [Pinia](https://pinia.vuejs.org/) (Setup Stores)                                 |
| Validation | [Zod](https://zod.dev/)                                                          |
| Utilities  | [VueUse](https://vueuse.org/), [@vueuse/motion](https://motion.vueuse.org/)      |
| Device     | [Bowser](https://github.com/bowser-js/bowser)                                    |
| Runtime    | [Bun](https://bun.sh/) (package manager & task runner)                           |

---

## Project Structure

```
wazobiaClient/
├── src/                          # Frontend Vue application
│   ├── assets/
│   │   └── main.css              # Design tokens, Nuxt UI color mapping, utilities
│   ├── composables/
│   │   └── useDevice.ts          # Browser, OS, and platform detection
│   ├── layouts/
│   │   ├── GuestLayout.vue       # Public/auth pages (centered card)
│   │   ├── AuthLayout.vue        # Authenticated pages (sidebar + topbar)
│   │   └── AdminLayout.vue       # Admin pages (sidebar + admin badge)
│   ├── middleware/
│   │   ├── auth.ts               # Requires authentication
│   │   ├── guest.ts              # Requires guest (redirects if logged in)
│   │   └── admin.ts              # Requires admin role
│   ├── pages/                    # File-based routing (Nuxt-style)
│   │   ├── index.vue             # Home page (/)
│   │   ├── auth/
│   │   │   ├── login.vue         # /auth/login
│   │   │   ├── register.vue      # /auth/register
│   │   │   ├── forgot-password.vue # /auth/forgot-password
│   │   │   └── reset-password.vue  # /auth/reset-password
│   │   └── dashboard/
│   │       └── index.vue         # /dashboard (protected)
│   ├── schemas/                  # ← Zod validation schemas (centralized)
│   │   ├── index.ts              # Barrel export for all schemas
│   │   └── auth.ts               # Login, register, forgot-password, reset-password
│   ├── stores/
│   │   └── auth.ts               # Pinia setup store for authentication
│   ├── types/                    # ← TypeScript interfaces & types
│   │   ├── index.ts              # Barrel export for all types
│   │   ├── api.ts                # API response types + 422 error mapping
│   │   └── auth.ts               # User, AuthPayload interfaces
│   ├── utils/
│   │   └── api.ts                # useApiRequest composable
│   ├── App.vue                   # Root component (dynamic layout system)
│   ├── main.ts                   # Entry point (plugins, router, guards)
│   └── vite-env.d.ts             # Vite + Tauri type declarations
├── src-tauri/                    # Tauri / Rust backend
│   ├── src/
│   │   ├── main.rs               # Windows entry point
│   │   └── lib.rs                # App builder + Rust commands
│   ├── capabilities/             # Tauri v2 capability permissions
│   ├── icons/                    # App icons for all platforms
│   ├── Cargo.toml                # Rust dependencies
│   ├── build.rs                  # Build script
│   └── tauri.conf.json           # Tauri configuration
├── vite.config.ts                # Vite + plugins configuration
├── tsconfig.json                 # TypeScript configuration
├── typed-router.d.ts             # Auto-generated route types
├── auto-imports.d.ts             # Auto-generated import types
└── package.json                  # Node dependencies & scripts
```

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) >= 1.0
- [Rust](https://rustup.rs/) >= 1.75 (for Tauri)
- [Tauri Prerequisites](https://v2.tauri.app/start/prerequisites/) (system dependencies)

### Install & Run

```bash
# Install dependencies
bun install

# Start Vite dev server (web only)
bun run dev

# Start Tauri dev mode (native window + web)
bun run tauri dev

# Build for production
bun run tauri build
```

---

## Design System — Milk & Cocoa Butter

The app uses a custom warm color palette themed around **milk and cocoa butter**. Colors are mapped directly to Nuxt UI's CSS variable system (`--ui-color-*`) in `src/assets/main.css`.

### Color Mapping

| Semantic Name | Source Palette | Description                   |
| ------------- | -------------- | ----------------------------- |
| `primary`     | **Cocoa**      | Warm browns for CTAs, buttons |
| `secondary`   | **Butter**     | Golden tones for accents      |
| `neutral`     | **Milk**       | Warm stone neutrals for UI    |

### Using Colors in Templates

```vue
<!-- Nuxt UI components use semantic colors automatically -->
<UButton>Primary Cocoa Button</UButton>
<UButton color="secondary">Golden Butter Button</UButton>
<UButton color="neutral">Neutral Milk Button</UButton>

<!-- Tailwind classes also work -->
<div class="bg-primary-500 text-white">Cocoa background</div>
<p class="text-neutral-600">Warm milk-toned text</p>

<!-- Custom palette colors are also available directly -->
<div class="bg-cocoa-700">Direct cocoa shade</div>
<div class="text-butter-400">Direct butter shade</div>
<div class="bg-espresso-950">Dark espresso shade</div>
```

### Customizing Colors

To modify the palette, edit the `--ui-color-*` variables in `src/assets/main.css`:

```css
:root,
.light {
  --ui-color-primary-500: #d48642; /* Change primary shade */
  /* ... */
}
.dark {
  --ui-color-primary-500: #d48642; /* Dark mode variant */
  /* ... */
}
```

---

## Layouts & Color Mode

Every layout includes a `<UColorModeButton />` for toggling between light and dark themes:

| Layout        | Used For            | Color Toggle Location |
| ------------- | ------------------- | --------------------- |
| `GuestLayout` | Auth pages          | Top-right header      |
| `AuthLayout`  | Authenticated pages | Top-right topbar      |
| `AdminLayout` | Admin pages         | Top-right topbar      |

### Assigning a Layout to a Page

Add layout metadata to your page's route definition:

```vue
<script setup lang="ts">
definePageMeta({
  layout: "auth", // 'guest' | 'auth' | 'admin'
  middleware: ["auth"],
});
</script>
```

### Toast Notifications

Toasts appear in the **top-right** corner (configured in `App.vue` via the `UApp` component):

```vue
<UApp :toaster="{ position: 'top-right' }">
```

Usage:

```ts
const toast = useToast();
toast.add({
  title: "Success",
  description: "Action completed",
  icon: "i-lucide-check-circle",
  color: "success",
});
```

---

## Device Detection (Browser, OS, Platform)

The `useDevice()` composable wraps [Bowser](https://github.com/bowser-js/bowser) to provide reactive device info.

### Location

```
src/composables/useDevice.ts
```

### Usage

```vue
<script setup lang="ts">
import { useDevice } from "@/composables/useDevice";

const device = useDevice();
</script>

<template>
  <div>
    <p>Browser: {{ device.browser.name }} v{{ device.browser.version }}</p>
    <p>OS: {{ device.os.name }} v{{ device.os.version }}</p>
    <p>Platform: {{ device.platform.type }}</p>

    <p v-if="device.isMobile">📱 You're on a mobile device</p>
    <p v-if="device.isDesktop">🖥️ You're on a desktop</p>
    <p v-if="device.isTablet">📱 You're on a tablet</p>
  </div>
</template>
```

### Available Properties

| Property                 | Type      | Description                                                   |
| ------------------------ | --------- | ------------------------------------------------------------- |
| `device.browser.name`    | `string`  | Browser name (e.g., "Chrome", "Firefox", "Safari")            |
| `device.browser.version` | `string`  | Browser version (e.g., "120.0")                               |
| `device.os.name`         | `string`  | OS name (e.g., "Windows", "macOS", "Linux", "Android", "iOS") |
| `device.os.version`      | `string`  | OS version (e.g., "14.2", "10")                               |
| `device.platform.type`   | `string`  | Platform type: `"desktop"`, `"mobile"`, or `"tablet"`         |
| `device.isMobile`        | `boolean` | `true` if on a mobile device                                  |
| `device.isDesktop`       | `boolean` | `true` if on a desktop (default if unknown)                   |
| `device.isTablet`        | `boolean` | `true` if on a tablet                                         |

### Practical Examples

#### Conditional rendering

```vue
<template>
  <!-- Show mobile-optimized menu -->
  <MobileNav v-if="device.isMobile" />
  <DesktopNav v-else />
</template>
```

#### Sending device info with API requests

```ts
const device = useDevice();

async function login(email: string, password: string) {
  await api.post("/auth/login", {
    email,
    password,
    device: {
      browser: device.browser.name,
      os: device.os.name,
      platform: device.platform.type,
    },
  });
}
```

#### OS-specific instructions

```vue
<template>
  <div v-if="device.os.name === 'Windows'">Press <kbd>Ctrl+C</kbd> to copy</div>
  <div v-else-if="device.os.name === 'macOS'">Press <kbd>⌘+C</kbd> to copy</div>
  <div v-else>Press <kbd>Ctrl+C</kbd> to copy</div>
</template>
```

---

## Middleware & Route Protection

Middleware runs before navigation and is defined in `src/middleware/`.

| Middleware | File                  | Purpose                                             |
| ---------- | --------------------- | --------------------------------------------------- |
| `auth`     | `middleware/auth.ts`  | Requires logged-in user; redirects to `/auth/login` |
| `guest`    | `middleware/guest.ts` | Requires guest; redirects to `/dashboard`           |
| `admin`    | `middleware/admin.ts` | Requires admin role; redirects to `/dashboard`      |

### Adding middleware to a page

```vue
<script setup lang="ts">
definePageMeta({
  middleware: ["auth"], // Single middleware
  // middleware: ['auth', 'admin'],  // Multiple middleware
});
</script>
```

---

## Types (`src/types/`)

All TypeScript interfaces and type definitions live in `src/types/`. Each domain gets its own file, and a barrel `index.ts` re-exports everything.

```
src/types/
├── index.ts        # Barrel export: import { User, ApiResponse } from '@/types'
├── api.ts          # ApiSuccessResponse, ApiErrorResponse, ApiResponse, FormError
└── auth.ts         # User, AuthPayload
```

### Usage

```ts
// Import from the barrel file
import type { User, AuthPayload, ApiResponse } from "@/types";

// Or import from specific files
import type { User } from "@/types/auth";
import type { ApiResponse } from "@/types/api";
```

### Adding New Types

1. Create a new file: `src/types/invoice.ts`
2. Export your interfaces/types from it
3. Re-export from `src/types/index.ts`:

```ts
// src/types/index.ts
export * from "./api";
export * from "./auth";
export * from "./invoice"; // ← Add new export
```

### Available Types

| File      | Types                        | Purpose                            |
| --------- | ---------------------------- | ---------------------------------- |
| `api.ts`  | `ApiSuccessResponse<T>`      | Standard success response wrapper  |
|           | `ApiErrorResponse`           | Standard error response wrapper    |
|           | `ApiResponse<T>`             | Union of success & error           |
|           | `FormError`                  | Nuxt UI UForm-compatible error     |
|           | `mapApiErrorsToFormErrors()` | 422 → UForm error converter        |
| `auth.ts` | `User`                       | User model (id, name, email, role) |
|           | `AuthPayload`                | Login/register response shape      |

---

## Schemas (`src/schemas/`) — Zod Validation

All Zod validation schemas live in `src/schemas/`. This keeps validation logic **out of page components** and makes schemas reusable (e.g., same schema on frontend and tests).

```
src/schemas/
├── index.ts        # Barrel export: import { loginSchema } from '@/schemas'
└── auth.ts         # loginSchema, registerSchema, forgotPasswordEmailSchema, resetPasswordSchema
```

### Usage in Pages

```vue
<script setup lang="ts">
import type { FormSubmitEvent } from "@nuxt/ui";
import { loginSchema, type LoginSchema } from "@/schemas";

// Use schema directly with UForm
const schema = loginSchema;
type Schema = LoginSchema;

const state = reactive<Partial<Schema>>({
  email: undefined,
  password: undefined,
});
</script>

<template>
  <UForm :schema="schema" :state="state" @submit="onSubmit">
    <!-- form fields -->
  </UForm>
</template>
```

### Available Schemas

| Schema                      | Type Alias                  | Fields                                               |
| --------------------------- | --------------------------- | ---------------------------------------------------- |
| `loginSchema`               | `LoginSchema`               | `email`, `password`                                  |
| `registerSchema`            | `RegisterSchema`            | `name`, `email`, `password`, `password_confirmation` |
| `forgotPasswordEmailSchema` | `ForgotPasswordEmailSchema` | `email`                                              |
| `resetPasswordSchema`       | `ResetPasswordSchema`       | `password`, `password_confirmation`                  |

### Adding New Schemas

1. Create or extend a file in `src/schemas/`:

```ts
// src/schemas/invoice.ts
import * as z from "zod";

export const createInvoiceSchema = z.object({
  client_name: z.string().min(2, "Client name is required"),
  amount: z.number().positive("Amount must be positive"),
  due_date: z.string().date("Invalid date format"),
});

export type CreateInvoiceSchema = z.output<typeof createInvoiceSchema>;
```

2. Re-export from `src/schemas/index.ts`:

```ts
export * from "./auth";
export * from "./invoice"; // ← Add new export
```

---

## API Response Handling

All API calls should use the `useApiRequest` composable and follow the Bonifade response standard:

```ts
import { useApiRequest } from "@/utils/api";

const api = useApiRequest<LoginResponse>();

async function onSubmit() {
  const result = await api.execute("/auth/login", {
    method: "POST",
    body: { email, password },
  });

  if (result) {
    // Success — result is typed as LoginResponse
  }
  // Errors are handled automatically:
  //   422 errors → mapped to UForm fields
  //   Other errors → available via api.error
}
```

### Expected Backend Response Format

```json
// Success (2xx)
{ "success": true, "message": "Login successful", "data": { ... } }

// Failure (4xx/5xx)
{ "success": false, "message": "Validation failed", "errors": { "email": ["Invalid email format"] } }
```

---

## Tauri Integration & Rust Commands

Tauri bridges your Vue frontend with a Rust backend to access native OS capabilities.

### How It Works

1. **Define a Rust command** in `src-tauri/src/lib.rs`
2. **Register it** with `.invoke_handler(tauri::generate_handler![command_name])`
3. **Call it** from Vue using `@tauri-apps/api/core`

### Example: Calling a Rust Command

#### 1. Rust side (`src-tauri/src/lib.rs`)

```rust
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet])  // Register here
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

#### 2. Vue side

```vue
<script setup lang="ts">
import { invoke } from "@tauri-apps/api/core";

const name = ref("");
const greetMsg = ref("");

async function greet() {
  greetMsg.value = await invoke("greet", { name: name.value });
}
</script>
```

### Adding a New Rust Command

```rust
// src-tauri/src/lib.rs

use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
struct SystemInfo {
    os: String,
    arch: String,
    hostname: String,
}

#[tauri::command]
fn get_system_info() -> SystemInfo {
    SystemInfo {
        os: std::env::consts::OS.to_string(),
        arch: std::env::consts::ARCH.to_string(),
        hostname: hostname::get()
            .unwrap_or_default()
            .to_string_lossy()
            .to_string(),
    }
}

// Register in run():
.invoke_handler(tauri::generate_handler![greet, get_system_info])
```

Then call from Vue:

```ts
interface SystemInfo {
  os: string;
  arch: string;
  hostname: string;
}

const info = await invoke<SystemInfo>("get_system_info");
```

---

## Tauri Project Structure

```
src-tauri/
├── src/
│   ├── main.rs                 # Desktop entry point (Windows subsystem config)
│   └── lib.rs                  # Core app logic — define Rust commands here
│
├── capabilities/               # Tauri v2 permission system
│   └── default.json            # Allowed APIs & permissions for the webview
│
├── icons/                      # App icons for all platforms
│   ├── 32x32.png
│   ├── 128x128.png
│   ├── 128x128@2x.png
│   ├── icon.icns               # macOS
│   └── icon.ico                # Windows
│
├── Cargo.toml                  # Rust dependencies (tauri, serde, plugins)
├── Cargo.lock                  # Locked Rust dependency versions
├── build.rs                    # Build script (required by Tauri)
└── tauri.conf.json             # Tauri app configuration
```

### Key Files Explained

| File              | Purpose                                                         |
| ----------------- | --------------------------------------------------------------- |
| `lib.rs`          | **Main logic file.** All Rust commands and app setup go here.   |
| `main.rs`         | Desktop-only entry point. Calls `lib.rs::run()`. Don't modify.  |
| `tauri.conf.json` | App ID, window size, build commands, bundling settings.         |
| `Cargo.toml`      | Add Rust crate dependencies here (e.g., database drivers).      |
| `capabilities/`   | Tauri v2 permissions — control which APIs the webview can call. |

### When to Put Code in Rust vs. Vue

| Use Rust (`src-tauri/src/`) for:          | Use Vue (`src/`) for:                |
| ----------------------------------------- | ------------------------------------ |
| File system operations (read/write files) | UI rendering and interactions        |
| Database access (SQLite, etc.)            | API calls to remote servers          |
| Cryptography / hashing                    | Form validation and state management |
| System tray / native menus                | Routing and navigation               |
| Notifications (native OS)                 | Styling and animations               |
| Heavy computation / background tasks      | Device detection (browser-level)     |
| Hardware access (serial, USB)             | Toast notifications                  |

### Recommended Tauri Scaling Pattern

As your app grows, structure Rust code into modules:

```
src-tauri/src/
├── main.rs
├── lib.rs                    # App builder, registers all command modules
├── commands/                 # One file per feature domain
│   ├── mod.rs                # Re-exports all command modules
│   ├── auth.rs               # Auth-related commands
│   ├── files.rs              # File system operations
│   ├── notifications.rs      # Native notification commands
│   └── system.rs             # System info commands
├── models/                   # Shared data structures
│   ├── mod.rs
│   └── user.rs
└── utils/                    # Shared utilities
    ├── mod.rs
    └── crypto.rs
```

Example `commands/mod.rs`:

```rust
pub mod auth;
pub mod files;
pub mod system;
```

Example `lib.rs` wiring:

```rust
mod commands;

pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            commands::auth::login,
            commands::auth::logout,
            commands::files::read_config,
            commands::system::get_info,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

---

## Adding New Features

### 1. New Page

Create a `.vue` file in `src/pages/`:

```bash
# Creates route: /settings
touch src/pages/settings.vue

# Creates route: /settings/profile
mkdir -p src/pages/settings
touch src/pages/settings/profile.vue
```

### 2. New Composable

```bash
touch src/composables/useNotifications.ts
```

### 3. New Store

```bash
touch src/stores/settings.ts
```

Use Pinia Setup Store syntax:

```ts
import { defineStore } from "pinia";

export const useSettingsStore = defineStore("settings", () => {
  const theme = ref<"light" | "dark">("light");

  function toggleTheme() {
    theme.value = theme.value === "light" ? "dark" : "light";
  }

  return { theme, toggleTheme };
});
```

### 4. New Middleware

```bash
touch src/middleware/verified.ts
```

---

## Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/) + [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)
- Alternatively: [Zed](https://zed.dev/) with Vue and Rust extensions

---

## License

&copy; 2026 Bonifade Technologies. All rights reserved.
