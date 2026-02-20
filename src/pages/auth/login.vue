<!--
  Company: Bonifade Technologies
  Developer: Bowofade Oyerinde
  Email: biz@bowofade.com
  Date Created: 2026-02-20
  Last Modified: 2026-02-20

  Login page with Zod validation and 422 error mapping.
-->

<script setup lang="ts">
import type { FormSubmitEvent } from "@nuxt/ui";
import { loginSchema, type LoginSchema } from "@/schemas";
import { useApiRequest } from "@/utils/api";
import { useAuthStore } from "@/stores/auth";
import type { AuthPayload } from "@/types";

definePage({
  meta: {
    layout: "guest",
    middleware: ["guest"],
  },
});

const schema = loginSchema;
type Schema = LoginSchema;

const state = reactive<Partial<Schema>>({
  email: undefined,
  password: undefined,
});

const form = useTemplateRef("form");
const api = useApiRequest();
const authStore = useAuthStore();
const router = useRouter();

async function onSubmit(event: FormSubmitEvent<Schema>) {
  const result = await api.execute<AuthPayload>(
    "/auth/login",
    {
      method: "POST",
      body: event.data,
    }
  );

  if (!result.success) {
    if (api.formErrors.value.length) {
      form.value?.setErrors(api.formErrors.value);
    }
    return;
  }

  authStore.setAuth(result.data.user, result.data.token);
  router.push("/dashboard");
}
</script>

<template>
  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { duration: 400 } }">
    <div class="text-center mb-8">
      <h1 class="text-2xl font-bold text-neutral-900 dark:text-white">Welcome back</h1>
      <p class="mt-2 text-sm text-neutral-500">Sign in to your account to continue</p>
    </div>

    <UCard>
      <UForm ref="form" :schema="schema" :state="state" class="space-y-4" @submit="onSubmit">
        <UFormField label="Email" name="email">
          <UInput v-model="state.email" type="email" placeholder="you@example.com" icon="i-lucide-mail"
            class="w-full" />
        </UFormField>

        <UFormField label="Password" name="password">
          <UInput v-model="state.password" type="password" placeholder="••••••••" icon="i-lucide-lock" class="w-full" />
        </UFormField>

        <div class="flex items-center justify-between">
          <UCheckbox label="Remember me" />
          <RouterLink to="/auth/forgot-password" class="text-sm text-primary-500 hover:text-primary-600">
            Forgot password?
          </RouterLink>
        </div>

        <UButton type="submit" block :loading="api.loading.value" size="lg">
          Sign In
        </UButton>
      </UForm>

      <div class="mt-6 text-center text-sm text-neutral-500">
        Don't have an account?
        <RouterLink to="/auth/register" class="text-primary-500 hover:text-primary-600 font-medium">
          Create one
        </RouterLink>
      </div>
    </UCard>
  </div>
</template>
