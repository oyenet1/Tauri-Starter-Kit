<!--
  Company: Bonifade Technologies
  Developer: Bowofade Oyerinde
  Email: biz@bowofade.com
  Date Created: 2026-02-20
  Last Modified: 2026-02-20

  Reset password page — enter new password with OTP token from query params.
-->

<script setup lang="ts">
import type { FormSubmitEvent } from "@nuxt/ui";
import { resetPasswordSchema, type ResetPasswordSchema } from "@/schemas";
import { useApiRequest } from "@/utils/api";

definePage({
  meta: {
    layout: "guest",
    middleware: ["guest"],
  },
});

const schema = resetPasswordSchema;
type Schema = ResetPasswordSchema;

const state = reactive<Partial<Schema>>({
  password: undefined,
  password_confirmation: undefined,
});

const form = useTemplateRef("form");
const route = useRoute();
const router = useRouter();
const api = useApiRequest();
const toast = useToast();

const email = computed(() => (route.query.email as string) || "");
const token = computed(() => (route.query.token as string) || "");

async function onSubmit(event: FormSubmitEvent<Schema>) {
  if (!email.value || !token.value) {
    toast.add({
      title: "Invalid Link",
      description: "This reset link is invalid or has expired.",
      color: "error",
    });
    return;
  }

  const result = await api.execute("/auth/reset-password", {
    method: "POST",
    body: {
      email: email.value,
      token: token.value,
      ...event.data,
    },
  });

  if (!result.success) {
    if (api.formErrors.value.length) {
      form.value?.setErrors(api.formErrors.value);
    }
    return;
  }

  toast.add({
    title: "Password Reset",
    description: "Your password has been reset successfully. Please sign in.",
    color: "success",
  });

  router.push("/auth/login");
}
</script>

<template>
  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { duration: 400 } }">
    <div class="text-center mb-8">
      <h1 class="text-2xl font-bold text-neutral-900 dark:text-white">Reset your password</h1>
      <p class="mt-2 text-sm text-neutral-500">Enter your new password below</p>
    </div>

    <UCard>
      <UForm ref="form" :schema="schema" :state="state" class="space-y-4" @submit="onSubmit">
        <UFormField label="New Password" name="password">
          <UInput v-model="state.password" type="password" placeholder="••••••••" icon="i-lucide-lock" class="w-full" />
        </UFormField>

        <UFormField label="Confirm Password" name="password_confirmation">
          <UInput v-model="state.password_confirmation" type="password" placeholder="••••••••" icon="i-lucide-lock"
            class="w-full" />
        </UFormField>

        <UButton type="submit" block :loading="api.loading.value" size="lg">
          Reset Password
        </UButton>
      </UForm>

      <div class="mt-6 text-center text-sm text-neutral-500">
        Remember your password?
        <RouterLink to="/auth/login" class="text-primary-500 hover:text-primary-600 font-medium">
          Sign in
        </RouterLink>
      </div>
    </UCard>
  </div>
</template>
