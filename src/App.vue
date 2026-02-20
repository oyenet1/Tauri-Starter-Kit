<!--
  Company: Bonifade Technologies
  Developer: Bowofade Oyerinde
  Email: biz@bowofade.com
  Date Created: 2026-02-20
  Last Modified: 2026-02-20

  App.vue: Root component with dynamic layout system.
  Routes declare their layout via definePage({ meta: { layout: 'guest' | 'auth' | 'admin' } })
  Defaults to 'guest' if none is specified.
-->

<script setup lang="ts">
import { computed, type Component } from "vue";
import { useRoute } from "vue-router";
import GuestLayout from "@/layouts/GuestLayout.vue";
import AuthLayout from "@/layouts/AuthLayout.vue";
import AdminLayout from "@/layouts/AdminLayout.vue";

const route = useRoute();

const layouts: Record<string, Component> = {
  guest: GuestLayout,
  auth: AuthLayout,
  admin: AdminLayout,
};

const currentLayout = computed(() => {
  const layoutName = (route.meta.layout as string) || "guest";
  return layouts[layoutName] || GuestLayout;
});
</script>

<template>
  <UApp :toaster="{ position: 'top-right' }">
    <component :is="currentLayout">
      <RouterView />
    </component>
  </UApp>
</template>
