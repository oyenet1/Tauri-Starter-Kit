<!--
  Company: Bonifade Technologies
  Developer: Bowofade Oyerinde
  Email: biz@bowofade.com
  Date Created: 2026-02-20
  Last Modified: 2026-02-20

  Home page — Tauri + Vue welcome with greet form.
-->

<script setup lang="ts">
import { invoke } from "@tauri-apps/api/core";

definePage({
  meta: {
    layout: "guest",
  },
});

const greetMsg = ref("");
const name = ref("");

async function greet() {
  greetMsg.value = await invoke("greet", { name: name.value });
}
</script>

<template>
  <div class="flex flex-col items-center text-center">
    <h1 class="text-4xl font-bold mb-8">Welcome to Tauri + Vue</h1>

    <div class="flex justify-center items-center gap-6 mb-8">
      <a href="https://vite.dev" target="_blank">
        <img src="/vite.svg"
          class="h-24 p-6 transition-[filter] duration-300 hover:drop-shadow-[0_0_2em_#747bff] will-change-[filter]"
          alt="Vite logo" />
      </a>
      <a href="https://tauri.app" target="_blank">
        <img src="/tauri.svg"
          class="h-24 p-6 transition-[filter] duration-300 hover:drop-shadow-[0_0_2em_#24c8db] will-change-[filter]"
          alt="Tauri logo" />
      </a>
      <a href="https://vuejs.org/" target="_blank">
        <img src="@/assets/vue.svg"
          class="h-24 p-6 transition-[filter] duration-300 hover:drop-shadow-[0_0_2em_#249b73] will-change-[filter]"
          alt="Vue logo" />
      </a>
    </div>

    <p class="mb-8 text-neutral-600 dark:text-neutral-400">
      Click on the Tauri, Vite, and Vue logos to learn more.
    </p>

    <form class="flex justify-center items-center gap-4 mb-4" @submit.prevent="greet">
      <UInput id="greet-input" v-model="name" placeholder="Enter a name..." size="md" />
      <UButton type="submit" size="md">Greet</UButton>
    </form>

    <p v-if="greetMsg" v-motion :initial="{ opacity: 0, y: 10 }" :enter="{ opacity: 1, y: 0 }"
      class="text-lg font-medium text-primary-500">
      {{ greetMsg }}
    </p>
  </div>
</template>
