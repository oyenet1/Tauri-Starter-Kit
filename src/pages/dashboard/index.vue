<!--
  Company: Bonifade Technologies
  Developer: Bowofade Oyerinde
  Email: biz@bowofade.com
  Date Created: 2026-02-20
  Last Modified: 2026-02-20

  Dashboard — Protected authenticated page.
-->

<script setup lang="ts">
import { useAuthStore } from "@/stores/auth";

definePage({
  meta: {
    layout: "auth",
    middleware: ["auth"],
  },
});

const authStore = useAuthStore();
</script>

<template>
  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { duration: 400 } }">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-neutral-900 dark:text-white">Dashboard</h1>
      <p class="mt-2 text-neutral-500">Welcome back{{ authStore.user?.name ? `, ${authStore.user.name}` : "" }}!</p>
    </div>

    <!-- Placeholder cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <UCard v-for="i in 3" :key="i">
        <template #header>
          <div class="flex items-center gap-3">
            <div class="size-10 rounded-lg bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
              <UIcon name="i-lucide-bar-chart-3" class="size-5 text-primary-500" />
            </div>
            <div>
              <p class="text-sm font-medium text-neutral-500">Metric {{ i }}</p>
              <p class="text-2xl font-bold text-neutral-900 dark:text-white">{{ (i * 1234).toLocaleString() }}</p>
            </div>
          </div>
        </template>

        <p class="text-sm text-neutral-500">
          This is a placeholder card. Replace with your actual dashboard content.
        </p>
      </UCard>
    </div>
  </div>
</template>
