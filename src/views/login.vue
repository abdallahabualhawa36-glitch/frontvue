<template>
  <form @submit.prevent="login">
    <div class="flex min-h-screen items-center justify-center bg-[#F6F4EF] px-4 py-10">
      <div
        class="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xl lg:grid-cols-2">
        <!-- Left Side -->
        <div
          class="relative hidden min-h-[620px] flex-col justify-between overflow-hidden bg-[#2A4034] p-12 text-white lg:flex">
          <!-- Decorative Circle -->
          <div class="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10"></div>

          <div class="absolute -bottom-32 -left-24 h-80 w-80 rounded-full border border-white/10"></div>

          <!-- Logo -->
          <div class="relative z-10">
            <p class="font-mono text-xs font-medium uppercase tracking-[0.25em] text-stone-300">
              Educational Platform
            </p>
          </div>

          <!-- Main Content -->
          <div class="relative z-10">
            <h1 class="font-serif text-5xl font-semibold leading-tight">
              Welcome
              <br />
              Back.
            </h1>

            <p class="mt-6 max-w-sm leading-7 text-stone-300">
              Access your courses, manage your students and continue your
              educational journey.
            </p>
          </div>

          <!-- Bottom Text -->
          <p class="relative z-10 font-mono text-xs uppercase tracking-[0.18em] text-stone-400">
            Learn · Manage · Connect
          </p>
        </div>

        <!-- Right Side -->
        <div class="flex items-center bg-white p-7 sm:p-10 lg:p-14">
          <div class="w-full">
            <!-- Mobile Title -->
            <p class="mb-3 font-mono text-xs font-medium uppercase tracking-[0.25em] text-[#3F5D4E]">
              Teacher & Student Portal
            </p>

            <h2 class="font-serif text-4xl font-semibold text-[#1F2421]">
              Sign in
            </h2>

            <p class="mb-8 mt-3 text-sm leading-6 text-stone-500">
              Enter your account details to continue.
            </p>

            <!-- Error Message -->
            <div v-if="errorMessage"
              class="mb-6 rounded-lg border border-[#C76A4D]/40 bg-[#FDF2EF] px-4 py-3 text-sm font-medium text-[#9E4C34]">
              {{ errorMessage }}
            </div>

            <!-- Email -->
            <div class="mb-6">
              <label for="email"
                class="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-stone-500">
                Email Address
              </label>

              <input id="email" v-model="form.email" type="email" required autocomplete="email"
                placeholder="Enter your email" :class="[
                  'w-full rounded-lg border bg-[#F6F4EF] px-4 py-3 text-[#1F2421] outline-none transition placeholder:text-stone-400',
                  errorMessage
                    ? 'border-[#C76A4D] focus:border-[#C76A4D] focus:ring-2 focus:ring-[#C76A4D]/20'
                    : 'border-[#E2DFD6] focus:border-[#3F5D4E] focus:ring-2 focus:ring-[#3F5D4E]/20',
                ]" @input="errorMessage = ''" />
            </div>

            <!-- Password -->
            <div class="mb-8">
              <label for="password"
                class="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-stone-500">
                Password
              </label>

              <div class="relative">
                <input id="password" v-model="form.password" :type="showPassword ? 'text' : 'password'" required
                  autocomplete="current-password" placeholder="Enter your password" :class="[
                    'w-full rounded-lg border bg-[#F6F4EF] px-4 py-3 pr-20 text-[#1F2421] outline-none transition placeholder:text-stone-400',
                    errorMessage
                      ? 'border-[#C76A4D] focus:border-[#C76A4D] focus:ring-2 focus:ring-[#C76A4D]/20'
                      : 'border-[#E2DFD6] focus:border-[#3F5D4E] focus:ring-2 focus:ring-[#3F5D4E]/20',
                  ]" @input="errorMessage = ''" />

                <button type="button"
                  class="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-stone-500 transition hover:text-[#2A4034]"
                  @click="showPassword = !showPassword">
                  {{ showPassword ? "Hide" : "Show" }}
                </button>
              </div>
            </div>

            <!-- Submit -->
            <button type="submit" :disabled="isLoading"
              class="w-full rounded-lg bg-[#2A4034] px-5 py-3.5 font-mono text-sm font-medium uppercase tracking-[0.1em] text-[#F6F4EF] transition hover:bg-[#1F3027] disabled:cursor-not-allowed disabled:opacity-60">
              {{ isLoading ? "Signing In..." : "Sign In" }}
            </button>

            <!-- Register Link -->
            <p class="mt-7 text-center text-sm text-stone-500">
              Don't have an account?

              <router-link to="/register"
                class="ml-1 font-semibold text-[#3F5D4E] transition hover:text-[#2A4034] hover:underline">
                Create account
              </router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </form>
</template>

<script>
import api from "../services/api";

export default {
  name: "Login",

  data() {
    return {
      form: {
        email: "",
        password: "",
      },

      errorMessage: "",
      isLoading: false,
      showPassword: false,
    };
  },

  methods: {
    async login() {
      this.errorMessage = "";
      this.isLoading = true;

      try {
        const response = await api.post("/login", this.form);

        localStorage.setItem(
          "token",
          response.data.Token
        );

        if (response.data.User.role === "teacher") {
          this.$router.push("/courses");
        } else {
          this.$router.push("/student");
        }
      } catch (error) {
        console.log(error.response?.data);

        if (error.response?.status === 401) {
          this.errorMessage =
            "Email or password is incorrect.";
        } else if (error.response?.status === 422) {
          const errors = error.response?.data?.errors;

          if (errors) {
            this.errorMessage = Object.values(errors)
              .flat()
              .join(" ");
          } else {
            this.errorMessage =
              "Please enter a valid email and password.";
          }
        } else {
          this.errorMessage =
            error.response?.data?.message ||
            "Login failed. Please try again.";
        }
      } finally {
        this.isLoading = false;
      }
    },
  },
};
</script>