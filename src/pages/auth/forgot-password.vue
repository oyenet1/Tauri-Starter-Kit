<!--
  Company: Bonifade Technologies
  Developer: Bowofade Oyerinde
  Email: biz@bowofade.com
  Date Created: 2026-02-20
  Last Modified: 2026-02-20

  Forgot password page — email input to request OTP, then OTP entry with UPinInput.
-->

<script setup lang="ts">
import type { FormSubmitEvent } from "@nuxt/ui";
import {
  forgotPasswordEmailSchema,
  type ForgotPasswordEmailSchema,
} from "@/schemas";
import { useApiRequest } from "@/utils/api";

definePage({
  meta: {
    layout: "guest",
    middleware: ["guest"],
  },
});

// ─── Step 1: Enter email ───
const emailSchema = forgotPasswordEmailSchema;
type EmailSchema = ForgotPasswordEmailSchema;

const emailState = reactive<Partial<EmailSchema>>({
  email: undefined,
});

// ─── Step 2: Enter OTP ───
const otpValue = ref<string[]>([]);

const step = ref<"email" | "otp">("email");
const stepDescription = computed(() =>
  step.value === "email"
    ? "Enter your email and we will send you a verification code"
    : "Enter the 6-digit code sent to your email"
);
const emailForm = useTemplateRef("emailForm");
const api = useApiRequest();
const router = useRouter();
const toast = useToast();

async function onEmailSubmit(event: FormSubmitEvent<EmailSchema>) {
  const result = await api.execute("/auth/forgot-password", {
    method: "POST",
    body: event.data,
  });

  if (!result.success) {
    if (api.formErrors.value.length) {
      emailForm.value?.setErrors(api.formErrors.value);
    }
    return;
  }

  toast.add({
    title: "OTP Sent",
    description: "Check your email for the verification code",
    color: "success",
  });

  step.value = "otp";
}

async function onOtpComplete(otp: string[]) {
  const code = otp.join("");

  if (code.length !== 6) return;

  const result = await api.execute("/auth/verify-otp", {
    method: "POST",
    body: {
      email: emailState.email,
      otp: code,
    },
  });

  if (!result.success) {
    toast.add({
      title: "Invalid Code",
      description: result.message,
      color: "error",
    });
    otpValue.value = [];
    return;
  }

  // Navigate to reset password with token
  router.push({
    path: "/auth/reset-password",
    query: {
      email: emailState.email,
      token: code,
    },
  });
}
</script>

<template>
  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { duration: 400 } }">
    <div class="text-center mb-8">
      <h1 class="text-2xl font-bold text-neutral-900 dark:text-white">Forgot password?</h1>
      <p class="mt-2 text-sm text-neutral-500">
        {{ stepDescription }}
      </p>
    </div>

    <UCard>
      <!-- Step 1: Email -->
      <UForm v-if="step === 'email'" ref="emailForm" :schema="emailSchema" :state="emailState" class="space-y-4"
        @submit="onEmailSubmit">
        <UFormField label="Email" name="email">
          <UInput v-model="emailState.email" type="email" placeholder="you@example.com" icon="i-lucide-mail"
            class="w-full" />
        </UFormField>

        <UButton type="submit" block :loading="api.loading.value" size="lg">
          Send Verification Code
        </UButton>
      </UForm>

      <!-- Step 2: OTP -->
      <div v-else class="space-y-6">
        <div class="flex justify-center">
          <UPinInput v-model="otpValue" :length="6" otp type="number" size="lg" @complete="onOtpComplete" />
        </div>

        <UButton variant="ghost" color="neutral" block :loading="api.loading.value" @click="step = 'email'">
          Didn't receive a code? Try again
        </UButton>
      </div>

      <div class="mt-6 text-center text-sm text-neutral-500">
        Remember your password?
        <RouterLink to="/auth/login" class="text-primary-500 hover:text-primary-600 font-medium">
          Sign in
        </RouterLink>
      </div>
    </UCard>
  </div>
</template>
