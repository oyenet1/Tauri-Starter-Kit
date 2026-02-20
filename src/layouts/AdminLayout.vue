<!--
  Company: Bonifade Technologies
  Developer: Bowofade Oyerinde
  Email: biz@bowofade.com
  Date Created: 2026-02-20
  Last Modified: 2026-02-20

  AdminLayout: Used for admin-only pages.
  Extends the auth layout pattern with admin-specific navigation and badges.
-->

<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth";

const authStore = useAuthStore();
const isSidebarOpen = ref(true);

const navigation = [
  { label: "Dashboard", to: "/dashboard", icon: "i-lucide-layout-dashboard" },
];

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value;
}
</script>

<template>
  <div class="min-h-screen flex bg-neutral-50 dark:bg-neutral-950">
    <!-- Sidebar -->
    <aside :class="[
      'fixed inset-y-0 left-0 z-30 flex flex-col border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 transition-all duration-300',
      isSidebarOpen ? 'w-64' : 'w-16',
    ]">
      <!-- Brand with admin badge -->
      <div class="flex items-center gap-2 px-4 h-16 border-b border-neutral-200 dark:border-neutral-800">
        <span class="text-xl font-bold text-primary-500">W</span>
        <template v-if="isSidebarOpen">
          <span class="text-lg font-semibold">Wazobia</span>
          <UBadge color="warning" variant="subtle" size="xs">Admin</UBadge>
        </template>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 py-4 space-y-1 px-2 overflow-y-auto scrollbar-thin">
        <RouterLink v-for="item in navigation" :key="item.to" :to="item.to"
          class="flex items-center gap-3 px-3 py-2 text-sm rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-base"
          active-class="!bg-primary-50 dark:!bg-primary-950 !text-primary-500">
          <UIcon :name="item.icon" class="size-5 shrink-0" />
          <span v-if="isSidebarOpen" class="truncate">{{ item.label }}</span>
        </RouterLink>
      </nav>

      <!-- Sidebar footer -->
      <div class="px-3 py-3 border-t border-neutral-200 dark:border-neutral-800">
        <UButton color="neutral" variant="ghost"
          :icon="isSidebarOpen ? 'i-lucide-panel-left-close' : 'i-lucide-panel-left-open'" block
          @click="toggleSidebar" />
      </div>
    </aside>

    <!-- Main content -->
    <div :class="[
      'flex-1 flex flex-col transition-all duration-300',
      isSidebarOpen ? 'ml-64' : 'ml-16',
    ]">
      <!-- Top bar -->
      <header
        class="sticky top-0 z-20 h-16 flex items-center justify-between px-6 border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm">
        <div class="flex items-center gap-2">
          <h2 class="text-lg font-semibold text-neutral-900 dark:text-white">
            <slot name="title">Admin Panel</slot>
          </h2>
        </div>

        <div class="flex items-center gap-3">
          <UColorModeButton />
          <UButton v-if="authStore.isAuthenticated" color="neutral" variant="ghost" icon="i-lucide-log-out"
            @click="authStore.logout()" />
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 p-6">
        <slot />
      </main>
    </div>
  </div>
</template>
