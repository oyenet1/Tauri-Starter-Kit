<!--
  Company: Bonifade Technologies
  Developer: Bowofade Oyerinde
  Email: biz@bowofade.com
  Date Created: 2026-02-20
  Last Modified: 2026-02-20

  GuestLayout: Used for public/auth pages (login, register, etc.)
  Centered card-based layout with color mode toggle.
-->

<script setup lang="ts">
</script>

<template>
  <div class="min-h-screen flex flex-col bg-neutral-50 dark:bg-neutral-950">
    <!-- Top bar -->
    <header class="flex items-center justify-between px-6 py-4">
      <RouterLink to="/" class="flex items-center gap-2">
        <span class="text-xl font-bold text-primary-500">Wazobia</span>
      </RouterLink>
      <UColorModeButton />
    </header>

    <!-- Centered content -->
    <main class="flex-1 flex items-center justify-center px-4 py-8">
      <div class="w-full max-w-md">
        <slot />
      </div>
    </main>

    <!-- Footer -->
    <footer class="text-center py-4 text-sm text-neutral-500">
      &copy; {{ new Date().getFullYear() }} Bonifade Technologies. All rights reserved.
    </footer>
  </div>
</template>
