<template>
  <form
    class="min-h-screen bg-[#F6F4EF] px-4 py-10"
    @submit.prevent="register"
  >
    <div class="flex min-h-[calc(100vh-5rem)] items-center justify-center">
      <div
        class="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xl lg:grid-cols-2"
      >
        <!-- Left Side -->
        <div
          class="relative hidden min-h-[760px] flex-col justify-between overflow-hidden bg-[#2A4034] p-12 text-white lg:flex"
        >
          <!-- Decorative Circles -->
          <div
            class="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10"
          ></div>

          <div
            class="absolute -bottom-32 -left-24 h-80 w-80 rounded-full border border-white/10"
          ></div>

          <div class="relative z-10">
            <p
              class="font-mono text-xs font-medium uppercase tracking-[0.25em] text-stone-300"
            >
              Educational Platform
            </p>
          </div>

          <div class="relative z-10">
            <h1 class="font-serif text-5xl font-semibold leading-tight">
              Start Your
              <br />
              Journey.
            </h1>

            <p class="mt-6 max-w-sm leading-7 text-stone-300">
              Create your account, join courses and connect with teachers and
              students.
            </p>
          </div>

          <p
            class="relative z-10 font-mono text-xs uppercase tracking-[0.18em] text-stone-400"
          >
            Learn · Manage · Connect
          </p>
        </div>

        <!-- Right Side -->
        <div class="bg-white p-6 sm:p-10 lg:p-12">
          <p
            class="mb-3 font-mono text-xs font-medium uppercase tracking-[0.25em] text-[#3F5D4E]"
          >
            Create Account
          </p>

          <h2 class="font-serif text-4xl font-semibold text-[#1F2421]">
            Register
          </h2>

          <p class="mb-8 mt-3 text-sm text-stone-500">
            Enter your information to create a new account.
          </p>

          <!-- Success Message -->
          <div
            v-if="successMessage"
            class="mb-6 rounded-lg border border-green-300 bg-green-50 px-4 py-3 text-sm font-medium text-green-800"
          >
            {{ successMessage }}
          </div>

          <!-- Error Message -->
          <div
            v-if="errorMessage"
            class="mb-6 rounded-lg border border-[#C76A4D]/40 bg-[#FDF2EF] px-4 py-3 text-sm font-medium text-[#9E4C34]"
          >
            {{ errorMessage }}
          </div>

          <!-- Names -->
          <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                for="firstname"
                class="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-stone-500"
              >
                First Name
              </label>

              <input
                id="firstname"
                v-model="form.firstname"
                type="text"
                required
                placeholder="First name"
                class="input-style"
                @input="clearMessages"
              />
            </div>

            <div>
              <label
                for="lastname"
                class="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-stone-500"
              >
                Last Name
              </label>

              <input
                id="lastname"
                v-model="form.lastname"
                type="text"
                required
                placeholder="Last name"
                class="input-style"
                @input="clearMessages"
              />
            </div>
          </div>

          <!-- Email -->
          <div class="mt-5">
            <label
              for="email"
              class="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-stone-500"
            >
              Email Address
            </label>

            <input
              id="email"
              v-model="form.email"
              type="email"
              required
              autocomplete="email"
              placeholder="Enter your email"
              class="input-style"
              @input="clearMessages"
            />
          </div>

          <!-- Password -->
          <div class="mt-5">
            <label
              for="password"
              class="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-stone-500"
            >
              Password
            </label>

            <div class="relative">
              <input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                required
                autocomplete="new-password"
                placeholder="Enter your password"
                class="input-style pr-20"
                @input="clearMessages"
              />

              <button
                type="button"
                class="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs uppercase tracking-[0.08em] text-stone-500 hover:text-[#2A4034]"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? "Hide" : "Show" }}
              </button>
            </div>
          </div>

          <!-- Password Confirmation -->
          <div class="mt-5">
            <label
              for="password_confirmation"
              class="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-stone-500"
            >
              Confirm Password
            </label>

            <div class="relative">
              <input
                id="password_confirmation"
                v-model="form.password_confirmation"
                :type="showConfirmPassword ? 'text' : 'password'"
                required
                autocomplete="new-password"
                placeholder="Confirm your password"
                class="input-style pr-20"
                @input="clearMessages"
              />

              <button
                type="button"
                class="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs uppercase tracking-[0.08em] text-stone-500 hover:text-[#2A4034]"
                @click="showConfirmPassword = !showConfirmPassword"
              >
                {{ showConfirmPassword ? "Hide" : "Show" }}
              </button>
            </div>
          </div>

          <!-- Gender -->
          <div class="mt-6">
            <span
              class="mb-3 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-stone-500"
            >
              Gender
            </span>

            <div class="flex flex-wrap gap-6">
              <label
                for="male"
                class="flex cursor-pointer items-center gap-2 text-stone-700"
              >
                <input
                  id="male"
                  v-model="form.gender"
                  type="radio"
                  name="gender"
                  value="male"
                  required
                  class="h-4 w-4 cursor-pointer border-stone-300 text-[#2A4034] focus:ring-[#3F5D4E]"
                  @change="clearMessages"
                />

                <span>Male</span>
              </label>

              <label
                for="female"
                class="flex cursor-pointer items-center gap-2 text-stone-700"
              >
                <input
                  id="female"
                  v-model="form.gender"
                  type="radio"
                  name="gender"
                  value="female"
                  class="h-4 w-4 cursor-pointer border-stone-300 text-[#2A4034] focus:ring-[#3F5D4E]"
                  @change="clearMessages"
                />

                <span>Female</span>
              </label>
            </div>
          </div>

          <!-- Birth Date -->
          <div class="mt-6">
            <label
              for="birthdate"
              class="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-stone-500"
            >
              Birth Date
            </label>

            <input
              id="birthdate"
              v-model="form.birthdate"
              type="date"
              required
              class="input-style text-stone-700"
              @input="clearMessages"
            />
          </div>

          <!-- Role -->
          <div class="mt-6">
            <span
              class="mb-3 block font-mono text-xs font-medium uppercase tracking-[0.12em] text-stone-500"
            >
              Role
            </span>

            <div class="flex flex-wrap gap-6">
              <label
                for="teacher"
                class="flex cursor-pointer items-center gap-2 text-stone-700"
              >
                <input
                  id="teacher"
                  v-model="form.role"
                  type="radio"
                  name="role"
                  value="teacher"
                  required
                  class="h-4 w-4 cursor-pointer border-stone-300 text-[#2A4034] focus:ring-[#3F5D4E]"
                  @change="clearMessages"
                />

                <span>Teacher</span>
              </label>

              <label
                for="student"
                class="flex cursor-pointer items-center gap-2 text-stone-700"
              >
                <input
                  id="student"
                  v-model="form.role"
                  type="radio"
                  name="role"
                  value="student"
                  class="h-4 w-4 cursor-pointer border-stone-300 text-[#2A4034] focus:ring-[#3F5D4E]"
                  @change="clearMessages"
                />

                <span>Student</span>
              </label>
            </div>
          </div>

          <!-- Submit -->
          <button
            type="submit"
            :disabled="isLoading"
            class="mt-8 w-full rounded-lg bg-[#2A4034] px-5 py-3.5 font-mono text-sm font-medium uppercase tracking-[0.1em] text-[#F6F4EF] transition hover:bg-[#1F3027] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {{ isLoading ? "Creating Account..." : "Sign Up" }}
          </button>

          <!-- Login Link -->
          <p class="mt-7 text-center text-sm text-stone-500">
            Already have an account?

            <router-link
              to="/login"
              class="ml-1 font-semibold text-[#3F5D4E] transition hover:text-[#2A4034] hover:underline"
            >
              Sign In
            </router-link>
          </p>
        </div>
      </div>
    </div>
  </form>
</template>

<script>
import api from "../services/api";

export default {
  name: "Register",

  data() {
    return {
      form: {
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        password_confirmation: "",
        gender: "",
        birthdate: "",
        role: "",
      },

      errorMessage: "",
      successMessage: "",
      isLoading: false,
      showPassword: false,
      showConfirmPassword: false,
    };
  },

  methods: {
    async register() {
      this.errorMessage = "";
      this.successMessage = "";

      if (this.form.password !== this.form.password_confirmation) {
        this.errorMessage =
          "Password and password confirmation do not match.";

        return;
      }

      this.isLoading = true;

      try {
        const response = await api.post("/register", this.form);

        console.log(response.data);

        this.successMessage =
          response.data?.message ||
          "Registration completed successfully. Redirecting to login...";

        this.resetForm();

        setTimeout(() => {
          this.$router.push("/login");
        }, 2000);
      } catch (error) {
        console.log(error.response?.data);

        if (error.response?.status === 422) {
          const errors = error.response?.data?.errors;

          if (errors) {
            this.errorMessage = Object.values(errors)
              .flat()
              .join(" ");
          } else {
            this.errorMessage =
              "Please check the entered information.";
          }
        } else {
          this.errorMessage =
            error.response?.data?.message ||
            "Registration failed. Please try again.";
        }
      } finally {
        this.isLoading = false;
      }
    },

    clearMessages() {
      this.errorMessage = "";
      this.successMessage = "";
    },

    resetForm() {
      this.form = {
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        password_confirmation: "",
        gender: "",
        birthdate: "",
        role: "",
      };
    },
  },
};
</script>

<style scoped>
.input-style {
  width: 100%;
  border-radius: 0.5rem;
  border: 1px solid #e2dfd6;
  background-color: #f6f4ef;
  padding: 0.75rem 1rem;
  color: #1f2421;
  outline: none;
  transition: 0.2s;
}

.input-style::placeholder {
  color: #a8a29e;
}

.input-style:focus {
  border-color: #3f5d4e;
  box-shadow: 0 0 0 2px rgb(63 93 78 / 20%);
}
</style>